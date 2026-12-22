import {
  createPublicClient,
  isSupabaseConfigured,
} from "@/lib/supabase/public";
import { projectsSeed, type SeedProject } from "@/data/projectsSeed";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  FEATURED_ROUTE,
  PROJECTS_TABLE,
  type GalleryImage,
  type OurWorksRow,
  type ProjectRow,
} from "@/lib/supabase/types";

/**
 * Categories whose entries only exist locally, because the shared CMS table does
 * not carry them yet. These are merged in alongside the CMS rows so the listing
 * stays complete; everything else comes from Supabase.
 */
const SUPPLEMENT_CATEGORIES = new Set([
  "ui-ux",
  // My own apps and builders, and the gallery of published themes.
  "apps",
  "themes",
  "game-dev",
  "legacy",
  // My own brand work sits in "Others" next to K2's graphic design rows.
  "graphic-design",
]);

/** Maps a raw `our-works` row onto the shape the components expect. */
/**
 * The our-works table is shared with k2digitalmedia.ca, so its text is never
 * rewritten here. Em dashes are swapped for commas on the way out instead.
 */
function noDash(text: string): string {
  return text.replace(/\s*[\u2014\u2013]\s*/g, ", ");
}

/**
 * K2's graphic design write-ups carry their extra pages as <img> tags in the
 * HTML. Pull those out into a gallery (so they open in the gallery viewer) and
 * drop them from the body text. Read-side only: K2's table is never changed.
 */
function splitEmbeddedImages(
  html: string,
  title: string,
  thumbnail: string | null
): { content: string; gallery: GalleryImage[] } {
  const sources = Array.from(html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi), (m) => m[1]);
  // The thumbnail is already the page's hero image, so the gallery skips it.
  const unique = [...new Set(sources)].filter((src) => src !== thumbnail);
  const content = html
    .replace(/<img[^>]*>/gi, "")
    .replace(/<p>\s*<\/p>/gi, "")
    // "Some sample pages:" pointed at the images that now live in the gallery.
    .replace(/<p>\s*Some sample pages:?\s*<\/p>/gi, "");
  return {
    content,
    gallery: unique.map((src, index) => ({ src, caption: `${title}, image ${index + 1} of ${unique.length}` })),
  };
}

function fromOurWorks(row: OurWorksRow): ProjectRow {
  // K2's table spells this category two ways; treat them as one.
  const rawCategory = row.category?.trim() || "web-design";
  const category = rawCategory === "graphics design" ? "graphic-design" : rawCategory;
  const title = noDash(row.title?.trim() ?? "Untitled");
  const thumbnail = row.thumbnailURL?.trim() || null;
  const body = noDash(row.content ?? "");
  const media =
    category === "graphic-design"
      ? splitEmbeddedImages(body, title, thumbnail)
      : { content: body, gallery: [] };
  return {
    id: String(row.id),
    slug: row.route ?? String(row.id),
    title,
    subtitle: CATEGORY_LABELS[category] ?? category,
    category,
    short_description: noDash(row.description?.trim() ?? ""),
    content: media.content,
    contentFormat: "html",
    tags: [],
    thumbnail,
    live_url: row.demo_link?.trim() || null,
    repo_url: null,
    videoUrl: row.videoURL?.trim() || null,
    gallery: media.gallery,
    featured: row.route === FEATURED_ROUTE,
    published: true,
    sort_order: row.id,
  };
}

function fromSeed(project: SeedProject, index: number): ProjectRow {
  return {
    id: `seed-${project.slug}`,
    slug: project.slug,
    title: project.title,
    subtitle: project.subtitle,
    category: project.category,
    short_description: project.short_description,
    content: project.content,
    contentFormat: "markdown",
    tags: project.tags,
    thumbnail: project.thumbnail,
    live_url: project.live_url,
    repo_url: project.repo_url,
    videoUrl: null,
    gallery: project.gallery ?? [],
    featured: project.featured,
    published: project.published,
    sort_order: 1000 + index,
  };
}

/** Complete local fallback, used when Supabase is unreachable. */
function fallbackRows(): ProjectRow[] {
  return projectsSeed.map(fromSeed);
}

/** K2 routes that duplicate a local entry under another slug. */
const LOCAL_ROUTES = ["reels-studio"];

/** Slugs of the local apps and themes, which always come from the seed. */
function supplementSlugs(): string[] {
  return projectsSeed
    .filter((project) => project.category === "apps" || project.category === "themes")
    .map((project) => project.slug);
}

/** Local-only entries that the CMS does not hold, merged into the CMS listing. */
function supplementRows(cmsSlugs: Set<string>): ProjectRow[] {
  return projectsSeed
    .map(fromSeed)
    .filter(
      (project) =>
        SUPPLEMENT_CATEGORIES.has(project.category) &&
        (!cmsSlugs.has(project.slug) || project.category === "apps" || project.category === "themes")
    );
}

export type ProjectGroup = {
  category: string;
  label: string;
  items: ProjectRow[];
};

/**
 * Projects for the public site: CMS rows filtered to the categories this
 * portfolio shows, plus the local UI/UX, brand design, game-dev and legacy
 * supplement.
 *
 * Falls back to the local seed entirely when Supabase is not configured or
 * unreachable, so the site never renders an empty projects page.
 */
export async function getPublishedProjects(): Promise<ProjectRow[]> {
  if (!isSupabaseConfigured()) return fallbackRows();

  const supabase = createPublicClient();
  if (!supabase) return fallbackRows();

  const { data, error } = await supabase
    .from(PROJECTS_TABLE)
    .select("*")
    .order("id", { ascending: true });

  if (error || !data || data.length === 0) {
    if (error) {
      console.error("[projects] Supabase read failed:", error.message);
    }
    return fallbackRows();
  }

  const shown = new Set(CATEGORY_ORDER);
  // K2 also lists my apps and builders; here the local entries win, because
  // they carry this site's own category and galleries.
  const localWins = new Set([...LOCAL_ROUTES, ...supplementSlugs()]);
  const cmsRows = (data as OurWorksRow[])
    .map(fromOurWorks)
    .filter((project) => shown.has(project.category) && !localWins.has(project.slug));

  const cmsSlugs = new Set(cmsRows.map((project) => project.slug));

  return [...cmsRows, ...supplementRows(cmsSlugs)];
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectRow | null> {
  const projects = await getPublishedProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

/** Groups projects into the site's display categories, dropping empty groups. */
export function groupProjects(projects: ProjectRow[]): ProjectGroup[] {
  const known = new Set(CATEGORY_ORDER);
  const extras = Array.from(
    new Set(projects.map((p) => p.category).filter((c) => !known.has(c)))
  ).sort();

  return [...CATEGORY_ORDER, ...extras]
    .map((category) => ({
      category,
      label: CATEGORY_LABELS[category] ?? category,
      items: projects.filter((project) => project.category === category),
    }))
    .filter((group) => group.items.length > 0);
}

export function getFeaturedProject(projects: ProjectRow[]): ProjectRow | null {
  return projects.find((project) => project.featured) ?? null;
}
