"use client";

import { useDeferredValue, useMemo, useState } from "react";
import ProjectGrid from "@/components/ProjectGrid";
import { CATEGORY_LABELS } from "@/lib/supabase/types";
import type { ProjectRow } from "@/lib/supabase/types";

type SortKey = "featured" | "az" | "za";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Curated" },
  { key: "az", label: "A to Z" },
  { key: "za", label: "Z to A" },
];

/** How many cards to show before the "show more" control appears. */
const PAGE_SIZE = 9;

type ProjectExplorerProps = {
  projects: ProjectRow[];
  /** Category order to use for the filter bar. */
  categoryOrder: string[];
};

/**
 * Filter, search, and sort across every project, so the page opens on a short
 * curated set instead of one long scroll. Filtering is client-side because the
 * whole list is already on the page.
 */
export default function ProjectExplorer({
  projects,
  categoryOrder,
}: ProjectExplorerProps) {
  const [category, setCategory] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("featured");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const project of projects) {
      map.set(project.category, (map.get(project.category) ?? 0) + 1);
    }
    return map;
  }, [projects]);

  const categories = useMemo(
    () => categoryOrder.filter((key) => (counts.get(key) ?? 0) > 0),
    [categoryOrder, counts]
  );

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();

    const matches = projects.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (!needle) return true;
      return (
        project.title.toLowerCase().includes(needle) ||
        project.short_description.toLowerCase().includes(needle) ||
        project.tags.some((tag) => tag.toLowerCase().includes(needle)) ||
        (CATEGORY_LABELS[project.category] ?? project.category)
          .toLowerCase()
          .includes(needle)
      );
    });

    const sorted = [...matches];
    if (sort === "az") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "za") {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else {
      // Curated: featured first, then the order the categories are listed in,
      // then the CMS sort order within each category.
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        const ai = categoryOrder.indexOf(a.category);
        const bi = categoryOrder.indexOf(b.category);
        if (ai !== bi) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
        return a.sort_order - b.sort_order;
      });
    }
    return sorted;
  }, [projects, category, deferredQuery, sort, categoryOrder]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  function selectCategory(next: string) {
    setCategory(next);
    setVisible(PAGE_SIZE);
  }

  const chipBase =
    "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
  const chipOn =
    "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]";
  const chipOff =
    "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]";

  return (
    <div>
      {/* ---- controls ---- */}
      <div className="sticky top-20 z-20 -mx-2 rounded-2xl border border-[var(--border)] bg-[var(--nav-bg)] px-4 py-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => selectCategory("all")}
            className={`${chipBase} ${category === "all" ? chipOn : chipOff}`}
          >
            All · {projects.length}
          </button>
          {categories.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectCategory(key)}
              className={`${chipBase} ${category === key ? chipOn : chipOff}`}
            >
              {CATEGORY_LABELS[key] ?? key} · {counts.get(key)}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[14rem] flex-1">
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Search projects, tech, or tags…"
              aria-label="Search projects"
              className="w-full rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--accent)]"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--muted)]">
              Sort
            </span>
            {SORTS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setSort(option.key)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  sort === option.key
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---- results ---- */}
      <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
        <span>
          Showing {shown.length} of {filtered.length}
          {category === "all"
            ? ""
            : ` in ${CATEGORY_LABELS[category] ?? category}`}
        </span>
        {query || category !== "all" ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectCategory("all");
            }}
            className="text-[var(--accent)] transition hover:text-[var(--text)]"
          >
            Reset
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border)] p-12 text-center">
          <p className="text-sm text-[var(--muted)]">
            Nothing matches “{query}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectCategory("all");
            }}
            className="mt-4 rounded-full border border-[var(--border)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <ProjectGrid projects={shown} ctaLabel="View project" />
        </div>
      )}

      {remaining > 0 ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((prev) => prev + PAGE_SIZE)}
            className="rounded-full border border-[var(--border)] px-8 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Show {Math.min(remaining, PAGE_SIZE)} more
            <span className="ml-2 text-[var(--muted)]">({remaining} left)</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
