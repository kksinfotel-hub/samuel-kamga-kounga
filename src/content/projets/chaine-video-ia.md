---
titre: Studio autonome de production vidéo en motion design par IA
titre_accent: motion design par IA
categorie: Pipeline IA · Motion design
annee: '2026'
ordre: 3
probleme: 'Produire des films de motion design cohérents, au rythme d’une publication, sans tournage ni équipe de montage — et avec une qualité audio mesurée, pas supposée.'
resultat: '<b>3 films</b> (7 min 59 s), <b>171 sous-titres</b>, <b>−14,1 LUFS</b> mesurés, <b>60/60 contrôles</b> verts — puis <b>4 grammaires visuelles</b> en horizontal et en vertical.'
impact: 'La vidéo cesse d’être un projet : c’est un rendu reproductible et contrôlé. On modifie le script ou le design system, on relance, on obtient une version cohérente.'
tags:
  - LLM
  - Design System
  - Remotion
  - SVG
  - FFmpeg
  - Automatisation
role: Conception du studio, des design systems et du pipeline de contrôle
visuel: video
images:
  - src: images/projets/chaine-video-ia/06-backrooms.jpg
    alt: 'Bannière du film « Backrooms — 15 milliards de vues » en DS V10 Or Noir : titre en capitales, grand motif et monogramme KKS'
    legende: 'Bannière du film « Backrooms — 15 milliards de vues » (DS V10 Or Noir) : un format long de 9 minutes.'
    barre: backrooms · 1920 × 1080
videos:
  - src: videos/un-jeton-a-la-fois.mp4
    poster: images/projets/chaine-video-ia/01-or-noir.jpg
    titre: Un jeton à la fois
    duree: 85 s
    format: paysage
    legende: 'DS V10 Or Noir, 16:9 — comment une IA prédit le mot suivant.'
  - src: videos/le-cache-explique.mp4
    poster: images/projets/chaine-video-ia/02-cache-vertical.jpg
    titre: Le cache expliqué avec un frigo
    duree: 74 s
    format: portrait
    legende: 'Tableau dense V7, vertical 9:16 — le cache expliqué avec un frigo.'
galerie:
  - src: images/projets/chaine-video-ia/03-tableau-dense.jpg
    alt: 'Planche du tableau dense V7 « Le certificat automatique » : papier quadrillé, titre en deux couleurs, icônes SVG et stylet'
    legende: 'V7 — tableau dense : 40 éléments sur la planche P01, stylet unique, format YouTube 1920 × 1080.'
    barre: le-certificat-automatique · V7
  - src: images/projets/chaine-video-ia/04-tableau-blanc.jpg
    alt: 'Planche du tableau blanc V6 « L’épargne qui pousse toute seule » : main dessinée, icônes et sous-titres'
    legende: 'V6 — tableau blanc : main CC0, objets SVG, sous-titres calibrés, mode voix seule.'
    barre: l-epargne-qui-pousse-toute-seule · V6
  - src: images/projets/chaine-video-ia/05-comparaison.jpg
    alt: 'Comparaison côte à côte du même film en DS V5 Éditorial et en DS V10 Or Noir'
    legende: 'Le même film, la même voix, la même musique : deux design systems, V1 à gauche, V2 à droite.'
    barre: comparaison-v1-v2
  - src: images/projets/chaine-video-ia/07-cache-vertical.jpg
    alt: 'Frame verticale de « Le cache expliqué avec un frigo » (V7) : « La réponse reste à portée »'
    legende: 'V7 — tableau dense en 9:16 : stylet unique, icônes SVG originales, grille de papier.'
    barre: le-cache-explique · 1080 × 1920
---

Trois films explicatifs, **6 à 8 minutes au total**, en **9 jours**, sans tournage et sans équipe de montage. Une production classique suppose un cadreur, un monteur et un ingénieur du son. Ici, il n’y avait personne — donc la production devait être un programme.

Ce programme est devenu un studio : un ensemble de pipelines qui écrivent, animent, doublent, mixent et contrôlent chaque film. Un plan n’est pas une image filmée, c’est une composition.

## Ce que le studio produit

**Trois films** pédagogiques — *Qui je suis*, *Comment je crée*, *L’eau potable* — **7 min 59 s** au total, **171 lignes de sous-titres**, **60/60 contrôles G6–G9 verts**. Puis une série de pilotes courts, dans quatre grammaires visuelles :

