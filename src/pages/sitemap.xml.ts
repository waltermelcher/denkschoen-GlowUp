import type { APIRoute } from 'astro';
import { allPages, isIndexable } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  // Auf Staging bewusst leer; Business-Coaching (Platzhalter) wird nicht gelistet.
  const pages = isIndexable ? allPages.filter((p) => !p.includes('business-coaching')) : [];
  const urls = pages.map((p) => `  <url><loc>${new URL(base + p, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
