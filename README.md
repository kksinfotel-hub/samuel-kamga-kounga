# Portfolio — Samuel Kamga Kounga

Site personnel de **Samuel Kamga Kounga**, consultant en intelligence artificielle à Québec.
Construit avec [Astro](https://astro.build), publié sur GitHub Pages.

Direction **A — « Bleu technique »** : fonds clairs, bleu d’action `#2457F5`, accent
graphique `#0F8F8E`, typographie système et chiffres en monospace. Aucune requête vers un
service externe, le site fonctionne hors ligne. Le détail du choix de design est dans
`design/portfolio/README.md`.

---

## Démarrer en local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # génère dist/
npm run preview    # sert dist/ en local
```

Node.js 22 ou plus récent est recommandé.

---

## Structure

```
src/
├── components/        Header, Footer, carte projet, visuel SVG
├── content/projets/   Les études de cas, un fichier Markdown chacune
├── content.config.ts  Schéma du frontmatter des projets
├── layouts/Base.astro Gabarit HTML, métadonnées, polices, animations
├── lib/url.ts         Construction d'URL compatible `base`
├── pages/
│   ├── index.astro    Page d'accueil
│   └── projets/[slug].astro  Page générée par étude de cas
└── styles/
    ├── tokens.css     Variables du design system (couleurs, typo, espaces, ombres)
    ├── fonts.css      Anciennes déclarations @font-face (thème sombre, plus importées)
    └── global.css     Tout le style du site
public/
├── favicon.svg, favicon-16/32/48/64.png, favicon.ico
├── apple-touch-icon.png
├── images/emblem-kks.png   Emblème KKS utilisé dans l'en-tête
├── og.png             Aperçu social 1200 × 630
└── cv.pdf             ← à déposer (voir plus bas)
design/portfolio/      Direction retenue (home.html, tokens.css) et brouillons B/C
design/social/         Source de l'aperçu social et de son emblème
maquette/, maquette-2/  Anciennes maquettes HTML (hors build, non publiées)
```

---

## Ajouter une étude de cas

Créer un fichier dans `src/content/projets/`, par exemple `mon-projet.md` :

```yaml
---
titre: Le titre du projet
categorie: Vision par ordinateur
annee: '2026'
ordre: 4
probleme: Une phrase qui décrit le problème d'affaires.
resultat: 'Le résultat chiffré, avec des <b>mots en évidence</b>.'
impact: La conséquence concrète pour le client.
tags:
  - PyTorch
  - FastAPI
role: Ce que vous avez fait
visuel: donnees
images:
  - src: images/projets/mon-projet/01-ecran-principal.jpg
    alt: Description précise de ce que montre la capture
    legende: 'Légende affichée sous la capture, en monospace.'
    barre: monapp.ca
  - src: images/projets/mon-projet/02-tableau-de-bord.jpg
    alt: Seconde capture
    legende: 'Insérée au fil du texte.'
videos:
  - src: videos/mon-film.mp4
    poster: images/projets/mon-projet/poster.jpg
    titre: Mon film
    duree: 85 s
    format: paysage
    legende: 'Film rendu par le studio.'
galerie:
  - src: images/projets/mon-projet/03-style.jpg
    alt: Un autre style du studio
    legende: 'Affiché dans le bloc galerie.'
---

## Le contexte
...

## L'approche
...

## Le résultat
...

## Ce qui n'a pas marché
...
```

La carte se place automatiquement selon `ordre`, et la page `/projets/<nom-du-fichier>/`
est générée au build.

Le champ `visuel` choisit le motif de la carte : `carte`, `documents`, `donnees` ou `video`.

### Où déposer les images

Dans **`public/images/projets/<nom-du-projet>/`** — par exemple
`public/images/projets/tourage/01-accueil.jpg`.

- Le chemin dans le frontmatter est **relatif à `public/`** : `images/projets/tourage/01-accueil.jpg`.
- La **première** image du tableau s'affiche sous l'encart d'impact.
- Les **suivantes** sont insérées après la première section ; `galerie:` regroupe des visuels
  dans un même bloc en deux colonnes.
- Format conseillé : JPG, largeur 1600 px, qualité 82 (≈ 120–160 Ko par capture).
- `barre` est facultatif : c'est le libellé de la barre de fenêtre. Par défaut, le nom du fichier.
- La première image sert de couverture sur la carte de la page d'accueil ; les motifs SVG restent
  un repli pour un projet sans image.

### Où déposer les vidéos

Dans **`public/videos/`**, puis déclarer les films dans le frontmatter :

- `videos:` affiche plusieurs lecteurs côte à côte (un paysage 16:9 et un portrait 9:16, par
  exemple) ; `video:` reste disponible pour un lecteur unique.
- Chaque entrée accepte `src`, `poster`, `titre`, `duree`, `legende` et `format`
  (`paysage` ou `portrait`).
- Prévoir un poster JPG par film et garder chaque MP4 sous 10 Mo : GitHub Pages plafonne
  un fichier à 100 Mo.

### Transformer une page en page de vente

Ajouter `vente: true` dans le frontmatter remplace la mise en page d'étude de cas par une page
de vente : titre, `accroche`, points clés, exemples (vidéos et galerie), corps Markdown, puis
appel à l'action. `cta` personnalise le libellé du lien de la carte sur l'accueil.

---

## Publier sur GitHub Pages

1. Créer un dépôt sur GitHub et pousser ce projet sur la branche `main`.
2. Dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
3. C'est tout. Le workflow `.github/workflows/deploy.yml` construit et publie à chaque push.

L'URL dépend du nom du dépôt :

| Nom du dépôt | URL du site |
| --- | --- |
| `kksinfotel-hub.github.io` | `https://kksinfotel-hub.github.io/` |
| `portfolio` | `https://kksinfotel-hub.github.io/portfolio/` |

Le chemin de base est détecté automatiquement par `astro.config.mjs` à partir de
`GITHUB_REPOSITORY`. Pour forcer une valeur en local : `BASE_PATH=/portfolio/ npm run build`.

Un domaine personnalisé s'ajoute dans **Settings → Pages → Custom domain**, sans changer le code.

---

## À remplacer avant publication

Points à compléter avant publication :

- [ ] **Le portrait** : `public/images/portrait.jpg` (carré, 485 × 485). Remplacer par la photo de votre choix.
- [x] **Le courriel** : `kksinfotel@gmail.com`, centralisé dans `src/lib/site.ts`.
- [x] **Le lien LinkedIn** : `https://www.linkedin.com/in/samuel-kamga-kounga/`, dans `src/lib/site.ts`.
- [ ] **Le CV — à faire plus tard** : concevoir un CV au format canadien (2 pages maximum, sans photo
      ni date de naissance, avec profil, expériences orientées résultats, compétences, formation et
      langues), puis déposer le PDF sous `public/cv.pdf`. Les liens CV des pages sont conditionnels :
      ils apparaîtront automatiquement dès que le fichier existera (aucun lien mort en attendant).
- [x] **La vidéo du projet** : les films sont dans `public/videos/` et déclarés dans `videos:`
      de `src/content/projets/chaine-video-ia.md`.
- [ ] **Les dates du parcours**, à ajuster si besoin.
- [ ] **Les visuels des cartes** : la première image de chaque étude sert de couverture ; les motifs
      SVG de `src/components/ProjectVisual.astro` restent un repli pour les projets sans image.

---

## Notes techniques

- **Typographie système** : la direction A utilise les polices système (sans et monospace),
  donc aucune police à télécharger. Les anciennes polices auto-hébergées restent dans
  `src/assets/fonts/` pour référence.
- **Aperçu social** : `public/og.png` (1200 × 630), généré depuis `design/social/og.html`.
  Le rééditer dans `design/social/og.html` puis relancer Chrome headless sur
  `--window-size=1200,630 --screenshot=public/og.png`.
- **Emblème** : `public/images/emblem-kks.png` est affiché dans l'en-tête et dans
  `design/social/og.html`. Le favicon utilise la version simplifiée `favicon.svg`
  (plus lisible en onglet), avec des replis PNG et ICO.
- **Coordonnées publiques** : le courriel, LinkedIn et GitHub sont centralisés dans
  `src/lib/site.ts`, utilisé par la page d'accueil, l'en-tête, le pied de page et le JSON-LD.
- **Métadonnées** : Open Graph/Twitter avec `og:url` et `og:image` absolus, JSON-LD `Person`,
  `robots.txt` et `sitemap.xml` générés au build.
- **Zéro JavaScript de framework** : seul un `IntersectionObserver` gère les apparitions
  au défilement, désactivé si l'utilisateur préfère réduire les animations.
- **Accessibilité** : hiérarchie de titres respectée, contrastes vérifiés sur fond clair,
  anneau de focus visible sur les liens et boutons.
