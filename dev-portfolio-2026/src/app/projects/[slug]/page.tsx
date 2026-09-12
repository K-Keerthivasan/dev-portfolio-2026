import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectBody from "@/components/ProjectBody";
import { getProjectBySlug, getPublishedProjects } from "@/lib/projects";
import { CATEGORY_LABELS } from "@/lib/supabase/types";
import ProjectDetailShell from "./ProjectDetailShell";

export const revalidate = 60;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — Dev Portfolio`,
    description: project.short_description,
    openGraph: {
      title: project.title,
      description: project.short_description,
      type: "article",
      images: project.thumbnail ? [project.thumbnail] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const related = projects
    .filter(
      (item) => item.category === project.category && item.slug !== project.slug
    )
    .slice(0, 3);

  return (
    <ProjectDetailShell>
      <main className="mx-auto w-full max-w-4xl px-6 pb-24 pt-12 md:px-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--muted)] transition hover:text-[var(--accent)]"
        >
          ← All projects
        </Link>

        <header className="mt-8 space-y-5">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
            {[CATEGORY_LABELS[project.category] ?? project.category]
              .concat(
                project.subtitle &&
                  project.subtitle !== CATEGORY_LABELS[project.category]
                  ? [project.subtitle]
                  : []
              )
              .join(" · ")}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-[var(--text)] md:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--muted)]">
            {project.short_description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-1 text-sm">
            {project.live_url ? (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Open live site
              </a>
            ) : null}
            {project.repo_url ? (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                View repository
              </a>
            ) : null}
          </div>
        </header>

        {project.thumbnail ? (
          <div className="mt-10 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
            <img
              src={project.thumbnail}
              alt={`${project.title} preview`}
              className="w-full object-cover"
            />
          </div>
        ) : null}

        <article className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-10">
          <ProjectBody project={project} />
        </article>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-lg font-semibold text-[var(--text)]">
              More {CATEGORY_LABELS[project.category] ?? project.category}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:-translate-y-1 hover:border-[var(--accent)]"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[var(--text)]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </ProjectDetailShell>
  );
}
