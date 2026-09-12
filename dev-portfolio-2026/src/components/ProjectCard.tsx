"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ProjectRow } from "@/lib/supabase/types";

type ProjectCardProps = {
  project: ProjectRow;
  ctaLabel?: string;
};

function initials(title: string) {
  return title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export default function ProjectCard({ project, ctaLabel }: ProjectCardProps) {
  const primaryLabel = ctaLabel ?? "View project";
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
      <Link
        href={`/projects/${project.slug}`}
        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]"
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-40 w-full items-center justify-center bg-[linear-gradient(135deg,_rgba(79,140,255,0.18),_transparent_70%)] text-3xl font-semibold tracking-tight text-[var(--muted)]">
            {initials(project.title)}
          </div>
        )}
      </Link>
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
        <span>{project.subtitle}</span>
        {project.live_url ? (
          <a
            href={project.live_url}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] transition hover:text-[var(--text)]"
          >
            Demo
          </a>
        ) : null}
      </div>
      <h3 className="text-xl font-semibold text-[var(--text)]">
        <Link
          href={`/projects/${project.slug}`}
          className="transition hover:text-[var(--accent)]"
        >
          {project.title}
        </Link>
      </h3>
      <p className="text-sm text-[var(--muted)]">{project.short_description}</p>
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
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {primaryLabel}
        </Link>
        {project.repo_url ? (
          <a
            href={project.repo_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View repo
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
