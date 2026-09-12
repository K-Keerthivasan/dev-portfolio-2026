/**
 * Content destined for the K2 Digital Media `our-works` table.
 *
 * `content` is HTML in the house style the existing rows use (Tiptap/ProseMirror
 * output): <h3> emoji headings, <hr> section rules, <ul><li><p> feature lists,
 * and <table> with explicit colgroup/colspan attributes. Generated through the
 * small builders below so the markup stays consistent and correctly escaped.
 *
 * Rows are matched on `route`, which is this table's slug column.
 */

// ---- html builders ----------------------------------------------------------

const esc = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/**
 * Inline markup: **bold**, *italic*, `code`, and bare URLs turned into links.
 * Escaping runs first, so the tags added afterwards survive intact.
 */
function inline(text: string) {
  return esc(text)
    .replace(
      /(https?:\/\/[^\s<]+[^\s<.,)])/g,
      '<a target="_blank" rel="noopener noreferrer nofollow" href="$1">$1</a>'
    )
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

const h3 = (text: string) => `<h3>${inline(text)}</h3>`;
const p = (text: string) => `<p>${inline(text)}</p>`;
const hr = "<hr>";

const ul = (items: string[]) =>
  `<ul>${items.map((item) => `<li><p>${inline(item)}</p></li>`).join("")}</ul>`;

function table(headers: string[], rows: string[][]) {
  const cols = headers
    .map(() => `<col style="min-width: 25px">`)
    .join("");
  const head = headers
    .map(
      (cell) =>
        `<th colspan="1" rowspan="1"><p><strong>${inline(cell)}</strong></p></th>`
    )
    .join("");
  const body = rows
    .map(
      (row) =>
        `<tr>${row
          .map(
            (cell) =>
              `<td colspan="1" rowspan="1"><p>${inline(cell)}</p></td>`
          )
          .join("")}</tr>`
    )
    .join("");
  return `<table style="min-width: 50px"><colgroup>${cols}</colgroup><tbody><tr>${head}</tr>${body}</tbody></table>`;
}

const section = (heading: string, ...blocks: string[]) =>
  [h3(heading), ...blocks].join("");

const doc = (...parts: string[]) => parts.join(hr);

// ---- row shape --------------------------------------------------------------

export type OurWorksRow = {
  /** Slug column in this table. Used to match existing rows. */
  route: string;
  title: string;
  category: string;
  type: string;
  description: string;
  content: string;
  thumbnailURL: string | null;
  videoURL: string;
  demo_link: string | null;
};

// ---- content ----------------------------------------------------------------

