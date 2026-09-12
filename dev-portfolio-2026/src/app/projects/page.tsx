import {
  getFeaturedProject,
  getPublishedProjects,
  groupProjects,
} from "@/lib/projects";
import ProjectsView from "./ProjectsView";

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
