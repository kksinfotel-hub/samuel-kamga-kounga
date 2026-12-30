/**
 * Les cinq offres affichées sur le site.
 * Source unique pour la page « Offres » et le panneau de la page d'accueil :
 * un prix, un livrable, un délai. Les montants sont en dollars canadiens,
 * « à partir de », pour le périmètre décrit sur la page.
 */
export interface Offre {
  num: string;
  id: string;
  titre: string;
  texte: string;
  livrables: string[];
  delai: string;
  /** Prix de départ affiché, déjà formaté en dollars canadiens. */
  prix: string;
  /** Lien interne vers une page de vente détaillée, s'il y en a une. */
  lien?: string;
}

export const offres: Offre[] = [
  {
    num: '01',
    id: 'diagnostic-express',
    titre: 'Diagnostic express',
    texte:
      'Un atelier de 90 minutes pour poser le problème, puis une note claire avec trois recommandations priorisées. De quoi décider vite, sans engager un gros mandat.',
    livrables: ['Atelier de 90 minutes', 'Note de 2 pages', '3 recommandations priorisées'],
    delai: '2–3 jours',
    prix: '750 $',
  },
  {
    num: '02',
    id: 'audit-cadrage',
    titre: 'Audit & cadrage',
    texte:
      'Une à deux semaines pour savoir si l’IA est la bonne réponse — et à quelles conditions. On regarde les données réellement disponibles, pas celles dont on rêve.',
    livrables: [
      'Cartographie des données',
      'Analyse de faisabilité',
      'Coût d’une erreur',
      'Recommandation argumentée',
    ],
    delai: '1–2 semaines',
    prix: '2 000 $',
  },
  {
    num: '03',
    id: 'prototype-validation',
    titre: 'Prototype & validation',
    texte:
      'Un modèle entraîné sur vos données et mesuré selon vos critères, en quelques semaines. On décide sur des faits, pas sur une démonstration.',
    livrables: [
      'Jeu de données constitué',
      'Modèle entraîné sur vos données',
      'Métriques',
      'Démonstration utilisable',
    ],
    delai: '2–4 semaines',
    prix: '4 000 $',
  },
  {
    num: '04',
    id: 'deploiement-transfert',
    titre: 'Déploiement & transfert',
    texte:
      'Mise en production, intégration à vos outils, supervision. L’objectif : une équipe autonome, pas une dépendance.',
    livrables: [
      'Service ou API intégré',
      'Supervision et alertes',
      'Documentation technique',
      'Formation de l’équipe',
    ],
    delai: '4–8 semaines',
    prix: '6 000 $',
  },
  {
    num: '05',
    id: 'video-ia',
    titre: 'Vidéo IA',
    texte:
      'Un film de 30 à 60 secondes, prêt à publier — sans tournage, en version horizontale et verticale.',
    livrables: [
      'Script, voix, animation, sous-titres',
      '1 version horizontale + 1 version verticale',
      '1 style visuel, 2 séries de révisions',
      'Visuel de couverture',
    ],
    delai: '1–2 semaines',
    prix: '1 500 $',
    lien: '/projets/chaine-video-ia/',
  },
];
