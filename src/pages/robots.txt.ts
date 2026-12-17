import type { APIRoute } from 'astro';
import { isIndexable } from '../lib/site';

/**
 * Staging (github.io etc.): alles sperren.
 * Produktion (eigene Domain): alles erlauben + Sitemap.
 */
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const body = isIndexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}/sitemap.xml`, site)}\n`
    : `# Staging-/Vorschau-Umgebung – nicht indexieren\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
