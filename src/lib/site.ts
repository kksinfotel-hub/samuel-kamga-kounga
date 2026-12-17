/**
 * Identité et coordonnées publiques, partagées par les pages et les métadonnées.
 * Le CV n'est pas encore disponible : les liens vers cv.pdf sont conditionnels
 * (voir index.astro et Header.astro) et apparaîtront quand public/cv.pdf existera.
 */
export const profile = {
  name: 'Samuel Kamga Kounga',
  role: 'Consultant en intelligence artificielle',
  location: 'Québec, Canada',
  email: 'kksinfotel@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samuel-kamga-kounga/',
  github: 'https://github.com/kksinfotel-hub',
} as const;
