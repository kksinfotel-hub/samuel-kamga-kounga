import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { url } from '../lib/url';

const fallbackSite = 'https://kksinfotel-hub.github.io';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL(fallbackSite);
  const projets = await getCollection('projets');
  const paths = [
    '/',
    '/offres/',
    '/audit-economies-ia/',
    ...projets.map((projet) => `/projets/${projet.id}/`),
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => {
      const loc = new URL(url(path), base).href;
      return `  <url><loc>${loc}</loc></url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
