# Verendal — Software & Digital Solutions (PERN)

The VERENDAL corporate website, built on the design-studio foundation:
PostgreSQL, Express, React (Vite) and Node. The original visual system, layout,
typography and scroll-motion kit are preserved; the brand palette, content,
information architecture and routing follow the VERENDAL brand kit.

## Quick start

Use Node 24 and npm. From the project root, run:

    npm ci --prefix client
    npm run build
    npm run preview --prefix client

The client uses bundled content and works without a database. Open the local URL
printed by Vite. Set VITE_INSTAGRAM_URL to the approved HTTPS Instagram profile
before building to show its icon. External links use a new tab at widths of
900px and above and stay in the current tab on smaller screens.

For the optional Express API install dependencies with npm ci and npm ci --prefix server.
Provide server/.env locally. Never commit credentials or run setup or seed on
an existing database. Use only an isolated, disposable database for seeding.

### Database

```bash
npm run db:create      # creates the database (design_studio)
npm run db:seed        # recreates the schema and seeds it from client/src/content.js
```

Connection settings live in `server/.env` (copy `server/.env.example` and set the
values for your machine). Never commit real credentials.

## Deployment (Vercel)

The front end is a static Vite build and deploys on its own — it renders the
bundled copy and only *merges* `GET /api/content` when the API is reachable, so
the public site works without a database. `client/vercel.json` adds the SPA
rewrite so every React Router path resolves to `index.html`.

- Project root directory: `client`
- Framework preset: Vite
- Build command: `npm run build` · Output directory: `dist`

## Project enquiries

The contact form posts JSON to /api/contact. Both the Vercel function and the
default Express route use client/server/contact.js and Nodemailer. The team
receives enquiries at hello@verendal.com and ali@verendal.com. Reply-To is
the visitor's validated work email. The newsletter still opens an email draft.

For a local end-to-end check, install dependencies from the root with npm ci,
npm ci --prefix client and npm ci --prefix server. Configure server/.env from
server/.env.example. Start with npm run dev. Vite proxies /api to Express.
The Vite preview command alone serves only the interface.

For Vercel use client as the project root. Set the following server-only
environment variables in the target environment and redeploy.

- SMTP_HOST from the mailbox provider
- SMTP_PORT 465 for implicit TLS or 587 for mandatory STARTTLS
- SMTP_USER for the authenticated mailbox
- SMTP_PASS for the mailbox app password
- SMTP_FROM for an authorized sender address, defaulting to SMTP_USER

Never use a VITE_ prefix for SMTP credentials or include them in source.
Verify both inboxes after configuration. Confirmation means that SMTP
accepted both recipients. Check spam and bounce reports separately.
Duplicate protection and burst limits are per running process. A restart,
a different instance or an ambiguous network failure can cause a duplicate.
Use provider or edge limits for public traffic. The default mail path does
not store submissions in PostgreSQL. CONTACT_BACKEND=postgres-resend is
the legacy Express database integration and requires its own configuration.


## Routes

| Route | Page |
| ----- | ---- |
| `/` | Home: hero, what Verendal delivers, capabilities, selected work, how we work, technology, why Verendal, final CTA |
| `/services` | Services overview |
| `/services/software` | Software development |
| `/services/ai-automation` | AI and automation |
| `/services/design` | Design |
| `/services/growth` | Digital growth and SEO |
| `/services/it-systems` | IT and systems |
| `/services/cloud-devops` | Cloud and DevOps |
| `/industries` | Industries and problem contexts |
| `/case-studies` | Selected work and capability concepts |
| `/technology` | Technology and engineering approach |
| `/about` | Company and founder |
| `/insights` | Insights and articles |
| `/contact` | Project enquiry |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

Unknown URLs render the in-layout 404 page. Every route has a unique title, meta
description, canonical URL and one H1; `client/public/sitemap.xml` lists only
finished pages.

## Layout

