import type { APIRoute } from 'astro';
import { url } from '../lib/url';

const fallbackSite = 'https://kksinfotel-hub.github.io';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(fallbackSite);
  const sitemap = new URL(url('sitemap.xml'), base).href;

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
