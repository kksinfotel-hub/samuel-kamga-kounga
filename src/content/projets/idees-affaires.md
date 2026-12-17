---
titre: 'Savoir trouver des idées d’affaires — de la donnée publique au site chantierradar.ca'
titre_accent: 'de la donnée publique au site chantierradar.ca'
categorie: 'Idées d’affaires · SaaS · Mise en marché'
annee: '2025'
ordre: 2
probleme: 'Comment choisir, parmi vingt jeux de données publiques, celui qui débouche sur un client qui paie — plutôt que sur une jolie carte que personne n’achète.'
resultat: '<b>20 repérés. 7 comparés. 1 retenu.</b> Le site <b>chantierradar.ca</b> livre chaque lundi <b>10 chantiers prioritaires</b> à des entrepreneurs, pour <b>99 $/mois</b>.'
impact: 'Un entrepreneur économise 2 à 3 heures de veille par semaine, et n’a plus à fouiller un fichier de 564 000 lignes.'
tags:
  - Idées d’affaires
  - SaaS
  - Proposition de valeur
  - Données ouvertes
  - Québec
role: Choix du jeu de données, offre commerciale et mise en marché
lien: https://chantierradar.ca
visuel: carte
images:
  - src: images/projets/idees-affaires/01-chantierradar.jpg
    alt: 'Page d’accueil de chantierradar.ca avec un extrait du livrable hebdomadaire'
    legende: 'Le site public : chaque lundi, une liste courte de chantiers de toiture, avec fiche de visite et export CSV.'
    barre: chantierradar.ca
---

## Le contexte

Une idée d'affaires ne naît pas d'une donnée : elle naît d'un problème qu'on peut nommer et de quelqu'un qui accepte de payer pour le voir réglé. Les données ouvertes de Montréal en offrent vingt occasions apparentes — encore faut-il choisir la bonne.

Le piège est connu : on tombe amoureux d'un jeu de données intéressant, on construit un tableau de bord, et personne ne s'en sert. J'ai donc traité le choix de la donnée comme une décision d'affaires, pas comme une découverte technique.

## Repérer — 20 jeux, 5 requêtes

J'ai balayé le catalogue municipal avec cinq requêtes : **permis**, **foncier**, **logement**, **emploi** et **311**. Vingt jeux ont été repérés.

Treize ont été écartés d'office, pour trois raisons seulement : hors sujet, données agrégées, ou moins de 100 000 lignes — donc trop peu de matière pour bâtir un produit.

## Comparer — 7 jeux, 4 critères

Les sept jeux restants ont été comparés sur quatre critères, notés satisfait / partiel / insuffisant :

| Jeu de données | Volume | Temps | Variables | Lignes |
| --- | --- | --- | --- | --- |
| Requêtes 311 | ✓ | – | ~ | ✓ |
| Évaluation foncière | ✓ | – | ✓ | ✓ |
| Taxes municipales | ✓ | ~ | – | ✓ |
| Potentiel photovoltaïque | ✓ | – | ~ | ✓ |
| Offres d'emploi | – | ✓ | – | ✓ |
| Statistiques sur les permis | – | ✓ | ✓ | – |
| Mesure des délais | – | ✓ | ✓ | – |

Le critère qui a éliminé le plus de candidats n'est pas le volume : c'est **le temps**. Un jeu sans dimension temporelle solide ne permet pas de promesse récurrente — donc pas d'abonnement.

## Retenir — un seul

Le registre des permis de construction gagne sur les quatre axes : **564 009 lignes** et **16 champs**, **9 024 144 valeurs** (neuf fois le minimum), **37 ans** d'historique continu (1990 → 2026), et un grain **1:1** — une ligne, un permis, aucun agrégat.

La distinction compte : avec des données agrégées, on vend une tendance ; avec une ligne par permis, on peut désigner **un chantier précis à aller visiter**. C'est ce qui rend la promesse vérifiable.

## Ce que la donnée ne dit pas

Le registre dit l'**autorisation**, pas la **réalisation**. Ni coût, ni surface, ni date de fin de chantier. Assumer cette limite dès le départ a orienté tout le produit : on ne vend pas un suivi de chantier, on vend **une piste à qualifier**. Ce qui est honnête — et défendable face à un client.

## Le site

**chantierradar.ca** est la mise en marché de ce choix : chaque lundi, une liste courte de **10 chantiers prioritaires**, avec fiche de visite et export CSV, pour les couvreurs et entrepreneurs généraux de la région montréalaise.

L'offre pilote est à **99 $/mois**. Le site est public, la démonstration est immédiate, et le livrable est récurrent — trois conditions pour qu'un abonnement tienne.

## Ce que ça change

La veille passe d'un fichier de 564 000 lignes et de deux à trois heures de fouille hebdomadaire à une liste de dix chantiers, livrée le lundi matin.

Le travail de l'entrepreneur n'est plus de chercher la donnée : il est d'aller voir le chantier. C'est là que le produit justifie son prix — dans le déplacement qu'il déclenche, pas dans l'analyse qu'il contient.
