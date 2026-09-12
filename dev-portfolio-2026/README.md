# Dev Portfolio 2026

Modern portfolio built with Next.js and a custom WebGL water background. The site is split into Home, About, and Projects pages with a contact modal, centered nav, and an interactive 2D water surface that responds to scroll and pointer movement.

## Features
- Multi-page layout (Home / About / Projects) with shared navigation
- Project content served from the shared K2 Digital Media Supabase CMS
- Per-project case-study pages at `/projects/<route>`
- Filter, search, and sort across the full project catalogue, paginated 9 at a time
- Admin content editor at `/backend`
- Contact modal with email + phone details
- Interactive 2D water background with ripples, bubbles, and stylized shading
- Scroll-driven water level (10% → 80%) with eased motion
- Responsive layout and UI components

## Tech Stack
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Three.js + React Three Fiber
- Supabase (Postgres + auth) for project content

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Content Backend (Supabase)

Project content lives in the **`our-works` table of the shared K2 Digital Media
Supabase project** — the same rows that power k2digitalmedia.ca. This site reads
them, maps the column names onto its own shape in `src/lib/projects.ts`, and falls
back to `src/data/projectsSeed.ts` when Supabase is unreachable.

> **This table is shared.** Writes here also change k2digitalmedia.ca's Our Works
> section. Nothing in this repo deletes rows without an explicit confirmation.

### Schema mapping

| `our-works` column | Used here as |
| --- | --- |
| `route` | slug — `/projects/<route>` |
| `title` | project title |
| `description` | card summary |
| `content` | case-study body (rich-text HTML) |
| `thumbnailURL` | card image |
| `demo_link` | live site link |
| `category` | grouping and filter chips |

Categories shown on this site are listed in `CATEGORY_ORDER`
(`src/lib/supabase/types.ts`): `web-design`, `automation`, `devops`,
`web-design-template`, `game-dev`, `legacy`. K2's `video-production` and
`graphic-design` rows are deliberately excluded — add a slug to that array to
surface them. `game-dev` and `legacy` entries are not in the CMS yet, so they are
merged in from the local seed by `SUPPLEMENT_CATEGORIES` in `src/lib/projects.ts`.

The featured highlight at the top of `/projects` is whichever row matches
`FEATURED_ROUTE`.

### Setup

1. Copy the env template and fill it in from Supabase → Settings → API. Either
   `.env` or `.env.local` works:

   ```bash
   cp .env.local.example .env.local
   ```

   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` drive the site
   and the admin editor. `SUPABASE_SERVICE_ROLE_KEY` is server-only and used by
   the push script — never expose it to the browser.

2. Create the admin user in Supabase → Authentication → Users to sign in at
   `/backend/login`.

### Scripts

```bash
npm run list:tables                       # read-only: every table the API exposes
npm run inspect:projects                  # read-only: rows + columns of our-works
npm run inspect:projects -- --table=services
npm run push:ourworks -- --dry            # plan only, writes nothing
npm run push:ourworks                     # insert new rows, update matched ones
```

`scripts/our-works-content.ts` holds the canonical write-ups and builds the
rich-text HTML through small helpers, so the markup matches the house style the
existing rows use — `<h3>` emoji headings, `<hr>` rules, `<ul><li><p>` lists, and
`<table>` with explicit colgroup/colspan.

Rows are matched on `route`. Rows not named in that file are never touched, and
anything about to be overwritten is backed up to `.backups/` first.

### Editing content

Sign in at `/backend` to create, edit, and delete entries. The form fields are the
table's real columns, so what you save is exactly what both sites read — K2's own
admin edits the same rows. Public pages revalidate every 60s.

Rendered HTML is sanitised by `src/lib/sanitizeHtml.ts` (scripts, iframes, inline
event handlers, and `javascript:` URLs are stripped) and styled by the
`.cms-content` rules in `globals.css`.

### Adding your photo

Save an image to `public/profile-photo.jpg` — the path is configurable at
`profile.photo.src`. Until that file exists, `ProfilePhoto` renders a labelled
placeholder rather than a broken image.

## Project Structure
- `src/app/page.tsx` — Home page
- `src/app/about/page.tsx` — About page
- `src/app/projects/page.tsx` — Projects listing (reads Supabase)
- `src/app/projects/[slug]/page.tsx` — Project case-study page
- `src/app/backend/` — Admin content editor + login
- `src/lib/projects.ts` — Project reads, mapping, grouping, and local fallback
- `src/lib/supabase/` — Public, server, and browser clients plus row types
- `src/lib/sanitizeHtml.ts` — Strips unsafe markup from CMS HTML
- `src/data/projectsSeed.ts` — Local fallback + game-dev/legacy supplement
- `scripts/list-tables.ts` — Read-only list of exposed tables
- `scripts/inspect-projects.ts` — Read-only report on a live table
- `scripts/our-works-content.ts` — Canonical write-ups + HTML builders
- `scripts/push-our-works.ts` — Pushes content into the shared table
- `src/components/ProjectExplorer.tsx` — Filter / search / sort for the grid
- `src/components/ProjectBody.tsx` — Renders CMS HTML or markdown bodies
- `src/components/ProfilePhoto.tsx` — Photo with built-in placeholder
- `src/components/RichContent.tsx` — Markdown renderer for local entries
- `src/components/WaterBackground.tsx` — WebGL water shader
- `src/components/TopNav.tsx` — Centered brand nav + icon menu
- `src/components/Footer.tsx` — Expanded footer
- `src/data/profile.ts` — Profile, photo, and resume data

## Notes
- The water background is client-only and uses an orthographic camera to render a 2D surface.
- Water level follows scroll position; if the page is too short, the level change is subtle. Increase content height to see the full 10% → 80% rise.
- Public project reads use a cookie-free Supabase client (`src/lib/supabase/public.ts`) so they work in `generateStaticParams` at build time. The cookie-bound client in `server.ts` is only for the signed-in admin area.

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Lint
- `npm run typecheck` — TypeScript check
- `npm run list:tables` — Read-only list of exposed Supabase tables
- `npm run inspect:projects` — Read-only report on a Supabase table
- `npm run push:ourworks` — Push project content to the shared table (`-- --dry`)
