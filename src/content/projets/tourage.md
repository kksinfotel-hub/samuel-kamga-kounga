---
titre: Tourage — coût de revient et extraction de factures pour boulangeries
titre_accent: coût de revient et extraction de factures pour boulangeries
categorie: IA appliquée · SaaS
annee: '2025'
ordre: 2
probleme: Les boulangers fixent leurs prix sur tableur, sans le temps réel de fournil, les invendus ni les règles TPS/TVQ québécoises.
resultat: 'Un moteur de calcul au <b>cent près</b>, les règles fiscales québécoises automatisées et les <b>factures numérisées par IA</b>.'
impact: 'Un oubli de 0,05 $ sur 300 pièces par jour représente 450 $/mois récupérés.'
tags:
  - IA appliquée
  - SaaS
  - Automatisation
  - Modélisation financière
  - Workers AI
role: Conception et développement complet de la plateforme
lien: https://tourage.ca
images:
  - src: images/projets/tourage/01-accueil.jpg
    alt: Page d’accueil de tourage.ca avec le calculateur de marge en direct
    legende: 'Le calculateur en page d’accueil : quatre champs, une marge calculée au cent près.'
    barre: tourage.ca
visuel: documents
---

## Le contexte

Les artisans boulangers-pâtissiers du Québec fixent souvent leurs prix sur un tableur maison. Le calcul paraît simple : matière première, temps de travail, marge. En pratique, le tableur ignore trois facteurs qui décident de la rentabilité réelle.

Le **temps réel de fournil** — pétrissage, pousse, cuisson, nettoyage — n’est presque jamais intégré. Les **pertes et invendus** non plus. Et les **règles fiscales québécoises** varient selon le format de vente : un produit vendu à l’unité et le même produit vendu en paquet de six ne relèvent pas du même traitement TPS/TVQ.

Résultat : des marges faussées, parfois négatives sans que l’artisan le sache.

## La contrainte

- **Précision au cent** : sur des volumes de 300 pièces par jour, les arrondis s’accumulent.
- **Règles fiscales conditionnelles** : TPS, TVQ, CTI/RTI, et un traitement différent selon l’unité de vente.
- **Conformité documentaire** : étiquettes, allergènes, obligations de la Loi 25.
- **Souveraineté des données** : hébergement sécurisé au Canada.

## L’approche

J’ai conçu et développé l’ensemble de la plateforme **tourage.ca** :

1. **Moteur de calcul dynamique** des coûts de revient, au cent près, intégrant matières, main-d’œuvre, pertes et invendus.
2. **Gestion automatisée des règles fiscales** — TPS, TVQ, CTI/RTI — appliquées selon le format de vente déclaré.
3. **Génération de documents conformes** : étiquettes, déclarations d’allergènes, mentions Loi 25.
4. **Numérisation de factures par IA** (Cloudflare Workers AI), pour éviter la ressaisie des achats.
5. **Hébergement sécurisé au Canada**, pour répondre aux exigences de localisation des données.

## Le résultat

- **Un oubli de 0,05 $ sur 300 pièces par jour représente 450 $/mois récupérés** — la différence entre un prix « au feeling » et un prix calculé.
- **Installation en moins de 30 minutes**, sans accompagnement technique.
- Offre commercialisée à **59 $/mois**, avec un **essai gratuit de 14 jours sans carte**.

## Ce qui a demandé le plus d’attention

Le format de vente. Une même recette vendue à l’unité ou en paquet de six change la règle fiscale applicable, donc le prix de revient affiché. Le moteur devait résoudre ce cas sans que l’artisan ait à comprendre la mécanique fiscale — c’est précisément ce qu’il paye pour ne plus avoir à faire.

## Ce que ça change

L’artisan voit sa marge réelle, produit par produit, avec ses propres données de fournil. Le prix cesse d’être une intuition pour devenir une décision calculée, vérifiable et révisable quand la farine augmente.
