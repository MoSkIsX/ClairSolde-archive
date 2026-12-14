const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const EXEMPLE = {
  periode: { debut: '2026-11-01', fin: '2026-11-30' },
  soldeInitial: 421530,
  operations: [
    { date: '2026-11-03', libelle: 'VIR SEPA RECU FACTURE F-2026-118', credit: 184000 },
    { date: '2026-11-05', libelle: 'PRLV SEPA COTISATIONS SOCIALES', debit: 61200 },
    { date: '2026-11-07', libelle: 'CB PAPETERIE DU PORT 06/11', debit: 2340 },
    { date: '2026-11-12', libelle: 'CB FOURNITURES DE BUREAU 11/11', debit: 4890 },
    { date: '2026-11-14', libelle: 'PRLV SEPA ASSURANCE MULTIRISQUE', debit: 8615 },
    { date: '2026-11-18', libelle: 'VIR SEPA RECU FACTURE F-2026-121', credit: 96000 },
    { date: '2026-11-21', libelle: 'VIR SEPA RECU REMBOURSEMENT FRAIS', credit: 6255 },
    { date: '2026-11-26', libelle: 'PRLV SEPA LOYER DU LOCAL', debit: 75000 },
    { date: '2026-11-30', libelle: 'FRAIS TENUE DE COMPTE', debit: 1200 },
  ],
};

const somme = (operations, sens) => operations.reduce((total, o) => total + (o[sens] || 0), 0);

function releveExemple(fichier) {
  const totalCredit = somme(EXEMPLE.operations, 'credit');
  const totalDebit = somme(EXEMPLE.operations, 'debit');
  return {
    ...EXEMPLE,
    fichier,
    totalCredit,
    totalDebit,
    soldeFinal: EXEMPLE.soldeInitial + totalCredit - totalDebit,
  };
}

const euros = (centimes) => {
  const abs = Math.abs(Math.round(centimes));
  const entier = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${centimes < 0 ? '−\u00A0' : ''}${entier},${String(abs % 100).padStart(2, '0')}\u00A0€`;
};
const frDate = (iso) => iso.split('-').reverse().join('/');
const pluriel = (n, mot) => `${n}\u00A0${mot}${n > 1 ? 's' : ''}`;
const decimal = (centimes, separateur) => (centimes / 100).toFixed(2).replace('.', separateur);

function el(tag, attrs = {}, ...enfants) {
  const noeud = document.createElement(tag);
  for (const [cle, valeur] of Object.entries(attrs)) {
    if (valeur === null || valeur === undefined || valeur === false) continue;
    if (cle === 'class') noeud.className = valeur;
    else if (cle.startsWith('on')) noeud.addEventListener(cle.slice(2), valeur);
    else noeud.setAttribute(cle, valeur === true ? '' : valeur);
  }
  for (const enfant of enfants.flat())
    if (enfant !== null && enfant !== undefined && enfant !== false) noeud.append(enfant);
  return noeud;
}

function coche() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="1.9"/>';
  return svg;
}

function versCsv(operations, international = false) {
  const separateur = international ? ',' : ';';
  const virgule = international ? '.' : ',';
  const texte = (s) => (international ? `"${s.replace(/"/g, '""')}"` : s.replace(/;/g, ','));
  const entete = international
    ? ['Date', 'Description', 'Debit', 'Credit', 'Amount']
    : ['Date', 'Libellé', 'Débit', 'Crédit', 'Montant'];
  const lignes = operations.map((o) =>
    [
      international ? o.date : frDate(o.date),
      texte(o.libelle),
      o.debit ? decimal(o.debit, virgule) : '',
      o.credit ? decimal(o.credit, virgule) : '',
      decimal((o.credit || 0) - (o.debit || 0), virgule),
    ].join(separateur),
  );
  return '﻿' + [entete.join(separateur), ...lignes].join('\r\n') + '\r\n';
}

function telecharger(contenu, nom) {
  const url = URL.createObjectURL(new Blob([contenu], { type: 'text/csv;charset=utf-8' }));
  const lien = el('a', { href: url, download: nom });
  document.body.append(lien);
  lien.click();
  lien.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function annoncer(texte, travail = false) {
  const etat = $('#etat');
  etat.textContent = texte;
  etat.toggleAttribute('data-travail', travail);
}

function tableau(r) {
  const corps = el('tbody');
  const remplir = (n) =>
    corps.replaceChildren(
      ...r.operations
        .slice(0, n)
        .map((o) =>
          el(
            'tr',
            {},
            el('td', { class: 'date' }, frDate(o.date)),
            el('td', {}, o.libelle),
            o.credit
              ? el('td', { class: 'num credit' }, `+\u00A0${euros(o.credit)}`)
              : el('td', { class: 'num' }, `−\u00A0${euros(o.debit)}`),
          ),
        ),
    );
  remplir(6);

  const cadre = el(
    'div',
    { class: 'apercu-cadre' },
    el(
      'table',
      { class: 'apercu' },
      el('caption', { class: 'visuellement-cache' }, 'Opérations du relevé fictif'),
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          el('th', { scope: 'col' }, 'Date'),
          el('th', { scope: 'col' }, 'Libellé'),
          el('th', { scope: 'col', class: 'num' }, 'Montant'),
        ),
      ),
      corps,
    ),
  );

  let tout = false;
  const libelle = `Afficher les ${pluriel(r.operations.length, 'opération')}`;
  const bascule = el('button', { class: 'lien-bouton voir-tout', type: 'button', 'aria-expanded': 'false' }, libelle);
  bascule.addEventListener('click', () => {
    tout = !tout;
    remplir(tout ? r.operations.length : 6);
    bascule.setAttribute('aria-expanded', String(tout));
    bascule.textContent = tout ? 'Réduire la liste' : libelle;
  });

  return [cadre, bascule];
}

