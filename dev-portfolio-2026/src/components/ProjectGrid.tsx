import type { ProjectRow } from "@/lib/supabase/types";
import ProjectCard from "@/components/ProjectCard";

type ProjectGridProps = {
  projects: ProjectRow[];
  ctaLabel?: string;
};

export default function ProjectGrid({ projects, ctaLabel }: ProjectGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} ctaLabel={ctaLabel} />
      ))}
    </div>
  );
}
