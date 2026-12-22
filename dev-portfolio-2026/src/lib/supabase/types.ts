/**
 * Project content lives in the K2 Digital Media `our-works` table, shared with
 * k2digitalmedia.ca. Its column names predate this site, so `src/lib/projects.ts`
 * maps them onto the `ProjectRow` shape the components use.
 */
export const PROJECTS_TABLE = "our-works";

/** A row exactly as the `our-works` table stores it. */
export type OurWorksRow = {
  id: number;
  created_at: string;
  title: string | null;
  description: string | null;
  route: string | null;
  thumbnailURL: string | null;
  type: string | null;
  content: string | null;
  videoURL: string | null;
  category: string | null;
  demo_link: string | null;
};

/** One captioned image in a project's gallery (local supplement entries only). */
export type GalleryImage = {
  src: string;
  /** Doubles as the alt text, so describe what the image shows. */
  caption: string;
};

/** The normalised shape the site's components consume. */
export type ProjectRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  short_description: string;
  /** HTML from the CMS rich-text editor, or markdown for supplement entries. */
  content: string;
  contentFormat: "html" | "markdown";
  tags: string[];
  thumbnail: string | null;
  live_url: string | null;
  repo_url: string | null;
  videoUrl: string | null;
  /** Extra screenshots/artwork shown under the hero image. Empty for CMS rows. */
  gallery: GalleryImage[];
  featured: boolean;
  published: boolean;
  sort_order: number;
};

export const CATEGORY_LABELS: Record<string, string> = {
  "web-design": "Web Design",
  "ui-ux": "UI/UX Design",
  apps: "Apps & Builders",
  themes: "Theme Gallery",
  automation: "Automation",
  devops: "DevOps",
  "web-design-template": "Website Templates",
  "game-dev": "Game Development",
  legacy: "Legacy Builds",
  "video-production": "Video Production",
  "graphic-design": "Others: Graphic Design",
  "graphics design": "Graphic Design",
};

/**
 * Categories this developer portfolio shows, in display order.
 *
 * The shared table also holds K2's video-production work, which belongs on the
 * film portfolio. K2's graphic design is shown last, under "Others".
 */
export const CATEGORY_ORDER: string[] = [
  "web-design",
  "ui-ux",
  "apps",
  "automation",
  "devops",
  "web-design-template",
  "themes",
  "game-dev",
  "legacy",
  // Last on purpose: K2's graphic design work, as a small "Others" section.
  "graphic-design",
];

/** The row highlighted at the top of /projects, by its `route`. */
export const FEATURED_ROUTE = "k2-digital-media";
