# denkschoen-GlowUp

Glow-Up-Prototyp der Website **DENK.SCHÖN – Jutta Studer Coaching** (Original: denkschoen.de), gebaut mit [Astro](https://astro.build).

**Vorschau:** https://waltermelcher.github.io/denkschoen-GlowUp/

## Design
- Farbwelt **Salbei & Creme** (Salbeigrün aus dem Original, ergänzt um Creme, Leinen und Messing-Akzente)
- Typografie: **Jost** (moderne Sans, nah an der Logo-Schrift), selbst gehostet (keine Google-Fonts-Verbindung)
- Dezente Bewegung: sanftes Einblenden beim Scrollen, respektiert „Bewegung reduzieren“
- Ornament: der feine Kreisbogen aus dem Logo

## Struktur (wie Original-Sitemap)
```
/                                                Startseite
/leistungen-ablauf-erfahrung/                    Leistungen / Ablauf / Erfahrung
  leistungen-im-ueberblick/ · erwachsenen-coaching/ · kinder-und-jugendcoaching/
  reflex-integration/ · design-your-life-life-coaching/ · erfahrungsberichte/
  coaching-ablauf/ · business-coaching/ (nicht verlinkt, Platzhalter – wie im Original)
/kontakt/  /impressum/  /datenschutzerklarung/   (Rechtstexte = Dummytexte)
```

## Suchmaschinen: Staging vs. Produktion (automatisch)
Die Ziel-URL wird beim Deployment aus GitHub Pages gelesen (`actions/configure-pages` → `SITE_URL`).

| Domain | robots-Meta | robots.txt | Sitemap |
|---|---|---|---|
| `*.github.io`, localhost, Previews | `noindex, nofollow` | `Disallow: /` | leer |
| eigene Domain (z. B. www.denkschoen.de) | `index, follow` + canonical | `Allow: /` | vollständig |

Für den Go-live genügt es, in *Settings → Pages* eine eigene Domain einzutragen und den Workflow neu laufen zu lassen. Manuell umgestellt werden muss dabei nichts. Logik: `src/lib/site.ts`.

## Entwicklung
```bash
npm install
npm run dev      # http://localhost:4321/denkschoen-GlowUp/
npm run build
```
Deployment: jeder Push auf `main` → GitHub Actions → GitHub Pages.

## Hinweise
- Das Kontaktformular öffnet (statische Seite, kein Server) das E-Mail-Programm mit vorausgefüllter Nachricht.
- Google Maps wird nicht eingebettet, sondern per Link geöffnet (datenschutzfreundlich).
