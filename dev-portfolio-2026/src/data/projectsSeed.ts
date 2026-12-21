/**
 * Canonical project content for the Dev Portfolio backend.
 *
 * This module is the source that `scripts/seed-projects.ts` pushes into the
 * Supabase `projects` table, and the offline fallback the public pages render
 * from when Supabase env vars are not configured. After the first seed, the
 * admin editor at /backend is the place to edit content: not this file.
 *
 * Kept import-free on purpose so plain `node` can load it directly.
 */

export type SeedProject = {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "featured"
    | "web-design"
    | "ui-ux"
    | "automation"
    | "devops"
    | "game-dev"
    | "legacy"
    | "graphic-design";
  short_description: string;
  content: string;
  tags: string[];
  thumbnail: string | null;
  /** Optional captioned images rendered on the project page. */
  gallery?: { src: string; caption: string }[];
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
};

export const projectsSeed: SeedProject[] = [
  // --- UI/UX and brand design (local only: the shared CMS table is K2's) ---
  {
    slug: "website-ui-ux",
    title: "Website UI/UX: K2, Dev & Film",
    subtitle: "Three live sites, three visual languages",
    category: "ui-ux",
    short_description:
      "UI/UX design for k2digitalmedia.ca, this developer portfolio and my film portfolio: information architecture, responsive layouts and a distinct visual system for each.",
    content: `## The brief

Three audiences, three sites: K2 Digital Media sells studio services to businesses, this site shows engineering work to hiring teams, and the film portfolio shows creative work to studios and brands. Each needed its own personality without three separate codebases' worth of decisions.

## What I designed

- **k2digitalmedia.ca**: service-led home page, a works library that also feeds this portfolio, and a contact flow that asks only what a quote needs.
- **dev.kkvasan.ca**: a blueprint-style system (drafting grid, mono annotations, hairline frames with corner ticks) over a content-first project index and a separate UI/UX panel.
- **film.kkvasan.ca**: a cinema-editorial system (film grain, serif italics, a Reels-style "coming soon" rail) with a separate graphic design panel.

## Process

- Mapped each audience's top three questions and made the first screen answer them.
- Designed mobile-first, then checked every layout at phone, tablet and desktop widths.
- Kept one spacing scale, type ramp and card pattern across all three, swapping only colour, type and motion.

## Outcome

All three are live on Next.js and Supabase, and content updates go through the CMS instead of code changes.`,
    tags: ["UI Design", "UX", "Responsive", "Next.js", "Design Systems"],
    thumbnail: "/work/ui-k2-home-desktop.webp",
    gallery: [
      { src: "/work/ui-k2-home-desktop.webp", caption: "k2digitalmedia.ca home page on desktop" },
      { src: "/work/ui-k2-home-mobile.webp", caption: "k2digitalmedia.ca on a phone" },
      { src: "/work/ui-dev-home-desktop.webp", caption: "dev.kkvasan.ca home page on desktop" },
      { src: "/work/ui-dev-projects-desktop.webp", caption: "dev.kkvasan.ca project index grouped by discipline" },
      { src: "/work/ui-dev-home-mobile.webp", caption: "dev.kkvasan.ca on a phone" },
      { src: "/work/ui-film-gallery-desktop.webp", caption: "film.kkvasan.ca gallery with category filters" },
      { src: "/work/ui-film-home-mobile.webp", caption: "film.kkvasan.ca on a phone" },
    ],
    live_url: "https://k2digitalmedia.ca/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 5,
  },
  {
    slug: "reels-studio-ui",
    title: "Reels Studio: Editor UI",
    subtitle: "My Reels and Shorts editor, already in daily use",
    category: "ui-ux",
    short_description:
      "Interface design for my native short-form video editor: a pro timeline, colour and export tools, plus a template library that turns long footage into finished Reels.",
    content: `## The problem

Cutting one long video into a week of Reels meant bouncing between an NLE, a design tool and a scheduler. I wanted one app where the edit, the branded template and the publish step live together.

## Interface decisions

- **Familiar layout first**: effect controls, program monitor, colour panel and a multi-track timeline sit where editors expect them, so there is nothing to relearn.
- **Templates as a panel, not a mode**: 21 reel layouts (hooks, captions, tips, quotes, splits, end cards) apply in place on the timeline.
- **Safe zones always visible**: the 9:16 frame shows the platform UI overlap, so captions never land under the like button.
- **Publish where you export**: Instagram Reels and YouTube Shorts are export targets with scheduling, not a separate tool.

## Build

Native desktop app on a Rust NLE core (it started as an Electron tool called Shorts Factory, with seven layouts), with local AI drafting the caption cards.

## Status

Live and in daily use: it cuts and schedules the Reels for K2 Digital Media and JKR every week.`,
    tags: ["Product UI", "Desktop App", "Rust", "Video", "Templates"],
    thumbnail: "/work/filmcraft-hero.webp",
    gallery: [
      { src: "/work/filmcraft-hero.webp", caption: "Editor workspace: effect controls, program monitor, colour panel and timeline" },
      { src: "/work/filmcraft-timeline.webp", caption: "Multi-track timeline with titles, B-roll and audio" },
      { src: "/work/filmcraft-color.webp", caption: "Colour page" },
      { src: "/work/filmcraft-scopes.webp", caption: "Scopes for exposure and colour checks" },
      { src: "/work/filmcraft-export.webp", caption: "Export presets for Reels, Shorts and long-form" },
      { src: "/work/k2-reels.webp", caption: "The reel template set the editor applies, in the K2 brand" },
    ],
    live_url: null,
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 6,
  },
  {
    slug: "k2-link-hub",
    title: "K2 Link Hub",
    subtitle: "A link-in-bio page for K2 Digital Media",
    category: "ui-ux",
    short_description:
      "A K2-branded link hub at kkvasan.ca/k2: one page that routes people from Instagram and LinkedIn to the right K2 service, a quote or a conversation.",
    content: `## The problem

Social bios allow one link. K2 Digital Media needs that link to do four jobs: show what the studio does, start a conversation, get a quote request in, and point to the work.

## Interface decisions

- **Two actions first**: Contact us and Get a quote sit above everything else, because those are the conversions that matter.
- **Services as a scan, not a menu**: six service areas in a compact grid answer "can K2 help with this?" before anyone taps.
- **One row pattern for every link**: icon, label and a short note, so the page reads in seconds on a phone.
- **K2 brand, not mine**: navy, teal and green with Roboto, matching k2digitalmedia.ca, even though it lives on my personal domain.

## Build

A route in my Next.js link hub app, with its own fonts, metadata, Open Graph tags and structured data for the business.`,
    tags: ["UI Design", "Mobile First", "Branding", "Next.js", "Conversion"],
    thumbnail: "/work/ui-k2-links-desktop.webp",
    gallery: [
      { src: "/work/ui-k2-links-desktop.webp", caption: "K2 link hub on desktop: contact and quote actions above the fold" },
      { src: "/work/ui-k2-links-mobile.webp", caption: "K2 link hub on a phone, the way most visitors arrive from Instagram" },
    ],
    live_url: "https://kkvasan.ca/k2",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 7,
  },
  {
    slug: "k2-digital-media",
    title: "K2 Digital Media",
    subtitle: "Company site with built-in CMS",
    category: "web-design",
    short_description:
      "The company website for K2 Digital Media, a services catalogue, project showcase, and a built-in admin content editor so the site is maintained from the browser rather than from code.",
    content: `## Project Overview

An agency site that practices what it sells. Rather than a static marketing page that needs a developer for every copy change, this build ships with its own lightweight CMS: an authenticated backend area where services, works, and contact content are edited live and stored in Supabase.

The public side handles the marketing job: video hero, services with drill-down detail pages, a project showcase, and a substantial About section, while the backend handles the maintenance job.

## Core Features

- **Built-in admin CMS**: authenticated backend with a rich content editor for services, our-works entries, and contact content, persisted to Supabase.
- **Dynamic service pages**: a services index plus per-service detail routes generated from CMS data.
- **Our Works showcase**: project index with individual case-study pages per slug.
- **Video hero banner**: motion-led homepage opener.
- **Light/dark theming**: theme provider with a user-facing toggle, persisted across the site.
- **Protected contact form**: server-side CAPTCHA verification via a dedicated API route.
- **Deep About section**: intro, what-I-do, journey, toolkit, core values, how-I-work, hobbies, social links, resume download, and CTA, built as composable sections.
- **SEO configured**: next-sitemap wired into the build.

## Page Highlights

- **Home**: video hero banner, services overview, our-work highlights.
- **Services**: catalogue index with a drill-down detail page per service.
- **Our Works**: project showcase with per-project case study pages.
- **About**: multi-section narrative covering approach, values, toolkit, and journey.
- **Admin**: authenticated editor for services, works, and contact content.

## Technical Notes

Next.js App Router, TypeScript, Tailwind, Supabase (auth + data). Backend components are separated from public components; \`src/app/lib/ourworksServer.ts\` handles server-side data access. CAPTCHA verification lives at \`app/api/verify-captcha/route.ts\`.`,
    tags: ["Next.js", "TypeScript", "Supabase", "CMS", "Tailwind"],
    thumbnail: null,
    live_url: "https://www.k2digitalmedia.ca/",
    repo_url: "https://github.com/K-Keerthivasan/LandingPage",
    featured: true,
    published: true,
    sort_order: 10,
  },
  {
    slug: "resume-studio",
    title: "Resume Studio",
    subtitle: "Automatic resume generator",
    category: "automation",
    short_description:
      "A self-hosted, truth-only job application engine. Feed it a job posting and it produces a tailored, ATS-friendly resume, cover letter, and application email, generated locally, rendered to DOCX/PDF, and incapable of inventing a single fact about you.",
    content: `## Project Overview

Resume Studio solves the core problem with AI-written resumes: they lie. Most tools happily invent an employer, stretch a date, or manufacture a metric to fit the job description, which is exactly the kind of thing that ends an application when a recruiter checks.

This engine is built around a deterministic truth-guard. Every generated line is grounded in a single master profile, and the guard enforces it programmatically: it will never invent employers, dates, titles, degrees, certifications, metrics, or skills. The AI is allowed to reframe and prioritise what is true; it is not allowed to add.

Everything runs locally through Ollama. No job history, no salary details, and no personal data leaves the machine.

## Core Features

- **Truth-guarded generation**: a deterministic validator sits between the model and the output, rejecting any claim not traceable to the master profile.
- **Three artifacts per job**: tailored resume, cover letter, and application email, generated together from one posting.
- **Role personas**: the same true work history, framed for different lanes (IT support, web dev, integration) without changing any underlying fact.
- **DOCX and PDF rendering**: ATS-friendly output ready to submit, not markdown you have to reformat.
- **Bulk CSV mode**: run a batch of postings through in one pass instead of one at a time.
- **Browser job scraper**: a Tampermonkey userscript saves LinkedIn and Indeed postings straight into the local collector dashboard.
- **Library view**: every generated application stored and searchable, so you can see what you sent where.
- **n8n-ready HTTP APIs**: the whole engine is callable from automation workflows, not just the UI.
- **Fully local and private**: generation via Ollama on your own hardware; nothing sent to a hosted model.

## Interface Highlights

- **Generate**: paste or pull a job posting, pick a persona, get the three documents.
- **Bulk**: CSV in, batch of tailored applications out.
- **Scraper**: the collector dashboard showing jobs captured from the browser, ready to generate against.
- **Library**: history of everything generated, by job and company.

## Technical Notes

Python 3.11+, packaged as \`automatic-resume-generator\`. The web app is served by a Python API on port 8088, with the scraper collector as a separate service on port 8765. The generation core is separated from rendering, so personas and templates change without touching the truth-guard. Docker setup included. The documentation set covers architecture, API, personas, storage, privacy, and auto-apply.`,
    tags: ["Python", "Ollama", "Local AI", "Automation", "Docker"],
    thumbnail: null,
    live_url: null,
    repo_url: "https://github.com/K-Keerthivasan/Jobassistant_Local_Streamlit",
    featured: false,
    published: true,
    sort_order: 20,
  },
  {
    slug: "k2-press",
    title: "K2 Press",
    subtitle: "Local-AI social content studio",
    category: "automation",
    short_description:
      "A self-hosted, local-AI content studio for Instagram and social media. Build branded posts from your own idea or automatically from trending news, edit every pixel, and publish through Postiz: multi-brand, multi-channel, fully config-driven.",
    content: `## Project Overview

K2 Press is a content studio that runs on your own machine. It handles the full loop from "what should I post" to "it's scheduled": sourcing ideas, writing copy, designing the slides, and pushing to the platform, without a subscription and without sending brand data to a third-party AI service.

It is built multi-brand from the ground up. Logos, colour palettes, RSS feeds, and connected channels all live in config, so one install runs several brands side by side. Only a generic template ships in the repo; real brand config and keys stay gitignored.

## Core Features

- **Two creation modes**: *Manual*: your idea plus notes and images, and the AI builds the carousel and suggests angles. *Auto*: fetch and AI-score RSS and trending stories, then generate from the winners.
- **Nine post formats**: carousel, square, story, X/Twitter, quote, comparison, breaking, listicle, and LinkedIn.
- **Video output**: 9:16 Reels and video carousels generated from YouTube trailers.
- **Full slide editor**: edit every line of copy, fetch/upload/paste/URL images per slide, live preview, a template editor, and a Fabric.js canvas for hand-laying-out a slide when the template is not right.
- **Review-and-approve gate**: nothing auto-publishes. Posts go to Postiz as drafts by default and wait for sign-off.
- **Publish anywhere Postiz supports**: Instagram Business/Creator, plus Facebook, LinkedIn, X, TikTok, YouTube, and Threads.
- **Multi-brand, config-driven**: copy \`config.example.yaml\`, add brands, bring your own logo, colours, feeds, and channels.
- **Local and private**: runs on a local LLM (Hermes or Ollama); brand data and API keys never leave the machine.

## Workflow Highlights

- **Source**: auto-fetch from RSS and trending feeds, with AI scoring to rank what is worth posting.
- **Generate**: pick a format, let the model draft copy and slide structure.
- **Edit**: refine text per slide, swap images, or drop into the Fabric.js canvas for manual layout.
- **Approve and publish**: review the finished post, then send to Postiz as a draft or schedule it.

## Technical Notes

Python with a Docker Compose stack. Modular by concern: separate modules for feeds, filtering, images, LLM calls, planning, rendering, and Postiz publishing, with a local database for post state. Documentation covers architecture, configuration, publishing/channels, and setup.`,
    tags: ["Python", "Local AI", "Docker", "Postiz", "Content Automation"],
    thumbnail: null,
    live_url: null,
    repo_url: "https://github.com/K-Keerthivasan/K2_Post_Streamlit_Local",
    featured: false,
    published: true,
    sort_order: 30,
  },
  {
    slug: "job-scraper-collector",
    title: "Job Scraper Collector",
    subtitle: "Browser-side job capture service",
    category: "automation",
    short_description:
      "A local collector service paired with browser userscripts that capture job postings from LinkedIn and Indeed straight into a local store, the front end of the resume pipeline.",
    content: `## Project Overview

Job boards actively resist scraping, and API access to posting data is either gated or nonexistent. This flips the approach: instead of scraping from the outside, it captures from inside the browser session you are already logged into.

A Tampermonkey userscript sits on the job board page and sends the posting to a collector running on localhost. No credentials are shared, no rate limits are hit, and the captured jobs feed directly into Resume Studio for generation.

## Core Features

- **Per-board userscripts**: separate Tampermonkey scripts tuned to LinkedIn's and Indeed's page structure.
- **Local collector service**: a small Python server that receives and stores captured postings.
- **One-command start**: helper script with optional custom host/port binding.
- **Dockerised**: Compose setup for running the collector as a persistent service.
- **Feeds the resume engine**: captured jobs are consumed directly by Resume Studio's bulk and generate modes.

## Technical Notes

Python collector, Tampermonkey userscripts, Docker Compose. Runs on port 8765 by default alongside the Resume Studio app.`,
    tags: ["Python", "Tampermonkey", "Docker", "Data Capture"],
    thumbnail: null,
    live_url: null,
    repo_url: "https://github.com/K-Keerthivasan/Resume_Scraper",
    featured: false,
    published: true,
    sort_order: 40,
  },
  {
    slug: "n8n-automation-master",
    title: "n8n Automation Master",
    subtitle: "Self-hosted n8n stack",
    category: "devops",
    short_description:
      "A self-hosted n8n stack with PostgreSQL persistence and external task runners, wired so workflows execute Python from a repo-local virtualenv against a shared workspace.",
    content: `## Project Overview

Stock n8n makes running custom Python awkward: you either rebuild the container image every time you need a package, or you are stuck with whatever is baked in. This setup removes that friction.

The repo is mounted into both the n8n container and the task-runner container at the same absolute path, and n8n is pointed at \`.venv/bin/python\` inside it. Add a package to the local virtualenv on the host and workflows can use it immediately: no rebuild, no image push.

## Core Features

- **PostgreSQL persistence**: workflow and execution history in a real database, not SQLite.
- **External task runners**: execution isolated from the main n8n process.
- **Shared repo-local virtualenv**: \`.venv\` on the host is what n8n executes Python with.
- **Shared workspace**: \`workspace/\` mounted into both containers for scripts, data, and generated files.
- **Exposed file directory**: \`public/\` surfaces inside the n8n container at \`/home/node/files\`.
- **Custom images**: separate Dockerfiles for the n8n service and the task runners.

## Security Note

Worth being explicit about: this removes n8n's file allowlist restriction. It does not remove Docker isolation, n8n can reach what the containers can reach, not the full host, but it is a deliberately more permissive setup than stock, intended for a single-operator self-hosted box.

## Technical Notes

Docker Compose, PostgreSQL, Python 3, custom \`Dockerfile.n8n\` and \`Dockerfile.runners\`. Setup and usage documented in \`Setup.md\`.`,
    tags: ["n8n", "Docker", "PostgreSQL", "Python", "Self-hosted"],
    thumbnail: null,
    live_url: null,
    repo_url: "https://github.com/K-Keerthivasan/n8n-automation-master",
    featured: false,
    published: true,
    sort_order: 50,
  },
  {
    slug: "website-template-library",
    title: "Website Template Library",
    subtitle: "13 production-ready Next.js templates",
    category: "web-design",
    short_description:
      "A library of 13 production-ready Next.js website templates, one per industry vertical, each built on Next.js 16 and React 19 with Supabase, and carrying the specific integrations that vertical actually needs.",
    content: `## Project Overview

Most client projects start from the same place: a business needs a site that does a handful of predictable things for its industry. A restaurant needs reservations and a menu. An LMS needs video and course payments. A marketplace needs search and seller payouts.

This library front-loads that work. Thirteen templates, each a complete Next.js application rather than a theme: real auth, real data layer, real payment and search integrations wired up, so a client build starts from a working product instead of a blank page.

Every template runs the same modern baseline: Next.js 16, React 19, TypeScript, Tailwind, and Supabase for auth and data. What differs is what each vertical genuinely requires.

## The 13 Verticals

| Template | Built for | Vertical-specific stack |
| --- | --- | --- |
| Blog / Magazine | Publishers, content sites | MDX content, Algolia search, sitemap generation |
| Booking & Appointments | Service businesses | Stripe payments, date-fns scheduling, Framer Motion |
| Business / Corporate | Professional services | Framer Motion, form validation |
| CRM / Admin Dashboard | Internal tools | TanStack Query + Table, Base UI, Phosphor icons |
| E-commerce Store | Product retail | Stripe checkout, TanStack Query, Cloudinary media |
| Events / Conference | Ticketed events | Stripe, Base UI, Hugeicons |
| Healthcare / Clinic | Medical practices | Framer Motion, Phosphor icons, form validation |
| LMS / Courses | Education platforms | Mux video player, Stripe payments, Hugeicons |
| Marketplace / Directory | Multi-vendor platforms | Algolia search, Stripe, Hugeicons |
| Portfolio / Agency | Creative studios | Lenis smooth scroll, Base UI |
| Real Estate | Property listings | Mapbox GL maps, Algolia search, next-themes |
| Restaurant / Food | Hospitality | Stripe, date-fns, reservation flows |
| SaaS Landing | Software products | Stripe, Radix UI (accordion, tabs, tooltip) |

## Shared Foundation

- Next.js 16 App Router with TypeScript throughout.
- Supabase: auth, database, and an SSR-safe client (\`@supabase/ssr\`).
- React Hook Form + resolvers for validated forms across every template.
- Tailwind with a consistent component layer (\`class-variance-authority\`, \`clsx\`).
- \`next-sitemap\` and typechecking scripts wired into the build.

## Reference

Each template lives in its own repository, searchable under the \`Template\` keyword.`,
    tags: ["Next.js 16", "React 19", "Supabase", "TypeScript", "Templates"],
    thumbnail: null,
    live_url: null,
    repo_url:
      "https://github.com/K-Keerthivasan?tab=repositories&q=Template",
    featured: false,
    published: true,
    sort_order: 60,
  },
  {
    slug: "abul-fazal-architecture-portfolio",
    title: "Abul Fazal Architecture Portfolio",
    subtitle: "Architecture & BIM portfolio",
    category: "web-design",
    short_description:
      "A premium one-page portfolio for an architecture and BIM specialist, with an in-page viewer for drawing sets and a secure server-side contact pipeline.",
    content: `## Project Overview

Architecture portfolios have a specific problem: the work is large-format drawings and plan sets, not web images. This build handles that directly: PDF drawing sets render in-page rather than forcing a download, so a prospective client can look through a project the way it was actually produced.

The site is a single-page premium layout built on the Next.js App Router, designed around large visual work with the credibility signals a professional practice needs.

## Core Features

- **In-page PDF viewing**: drawing sets and plan documents open inside the site via \`react-pdf\`, no download required.
- **One-page premium layout**: hero, about, project grid, and contact in a single scroll.
- **Secure contact pipeline**: server-side CAPTCHA validation and delivery through Resend, with the API key never exposed to the browser.
- **Full field validation**: every field validated plus email format checking before send.
- **Content-editable structure**: projects live in a typed array with category, title, description, button, and tags, documented for handoff.
- **Documented handoff**: the README marks exactly which files carry profile, contact, footer, and placeholder content so the client can maintain it.

## Page Sections

- **Hero**: full-bleed architectural render.
- **About**: practice background and profile.
- **Projects**: card grid, each supporting real images, plan previews, PDF cover thumbnails, or direct document links.
- **Contact**: validated form with server-side CAPTCHA and Resend delivery.

## Technical Notes

Next.js App Router, TypeScript, Tailwind CSS, react-pdf, Resend. The contact flow is split across \`components/Contact.tsx\`, \`app/api/contact/route.ts\`, \`lib/resend.ts\`, and \`lib/validateCaptcha.ts\`.`,
    tags: ["Next.js", "TypeScript", "react-pdf", "Resend", "Tailwind"],
    thumbnail: null,
    live_url: null,
    repo_url: "https://github.com/K-Keerthivasan/fazal-portfolio",
    featured: false,
    published: true,
    sort_order: 70,
  },
  {
    slug: "dev-portfolio-2026",
    title: "Dev Portfolio 2026",
    subtitle: "WebGL water developer portfolio",
    category: "web-design",
    short_description:
      "A multi-page developer portfolio built on Next.js with a custom interactive WebGL water background that responds to scroll and pointer movement.",
    content: `## Project Overview

A portfolio that demonstrates capability by being the demo. The centrepiece is a hand-built 2D water surface rendered in WebGL, ripples, bubbles, and stylised shading, with the water level driven by scroll position, easing from 10% to 80% of the viewport as you move down the page.

Structured as three pages rather than a single scroll, with a shared centred nav and a contact modal, so the content has room to be read properly.

## Core Features

- **Interactive WebGL water background**: custom 2D water surface with ripples, bubbles, and stylised shading, reacting to pointer movement.
- **Scroll-driven water level**: eased motion from 10% to 80% as the page scrolls.
- **Multi-page architecture**: Home, About, and Projects with shared navigation.
- **Contact modal**: email and phone surfaced without leaving the page.
- **Categorised project grid**: projects grouped by type (featured, web design, automation, DevOps, game dev, legacy) with tag chips and live/repo links per card.
- **Scroll-reveal animations**: Framer Motion card reveals on enter.
- **Resume block**: downloadable resume served directly from the site.
- **Experience roadmap and timeline**: career history as a visual progression.
- **Before/after slider**: visual comparison component for project work.

## Page Highlights

- **Home**: hero over the water background, stat chips, badge row.
- **About**: experience roadmap, timeline, toolkit, downloadable resume.
- **Projects**: featured website highlight card, then all projects grouped by category with tag filtering.

## Technical Notes

Next.js App Router, React, TypeScript, Tailwind CSS, Three.js + React Three Fiber for the water shader, Framer Motion for reveals. Project content is served from a Supabase-backed CMS with a local typed fallback, so content updates never touch component code.`,
    tags: ["Next.js", "Three.js", "WebGL", "Framer Motion", "Supabase"],
    thumbnail: "https://i.imgur.com/DqtLY2r.png",
    live_url: "https://dev.kkvasan.ca/",
    repo_url: "https://github.com/K-Keerthivasan/dev-portfolio-2026",
    featured: false,
    published: true,
    sort_order: 80,
  },
  {
    slug: "film-portfolio-2026",
    title: "Film Portfolio 2026",
    subtitle: "Cinematic VFX portfolio",
    category: "web-design",
    short_description:
      "A VFX and film portfolio built as a cinematic experience: projector-style hero, reel video sections, and smooth scroll-driven motion throughout.",
    content: `## Project Overview

A film portfolio should feel like the medium it is showcasing. This one is built around motion: a projector-styled hero, full-bleed reel video sections, and momentum-based smooth scrolling that makes the whole page move like footage rather than a document.

Built on the Next.js App Router with SEO handled properly, generated sitemap and robots configuration, so the work is discoverable as well as good-looking.

## Core Features

- **Projector-style hero**: cinematic entry treatment setting the tone immediately.
- **Reel video sections**: full-bleed showreel playback integrated into the page flow.
- **Smooth momentum scrolling**: Lenis-driven scroll with eased page transitions between routes.
- **Animated background layers**: custom canvas and gradient background treatments.
- **Experience roadmap**: career and project progression as a visual timeline.
- **Gear rack**: equipment and toolset showcase, with technology icons mapped from a data file.
- **Bento-style about section**: modular grid layout for background and capability.
- **Dedicated gallery route**: separate gallery page with its own layout, driven by a typed data file.
- **Sticky navigation**: persistent nav that tracks section position.
- **SEO configured**: generated \`sitemap.ts\` and \`robots.ts\`.

## Page Highlights

- **Home**: projector hero, reel video, about bento, experience roadmap, gear rack.
- **Gallery**: dedicated showcase route with its own layout and data source.
- **About**: background, timeline, and capability detail.

## Technical Notes

Next.js App Router, TypeScript, Lenis smooth scroll, canvas-based background effects, scroll-triggered animation components. Gallery content and the technology icon map live in \`src/data/\`.`,
    tags: ["Next.js", "Lenis", "Canvas", "TypeScript", "VFX"],
    thumbnail: "https://i.imgur.com/5VhAmJl.png",
    live_url: "https://film.kkvasan.ca/",
    repo_url: "https://github.com/K-Keerthivasan/film-portfolio-2026",
    featured: false,
    published: true,
    sort_order: 90,
  },
  {
    slug: "zainab-portfolio",
    title: "Zainab Portfolio",
    subtitle: "Actor portfolio site",
    category: "web-design",
    short_description:
      "A portfolio site for an actor, built with Vite and TypeScript and deployed on Vercel.",
    content: `## Project Overview

A performer's portfolio, headshots, reel, credits, and contact, built as a fast, lightweight React application rather than a heavy CMS build.

## Technical Notes

React, TypeScript, Vite, deployed on Vercel.`,
    tags: ["React", "TypeScript", "Vite", "Portfolio"],
    thumbnail: "https://i.imgur.com/jjIPM2R.png",
    live_url: "https://zainab-actor.web.app/",
    repo_url: "https://github.com/K-Keerthivasan/zainab-portfolio",
    featured: false,
    published: true,
    sort_order: 100,
  },
  {
    slug: "linker-2026",
    title: "Linker 2026",
    subtitle: "Personal link hub",
    category: "web-design",
    short_description: "Personal portfolio and link hub for 2026.",
    content: `## Project Overview

The central landing page that ties the other sites together, a personal link hub and short-form introduction pointing to the dev portfolio, film portfolio, and business site.`,
    tags: ["Web", "Portfolio", "Brand"],
    thumbnail: "https://i.imgur.com/j9UE3N9.png",
    live_url: "https://kkvasan.ca/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 110,
  },
  {
    slug: "serenity-laser-medical-centre",
    title: "Serenity Laser Medical Centre",
    subtitle: "Clinic website",
    category: "web-design",
    short_description: "Website for a laser medical clinic.",
    content: `## Project Overview

A client website for a laser medical clinic: services, treatment information, and enquiry contact.`,
    tags: ["Web", "Business", "Healthcare"],
    thumbnail: "https://i.imgur.com/CfFwXkF.png",
    live_url: "https://serenitylasermedicalcentre.ca/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 120,
  },
  {
    slug: "konnect-digital-agency",
    title: "Konnect Digital Agency Website",
    subtitle: "Agency marketing site",
    category: "web-design",
    short_description: "Website for a digital agency.",
    content: `## Project Overview

A marketing website for a digital agency: service positioning, portfolio, and lead capture.`,
    tags: ["Web", "Business", "Agency"],
    thumbnail: "https://i.imgur.com/vFhQtx3.png",
    live_url: "https://konnectdigital.com.au/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 130,
  },
  {
    slug: "custom-game-engine-opengl",
    title: "Custom Built Game Engine with OpenGL",
    subtitle: "Graphics + physics pipeline",
    category: "game-dev",
    short_description:
      "Custom engine with lighting, animation, and physics/collision using PhysX.",
    content: `## Project Overview

A game engine built from the ground up in C++ against OpenGL, covering the full real-time pipeline: a lighting model, skeletal animation, and physics and collision handled through PhysX.

## Technical Notes

C++, OpenGL, PhysX.`,
    tags: ["C++", "OpenGL", "Physics", "Animation"],
    thumbnail:
      "https://img.itch.zone/aW1nLzE1ODM1NDI2LnBuZw==/315x250%23c/kU9lrx.png",
    live_url: null,
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 140,
  },
  {
    slug: "og-portfolio",
    title: "OG Portfolio",
    subtitle: "Original portfolio site",
    category: "legacy",
    short_description: "Original portfolio website deployed with Firebase.",
    content: `## Project Overview

The first portfolio site, deployed on Firebase Hosting. Kept as a record of where the work started.`,
    tags: ["Web", "Portfolio", "Firebase"],
    thumbnail: "https://i.imgur.com/oJhc2Yv.png",
    live_url: "https://kkvasan-portflio.web.app/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 200,
  },
  {
    slug: "original-linker-website",
    title: "Original Linker Website",
    subtitle: "First linker site",
    category: "legacy",
    short_description: "Original Linker portfolio website.",
    content: `## Project Overview

The first version of the personal link hub, deployed on Firebase Hosting.`,
    tags: ["Web", "Portfolio", "Brand"],
    thumbnail: "https://i.imgur.com/r7twSQ8.png",
    live_url: "https://kkvasan-linker.web.app/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 210,
  },
  {
    slug: "old-film-portfolio",
    title: "Old Film Portfolio",
    subtitle: "Early film showcase",
    category: "legacy",
    short_description: "Earlier film portfolio site.",
    content: `## Project Overview

The earlier film and VFX showcase, superseded by Film Portfolio 2026.`,
    tags: ["Web", "Media", "Portfolio"],
    thumbnail: "https://i.imgur.com/lGazkkv.png",
    live_url: "https://kk-film-portfolio.web.app/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 220,
  },
  {
    slug: "original-dev-portfolio",
    title: "Original Dev Portfolio",
    subtitle: "Early dev portfolio",
    category: "legacy",
    short_description: "Original developer portfolio site.",
    content: `## Project Overview

The earlier developer portfolio, superseded by Dev Portfolio 2026.`,
    tags: ["Web", "Developer", "Portfolio"],
    thumbnail: "https://i.imgur.com/6WOmPVV.png",
    live_url: "https://kk-dev-portfolio.web.app/",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 230,
  },
  {
    slug: "blog-website",
    title: "Blog Website",
    subtitle: "Full-stack blogging platform",
    category: "legacy",
    short_description:
      "Blog platform with frontend and backend features for publishing and uploading content.",
    content: `## Project Overview

A full-stack blogging platform with authoring, publishing, and content upload handled end to end.`,
    tags: ["Web", "Full-stack", "Content"],
    thumbnail: "https://i.imgur.com/E4gj424.png",
    live_url: "https://kk-blog-site.web.app",
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 240,
  },
  {
    slug: "k2-jkr-brand-system",
    title: "K2 x JKR Brand System",
    subtitle: "Design tokens and social templates for two brands",
    category: "graphic-design",
    short_description:
      "I fixed the colour and font drift across both brands' social templates, rebuilt them as one token system, and designed post, Reels and platform kits in three colourways each.",
    content: `## The problem

Two brands, years of templates and no single source of truth: the K2 templates used four different blues, JKR three reds, and the fonts changed from post to post.

## The system

- **Tokens**: one palette per brand (K2 navy #0A0F1E with teal #00B4C8 and green #00C896; JKR black #0B0B0F with red #ED1C24) plus accessible text tints.
- **Type**: Roboto for headlines and body (K2 bold sentence case, JKR black uppercase) and Roboto Mono for labels.
- **Colourways**: three per brand (K2 Navy, Teal and Light; JKR Black, Red and White), so a feed stays varied but on-brand.
- **Safe zones**: 9:16 keeps 250 px top and 300 px bottom clear; banners keep the left 22% clear for avatars.

## Deliverables

| Kit | Contents |
| --- | --- |
| Posts | Title, content, quote, offer, breaking, outro, each in 3 colourways |
| Reels | Hook, caption, tips, quote, split, brief and end cards |
| Platforms | YouTube thumbnails, LinkedIn banners, Pinterest pins, avatars, highlight covers |

The templates are HTML/CSS, so my automation tools (K2 Press and Reels Studio) render them directly.`,
    tags: ["Brand Identity", "Design Tokens", "Social Templates", "Graphic Design"],
    thumbnail: "/work/brand-system.webp",
    gallery: [
      { src: "/work/brand-system.webp", caption: "Brand system v2: tokens, type, colourways and safe zones" },
      { src: "/work/k2-variations.webp", caption: "K2 post layouts in the Navy, Teal and Light colourways" },
      { src: "/work/jkr-variations.webp", caption: "JKR post layouts in the Black, Red and White colourways" },
      { src: "/work/k2-reels.webp", caption: "K2 Reels kit" },
      { src: "/work/jkr-reels.webp", caption: "JKR Reels kit" },
      { src: "/work/k2-platforms.webp", caption: "K2 thumbnails, banners, pins and highlight covers" },
    ],
    live_url: null,
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 2000,
  },
  {
    slug: "brand-concept-series",
    title: "Brand Concept Series",
    subtitle: "Unofficial spec work for well-known brands",
    category: "graphic-design",
    short_description:
      "Self-initiated concepts across packaging, out-of-home, social ads, editorial and stationery. Not affiliated with or endorsed by the brands shown.",
    content: `## Why

Spec briefs keep my range honest: each piece picks one brand, one format and one line of strategy, then designs to it.

## The set

- **Nike**: "Run the city" billboard for a 5 AM running club.
- **Spotify**: Wrapped Instagram story ads.
- **Penguin Classics**: a Frankenstein cover built on a stitched, lightning-split title.
- **WIRED**: "The machines are dreaming" cover.
- **LaCroix**: a summer can range.
- **Starbucks**: holiday cups.
- **Duolingo**: "Your streak misses you" bus-shelter poster.
- **Patagonia**: stationery and identity set.

All brand names and marks belong to their owners. These are portfolio concepts only.`,
    tags: ["Packaging", "Advertising", "Editorial", "Concept Work"],
    thumbnail: "/work/spotify-wrapped-ads.webp",
    gallery: [
      { src: "/work/nike-billboard.webp", caption: "Nike concept: Run the city billboard" },
      { src: "/work/spotify-wrapped-ads.webp", caption: "Spotify concept: Wrapped story ads" },
      { src: "/work/penguin-frankenstein.webp", caption: "Penguin Classics concept: Frankenstein cover" },
      { src: "/work/wired-cover.webp", caption: "WIRED concept: magazine cover" },
      { src: "/work/lacroix-cans.webp", caption: "LaCroix concept: summer cans" },
      { src: "/work/starbucks-holiday-cups.webp", caption: "Starbucks concept: holiday cups" },
      { src: "/work/duolingo-bus-shelter.webp", caption: "Duolingo concept: bus-shelter poster" },
      { src: "/work/patagonia-stationery.webp", caption: "Patagonia concept: stationery set" },
    ],
    live_url: null,
    repo_url: null,
    featured: false,
    published: true,
    sort_order: 2001,
  },
];
