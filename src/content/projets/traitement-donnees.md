---
titre: 'Traitement et visualisation de données — 564 009 permis bruts'
categorie: 'ETL · Nettoyage · Tableau de bord'
annee: '2025'
ordre: 1
probleme: Le registre des permis de construction de Montréal compte 564 009 lignes, 16 colonnes et 9 024 144 valeurs — dont 9 297 dates sentinelles qui gonflent artificiellement les comptes.
resultat: '<b>553 897 lignes</b> retenues après <b>huit règles</b> de nettoyage : <b>1,8 %</b> du corpus écarté, mais <b>787 permis historiques</b> préservés et un tableau de bord à <b>quatre vues</b>.'
impact: 'Chaque ligne écartée a une raison nommée : les chiffres se recalculent à chaque build, aucun n’est saisi à la main.'
tags:
  - Python
  - pandas
  - ECharts
  - Tabalyst
  - Node.js
  - Données ouvertes
role: Profiling, huit règles de nettoyage et tableau de bord à quatre vues
visuel: donnees
images:
  - src: images/projets/traitement-donnees/01-pretraitement.jpg
    alt: 'Le prétraitement : ce qui a été vérifié, l’intervention significative et les huit règles de préparation'
    legende: 'Le prétraitement — 72 737 cellules vides, 28 doublons, 9 297 dates sentinelles : mesurés, nommés, puis traités un par un.'
    barre: 02 — le prétraitement
  - src: images/projets/traitement-donnees/02-tableau-de-bord.jpg
    alt: 'L’analyse et le tableau de bord : quatre vues — années, distance, géographie, délais — sur 553 897 permis'
    legende: 'Le tableau de bord en quatre vues : le temps, le délai, l’espace, la distance. Séries complètes, jamais d’échantillon.'
    barre: 03 — l’analyse et le tableau de bord
---

## Le contexte

La Ville de Montréal publie ses permis de construction en données ouvertes. Le registre brut représente **564 009 lignes**, **16 colonnes** et **9 024 144 valeurs** — neuf fois le minimum exigé pour l'exercice.

Ce volume cache des pièges qui rendent tout comptage faux si on les ignore : **72 737 cellules vides**, **28 identifiants dupliqués**, et surtout **9 297 dates sentinelles** au `1900-01-01`, cette valeur bidon qui gonfle les séries historiques sans jamais correspondre à un permis.

## La contrainte

- **Ne pas confondre volume et qualité** : un fichier de 564 000 lignes peut être inexploitable.
- **Profiler avant de corriger** : nommer chaque défaut, le mesurer, puis décider.
- **Préserver l’histoire** : 37 ans d'archives, dont des permis authentiques émis entre 1983 et 1989, hors de la fenêtre d'analyse.
- **Une seule question d’analyse** pour tout le travail : construit-on encore du neuf à Montréal, où, et le délai d'obtention d'un permis est-il le même partout ?

## L’approche

J'ai profiler le fichier avec **Tabalyst** avant d'écrire une seule règle. La vérification a produit un inventaire chiffré : format lu (564 009 × 16), cellules vides (72 737, soit 99,19 % de complétude), doublons d'`id_permis` (28), dates sentinelles (9 297), permis hors fenêtre (787), coordonnées manquantes (18 078) et bâtiments classés « Autre » (2 128).

Puis **huit règles de préparation**, chacune avec son effet mesuré :

- **Typage** : 2 dates, 2 flottants, 1 entier — aucune ligne perdue.
- **Texte** : espaces superflus retirés sur 6 colonnes.
- **nature_travaux** : 1 965 coupures de mots recollées.
- **Arrondissements** : 42 libellés ramenés à 19 arrondissements réels.
- **Types de permis** : codes TR/CA/CO/DE regroupés en 4 familles lisibles.
- **Variables dérivées** : année, mois, délai en jours, drapeau au-delà de 730 jours.

Le résultat se lit en une ligne : **553 897 lignes** conservées, soit **−9 297** dates sentinelles, **−787** permis hors périmètre et **−28** doublons.

## L’intervention significative

La règle la plus utile n'était pas la plus stricte, c'était la plus juste. Le filtre évident — `date_debut < 1990-01-01` — emportait deux natures de lignes à la fois : les dates bidon **et** 787 permis bien réels, émis entre 1983 et 1989.

Deux règles de deux raisons : la sentinelle se traite par sa **valeur**, le périmètre par sa **borne**. Les deux exclusions restent séparées et nommées, au lieu d'être confondues dans un même compteur.

## Ce que le tableau de bord montre

Les quatre vues répondent à la question posée, et à rien d'autre :

- **Années** — les permis ont été multipliés par **2,5** depuis 1990 (8 140 → **20 749**). Mais le neuf recule : **1 228 permis de construction** en 2025 contre 1 291 en 1990.
- **Délais** — délai médian de **17 jours**, de **5,5 jours à Verdun** à **38,5 jours à Outremont**. L'écart est réel, mais borné.
- **Distance** — distance médiane au centre-ville de **11,2 km** en 2025, contre 8,2 km en 2015 : le neuf s'éloigne.
- **Géographie** — **98,0 %** des permis 2015–2025 sont géolocalisés, soit **29 264 points** affichés sur 243 650.

Trois constats en découlent : les constructions ne représentent que **5,9 %** des permis — la ville autorise surtout de la rénovation ; **Verdun** concentre **20 654 constructions**, 28,7 % du total ; et **31,7 %** des constructions de 2025 se jouent à plus de 10 km du centre.

## Le résultat

- **553 897 permis** nettoyés et analysés sur **37 ans**.
- **99,19 % de complétude** après traitement, défauts bornés.
- **0 saisie manuelle** : chaque chiffre affiché est recalculé par `build_atelier_data.py`.
- **Huit règles traçables**, chacune avec son décompte d'exclusions.

## Ce qui a demandé le plus d’attention

La tension entre nettoyage et préservation. Une règle trop large efface des chantiers réels — et un chantier manquant ne se voit pas : personne ne s'aperçoit qu'il aurait dû être dans la liste.

C'est pour cela que les limites restent affichées plutôt que masquées : **18 078 coordonnées manquantes** signalées, **1 903 délais au-delà de 730 jours** ramenés à la borne, un champ `nature_travaux` tronqué en fin de ligne et **2 128 bâtiments** classés « Autre » assumés comme tels.
