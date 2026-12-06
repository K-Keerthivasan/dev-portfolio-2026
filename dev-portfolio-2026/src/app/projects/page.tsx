import {
  getFeaturedProject,
  getPublishedProjects,
  groupProjects,
} from "@/lib/projects";
import type { Metadata } from "next";
import ProjectsView from "./ProjectsView";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Websites, UI/UX and brand design, automation, DevOps and game development projects by Keerthivasan.",
  alternates: { canonical: "/projects" },
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  const featured = getFeaturedProject(projects);
  const groups = groupProjects(projects);

  return (
    <ProjectsView
      projects={projects}
      featured={featured}
      categoryOrder={groups.map((group) => group.category)}
      categoryCount={groups.length}
    />
  );
}
