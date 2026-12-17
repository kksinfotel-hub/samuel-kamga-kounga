import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Chaque étude de cas = un fichier Markdown dans src/content/projets/.
 * Ajouter un projet revient à déposer un fichier avec ce frontmatter.
 */
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    titre: z.string(),
    /** Partie du titre mise en accent (couleur secondaire) sur la page de l'étude. */
    titre_accent: z.string().optional(),
    categorie: z.string(),
    annee: z.string(),
    ordre: z.number().default(99),
    probleme: z.string(),
    resultat: z.string(),
    impact: z.string(),
    tags: z.array(z.string()),
    role: z.string().default('Conception et développement'),
    lien: z.string().url().optional(),
    /** Motif affiché sur la carte d'accueil. */
    visuel: z.enum(['carte', 'documents', 'donnees', 'video']).default('donnees'),
    /**
     * Captures d'écran de l'étude de cas.
     * La première est affichée sous l'encart d'impact, les suivantes
     * sont insérées au fil du texte.
     * `src` est un chemin relatif à public/ (ex. images/projets/mon-projet/01.jpg).
     * `barre` est le libellé de la barre de fenêtre (par défaut : le nom du fichier).
     */
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          legende: z.string().optional(),
          barre: z.string().optional(),
        })
      )
      .default([]),
    /**
     * Film du projet, affiché sous la capture principale (lecteur natif).
     * `src` et `poster` sont relatifs à public/.
     */
    video: z
      .object({
        src: z.string(),
        poster: z.string().optional(),
        duree: z.string().optional(),
        legende: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { projets };
