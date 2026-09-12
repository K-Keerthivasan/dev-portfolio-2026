import RichContent from "@/components/RichContent";
import { sanitizeHtml } from "@/lib/sanitizeHtml";
import type { ProjectRow } from "@/lib/supabase/types";

/**
 * Renders a project body in whichever format it arrived in: sanitised HTML for
 * CMS rows, or the markdown subset for local supplement entries.
 *
 * CMS markup is styled by the `.cms-content` rules in globals.css.
 */
export default function ProjectBody({ project }: { project: ProjectRow }) {
  if (project.contentFormat === "markdown") {
    return <RichContent content={project.content} />;
  }

  const html = sanitizeHtml(project.content);

  if (!html.trim()) {
    return (
      <p className="text-sm text-[var(--muted)]">
        No write-up for this project yet.
      </p>
    );
  }

  return (
    <div
      className="cms-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
