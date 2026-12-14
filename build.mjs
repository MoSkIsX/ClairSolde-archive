import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(racine, 'src');
const dist = path.join(racine, 'dist');
const config = JSON.parse(fs.readFileSync(path.join(racine, 'site.config.json'), 'utf8'));

const lire = (...chemin) => fs.readFileSync(path.join(src, ...chemin), 'utf8');
const insecable = (v) => String(v).replace(/ €/g, '\u00A0€');
const economieAn = Math.round(parseFloat(config.prix.independantMois) * 12 - parseFloat(config.prix.independantAn));

const globales = {
  marque: config.marque,
  url: `https://${config.domaine}`,
  prix: Object.fromEntries(Object.entries(config.prix).map(([k, v]) => [k, insecable(v)])),
  economieAn: `${economieAn}\u00A0€`,
};

function valeur(cle, locales) {
  const v = cle
    .split('.')
    .reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), { ...globales, ...locales });
  if (v === undefined || typeof v === 'object') throw new Error(`Variable inconnue : {{${cle}}}`);
  return String(v);
}

function rendre(html, locales = {}) {
  return html
    .replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, nom) => rendre(lire('partiels', `${nom}.html`), locales))
    .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, cle) => valeur(cle, locales));
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const dossier of ['css', 'fonts', 'img', 'js']) {
  fs.cpSync(path.join(src, dossier), path.join(dist, dossier), { recursive: true });
}

const gabarit = lire('partiels', 'gabarit.html');

for (const [nom, page] of Object.entries(config.pages)) {
  const chemin = nom === 'index.html' ? '/' : `/${nom.replace(/\.html$/, '')}`;
  const locales = {
    titre: page.titre,
    description: rendre(page.description),
    robots: page.robots,
    chemin,
    contenu: rendre(lire('pages', nom)),
  };
  const html = rendre(gabarit, locales);
  const navigation = html.replace(/<a data-nav href="([^"]+)"/g, (balise, href) =>
    href === chemin ? `${balise} aria-current="page"` : balise,
  );
  fs.writeFileSync(path.join(dist, nom), navigation);
}

const publiques = Object.keys(config.pages).filter((nom) => nom !== '404.html');
const adresse = (nom) => `${globales.url}/${nom === 'index.html' ? '' : nom.replace(/\.html$/, '')}`;

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...publiques.map((nom) => `  <url><loc>${adresse(nom)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n'),
);

fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${globales.url}/sitemap.xml\n`);

fs.writeFileSync(
  path.join(dist, '_headers'),
  [
    '/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
    '/fonts/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n'),
);

console.log(`${config.marque} construit dans dist/ (${Object.keys(config.pages).length} pages)`);
