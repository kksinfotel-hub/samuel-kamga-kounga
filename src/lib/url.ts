/** Construit une URL interne qui respecte le `base` d'Astro (GitHub Pages). */
export const base = import.meta.env.BASE_URL;

export function url(path = '/'): string {
  const root = base.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${root}/${clean}`;
}