export const ourWorksContent: OurWorksRow[] = [
  {
    route: "resume-studio",
    title: "Resume Studio – Truth-Guarded Resume & Application Generator",
    category: "automation",
    type: "image",
    description:
      "A self-hosted, truth-only job application engine. Feed it a job posting and it produces a tailored, ATS-friendly resume, cover letter, and application email — generated locally, rendered to DOCX/PDF, and incapable of inventing a single fact about you.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "Resume Studio solves the core problem with AI-written resumes: they lie. Most tools happily invent an employer, stretch a date, or manufacture a metric to fit the job description — which is exactly the kind of thing that ends an application when a recruiter checks."
        ),
        p(
          "This engine is built around a **deterministic truth-guard**. Every generated line is grounded in a single master profile, and the guard enforces it programmatically — it will never invent employers, dates, titles, degrees, certifications, metrics, or skills. The AI is allowed to reframe and prioritise what is true; it is not allowed to add."
        ),
        p(
          "Everything runs locally through Ollama. No job history, no salary details, and no personal data leaves the machine."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**Truth-guarded generation** — a deterministic validator sits between the model and the output, rejecting any claim not traceable to the master profile.",
          "**Three artifacts per job** — tailored resume, cover letter, and application email, generated together from one posting.",
          "**Role personas** — the same true work history, framed for different lanes (IT support, web dev, integration) without changing any underlying fact.",
          "**DOCX and PDF rendering** — ATS-friendly output ready to submit, not markdown you have to reformat.",
          "**Bulk CSV mode** — run a batch of postings through in one pass instead of one at a time.",
          "**Browser job scraper** — a Tampermonkey userscript saves LinkedIn and Indeed postings straight into the local collector dashboard.",
          "**Library view** — every generated application stored and searchable, so you can see what you sent where.",
          "**n8n-ready HTTP APIs** — the whole engine is callable from automation workflows, not just the UI.",
          "**Fully local & private** — generation via Ollama on your own hardware; nothing sent to a hosted model.",
        ])
      ),
      section(
        "🖥️ Interface Highlights",
        ul([
          "**Generate** — paste or pull a job posting, pick a persona, get the three documents.",
          "**Bulk** — CSV in, batch of tailored applications out.",
          "**Scraper** — the collector dashboard showing jobs captured from the browser, ready to generate against.",
          "**Library** — history of everything generated, by job and company.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Python 3.11+, packaged as `automatic-resume-generator`. The web app is served by a Python API on port 8088, with the scraper collector as a separate service on port 8765. The generation core is separated from rendering, so personas and templates change without touching the truth-guard. Docker setup included. The documentation set covers architecture, API, personas, storage, privacy, and auto-apply."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Language", "Python 3.11+"],
            ["Local AI", "Ollama"],
            ["Rendering", "DOCX + PDF"],
            ["Deployment", "Docker"],
            ["Automation", "n8n-ready HTTP APIs"],
          ]
        )
      ),
      section(
        "🌐 Reference",
        p(
          "Repo: https://github.com/K-Keerthivasan/Jobassistant_Local_Streamlit"
        )
      )
    ),
    thumbnailURL: null,
    videoURL: "",
    demo_link: null,
  },
  {
    route: "k2-press",
    title: "K2 Press – Local-AI Social Content Studio",
    category: "automation",
    type: "image",
    description:
      "A self-hosted, local-AI content studio for Instagram and social media. Build branded posts from your own idea or automatically from trending news, edit every pixel, and publish through Postiz — multi-brand, multi-channel, fully config-driven.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "K2 Press is a content studio that runs on your own machine. It handles the full loop from \"what should I post\" to \"it's scheduled\" — sourcing ideas, writing copy, designing the slides, and pushing to the platform — without a subscription and without sending brand data to a third-party AI service."
        ),
        p(
          "It is built **multi-brand** from the ground up. Logos, colour palettes, RSS feeds, and connected channels all live in config, so one install runs several brands side by side. Only a generic template ships in the repo; real brand config and keys stay gitignored."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**Two creation modes** — ✍️ Manual: your idea plus notes and images, and the AI builds the carousel and suggests angles. 📡 Auto: fetch and AI-score RSS and trending stories, then generate from the winners.",
          "**Nine post formats** — carousel, square, story, X/Twitter, quote, comparison, breaking, listicle, and LinkedIn.",
          "**Video output** — 9:16 Reels and video carousels generated from YouTube trailers.",
          "**Full slide editor** — edit every line of copy, fetch/upload/paste/URL images per slide, live preview, a template editor, and a Fabric.js canvas for hand-laying-out a slide when the template is not right.",
          "**Review-and-approve gate** — nothing auto-publishes. Posts go to Postiz as drafts by default and wait for sign-off.",
          "**Publish anywhere Postiz supports** — Instagram Business/Creator, plus Facebook, LinkedIn, X, TikTok, YouTube, and Threads.",
          "**Multi-brand, config-driven** — copy `config.example.yaml`, add brands, bring your own logo, colours, feeds, and channels.",
          "**Local & private** — runs on a local LLM (Hermes or Ollama); brand data and API keys never leave the machine.",
        ])
      ),
      section(
        "🖥️ Workflow Highlights",
        ul([
          "**Source** — auto-fetch from RSS and trending feeds, with AI scoring to rank what is worth posting.",
          "**Generate** — pick a format, let the model draft copy and slide structure.",
          "**Edit** — refine text per slide, swap images, or drop into the Fabric.js canvas for manual layout.",
          "**Approve & publish** — review the finished post, then send to Postiz as a draft or schedule it.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Python with a Docker Compose stack. Modular by concern — separate modules for feeds, filtering, images, LLM calls, planning, rendering, and Postiz publishing, with a local database for post state. Documentation covers architecture, configuration, publishing/channels, and setup."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Language", "Python"],
            ["Local AI", "Hermes / Ollama"],
            ["Publishing", "Postiz"],
            ["Canvas editing", "Fabric.js"],
            ["Deployment", "Docker Compose"],
          ]
        )
      ),
      section(
        "🌐 Reference",
        p("Repo: https://github.com/K-Keerthivasan/K2_Post_Streamlit_Local")
      )
    ),
    thumbnailURL: null,
    videoURL: "",
    demo_link: null,
  },
  {
    route: "job-scraper-collector",
    title: "Job Scraper Collector – Browser-Side Job Capture Service",
    category: "automation",
    type: "image",
    description:
      "A local collector service paired with browser userscripts that capture job postings from LinkedIn and Indeed straight into a local store — the front end of the resume pipeline.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "Job boards actively resist scraping, and API access to posting data is either gated or nonexistent. This flips the approach: instead of scraping from the outside, it captures from inside the browser session you are already logged into."
        ),
        p(
          "A Tampermonkey userscript sits on the job board page and sends the posting to a collector running on localhost. No credentials are shared, no rate limits are hit, and the captured jobs feed directly into Resume Studio for generation."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**Per-board userscripts** — separate Tampermonkey scripts tuned to LinkedIn's and Indeed's page structure.",
          "**Local collector service** — a small Python server that receives and stores captured postings.",
          "**One-command start** — helper script with optional custom host/port binding.",
          "**Dockerised** — Compose setup for running the collector as a persistent service.",
          "**Feeds the resume engine** — captured jobs are consumed directly by Resume Studio's bulk and generate modes.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Python collector, Tampermonkey userscripts, Docker Compose. Runs on port 8765 by default alongside the Resume Studio app."
        )
      ),
      section(
        "🌐 Reference",
        p("Repo: https://github.com/K-Keerthivasan/Resume_Scraper")
      )
    ),
    thumbnailURL: null,
    videoURL: "",
    demo_link: null,
  },
  {
    route: "n8n-automation-master",
    title: "n8n Automation Master – Self-Hosted Workflow Stack",
    category: "devops",
    type: "image",
    description:
      "A self-hosted n8n stack with PostgreSQL persistence and external task runners, wired so workflows execute Python from a repo-local virtualenv against a shared workspace.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "Stock n8n makes running custom Python awkward: you either rebuild the container image every time you need a package, or you are stuck with whatever is baked in. This setup removes that friction."
        ),
        p(
          "The repo is mounted into both the n8n container and the task-runner container at the same absolute path, and n8n is pointed at `.venv/bin/python` inside it. Add a package to the local virtualenv on the host and workflows can use it immediately — no rebuild, no image push."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**PostgreSQL persistence** — workflow and execution history in a real database, not SQLite.",
          "**External task runners** — execution isolated from the main n8n process.",
          "**Shared repo-local virtualenv** — `.venv` on the host is what n8n executes Python with.",
          "**Shared workspace** — `workspace/` mounted into both containers for scripts, data, and generated files.",
          "**Exposed file directory** — `public/` surfaces inside the n8n container at `/home/node/files`.",
          "**Custom images** — separate Dockerfiles for the n8n service and the task runners.",
        ])
      ),
      section(
        "⚠️ Security Note",
        p(
          "Worth being explicit about: this removes n8n's file allowlist restriction. It does not remove Docker isolation — n8n can reach what the containers can reach, not the full host — but it is a deliberately more permissive setup than stock, intended for a single-operator self-hosted box."
        )
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Docker Compose, PostgreSQL, Python 3, custom `Dockerfile.n8n` and `Dockerfile.runners`. Setup and usage documented in `Setup.md`."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Orchestration", "Docker Compose"],
            ["Database", "PostgreSQL"],
            ["Scripting", "Python 3 (repo-local .venv)"],
            ["Automation", "n8n + external task runners"],
          ]
        )
      ),
      section(
        "🌐 Reference",
        p("Repo: https://github.com/K-Keerthivasan/n8n-automation-master")
      )
    ),
    thumbnailURL: null,
    videoURL: "",
    demo_link: null,
  },
  {
    route: "abul-fazal-architecture-portfolio",
    title: "Abul Fazal – Architecture & BIM Portfolio",
    category: "web-design",
    type: "image",
    description:
      "A premium one-page portfolio for an architecture and BIM specialist, with an in-page viewer for drawing sets and a secure server-side contact pipeline.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "Architecture portfolios have a specific problem: the work is large-format drawings and plan sets, not web images. This build handles that directly — PDF drawing sets render in-page rather than forcing a download, so a prospective client can look through a project the way it was actually produced."
        ),
        p(
          "The site is a single-page premium layout built on the Next.js App Router, designed around large visual work with the credibility signals a professional practice needs."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**In-page PDF viewing** — drawing sets and plan documents open inside the site via `react-pdf`, no download required.",
          "**One-page premium layout** — hero, about, project grid, and contact in a single scroll.",
          "**Secure contact pipeline** — server-side CAPTCHA validation and delivery through Resend, with the API key never exposed to the browser.",
          "**Full field validation** — every field validated plus email format checking before send.",
          "**Content-editable structure** — projects live in a typed array with category, title, description, button, and tags, documented for handoff.",
          "**Documented handoff** — the README marks exactly which files carry profile, contact, footer, and placeholder content so the client can maintain it.",
        ])
      ),
      section(
        "🖥️ Page Sections",
        ul([
          "**Hero** — full-bleed architectural render.",
          "**About** — practice background and profile.",
          "**Projects** — card grid, each supporting real images, plan previews, PDF cover thumbnails, or direct document links.",
          "**Contact** — validated form with server-side CAPTCHA and Resend delivery.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Next.js App Router, TypeScript, Tailwind CSS, react-pdf, Resend. The contact flow is split across `components/Contact.tsx`, `app/api/contact/route.ts`, `lib/resend.ts`, and `lib/validateCaptcha.ts`."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Framework", "Next.js (App Router)"],
            ["Language", "TypeScript"],
            ["Styling", "Tailwind CSS"],
            ["Document viewing", "react-pdf"],
            ["Email delivery", "Resend"],
          ]
        )
      ),
      section(
        "🌐 Reference",
        p("Repo: https://github.com/K-Keerthivasan/fazal-portfolio")
      )
    ),
    thumbnailURL: null,
    videoURL: "",
    demo_link: null,
  },
  {
    route: "k2-digital-media",
    title: "K2 Digital Media – Company Site with Built-In CMS",
    category: "web-design",
    type: "image",
    description:
      "The company website for K2 Digital Media — a services catalogue, project showcase, and a built-in admin content editor so the site is maintained from the browser rather than from code.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "An agency site that practices what it sells. Rather than a static marketing page that needs a developer for every copy change, this build ships with its own lightweight CMS: an authenticated backend area where services, works, and contact content are edited live and stored in Supabase."
        ),
        p(
          "The public side handles the marketing job — video hero, services with drill-down detail pages, a project showcase, and a substantial About section — while the backend handles the maintenance job."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**Built-in admin CMS** — authenticated backend with a rich content editor for services, our-works entries, and contact content, persisted to Supabase.",
          "**Dynamic service pages** — a services index plus per-service detail routes generated from CMS data.",
          "**Our Works showcase** — project index with individual case-study pages per slug.",
          "**Video hero banner** — motion-led homepage opener.",
          "**Light/dark theming** — theme provider with a user-facing toggle, persisted across the site.",
          "**Protected contact form** — server-side CAPTCHA verification via a dedicated API route.",
          "**Deep About section** — intro, what-I-do, journey, toolkit, core values, how-I-work, hobbies, social links, resume download, and CTA, built as composable sections.",
          "**SEO configured** — next-sitemap wired into the build.",
        ])
      ),
      section(
        "🖥️ Page Highlights",
        ul([
          "**Home** — video hero banner, services overview, our-work highlights.",
          "**Services** — catalogue index with a drill-down detail page per service.",
          "**Our Works** — project showcase with per-project case study pages.",
          "**About** — multi-section narrative covering approach, values, toolkit, and journey.",
          "**Admin** — authenticated editor for services, works, and contact content.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Next.js App Router, TypeScript, Tailwind, Supabase (auth + data). Backend components are separated from public components; `src/app/lib/ourworksServer.ts` handles server-side data access. CAPTCHA verification lives at `app/api/verify-captcha/route.ts`."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Framework", "Next.js (App Router)"],
            ["Language", "TypeScript"],
            ["Styling", "Tailwind CSS"],
            ["Database & Auth", "Supabase (PostgreSQL + Auth)"],
            ["SEO", "next-sitemap"],
          ]
        )
      ),
      section(
        "🌐 Live Site & Reference",
        p("Live: https://www.k2digitalmedia.ca/"),
        p("Repo: https://github.com/K-Keerthivasan/LandingPage")
      )
    ),
    thumbnailURL: "https://www.k2digitalmedia.ca/Logo.png",
    videoURL: "",
    demo_link: "https://www.k2digitalmedia.ca/",
  },

  // ---- overwrites of existing rows (matched on route) ----------------------

  {
    route: "dev-portfolio",
    title: "Dev Portfolio 2026 – Interactive WebGL Developer Showcase",
    category: "web-design",
    type: "image",
    description:
      "A multi-page developer portfolio built on Next.js with a custom interactive WebGL water background that responds to scroll and pointer movement.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "A portfolio that demonstrates capability by being the demo. The centrepiece is a hand-built 2D water surface rendered in WebGL — ripples, bubbles, and stylised shading — with the water level driven by scroll position, easing from 10% to 80% of the viewport as you move down the page."
        ),
        p(
          "Structured as three pages rather than a single scroll, with a shared centred nav and a contact modal, so the content has room to be read properly."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**Interactive WebGL water background** — custom 2D water surface with ripples, bubbles, and stylised shading, reacting to pointer movement.",
          "**Scroll-driven water level** — eased motion from 10% to 80% as the page scrolls.",
          "**Multi-page architecture** — Home, About, and Projects with shared navigation.",
          "**Contact modal** — email and phone surfaced without leaving the page.",
          "**Categorised project grid** — projects grouped by type (featured, web design, automation, DevOps, game dev, legacy) with tag chips and live/repo links per card.",
          "**Scroll-reveal animations** — Framer Motion card reveals on enter.",
          "**Resume block** — downloadable resume served directly from the site.",
          "**Experience roadmap & timeline** — career history as a visual progression.",
          "**Before/after slider** — visual comparison component for project work.",
        ])
      ),
      section(
        "🖥️ Page Highlights",
        ul([
          "**Home** — hero over the water background, stat chips, badge row.",
          "**About** — experience roadmap, timeline, toolkit, downloadable resume.",
          "**Projects** — featured website highlight card, then all projects grouped by category with per-project case-study pages.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Next.js App Router, React, TypeScript, Tailwind CSS, Three.js + React Three Fiber for the water shader, Framer Motion for reveals. Project content is served from this same Supabase backend with a local typed fallback, so content updates never touch component code."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Framework", "Next.js (App Router)"],
            ["Language", "TypeScript"],
            ["3D / Shader", "Three.js + React Three Fiber"],
            ["Animation", "Framer Motion"],
            ["Styling", "Tailwind CSS"],
            ["Database", "Supabase (PostgreSQL + Auth)"],
          ]
        )
      ),
      section(
        "🌐 Live Site & Reference",
        p("Live: https://dev.kkvasan.ca/"),
        p("Repo: https://github.com/K-Keerthivasan/dev-portfolio-2026")
      )
    ),
    thumbnailURL: "https://i.imgur.com/DqtLY2r.png",
    videoURL: "",
    demo_link: "https://dev.kkvasan.ca/",
  },
  {
    route: "film-portfolio",
    title: "Film Portfolio 2026 – Cinematic VFX Showcase",
    category: "web-design",
    type: "image",
    description:
      "A VFX and film portfolio built as a cinematic experience — projector-style hero, reel video sections, and smooth scroll-driven motion throughout.",
    content: doc(
      section(
        "🧩 Project Overview",
        p(
          "A film portfolio should feel like the medium it is showcasing. This one is built around motion: a projector-styled hero, full-bleed reel video sections, and momentum-based smooth scrolling that makes the whole page move like footage rather than a document."
        ),
        p(
          "Built on the Next.js App Router with SEO handled properly — generated sitemap and robots configuration — so the work is discoverable as well as good-looking."
        )
      ),
      section(
        "✨ Core Features",
        ul([
          "**Projector-style hero** — cinematic entry treatment setting the tone immediately.",
          "**Reel video sections** — full-bleed showreel playback integrated into the page flow.",
          "**Smooth momentum scrolling** — Lenis-driven scroll with eased page transitions between routes.",
          "**Animated background layers** — custom canvas and gradient background treatments.",
          "**Experience roadmap** — career and project progression as a visual timeline.",
          "**Gear rack** — equipment and toolset showcase, with technology icons mapped from a data file.",
          "**Bento-style about section** — modular grid layout for background and capability.",
          "**Dedicated gallery route** — separate gallery page with its own layout, driven by a typed data file.",
          "**Sticky navigation** — persistent nav that tracks section position.",
          "**SEO configured** — generated `sitemap.ts` and `robots.ts`.",
        ])
      ),
      section(
        "🖥️ Page Highlights",
        ul([
          "**Home** — projector hero, reel video, about bento, experience roadmap, gear rack.",
          "**Gallery** — dedicated showcase route with its own layout and data source.",
          "**About** — background, timeline, and capability detail.",
        ])
      ),
      section(
        "🔧 Technical Notes",
        p(
          "Next.js App Router, TypeScript, Lenis smooth scroll, canvas-based background effects, scroll-triggered animation components. Gallery content and the technology icon map live in `src/data/`."
        ),
        table(
          ["Category", "Technology"],
          [
            ["Framework", "Next.js (App Router)"],
            ["Language", "TypeScript"],
            ["Scrolling", "Lenis"],
            ["Background effects", "HTML Canvas"],
            ["SEO", "Generated sitemap.ts + robots.ts"],
          ]
        )
      ),
      section(
        "🌐 Live Site & Reference",
        p("Live: https://film.kkvasan.ca/"),
        p("Repo: https://github.com/K-Keerthivasan/film-portfolio-2026")
      )
    ),
    thumbnailURL: "https://i.imgur.com/5VhAmJl.png",
    videoURL: "",
    demo_link: "https://film.kkvasan.ca/",
  },
];
