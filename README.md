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

The form is live and submits to Formspree
(`FORMSPREE_ENDPOINT` in `src/data.js`, currently
`https://formspree.io/f/mbgjygbn`). If that constant is ever cleared, it
falls back to a pre-filled `mailto:` link automatically — the form always
works end to end either way.

**Validation**
- Required fields (name, email, message) checked before submit, with
  inline, screen-reader-linked error messages (`aria-invalid` /
  `aria-describedby`) — not color alone.
- Email format check, minimum name length (2 chars), and minimum message
  length (10 chars) to filter trivially empty/junk submissions.
- `maxLength` on every field (name 100, email 150, company 100, message
  5000) so a single field can't be used to send an enormous payload.
- On a failed submit, focus moves to the first invalid field.

**Spam protection (layered — client-side checks plus Formspree's own
server-side filtering)**
1. **Honeypot field** (`_gotcha`) — invisible to real users via CSS, only
   bots fill it. Formspree recognizes this field name natively and drops
   the submission server-side too.
2. **Time trap** — submissions faster than 2.5 seconds after the page
   loads are silently rejected (no human reads the form and types a
   message that fast). Fails silently like the honeypot, rather than
   showing an error, so it doesn't tip off automated scripts.
3. **Resubmission cooldown** — a browser can submit at most once every 20
   seconds (tracked in `sessionStorage`). Unlike the two checks above, this
   one *does* show a message, since it's as likely to be an impatient
   double-click as a bot.
4. **Formspree's built-in spam filtering** — runs server-side on every
   submission that reaches their API, independent of anything above.

None of this requires a CAPTCHA, which Formspree also supports (Google
reCAPTCHA / hCaptcha) if spam volume ever justifies the added friction —
that would need a site key configured in the Formspree dashboard and a
small snippet added to the form, not currently wired up.

**Other UX details already in place:** a disabled/loading state on submit
to prevent double submission, a distinct error state if the request fails,
a designed success screen with a "Return Home" link, and a privacy-policy
acknowledgment linking to `/legal/privacy`.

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
