/**
 * Indexierungs-Logik – vollautomatisch, nichts manuell umstellen:
 *
 *  - Staging/Vorschau (*.github.io, localhost, Netlify/Vercel-Previews …)
 *      -> <meta name="robots" content="noindex, nofollow">
 *      -> robots.txt: Disallow: /
 *      -> keine Sitemap
 *  - Eigene Produktions-Domain (z. B. www.denkschoen.de)
 *      -> index, follow + robots.txt mit Sitemap
 *
 * Die Domain wird beim Build aus der GitHub-Pages-Konfiguration gelesen.
 * Sobald in GitHub Pages eine eigene Domain hinterlegt ist, schaltet der
 * nächste Build die Seite automatisch für Suchmaschinen frei.
 */
const STAGING_HOSTS = [
  /\.github\.io$/i,
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /\.netlify\.app$/i,
  /\.vercel\.app$/i,
  /\.pages\.dev$/i,
  /^(staging|preview|dev|test)\./i,
];

const siteHost = new URL(import.meta.env.SITE ?? 'http://localhost').hostname;

export const isIndexable = !STAGING_HOSTS.some((re) => re.test(siteHost));

/** Pfad inkl. base-Präfix (GitHub-Pages-Unterordner). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : '/' + path}`;
}

export const contact = {
  phoneDisplay: '+49 172 724 7204',
  phoneHref: 'tel:+491727247204',
  email: 'kontakt@denkschoen.de',
  street: 'Münklinger Str. 25',
  city: '75378 Bad Liebenzell',
  instagram: 'https://www.instagram.com/JUST_DENK_SCHOEN',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=M%C3%BCnklinger+Str.+25%2C+75378+Bad+Liebenzell',
};

export const L = '/leistungen-ablauf-erfahrung';

export const nav = [
  { label: 'Startseite', href: '/' },
  {
    label: 'Leistungen / Ablauf / Erfahrung',
    href: `${L}/`,
    children: [
      { label: 'Leistungen im Überblick', href: `${L}/leistungen-im-ueberblick/` },
      { label: 'Erwachsenen Coaching', href: `${L}/erwachsenen-coaching/` },
      { label: 'Kinder- und Jugendcoaching', href: `${L}/kinder-und-jugendcoaching/` },
      { label: 'Reflex Integration', href: `${L}/reflex-integration/` },
      { label: 'Design your life / Life Coaching', href: `${L}/design-your-life-life-coaching/` },
      { label: 'Erfahrungsberichte', href: `${L}/erfahrungsberichte/` },
      { label: 'Coaching Ablauf', href: `${L}/coaching-ablauf/` },
    ],
  },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const legalNav = [
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutzerklärung', href: '/datenschutzerklarung/' },
];

/** Alle Seiten für die Sitemap (entspricht der Original-Sitemap). */
export const allPages = [
  '/',
  '/datenschutzerklarung/',
  '/impressum/',
  '/kontakt/',
  `${L}/`,
  `${L}/business-coaching/`,
  `${L}/coaching-ablauf/`,
  `${L}/design-your-life-life-coaching/`,
  `${L}/erfahrungsberichte/`,
  `${L}/erwachsenen-coaching/`,
  `${L}/kinder-und-jugendcoaching/`,
  `${L}/leistungen-im-ueberblick/`,
  `${L}/reflex-integration/`,
];
