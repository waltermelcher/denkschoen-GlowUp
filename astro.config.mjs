// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Die Ziel-URL kommt beim Deployment automatisch aus GitHub Pages
 * (actions/configure-pages -> base_url), z. B.
 *   https://waltermelcher.github.io/denkschoen-GlowUp   (Staging / Vorschau)
 *   https://www.denkschoen.de                          (spätere Produktion)
 * Lokal wird die Staging-URL verwendet.
 */
const siteUrl = new URL(
  process.env.SITE_URL || 'https://waltermelcher.github.io/denkschoen-GlowUp'
);

const base = siteUrl.pathname.replace(/\/$/, '') || '/';

export default defineConfig({
  site: siteUrl.origin,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: true },
});