function feuille(r) {
  const base = r.fichier.replace(/\.pdf$/i, '');
  const terme = (libelle, centimes, signe = '') =>
    el('div', {}, el('dt', {}, libelle), el('dd', {}, signe + euros(centimes)));

  return el(
    'article',
    { class: 'resultat', 'aria-label': `Résultat pour ${r.fichier}`, tabindex: '-1' },
    el(
      'div',
      { class: 'resultat-tete' },
      el(
        'div',
        {},
        el('h3', {}, r.fichier),
        el(
          'p',
          {},
          `Du ${frDate(r.periode.debut)} au ${frDate(r.periode.fin)}, ${pluriel(r.operations.length, 'opération')}`,
        ),
      ),
      el('span', { class: 'statut ok' }, coche(), 'Soldes concordants'),
    ),
    el(
      'dl',
      { class: 'rapprochement' },
      terme('Solde initial', r.soldeInitial),
      terme('Crédits', r.totalCredit, '+\u00A0'),
      terme('Débits', r.totalDebit, '−\u00A0'),
      terme('Solde final', r.soldeFinal),
    ),
    el(
      'p',
      { class: 'verdict controle ok' },
      'Relevé fictif : votre PDF n’a pas été lu, le moteur de lecture ne fait pas partie de cette archive.',
    ),
    tableau(r),
    el(
      'div',
      { class: 'resultat-pied' },
      el(
        'button',
        { class: 'btn', type: 'button', onclick: () => telecharger(versCsv(r.operations), `${base}.csv`) },
        'CSV français',
      ),
      el(
        'button',
        {
          class: 'btn btn-secondaire',
          type: 'button',
          onclick: () => telecharger(versCsv(r.operations, true), `${base}-international.csv`),
        },
        'CSV international',
      ),
    ),
  );
}

const defilerVers = (cible) =>
  cible.scrollIntoView({ behavior: window.ClairSolde?.mouvement ? 'smooth' : 'auto', block: 'start' });

function traiter(fichiers, { defiler = false } = {}) {
  const liste = [...fichiers].filter((f) => /\.pdf$/i.test(f.name) || f.type === 'application/pdf');
  if (defiler) defilerVers($('#atelier'));
  if (!liste.length) {
    annoncer('Seuls les fichiers PDF sont acceptés.');
    return;
  }
  annoncer(`Préparation de l’exemple pour « ${liste[0].name} »…`, true);
  setTimeout(() => {
    const carte = feuille(releveExemple(liste[0].name));
    $('#resultats').prepend(carte);
    annoncer('Exemple affiché ci-dessous.');
    if (defiler) defilerVers(carte);
    carte.focus({ preventScroll: true });
  }, 600);
}

$$('input[data-fichiers]').forEach((input) => {
  input.addEventListener('change', () => {
    if (!input.files.length) return;
    traiter(input.files, { defiler: input.id !== 'fichiers' });
    input.value = '';
  });
});

const voile = $('[data-largage]');
let profondeur = 0;
const avecFichiers = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files');

function largage(visible) {
  if (voile) voile.hidden = !visible;
  if (!visible) profondeur = 0;
}

const depot = $('#depot');
['dragenter', 'dragover'].forEach((type) =>
  depot.addEventListener(type, (e) => {
    e.preventDefault();
    depot.setAttribute('data-survol', '');
  }),
);
['dragleave', 'drop'].forEach((type) => depot.addEventListener(type, () => depot.removeAttribute('data-survol')));
depot.addEventListener('drop', (e) => {
  e.preventDefault();
  e.stopPropagation();
  largage(false);
  traiter(e.dataTransfer.files);
});

window.addEventListener('dragenter', (e) => {
  if (!avecFichiers(e)) return;
  e.preventDefault();
  profondeur += 1;
  largage(true);
});
window.addEventListener('dragover', (e) => {
  if (avecFichiers(e)) e.preventDefault();
});
window.addEventListener('dragleave', () => {
  profondeur = Math.max(0, profondeur - 1);
  if (!profondeur) largage(false);
});
window.addEventListener('drop', (e) => {
  if (!avecFichiers(e)) return;
  e.preventDefault();
  largage(false);
  traiter(e.dataTransfer.files, { defiler: true });
});
