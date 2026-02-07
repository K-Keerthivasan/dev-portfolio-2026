"use client";

import { useMemo, useState } from "react";
import TopNav from "@/components/TopNav";
import SectionHeader from "@/components/SectionHeader";
import ProjectGrid from "@/components/ProjectGrid";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";
import { profile, projects } from "@/data/profile";

export default function ProjectsPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const featuredWebsite = useMemo(
    () => projects.find((project) => project.category === "Featured Website"),
    []
  );
  const groupedProjects = useMemo(() => {
    const order = [
      "Featured Website",
      "Web Development Projects (Current)",
      "Web Development Projects (Legacy)",
      "Game Development Projects",
      "Other Projects",
    ];
    const grouped = new Map<string, typeof projects>();
    order.forEach((category) => grouped.set(category, []));
    projects.forEach((project) => {
      const bucket = grouped.get(project.category) ?? [];
      bucket.push(project);
      grouped.set(project.category, bucket);
    });
    return order.map((category) => ({
      category,
      items: grouped.get(category) ?? [],
    }));
  }, []);

  const projectSections = [
    { id: "home", label: "Home", href: "/", track: false },
    { id: "about", label: "About", href: "/about", track: false },
    { id: "projects", label: "Projects" },
    {
      id: "contact",
      label: "Contact",
      onClick: () => setIsContactOpen(true),
      track: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <TopNav
        brand={profile.name}
        sections={projectSections}
        socials={profile.socials}
        baseHref="/projects"
      />
      <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:px-10">
        <section id="intro" data-section className="scroll-mt-24">
          <SectionHeader
            number="01"
            title="Projects"
            subtitle="Selected builds across backend integrations, automation, and full-stack delivery."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <ScrollReveal type="card">
              <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
                <h1 className="text-3xl font-semibold text-[var(--text)]">Selected Work</h1>
                <p className="mt-4 text-sm text-[var(--muted)]">
                  Filter by tag to explore the full portfolio, from integrations to
                  automation workflows.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal type="card">
              <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                  Availability
                </p>
                <p className="mt-4 text-sm text-[var(--muted)]">
                  Open to backend, integration, and automation projects.
                </p>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Start a project
                </button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="projects" data-section className="mt-20 scroll-mt-24">
          <SectionHeader number="02" title="All Projects" subtitle="Grouped by project category." />
          <div className="mt-10 grid gap-16">
            {featuredWebsite ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--text)]">Featured Website</h2>
                  <span className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
                    Highlight
                  </span>
                </div>
                <div className="glow-card relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8">
                  <div className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(79,140,255,0.35),_transparent_70%)] blur-2xl" />
                  <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                        Main company website
                      </p>
                      <h3 className="text-3xl font-semibold text-[var(--text)]">
                        {featuredWebsite.title}
                      </h3>
                      <p className="text-sm text-[var(--muted)]">
                        {featuredWebsite.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {featuredWebsite.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-2 text-sm">
                        {featuredWebsite.links.live ? (
                          <a
                            href={featuredWebsite.links.live}
                            className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                          >
                            Open live site
                          </a>
                        ) : null}
                      </div>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
                      <img
                        src={featuredWebsite.thumbnail ?? "https://i.imgur.com/placeholder.png"}
                        alt={`${featuredWebsite.title} thumbnail`}
                        className="h-full min-h-[220px] w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
            {groupedProjects.map((group) => (
              group.category === "Featured Website" ? null : (
                <div key={group.category} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-[var(--text)]">{group.category}</h2>
                    <span className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
                      {group.items.length} items
                    </span>
                  </div>
                  <ProjectGrid projects={group.items} ctaLabel="View project" />
                </div>
              )
            ))}
          </div>
          <div className="mt-16 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 text-center shadow-[0_20px_45px_rgba(2,8,20,0.35)]">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
              Project Intel
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-[var(--text)]">
              Want a site that feels like a product?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--muted)]">
              Fast, modular builds with clean handoff, measurable performance, and launch-ready
              polish.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Start a build
              </button>
              <a
                href="https://www.k2digitalmedia.ca/"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Visit K2 Digital Media
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer
        name={profile.name}
        location={profile.location}
        email={profile.email}
        phone={profile.phone}
        socials={profile.socials}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        email={profile.email}
        phone={profile.phone}
        socials={profile.socials}
      />
    </div>
  );
}
