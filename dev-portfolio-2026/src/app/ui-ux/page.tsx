import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/projects";
import UiUxView from "./UiUxView";
import { isWebsite, websiteScreens } from "@/data/websiteUi";

export const metadata: Metadata = {
  title: "UI/UX Design",
  description:
    "UI/UX case studies by Keerthivasan: live websites, product interfaces and link hubs, designed mobile-first and shipped on Next.js.",
  alternates: { canonical: "/ui-ux" },
};

export const revalidate = 60;

export default async function UiUxPage() {
  const projects = await getPublishedProjects();
  const cases = projects
    .filter((project) => project.category === "ui-ux")
    .sort((a, b) => a.sort_order - b.sort_order);

  // Every other website, shown as cards under the main case studies: my main
  // sites first, then client and studio sites, then the templates.
  const rank = (slug: string, category: string) =>
    /^(k2-digital-media|dev-portfolio|film-portfolio|linktree|linker-2026)/.test(slug) ? 0 : category === "web-design-template" ? 2 : 1;
  const seen = new Set<string>();
  const sites = projects
    .filter(isWebsite)
    .map((project) => ({ project, screen: websiteScreens(project)[0] }))
    .filter(({ screen }) => {
      if (!screen || seen.has(screen.src)) return false;
      seen.add(screen.src);
      return true;
    })
    .sort(
      (a, b) =>
        rank(a.project.slug, a.project.category) - rank(b.project.slug, b.project.category) ||
        a.project.sort_order - b.project.sort_order
    )
    .map(({ project, screen }) => ({
      slug: project.slug,
      title: project.title,
      category: project.category,
      live_url: project.live_url,
      image: screen.src,
      screens: websiteScreens(project).length,
    }));

  return <UiUxView cases={cases} sites={sites} />;
}
