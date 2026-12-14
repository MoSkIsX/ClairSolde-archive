import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const racine = path.resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || 8080);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

if (!fs.existsSync(racine)) {
  console.error(`Dossier introuvable : ${racine}. Lancez d'abord npm run build.`);
  process.exit(1);
}

const fichier = (p) => {
  try {
    return fs.statSync(p).isFile() ? p : null;
  } catch {
    return null;
  }
};

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const chemin = decodeURIComponent(url.pathname);

    if (chemin.includes('..')) {
      res.writeHead(400);
      return res.end();
    }

    if (chemin.endsWith('.html') && !chemin.endsWith('/index.html')) {
      res.writeHead(308, { Location: chemin.slice(0, -5) + url.search });
      return res.end();
    }

    let cible =
      fichier(path.join(racine, chemin)) ||
      fichier(path.join(racine, chemin, 'index.html')) ||
      fichier(path.join(racine, `${chemin}.html`));
    let statut = 200;

    if (!cible) {
      cible = fichier(path.join(racine, '404.html'));
      statut = 404;
    }

    if (!cible) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Introuvable');
    }

    res.writeHead(statut, {
      'Content-Type': TYPES[path.extname(cible)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(cible).pipe(res);
  })
  .listen(port, () => console.log(`Site servi sur http://localhost:${port}`));
