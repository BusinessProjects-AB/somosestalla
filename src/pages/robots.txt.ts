import type { APIRoute } from 'astro';
import { site } from '../data/site';

/** En borrador se bloquea la indexación; al publicar se anuncia el sitemap. */
export const GET: APIRoute = ({ site: siteUrl }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, siteUrl).href;
  const body = site.draft
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