```
client/                      React (Vite)
  index.html                 document head, design tokens, all template style blocks
  vercel.json                SPA rewrite so client routes resolve to index.html
  public/assets/             approved VERENDAL SVG lockups and symbols
  public/fonts/              self-hosted Gabarito and Onest Latin woff2 files
  public/og-image.png        approved VERENDAL Open Graph artwork
  src/App.jsx                all routes, wrapped in the persistent Layout
  src/Layout.jsx             skip link, navigation, page outlet, footer, motion lifecycle
  src/content.js             single source of truth for all site copy and imagery
  src/site-content.jsx       renders bundled copy, then merges GET /api/content
  src/pages/                 home, services, service detail, industries, work,
                             process, technology, about, insights, contact,
                             privacy, terms, 404
  src/components/            one component per section and shared page atoms
  src/motion/scripts.js      the template's motion kit plus route re-initialisation
server/                      Express + PostgreSQL
  src/index.js               API entry; also serves client/dist in production
  src/routes/content.js      GET /api/content and per-collection endpoints
  src/routes/submissions.js  POST /api/contact, POST /api/newsletter
  src/db/schema.sql          content tables + contacts and subscribers
  src/db/seed.js             seeds the database from client/src/content.js
```

## Brand system

The palette is the approved VERENDAL palette:

| Token | Value | Use |
| ----- | ----- | --- |
| `--color-1` | `#000D1D` | Ink, dark sections, primary text |
| `--color-2` | `#FFFFFF` | Light text and page surfaces |
| `--color-3` | `#0C72F5` | Accent rules, dots and highlights |
| `--color-4` | `#F1F2F4` | Light neutral cards and surfaces |
| `--color-6` | `#6B7280` | Secondary body copy |
| `--color-7` | `#132033` | Deep navy media surfaces |
| `--color-action` | `#0A66DE` | Accessible filled-button and link blue |

The header logo is always rendered through `client/src/components/Logo.jsx` from
the approved SVG master (never retyped, recoloured, stretched or recreated). It
uses the V symbol plus the outlined VERENDAL wordmark only — the tagline is
removed — and the dark/light artwork variants preserve the official geometry.
The standalone V marks beside the hero orbit and at the centre of the process
ring are the same approved vector masters. The favicon and Open Graph files are
the brand-kit masters.

The purple abstract artwork from the original template has been replaced with a
Verendal-blue system visual, and the AI service visual was recoloured to the same
palette. The homepage Technology and engineering section is a black editorial
layout with the six layers on the left and an interactive `react-icon-cloud`
technology cloud on the right; the cloud is lazy-loaded when the section comes
near view. The Design, Growth, IT and systems and Cloud and DevOps cards use the
owner-supplied or art-directed visuals in `client/public/assets/`. Frame sizes,
rotation and scroll behaviour stay consistent with the rest of the site.

## Content

`client/src/content.js` is the single source of truth for the six services, the
five capability concepts, industries, technology layers, process stages,
expectations, journal entries, FAQs and the interior page copy. React renders it
directly; the API serves the same collections from PostgreSQL. Editing content
requires updating `content.js` and rebuilding the client.

Work entries are labelled **Capability concept** and no client names, metrics,
testimonials, team sizes, response times or certifications are invented. Real
client work can be added only with the owner's permission and confirmed facts.

## API

| Method | Endpoint | Purpose |
| ------ | -------- | ------- |
| GET | `/api/health` | API and database status |
| GET | `/api/content` | all list content used by the site |
| GET | `/api/work`, `/api/industries`, `/api/tech-layers`, `/api/services`, `/api/steps`, `/api/expectations`, `/api/studio-shots`, `/api/journal-shots`, `/api/journal`, `/api/faqs` | individual collections |
| POST | `/api/contact` | contact form submission |
| POST | `/api/newsletter` | newsletter subscription |
| GET | `/api/contacts`, `/api/subscribers` | stored submissions; requires `Authorization: Bearer $ADMIN_TOKEN` |

See Project enquiries above for the active delivery path.

## Motion and accessibility

The original scroll-driven motion kit is preserved. It runs once after content
settles and re-initialises the page-level scenes after client-side navigation, so
the homepage animations and the interior-page reveals use the same system.
A one-time cinematic loader presents the full-colour V mark with the VERENDAL
wordmark, side rails and a GSAP progress line with live percentage, then wipes
away when progress reaches 100%; it runs only on the initial document load,
never on client-side route changes, and is skipped for `prefers-reduced-motion`. `prefers-reduced-motion` also disables the scroll
motion layer while leaving all content visible. Navigation supports keyboard focus, a focus-visible Services dropdown,
a focus-managed mobile drawer and active-page states. Forms have labels, native
validation, accessible status messages and success/error states.

## Verification

The final build was checked with:

- `npm run build`
- all routes navigated client-side with zero console errors
- mobile geometry at 390 × 844 with no horizontal overflow
- direct 404 and invalid service slug rendering
- contact validation and SMTP acceptance, including partial recipient failure
- mobile menu open, Escape close and focus handling
- reduced-motion rendering
