---
name: ClairSolde V2
description: Relevés bancaires PDF convertis en Excel, CSV ou OFX et rapprochés au centime, dans le navigateur.
colors:
  papier: '#F4F4EF'
  feuille: '#FFFFFF'
  encre: '#101712'
  encre-2: '#3E4741'
  encre-3: '#575F58'
  filet: '#D3D8CF'
  registre: '#0D3A2B'
  registre-fonce: '#0A2E22'
  nuit: '#08251B'
  menthe: '#8CD6AF'
  sur-vert: '#EAF1EC'
  sur-vert-2: '#ADD3BD'
  credit: '#11704A'
  credit-fond: '#E9F3ED'
  ecart: '#B3261E'
  ecart-fond: '#FBEAE7'
  attention: '#8A5300'
  attention-fond: '#FBF0DC'
  selection: '#CBE6D7'
  pointille: '#AEB9AF'
  survol-feuille: '#F6FAF7'
typography:
  display:
    fontFamily: 'Newsreader, Times New Roman, serif'
    fontSize: 'clamp(2.6rem, 5.1vw, 4.9rem)'
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: '-0.018em'
  headline:
    fontFamily: 'Newsreader, Times New Roman, serif'
    fontSize: 'clamp(2rem, 3.6vw, 3.25rem)'
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: '-0.012em'
  figure:
    fontFamily: 'Newsreader, Times New Roman, serif'
    fontSize: 'clamp(2.2rem, 4.5vw, 4.35rem)'
    fontWeight: 500
    lineHeight: 1
    letterSpacing: '-0.015em'
    fontFeature: 'lnum, tnum'
  body:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '17px'
    fontWeight: 400
    lineHeight: 1.6
  intro:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '19px'
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '12px'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '0.06em'
  prose:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '18px'
    fontWeight: 400
    lineHeight: 1.7
  chapo:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '20px'
    fontWeight: 400
    lineHeight: 1.6
  ui-lg:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '19px'
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.5
  ui-sm:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '15px'
    fontWeight: 400
    lineHeight: 1.45
  note:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: '14.5px'
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: '0px'
spacing:
  marge: 'clamp(20px, 5vw, 64px)'
  cadre: '1312px'
  section: 'clamp(80px, 11vw, 144px)'
components:
  button-primary:
    backgroundColor: '{colors.registre}'
    textColor: '{colors.feuille}'
    rounded: '{rounded.none}'
    padding: '0 22px'
    height: '48px'
  button-primary-hover:
    backgroundColor: '{colors.registre-fonce}'
  button-clair:
    backgroundColor: '{colors.papier}'
    textColor: '{colors.registre}'
    rounded: '{rounded.none}'
  button-secondaire:
    backgroundColor: 'transparent'
    textColor: '{colors.encre}'
    rounded: '{rounded.none}'
  statut-ok:
    textColor: '{colors.credit}'
    padding: '7px 12px'
  statut-ecart:
    textColor: '{colors.ecart}'
    padding: '7px 12px'
---

# Design System: ClairSolde V2

## Overview

**Creative North Star: "Le registre"**

ClairSolde se présente comme un grand livre bien tenu : papier légèrement grisé, feuilles blanches posées dessus, encre presque noire, un seul vert profond pour ce qui est validé. La page parle la langue du comptable. Les titres et les montants sont composés dans une serif de lecture à contraste modéré, l'interface et le texte courant dans une sans-serif ouverte : tout doit se lire sans effort sur le papier crème. Le signe distinctif est le double filet comptable, qui souligne un total vérifié.

La densité est celle d'un document de travail, pas d'une brochure : tableaux réels, montants alignés à droite, chiffres tabulaires, filets fins plutôt que cartes. Le mouvement suit le geste du comptable et accompagne le défilement dans les deux sens : un bloc se pose quand il entre par le bas de l'écran et se recouvre quand on remonte. Il emprunte au registre plutôt qu'au catalogue des effets : les lignes des tableaux s'inscrivent l'une après l'autre, les filets se tirent à la règle, les coches se tracent, les montants défilent jusqu'à leur valeur.

Rejets confirmés par la direction : dégradés violet-bleu, verre dépoli, cartes arrondies partout, icônes génériques, animations gadgets.

**Key Characteristics:**

- Papier `#F4F4EF`, feuilles blanches, encre `#101712`, vert registre `#0D3A2B`.
- Newsreader (titres, montants) avec Public Sans (texte, interface), auto-hébergées.
- Angles droits partout ; filets de 1 à 1,5 px ; le double filet marque le vérifié.
- Couleurs sémantiques comptables : crédit vert, écart rouge, attention ambre.

## Colors