- **Or Noir** (DS V10) : grille sombre, grand titre, accent doré, données et schémas animés ;
- **Éditorial** (DS V5) : fond bleu nuit, titres en capitales, cartes et scores ;
- **Tableau blanc** (V6) : main dessinée, objets vectoriels, sous-titres calibrés, mode voix seule ;
- **Tableau dense** (V7) : papier quadrillé, stylet unique, icônes SVG originales, du vertical 9:16 au YouTube 16:9.

Le studio produit aussi ses **bannières de partage** — un titre, un grand motif, le monogramme KKS — et le dernier film, *Backrooms*, tient **9 minutes** sur **7 planches**, pour **42 étiquettes**.

## Le studio

Le studio tient dans une architecture en quatre briques.

- **Un contrat de marque.** Le DS V10 Or Noir fixe ce qui est permis : palette, typographie, grille, taille des titres, format des étiquettes. Un plan ne décide pas de son apparence : il hérite du système. Les contraventions — image générée, effet sonore, marque sur chaque plan — sont interdites par le contrat et contrôlées par les scripts.
- **Quatre pipelines, quatre grammaires.** Le pipeline V4 compose dans Remotion ; V5 produit l’éditorial et l’Or Noir ; V6 le tableau blanc ; V7 le tableau dense. Chacun part d’un brief et d’un script, et rend un film horizontal ou vertical, avec sa bannière.
- **Une usine.** Un assistant choisit le pipeline selon le besoin, pose les questions de cadrage et enregistre un `brief.json` ; un adaptateur transforme brief + script en spécification `film.json` ; l’enchaînement garde un journal et sait reprendre une production interrompue. L’usine est couverte par 16 tests.
- **Un contrôle mesuré.** Chaque film passe par une boucle critique : capture, mesure, note sur cinq axes, verdict. Un plan doit atteindre **8/10** ; au-delà de trois itérations, on garde la meilleure version et la limite s’écrit. Les défauts objectifs sont des portes G0 à G9, pas des opinions.

## Le contrôle, ou pourquoi ça tient

Le contrôle qualité est la partie la plus coûteuse — et la plus rentable. Sur huit minutes de vidéo, une erreur ne se voit pas à l’œil : un sous-titre décalé d’un dixième de seconde, un pic audio hors cible, une image figée. Alors le studio mesure tout ce qu’il livre :

- **Image** : les coupes franches sont mesurées sur le master, avec un seuil de zéro ; le mouvement est contrôlé plan par plan.
- **Son** : la voix fixe le temps (un plan = voix + 0,6 s) ; le mixage vise −14 LUFS ; mesuré à **−14,1 LUFS**, avec une crête vraie sous **−3,2 dBTP** ; le ducking sous la voix est mesuré entre **18 et 22 dB** ; aucun effet sonore. Un mix hors cible fait échouer le contrôle.
- **Marque** : le monogramme KKS n’apparaît que sur la carte finale, la bannière et l’avatar. Un script le vérifie.
- **Sous-titres** : découpés à 63 caractères au plus, leur alignement est vérifié par reconnaissance vocale (whisper.cpp).

Les trois films V9 passent **60/60 contrôles G6–G9**. Les pilotes V4 à V7 valident le reste de la chaîne ; la mesure du mouvement G7 y reste ouverte et je ne les compte pas comme livrés. C’est une limite assumée, pas un angle mort.

## Le résultat

- **3 films livrés**, **7 min 59 s**, **37 plans**, **171 lignes de sous-titres**.
- **−14,1 LUFS**, crête vraie **≤ −3,2 dBTP** : la cible de diffusion est tenue sur les trois masters.
- **60/60 contrôles G6–G9 verts**, **0 coupe franche**.
- **4 grammaires visuelles**, du 16:9 1280 × 720 au vertical 1080 × 1920, et jusqu’à 1440 × 2560.
- **Un film de 9 minutes** (*Backrooms*) et une dizaine de pilotes courts, de 67 à 90 s.
- Une usine couverte par **16 tests**, avec reprise et journal de production.

## Ce que ça change

Le studio déplace le coût : une vidéo n’est plus un projet qu’on recommence, c’est un rendu qu’on rejoue. On modifie le script ou le design system, on relance, on obtient une nouvelle version cohérente. Sur du contenu pédagogique qui doit être mis à jour régulièrement, la différence n’est pas cosmétique — c’est ce qui rend la mise à jour économique.

Et la promesse est concrète : une identité constante d’un film à l’autre, des coûts de production qui ne dépendent plus d’une équipe, et une qualité qu’on peut vérifier chiffre en main — loudness, crêtes, sous-titres, coupes — au lieu de la croire sur parole.
