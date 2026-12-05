---
titre: Chantier Radar — de 564 000 permis bruts à la prospection B2B
categorie: ETL · Données ouvertes · SaaS
annee: '2025'
ordre: 1
probleme: Les données ouvertes des permis de construction de Montréal comptent 564 009 lignes brutes, inexploitables par un entrepreneur.
resultat: '<b>553 897 permis</b> nettoyés sur <b>37 ans</b> (99,19 % de complétude), et <b>10 chantiers prioritaires</b> livrés chaque lundi.'
impact: 'Un entrepreneur économise 2 à 3 heures de veille par semaine, pour 99 $/mois.'
tags:
  - Python
  - pandas
  - ETL
  - ECharts
  - SaaS
  - Données ouvertes
role: Conception du pipeline ETL, du tableau de bord et du produit SaaS
lien: https://chantierradar.ca
images:
  - src: images/projets/chantier-radar/01-site.jpg
    alt: Page d’accueil de chantierradar.ca, avec un extrait du livrable hebdomadaire
    legende: 'Le site public : chaque lundi, une liste courte de chantiers de toiture.'
    barre: chantierradar.ca
  - src: images/projets/chantier-radar/02-tableau-de-bord.jpg
    alt: Tableau de bord analytique en quatre vues sur les permis de construction de Montréal
    legende: 'Le tableau de bord : des séries complètes, jamais d’échantillon, pour répondre à une seule question.'
    barre: tableau-de-bord — 4 vues
visuel: carte
---

## Le contexte

La Ville de Montréal publie ses permis de construction en données ouvertes. Le registre brut représente **564 009 lignes** et près de **9 millions de valeurs** : doublons, dates sentinelles (`1900-01-01`), champs vides, formats incohérents.

Un couvreur, un électricien ou un entrepreneur général ne peut pas exploiter ce fichier. La donnée existe, elle est publique — mais elle n’est pas utilisable pour décider quels chantiers aller chercher.

## La contrainte

- **Volume et qualité** : 564 009 lignes, dont une part importante de valeurs aberrantes ou manquantes.
- **Profondeur historique** : 37 ans d’archives, qu’il fallait préserver plutôt que nettoyer à la tronçonneuse.
- **Utilisateur final** : un entrepreneur sur un chantier, pas un analyste de données.
- **Récurrence** : la valeur vient de la livraison hebdomadaire, pas d’une analyse unique.

## L’approche

J’ai conçu un pipeline **ETL reproductible en cinq étapes** — extraction, validation, normalisation, enrichissement, publication — avec Node.js, Tabalyst, Python/pandas et ECharts.

Le nettoyage repose sur **huit règles strictes**, pensées pour éliminer le bruit sans effacer l’histoire :

- écartement de **10 112 lignes aberrantes**, soit 1,8 % du corpus ;
- **préservation de 787 permis historiques valides**, que des règles plus agressives auraient supprimés ;
- recalcul automatisé des champs dérivés, pour supprimer toute ressaisie manuelle.

L’analyse est ensuite devenue un **tableau de bord à quatre vues**, puis un produit SaaS : **chantierradar.ca** livre chaque lundi une liste qualifiée de **10 chantiers prioritaires**, avec fiche de visite et export CSV.

## Le résultat

- **553 897 permis** nettoyés et analysés sur **37 ans**.
- **99,19 % de complétude** après traitement.
- **0 saisie manuelle** : tous les champs utiles sont recalculés par le pipeline.
- Lancement d’une **offre commerciale pilote à 99 $/mois**.

## Ce qui a demandé le plus d’attention

La tension entre nettoyage et préservation. Les huit règles écartent 10 112 lignes, mais elles conservent 787 permis anciens que des filtres plus simples auraient fait disparaître. Un nettoyage trop ambitieux efface des chantiers réels — et un chantier manquant, c’est un client perdu sans que personne ne s’en aperçoive.

## Ce que ça change

La veille passe d’un fichier de 564 000 lignes et de deux à trois heures de fouille hebdomadaire à une liste de dix chantiers, livrée le lundi matin. Le travail n’est plus de chercher la donnée : il est d’aller voir le chantier.
