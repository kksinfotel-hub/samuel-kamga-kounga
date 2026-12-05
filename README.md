# Portfolio — Samuel Kamga Kounga

Site personnel de **Samuel Kamga Kounga**, consultant en intelligence artificielle à Québec.
Construit avec [Astro](https://astro.build), publié sur GitHub Pages.

Thème sombre, typographie Space Grotesk + JetBrains Mono, accent cyan. Les polices sont
auto-hébergées : aucune requête vers un service externe, le site fonctionne hors ligne.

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
    ├── fonts.css      Déclarations @font-face
    └── global.css     Tout le style du site
public/
├── favicon.svg
└── cv.pdf             ← à déposer (voir plus bas)
maquette/, maquette-2/  Archives des deux maquettes HTML (hors build, non publiées)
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
- Les **suivantes** sont insérées au fil du texte, après la première section.
- Format conseillé : JPG, largeur 1600 px, qualité 82 (≈ 120–160 Ko par capture).
- `barre` est facultatif : c'est le libellé de la barre de fenêtre. Par défaut, le nom du fichier.
- Les images n'apparaissent **pas** sur les cartes de la page d'accueil, qui gardent les motifs SVG.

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
- [ ] **Le courriel** `samuel.kamga@exemple.ca` dans `src/pages/index.astro` (variable `contactEmail`).
- [ ] **Le lien LinkedIn**, actuellement `#`, dans `src/pages/index.astro`.
- [ ] **Le CV** : déposer le PDF sous `public/cv.pdf` (les liens pointent déjà vers `/cv.pdf`).
- [ ] **Le lien du projet vidéo** : ajouter `lien: https://...` dans `src/content/projets/chaine-video-ia.md`.
- [ ] **Les dates du parcours**, à ajuster si besoin.
- [ ] **Les visuels des cartes** : motifs SVG abstraits dans `src/components/ProjectVisual.astro`
      (`carte`, `documents`, `donnees`, `video`), à remplacer par de vraies captures si vous en avez.

---

## Notes techniques

- **Aucune police distante** : les deux polices variables sont dans `src/assets/fonts/`
  (53 Ko au total) et référencées depuis `src/styles/fonts.css`.
- **Zéro JavaScript de framework** : seul un `IntersectionObserver` gère les apparitions
  au défilement, désactivé si l'utilisateur préfère réduire les animations.
- **Accessibilité** : hiérarchie de titres respectée, contrastes vérifiés sur fond sombre,
  liens focusables par défaut.
