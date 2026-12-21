import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/projects";
import UiUxView from "./UiUxView";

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

  return <UiUxView cases={cases} />;
}
