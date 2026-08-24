# US Technology World — Website

A three-page marketing site (Home / Services / Contact) built with React +
Vite. Static output only — no database, no backend server required.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL that Vite prints (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

This produces a `dist/` folder containing plain HTML/CSS/JS. Deploy that
single folder to any static host:

- **Netlify / Vercel**: connect the repo, set build command `npm run build`
  and publish directory `dist` — or drag-and-drop the `dist` folder in
  Netlify's dashboard for a one-off deploy.
- **GitHub Pages / S3 / any static file host**: upload the contents of
  `dist/` as-is.

Routing uses `HashRouter` (URLs look like `/#/services`) specifically so no
server-side rewrite rules are needed — it works unmodified on any static
host.

## Structure

```
src/
  main.jsx              entry point
  App.jsx                routes
  index.css              all styles
  data.js                capabilities / AI solutions / industries / contact info (single source of truth)
  components/
    Nav.jsx, Footer.jsx, NetworkDiagram.jsx, HeroArt.jsx, ScrollToTop.jsx
  pages/
    Home.jsx, Services.jsx, AiSolutions.jsx, Industries.jsx, About.jsx, Contact.jsx, Legal.jsx, NotFound.jsx
public/
  images/                supplied brand artwork (PNG + WebP, two sizes)
```

## Pages

- `/` Home — hero (brand artwork), positioning, AI section, capability preview, featured industries, CTA
- `/services` — all 12 capabilities in full detail
- `/ai-solutions` — dedicated AI positioning page (9 focus areas)
- `/industries` — Government & Banking featured, remaining sectors listed
- `/about` — fuller company narrative
- `/contact` — form; supports `?topic=` query param to prefill the topic dropdown
- `/legal/privacy`, `/legal/terms`, `/legal/accessibility` — placeholder legal pages; replace with real copy before launch

## Hero artwork

The supplied brand artwork lives in `public/images/` as `hero-artwork.png` /
`hero-artwork.webp`, each with a 1200px-wide variant for smaller viewports.
It's rendered by `src/components/HeroArt.jsx`, masked with a CSS
`mask-image` so it blends into the dark background with no visible
rectangular edge, and served eagerly with `fetchpriority="high"` since it's
the homepage's largest content visual. Swap in a higher-resolution source
and regenerate the WebP variants if you have a better master file.

## Not yet included

The audit also suggested an "Insights" (blog/resources) nav item and a
services mega-menu. Both were left out of this pass since there's no content
for them yet — the nav/footer structure is already set up to add an
`/insights` route the same way the other pages were added, whenever there's
copy to put on it.

Also deferred, and worth planning for deliberately rather than adding
piecemeal:

- **Dedicated URLs per service/industry** (`/services/ai-solutions`,
  `/industries/government`, etc.). Right now those are anchors on `/services`
  and `/industries`. This is a real architecture change — 12+ new pages —
  big enough to warrant its own pass.
- **Structured data (schema.org)** — Organization, WebSite, Service,
  AboutPage, ContactPage markup. Straightforward to add once the page set
  above is stable, since adding it before the URLs move would mean adding
  it twice.
- **Real proof points** on the About/Home stat panels (years operating,
  clients served, certifications, etc.) once there are verified numbers to
  use — the current panel deliberately avoids inventing metrics.
- This is a client-rendered SPA (no SSR), so links work without JavaScript
  only insofar as a crawler executes JS; if pure no-JS crawlability matters,
  that's a hosting-level decision (e.g. prerendering) rather than a
  component-level one.

## Contact form

The contact form has no backend to write to (per the "no DB" requirement),
so on submit it opens the visitor's email client via a pre-filled `mailto:`
link. To collect submissions directly instead, wire the `handleSubmit`
function in `src/pages/Contact.jsx` to a form-handling service (Formspree,
Netlify Forms, Getform, etc.) or your own API endpoint — that's also where
you'd add real server-side validation, rate limiting, and spam protection
(e.g. Cloudflare Turnstile). Client-side, the form already has: field
validation, a honeypot field to filter basic bots, a disabled/loading state
to prevent double submission, and a privacy-policy acknowledgment linking to
`/legal/privacy`.

The topic dropdown is a short, curated list (`TOPICS` in `Contact.jsx`) meant
for lead routing rather than a 1:1 mirror of all 12 capability names. Links
elsewhere in the site pass a `?topic=` query param; if it doesn't exactly
match an entry in `TOPICS`, the form falls back to "General Inquiry" rather
than breaking — expand `TOPICS` if you want finer-grained routing per
capability.

## Per-page SEO metadata

Each page sets its own `<title>` and meta description via the
`usePageMeta` hook (`src/hooks/usePageMeta.js`), which updates the DOM
directly since this is a client-rendered SPA with no head-management
library installed. `index.html` holds the default (homepage) values as a
fallback for the first paint before React mounts.

## Editing content

Company copy, the 12 capabilities, the AI categories, the industries, and
contact details all live in `src/data.js` — edit that one file to update
content across every page.
