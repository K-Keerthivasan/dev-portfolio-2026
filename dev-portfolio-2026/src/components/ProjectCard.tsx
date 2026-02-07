"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/profile";

type ProjectCardProps = {
  project: Project;
  ctaLabel?: string;
};

export default function ProjectCard({ project, ctaLabel }: ProjectCardProps) {
  const primaryLabel = ctaLabel ?? "View project";
  const thumbnailSrc = project.thumbnail ?? "https://i.imgur.com/placeholder.png";
  return (
    <motion.article
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glow-card group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute -top-24 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,_rgba(79,140,255,0.35),_transparent_70%)] blur-2xl" />
      </div>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
        <img
          src={thumbnailSrc}
          alt={`${project.title} thumbnail`}
          className="h-40 w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
        <span>{project.subtitle}</span>
        {project.links.live ? (
          <a
            href={project.links.live}
            className="text-[var(--accent)] transition hover:text-[var(--text)]"
          >
            Demo
          </a>
        ) : null}
      </div>
      <h3 className="text-xl font-semibold text-[var(--text)]">{project.title}</h3>
      <p className="text-sm text-[var(--muted)]">{project.description}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        {project.links.live ? (
          <a
            href={project.links.live}
            className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {primaryLabel}
          </a>
        ) : null}
        {project.links.github ? (
          <a
            href={project.links.github}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View repo
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
