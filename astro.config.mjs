import { defineConfig } from 'astro/config';

// ---------------------------------------------------------------------------
// Configuration GitHub Pages.
//
// - Dépôt « kksinfotel-hub.github.io »  -> le site est à la racine.
// - Dépôt « portfolio » (ou autre nom)  -> le site est servi sous /portfolio/.
//   La détection est automatique lors du déploiement (GITHUB_REPOSITORY),
//   et `BASE_PATH` permet de forcer la valeur en local.
// ---------------------------------------------------------------------------
const repoSlug = process.env.GITHUB_REPOSITORY ?? '';
const [rawOwner, rawRepo] = repoSlug.split('/');
const owner = rawOwner || 'kksinfotel-hub';
const repo = rawRepo ?? '';
const isUserSite = repo === '' || repo.endsWith('.github.io');

const base = process.env.BASE_PATH ?? (isUserSite ? '/' : `/${repo}/`);
const site = process.env.SITE_URL ?? `https://${owner}.github.io`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    server: {
      watch: {
        // Les maquettes Design Studio et les captures ne sont pas servies par Astro ;
        // les ignorer évite les erreurs de watcher pendant que le workbench écrit dedans.
        ignored: ['**/design/**', '**/captures/**', '**/maquette/**', '**/maquette-2/**'],
      },
    },
  },
});
