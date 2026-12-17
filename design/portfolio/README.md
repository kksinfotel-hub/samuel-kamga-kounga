# Design retenu — portfolio de Samuel Kamga Kounga

**Direction A — Bleu technique** retenue le 2026-12-17. Les tokens sont dans
[`tokens.css`](./tokens.css) et l'écran de référence est [home.html](./home.html).
Les deux autres directions sont conservées dans [drafts/](./drafts/).

L'implémentation complète est dans le site Astro : `src/styles/tokens.css` et
`src/styles/global.css`.

## Comparatif

| Direction | Fichier | Palette | Typographie | Idée directrice |
| --- | --- | --- | --- | --- |
| **A — Bleu technique** (retenue) | [home.html](./home.html) | fond `#F5F7FB` · surface `#FFFFFF` · texte `#0F172A` · secondaire `#55657D` · filet `#E2E8F0` · primaire `#2457F5` · accent `#0F8F8E` | sans système, chiffres en mono, très aligné | Dense et rassurant : preuves chiffrées, panneau de disponibilité, zéro fioriture. |
| **B — Grille suisse** (non retenue) | [drafts/home-b.html](./drafts/home-b.html) | fond `#FFFFFF` · surface `#F1F1F1` · texte `#0A0A0A` · secondaire `#545454` · filet `#0A0A0A` · primaire `#D9001B` · accent `#0A0A0A` | Helvetica Neue / Arial, 800, casse haute sur les micro-libellés | Blanc, noir, rouge : un seul bloc rouge massif, filets épais, aucun arrondi. Le plus marquant, le plus clivant. |
| **C — Minimal** (non retenue) | [drafts/home-c.html](./drafts/home-c.html) | fond `#FAFAF9` · surface `#FFFFFF` · texte `#18181B` · secondaire `#6B6B73` · filet `#E4E4E7` · primaire `#18181B` · accent `#2563EB` | sans système, 600, beaucoup d’espace | Beaucoup de blanc, le portrait, les études de cas en index ligné ; le bleu réservé aux liens et graphiques. |

## Ancienne direction (pour référence)

L'ancien thème sombre : fond `#07080B`, texte `#E7EAF0`, accent cyan `#38E1F2`,
Space Grotesk + JetBrains Mono. Il reste dans l'historique du dépôt, mais le site
utilise désormais la direction A.

## Vérifications faites

- `preview_page` + `check_design` dans Design Studio en 390 × 844 : aucune anomalie
  restante sur les trois maquettes (débordement, contraste, tailles de texte, zone sous
  la barre d’état).
- Captures de travail : conservées localement (dossier `captures/` ignoré par Git).
- Les textes et chiffres viennent du contenu réel du portfolio.

## État

La direction A est portée dans le site : header, hero, chiffres, projets, accompagnement,
parcours, contact, pages d’études de cas et responsive. La maquette `home.html` reste la
référence du premier écran ; les maquettes B et C restent dans `drafts/` sans être supprimées.

Pour voir le site complet dans Design Studio, ouvrir le serveur de développement
(`npm run dev`, http://127.0.0.1:4321/) depuis le workbench.
