---
titre: Chaîne autonome de production vidéo en motion design par IA
titre_accent: motion design par IA
categorie: Pipeline IA · Motion design
annee: '2025'
ordre: 3
probleme: Produire trois vidéos explicatives cohérentes en 9 jours, sans tournage ni équipe de montage.
resultat: '<b>3 films</b> (7 min 57 s) conformes à la cible broadcast <b>−14,0 LUFS / −1,6 dBTP</b>, avec <b>203 sous-titres</b> synchronisés.'
impact: 'Une chaîne de production reproductible qui remplace tournage, montage et sous-titrage manuels.'
tags:
  - LLM
  - FFmpeg
  - GSAP
  - whisper.cpp
  - Automatisation
  - Pipeline IA
role: Conception du Design System et du pipeline de production
visuel: video
images:
  - src: images/projets/chaine-video-ia/01-frame.jpg
    alt: Image extraite d’une séquence de motion design, composition typographique sur fond sombre
    legende: 'Une composition rendue par le pipeline : typographie, accent et grille du Design System V7.'
    barre: v5-final-8.6.png
  - src: images/projets/chaine-video-ia/02-frame.jpg
    alt: Second extrait d’une séquence de motion design produite par le même pipeline
    legende: 'Un autre plan, rendu sans retouche manuelle — même grille, même accent, même rythme.'
    barre: v2-11.6.png
video:
  src: videos/motion-design.mp4
  poster: images/projets/chaine-video-ia/poster.jpg
  duree: '2 min 52'
  legende: '« Qui je suis » — typographie animée de bout en bout, rendue par le pipeline, sans montage manuel.'
---

## Le contexte

Trois vidéos explicatives, **6 à 8 minutes au total**, en **9 jours**, sans tournage et sans équipe de montage. Trois contraintes non négociables : une identité visuelle stricte, un rythme soutenu, et un audio au niveau de diffusion professionnelle.

Une production classique suppose un cadreur, un monteur et un ingénieur du son. Ici, il n’y avait personne — donc la production devait être un programme.

## La contrainte

- **Délai** : 9 jours, de la conception au rendu final.
- **Volume** : 3 films cohérents, 7 minutes cumulées.
- **Identité visuelle** : strictement la même, d’un plan à l’autre.
- **Audio** : conformité broadcast, pas « ça sonne bien sur mon ordinateur ».

## L’approche

J’ai construit un système de production entièrement scripté, en **motion design pur** : chaque plan est une composition, pas une image filmée.

- **Design System sur mesure (DS V7)** : couleurs, typographies, espacements et transitions centralisés. Un plan ne décide pas de son apparence, il hérite du système.
- **Compositions HTML/GSAP** rendues via **HyperFrames** — l’animation est du code, donc versionnable et reproductible.
- **Synthèse vocale neuronale** (edge-tts / Piper) pour la narration, sans studio ni voix off.
- **Mixage audio automatisé via FFmpeg**, avec application de la cible LUFS et du niveau de crête.
- **Contrôle qualité en deux étages** : vérification par reconnaissance vocale (**whisper.cpp**) pour l’alignement texte/audio, et contrôle image par image via la **porte qualité G7**.

## Le résultat

- **3 films complets livrés**, pour un total de **7 min 57 s**.
- **−14,0 LUFS / −1,6 dBTP** : la cible broadcast est respectée, pas approchée.
- **0 coupe franche** et environ **70 % de temps en mouvement continu**.
- **203 sous-titres** synchronisés automatiquement, sans relecture manuelle.

## Ce qui a demandé le plus d’attention

Le contrôle qualité. Sur huit minutes de vidéo, les erreurs ne se voient pas à l’œil : un sous-titre décalé d’un dixième de seconde ou un pic audio passé inaperçu, ça ne se perçoit pas en visionnant, mais ça s’entend et ça se lit en diffusion.

La réponse a été de rendre le contrôle automatique : whisper.cpp vérifie que le texte correspond à ce qui est prononcé, la porte G7 vérifie chaque image. Le pipeline refuse de livrer un film non conforme — c’est ce qui permet de dormir la nuit avant une remise.

## Ce que ça change

La vidéo cesse d’être un projet. C’est un rendu : on modifie le script ou le Design System, on relance, on obtient une nouvelle version cohérente. Sur du contenu pédagogique qui doit être mis à jour régulièrement, la différence n’est pas cosmétique — c’est ce qui rend la mise à jour économique.
