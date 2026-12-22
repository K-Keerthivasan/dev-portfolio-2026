import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectBody from "@/components/ProjectBody";
import ProjectGallery from "@/components/ProjectGallery";
import DesignCanvas from "@/components/DesignCanvas";
import { isWebsite, websiteScreens } from "@/data/websiteUi";
import { SITE_URL } from "@/lib/site";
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

  const images = project.thumbnail ? [project.thumbnail] : undefined;
  return {
    // The root layout's title template appends the site name.
    title: project.title,
    description: project.short_description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.short_description,
      type: "article",
      url: `/projects/${project.slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.short_description,
      images,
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

  // LEARNING NOTE: JSON-LD describes the page to search engines in a fixed
  // vocabulary (schema.org), independent of how the HTML happens to look.
  const absolute = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    description: project.short_description,
    url: `${SITE_URL}/projects/${project.slug}`,
    genre: CATEGORY_LABELS[project.category] ?? project.category,
    keywords: project.tags.join(", "),
    image: [project.thumbnail, ...project.gallery.map((image) => image.src)]
      .filter((src): src is string => Boolean(src))
      .map(absolute),
    creator: { "@type": "Person", name: "Keerthivasan", url: SITE_URL },
  };

  return (
    <ProjectDetailShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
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

        <ProjectGallery
          title={project.title}
          // The hero image above already shows the thumbnail; don't repeat it.
          images={project.gallery.filter((image) => image.src !== project.thumbnail)}
        />

        <article className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-10">
          <ProjectBody project={project} />
        </article>

        {isWebsite(project) && websiteScreens(project).length ? (
          <section id="ui" className="mt-12 scroll-mt-28">
            <p className="bp-case-index">$ open ./interface</p>
            <h2 className="mt-3 text-2xl font-bold text-[var(--text)] md:text-3xl">The interface</h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
              The real screens of {project.title}. Drag to move around, zoom in, or expand to full screen.
            </p>
            <div className="mt-6">
              <DesignCanvas images={websiteScreens(project)} title={project.title} />
            </div>
          </section>
        ) : null}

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