Une palette d'encre et de papier, tenue par un seul vert profond.

### Primary

- **Vert registre** (#0D3A2B) : boutons principaux, bandeau de l'atelier, montant final de l'équation, double filet.
- **Vert registre foncé** (#0A2E22) : survol des boutons principaux.

### Secondary

- **Menthe** (#8CD6AF) : coche de l'emblème, focus et accents sur fond vert uniquement.

### Neutral

- **Papier** (#F4F4EF) : fond de page.
- **Feuille** (#FFFFFF) : surfaces posées (zone de dépôt, feuilles de résultat, registre de démonstration).
- **Encre** (#101712) : texte principal, filets forts.
- **Encre seconde** (#3E4741) : texte secondaire, opérateurs de l'équation, libellés.
- **Encre tierce** (#575F58) : mentions fines (« exemple fictif »).
- **Filet** (#D3D8CF) : séparateurs de lignes.
- **Nuit** (#08251B) : pied de page.
- **Vert pâle** (#EAF1EC) et **vert lichen** (#ADD3BD) : texte principal et secondaire sur fond vert, teintés de la couleur du fond plutôt que gris.
- **Sélection** (#CBE6D7), **pointillé** (#AEB9AF), **survol de feuille** (#F6FAF7) : sélection de texte, cadre de la zone de dépôt, survol de la zone de dépôt.

### Sémantique comptable

- **Crédit** (#11704A, fond #E9F3ED) : montants au crédit, statut « Soldes concordants », formule recommandée.
- **Écart** (#B3261E, fond #FBEAE7) : statut « Écart détecté », chiffre 404.
- **Attention** (#8A5300, fond #FBF0DC) : contrôle impossible, alertes de lecture.

**The Tinted Text Rule.** Sur un fond coloré, le texte secondaire prend la teinte du fond (vert lichen sur vert registre), jamais un gris neutre.

**The One Green Rule.** Le vert registre est la seule couleur d'action. Le crédit, l'écart et l'attention ne servent qu'à dire l'état d'un montant, jamais à décorer.

## Typography

**Display Font:** Newsreader variable (wght 200–800), repli « Repli Serif » (Times New Roman ajustée à 107,7 %)
**Body Font:** Public Sans variable (wght 100–900), repli « Repli Sans » (Arial ajustée à 102,9 %)

Les deux replis métriques limitent le décalage de mise en page pendant le chargement des polices ; ce ne sont pas des voix typographiques.

**Character:** Une serif de lecture, sobre et solide, face à une sans-serif d'interface claire. La première porte le registre « maison de conseil », la seconde la précision de l'outil. Choix fait pour la lisibilité : la Didone de la première version perdait ses déliés aux tailles moyennes sur fond crème.

### Hierarchy

- **Display** (500, clamp(2.6rem, 5.1vw, 4.9rem), 1.02) : H1 de l'accueil ; titres de pages en clamp(2.4rem, 5vw, 4.4rem).
- **Headline** (500, clamp(2rem, 3.6vw, 3.25rem), 1.06) : H2 de section.
- **Figure** (500, clamp(2.2rem, 4.5vw, 4.35rem), 1, chiffres alignés et tabulaires) : montants de l'équation et des tarifs.
- **Body** (400, 17px, 1.6) : texte courant, 58 à 66 caractères par ligne.
- **Intro** (400, 19px, 1.55) : chapeaux.
- **Label** (600, 12px, 0.06em, capitales) : en-têtes de colonnes des tableaux ; 13 px dans le pied de page.
- **Échelle d'interface** : 20 (chapeau du guide), 19 (chapeaux), 18 (texte du guide, 60 caractères de mesure), 17 (texte courant), 16, 15 et 14,5 px. Aucune autre taille de texte courant.

**The Readable Ink Rule.** Le texte courant est en encre (#101712) ; l'encre seconde (#3E4741, 8,7:1 sur papier) sert au texte d'accompagnement, l'encre tierce (#575F58) aux seules mentions. Aucun texte en dessous de 14,5 px, hors étiquettes en capitales (12 à 13 px, graisse 600).

**The Non-Breaking Rule.** Les séparateurs de milliers sont des espaces insécables U+00A0 (la fonte n'a pas U+202F) ; le signe moins est U+2212.

## Layout

Cadre de 1312 px centré, marge latérale clamp(20px, 5vw, 64px), grille de 12 colonnes à 24 px de gouttière. Les sections respirent de clamp(80px, 11vw, 144px). L'en-tête est collant (72 px, 64 px sous 980 px). Points de rupture : 1100, 980 (menu plein écran), 760 (tableaux recomposés en lignes empilées, équation en colonne d'addition), 380.

**The Column Addition Rule.** Sur mobile, l'équation devient une addition posée : opérateurs dans une colonne de 36 px, montants alignés à droite, filet au-dessus du solde final.

## Elevation & Depth

Le système est plat. Seules les feuilles posées sur le papier ou le vert portent une ombre longue et basse, comme une page sur un bureau.

### Shadow Vocabulary

- **Feuille posée** (`box-shadow: 0 1px 0 rgba(0,0,0,.22), 0 26px 50px -30px rgba(0,0,0,.65)`) : zone de dépôt, feuilles de résultat, superposition de largage.

**The Sheet Rule.** Une ombre signifie « document que vous pouvez manipuler ». Rien d'autre n'en porte.

## Shapes

Angles droits sur tous les éléments (0 px). Les filets structurent : 1,5 px d'encre pour ouvrir un tableau ou une section, 1 px de filet clair entre les lignes. Le double filet (deux traits de 1,5 px espacés de 3 px) souligne un total vérifié et ouvre le pied de page.

## Components

### Buttons

- **Shape:** angles droits (0 px), hauteur 48 px, 56 px en grand.
- **Primary:** fond vert registre, texte blanc 500, flèche SVG qui glisse de 3 px au survol.
- **Hover / Focus:** fond vert foncé ; pression scale(.98) ; contour de focus 2 px vert registre décalé de 3 px (menthe sur fond vert).
- **Clair / Secondaire:** fond papier sur vert ; contour encre transparent sur papier.
- **Lien:** souligné 1 px, devient double au survol.

### Feuilles de résultat

- **Background:** blanc, ombre « feuille posée ».
- **Contenu:** nom du fichier en serif, statut encadré (crédit, écart ou attention), rapprochement en liste de définitions, aperçu en registre, boutons d'export.

### Navigation

- **Style:** liens Public Sans 16 px 500 encre seconde ; page courante soulignée en double filet.
- **Mobile:** bouton « Menu » encadré dont les deux traits deviennent une croix ; menu plein écran, liens en serif.

### L'équation (signature)

Solde initial + crédits − débits = solde final, en grands chiffres serif, le solde final en vert registre souligné d'un double filet, puis la ligne « Concordant au centime, écart de 0,00 € ».

## Motion

**The Ledger Motion Rule.** Chaque mouvement reprend un geste du registre ; aucun effet générique (parallaxe, rebond, survol qui soulève une carte).

- **Apparitions réversibles** (`data-reveal`) : un bloc se pose (opacité, 18 px de montée, .8 s) quand son haut franchit 92 % de la hauteur de l'écran, et se recouvre (.3 s, sans décalage) quand on remonte et qu'il repasse sous cette ligne. Un bloc déjà dépassé reste posé.
- **Variantes** : `liste` (les éléments arrivent l'un après l'autre, 70 ms d'écart, plafonné à 8), `registre` (les lignes d'un tableau s'inscrivent, 80 ms d'écart), `filet` (le double filet du pied se tire de gauche à droite). Les filets de tête des formules et de la FAQ se tirent aussi ; les coches se tracent après leur ligne.
- **Équation** : au chargement, les montants défilent et le double filet se trace ; si l'on revient sur l'équation après l'avoir quittée, le calcul se refait (plus court).
- **Démonstration** : décocher une opération fait glisser les totaux vers leur nouvelle valeur (380 ms) ; le verdict change dans un bref fondu flouté (260 ms) ; sa hauteur est réservée, la page ne saute pas.
- **Lecture** : sur les pages de texte, un filet vert sous l'en-tête suit la progression (navigateurs compatibles avec `animation-timeline`).
- **Boucles** : aucune ne tourne hors de l'écran (le voyant réseau ne pulse que visible).
- **Mouvement réduit** : tout est posé d'emblée, les montants sont affichés sans décompte, les changements d'état restent immédiats et lisibles.

## Do's and Don'ts

### Do:

- **Do** aligner tous les montants à droite en chiffres tabulaires (`font-variant-numeric: lining-nums tabular-nums`).
- **Do** réserver le double filet aux totaux vérifiés et à l'ouverture du pied de page.
- **Do** utiliser l'easing `cubic-bezier(.23, 1, .32, 1)` pour les entrées, et couper tout mouvement sous `prefers-reduced-motion`.
- **Do** marquer toute donnée de démonstration comme fictive.

### Don't:

- **Don't** arrondir les angles ni empiler des cartes.
- **Don't** utiliser de dégradé, de verre dépoli ou d'ombre portée dure.
- **Don't** employer le rouge écart ou le vert crédit comme couleur de décor.
- **Don't** placer de surtitre au-dessus d'un titre.
