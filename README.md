# ClairSolde

Site de ClairSolde, un convertisseur de relevés bancaires PDF en Excel, CSV et OFX qui rapprochait chaque relevé au centime : solde initial + crédits − débits = solde final imprimé. Tout se passait dans le navigateur, aucun relevé n'était envoyé à un serveur.

Le service a fermé en décembre 2026, au terme de sa phase de test, et le projet continue sous le nom Bornelle Relevés. Ce dépôt est conservé comme archive : le site tel qu'il était en ligne, sans son moteur de lecture.

![Accueil](docs/accueil.png)

## Ce que contient l'archive

- Les pages du site : accueil, tarifs envisagés, guide « relevé PDF en Excel », page 404.
- Le système visuel complet, décrit dans [DESIGN.md](DESIGN.md) : papier, encre, vert registre, double filet comptable, Newsreader et Public Sans auto-hébergées.
- Les animations : équation du héros, registre de démonstration où décocher une opération fait apparaître l'écart, apparitions au défilement.
- L'atelier de conversion, en version de démonstration : un PDF déposé n'est pas lu, l'atelier affiche un relevé fictif et en propose l'export CSV.

![Atelier](docs/atelier.png)

## Lancer le site

Node 20 ou plus récent, sans aucune dépendance d'exécution.

```bash
npm start
```

Le site est construit dans `dist/` puis servi sur http://localhost:8080.

## Organisation

| Fichier                     | Rôle                                                                     |
| --------------------------- | ------------------------------------------------------------------------ |
| `build.mjs`                 | Assemble les pages dans le gabarit, écrit le sitemap, robots et en-têtes |
| `site.config.json`          | Nom, domaine, prix et métadonnées de chaque page                         |
| `src/partiels/gabarit.html` | En-tête, menu mobile et pied de page communs                             |
| `src/pages/`                | Contenu de chaque page                                                   |
| `src/css/site.css`          | Jetons, composants, responsive, mouvement, impression                    |
| `src/js/site.js`            | En-tête, menu, apparitions, équation, démonstration, sommaire            |
| `src/js/atelier.js`         | Atelier de démonstration et export CSV                                   |
| `outils/serveur.mjs`        | Serveur local sans dépendance, adresses sans `.html` comme en production |

## Polices

Newsreader et Public Sans, sous licence SIL Open Font License (`src/fonts/`).
