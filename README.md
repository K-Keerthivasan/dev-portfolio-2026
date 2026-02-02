# Dev Portfolio 2026

Modern portfolio built with Next.js and a custom WebGL water background. The site is split into Home, About, and Projects pages with a contact modal, centered nav, and an interactive 2D water surface that responds to scroll and pointer movement.

## Features
- Multi-page layout (Home / About / Projects) with shared navigation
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

## Project Structure
- `src/app/page.tsx` — Home page
- `src/app/about/page.tsx` — About page
- `src/app/projects/page.tsx` — Projects page
- `src/components/WaterBackground.tsx` — WebGL water shader
- `src/components/TopNav.tsx` — Centered brand nav + icon menu
- `src/components/Footer.tsx` — Expanded footer
- `src/data/profile.ts` — Resume data

## Notes
- The water background is client-only and uses an orthographic camera to render a 2D surface.
- Water level follows scroll position; if the page is too short, the level change is subtle. Increase content height to see the full 10% → 80% rise.

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Lint
