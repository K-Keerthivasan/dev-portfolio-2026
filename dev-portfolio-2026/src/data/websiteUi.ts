import type { GalleryImage } from "@/lib/supabase/types";
import type { ProjectRow } from "@/lib/supabase/types";

/*
 * Interface screens for every website project, keyed by project slug. Slugs
 * cover both the K2 table routes and the local seed slugs, since the same site
 * can arrive from either. The project page shows these on a design canvas
 * under the write-up, and the UI/UX page uses the first one for its card.
 */

const theme = (key: string, name: string): GalleryImage[] => [
  { src: `/themes/${key}-full.webp`, caption: `${name}: full home page` },
];

const DEV: GalleryImage[] = [
  { src: "/work/ui-dev-home-desktop.webp", caption: "Developer portfolio home on desktop" },
  { src: "/work/ui-dev-home-mobile.webp", caption: "Developer portfolio home on a phone" },
  { src: "/work/ui-dev-projects-desktop.webp", caption: "Developer portfolio projects page" },
];

const FILM: GalleryImage[] = [
  { src: "/work/ui-film-home-desktop.webp", caption: "Film and design portfolio home on desktop" },
  { src: "/work/ui-film-home-mobile.webp", caption: "Film and design portfolio home on a phone" },
  { src: "/work/ui-film-gallery-desktop.webp", caption: "Film and design portfolio gallery" },
];

const K2: GalleryImage[] = [
  { src: "/work/ui-k2-home-desktop.webp", caption: "K2 Digital Media home on desktop" },
  { src: "/work/ui-k2-home-mobile.webp", caption: "K2 Digital Media home on a phone" },
];

const HUB: GalleryImage[] = [
  { src: "/work/ui-hub-home-desktop.webp", caption: "kkvasan.ca link hub on desktop" },
  { src: "/work/ui-hub-home-mobile.webp", caption: "kkvasan.ca link hub on a phone" },
];

export const WEBSITE_UI: Record<string, GalleryImage[]> = {
  linktree: HUB,
  "linker-2026": HUB,
  "dev-portfolio": DEV,
  "dev-portfolio-2026": DEV,
  "film-portfolio": FILM,
  "film-portfolio-2026": FILM,
  "k2-digital-media": K2,
  "business-corporate-template": theme("corporate", "Luxury corporate template"),
  "ecommerce-store-template": theme("ecommerce", "K2 Supply storefront"),
  "portfolio-agency-template": theme("agency", "Agency portfolio template"),
  "blog-news-magazine-template": theme("blog", "K2 Dispatch blog"),
  "saas-landing-app-template": theme("saas", "K2 Orbit SaaS landing"),
  "admin-dashboard-crm-template": theme("crm", "K2 CRM dashboard"),
  "restaurant-food-template": theme("restaurant", "Casa Lucia restaurant"),
  "real-estate-template": theme("realestate", "K2 Estate real estate"),
  "healthcare-clinic-template": theme("healthcare", "Harbor Health Clinic"),
  "online-course-lms-template": theme("lms", "K2 Learn course platform"),
  "event-conference-template": theme("event", "Voltage Summit event site"),
  "marketplace-directory-template": theme("marketplace", "K2 Marketplace directory"),
  "booking-appointments-template": theme("booking", "Veloura Atelier booking"),
  "abul-fazal-architecture-portfolio": theme("fazal", "Abul Fazal architecture portfolio"),
  "actor-portfolio": theme("zainab", "Zainab actor and model portfolio"),
  "zainab-portfolio": theme("zainab", "Zainab actor and model portfolio"),
  "jkr-studio-website": theme("jkr", "JKR Studio"),
  "skandhaus-power-solutions": theme("skandhaus", "Skandhaus Power Solutions"),
  "tower-revisited": theme("tower", "Tower Revisited"),
};

/** Categories that are websites, as opposed to apps, automation or design. */
export const WEBSITE_CATEGORIES = new Set(["web-design", "web-design-template", "themes"]);

/** Collections and tool write-ups that live in web categories but are not one site. */
const NOT_A_SITE = new Set(["theme-gallery", "website-template-library", "wp-builder", "shopify-builder"]);

export function isWebsite(project: Pick<ProjectRow, "slug" | "category">) {
  return WEBSITE_CATEGORIES.has(project.category) && !NOT_A_SITE.has(project.slug);
}

/** UI screens for a website project: mapped captures, else its own gallery. */
export function websiteScreens(project: ProjectRow): GalleryImage[] {
  const mapped = WEBSITE_UI[project.slug];
  if (mapped) return mapped;
  if (project.gallery.length) return project.gallery;
  return project.thumbnail ? [{ src: project.thumbnail, caption: `${project.title} home page` }] : [];
}
