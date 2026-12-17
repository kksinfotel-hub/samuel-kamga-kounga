---
titre: 'Traitement et visualisation de données — 564 009 permis bruts'
titre_accent: '564 009 permis bruts'
categorie: 'ETL · Nettoyage · Tableau de bord'
annee: '2025'
ordre: 1
probleme: Le registre des permis de construction de Montréal compte 564 009 lignes, 16 colonnes et 9 024 144 valeurs — dont 9 297 dates sentinelles qui gonflent artificiellement les comptes.
resultat: '<b>553 897 lignes</b> retenues après un nettoyage documenté : <b>1,8 %</b> du corpus écarté, mais <b>787 permis historiques</b> préservés et un tableau de bord à <b>quatre vues</b>.'
impact: 'Chaque ligne écartée a une raison nommée ; les chiffres sont recalculés, jamais saisis à la main.'
tags:
  - Python
  - pandas
  - ECharts
  - Données ouvertes
role: Profilage, nettoyage et tableau de bord
visuel: donnees
images:
  - src: images/projets/traitement-donnees/02-tableau-de-bord.jpg
    alt: 'Le tableau de bord en quatre vues sur les permis de construction'
    legende: 'Le tableau de bord : quatre vues sur le temps, le délai, l’espace et la distance.'
    barre: 03 — le tableau de bord
---

## Le contexte

La Ville de Montréal publie ses permis de construction en données ouvertes. Le registre brut représente **564 009 lignes**, **16 colonnes** et **9 024 144 valeurs**.

Ce volume cache des pièges qui rendent tout comptage faux si on les ignore : **72 737 cellules vides**, **28 identifiants dupliqués**, et **9 297 dates sentinelles** au `1900-01-01`.

## La contrainte

- **Ne pas confondre volume et qualité** : un fichier de 564 000 lignes peut être inexploitable.
- **Profiler avant de corriger** : nommer chaque défaut, le mesurer, puis décider.
- **Préserver l’histoire** : 37 ans d'archives, dont des permis authentiques émis entre 1983 et 1989, hors de la fenêtre d'analyse.
- **Une seule question d’analyse** : construit-on encore du neuf à Montréal, où, et le délai d'obtention d'un permis est-il le même partout ?

## La démarche

J'ai d'abord audité le fichier pour mesurer ses défauts, puis défini un pipeline de préparation reproductible et documenté. Les décisions de nettoyage sont séparées, nommées et vérifiables ; les limites du jeu de données sont assumées.

Le résultat a été livré sous forme de **tableau de bord à quatre vues**, pensé pour répondre à la question posée sans jargon.

## Ce que le tableau de bord montre

- **Années** — les permis ont été multipliés par **2,5** depuis 1990 (8 140 → **20 749**). Mais le neuf recule : **1 228 permis de construction** en 2025 contre 1 291 en 1990.
- **Délais** — délai médian de **17 jours**, de **5,5 jours à Verdun** à **38,5 jours à Outremont**.
- **Distance** — distance médiane au centre-ville de **11,2 km** en 2025, contre 8,2 km en 2015 : le neuf s'éloigne.
- **Géographie** — **98,0 %** des permis 2015–2025 sont géolocalisés, soit **29 264 points** affichés sur 243 650.

Trois constats en découlent : les constructions ne représentent que **5,9 %** des permis ; **Verdun** concentre **20 654 constructions**, 28,7 % du total ; et **31,7 %** des constructions de 2025 se jouent à plus de 10 km du centre.

## Le résultat

- **553 897 permis** nettoyés et analysés sur **37 ans**.
- **99,19 % de complétude** après traitement.
- **0 saisie manuelle** : chaque chiffre affiché est recalculé.
- **Un pipeline documenté et vérifiable**.

## Ce qui a demandé le plus d’attention

La tension entre nettoyage et préservation : une règle trop large efface des chantiers réels. Les limites du jeu de données sont documentées et assumées.
