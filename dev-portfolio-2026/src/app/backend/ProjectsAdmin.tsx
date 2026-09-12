"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  PROJECTS_TABLE,
  type OurWorksRow,
} from "@/lib/supabase/types";

/**
 * Editor for the shared `our-works` table. The fields are that table's own
 * columns (route, description, thumbnailURL, demo_link), not this site's
 * normalised shape, so what you save here is exactly what k2digitalmedia.ca
 * reads too.
 */

type Draft = {
  id: number | null;
  route: string;
  title: string;
  category: string;
  type: string;
  description: string;
  content: string;
  thumbnailURL: string;
  demo_link: string;
  videoURL: string;
};

const emptyDraft: Draft = {
  id: null,
  route: "",
  title: "",
  category: "web-design",
  type: "image",
  description: "",
  content: "",
  thumbnailURL: "",
  demo_link: "",
  videoURL: "",
};

function toDraft(row: OurWorksRow): Draft {
  return {
    id: row.id,
    route: row.route ?? "",
    title: row.title ?? "",
    category: row.category ?? "web-design",
    type: row.type ?? "image",
    description: row.description ?? "",
    content: row.content ?? "",
    thumbnailURL: row.thumbnailURL ?? "",
    demo_link: row.demo_link ?? "",
    videoURL: row.videoURL ?? "",
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const inputClass =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]";
const labelClass =
  "block text-xs uppercase tracking-[0.2em] text-[var(--muted)]";

export default function ProjectsAdmin({
  initialProjects,
  userEmail,
}: {
  initialProjects: OurWorksRow[];
  userEmail: string;
}) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [rows, setRows] = useState<OurWorksRow[]>(initialProjects);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const refresh = useCallback(async () => {
    if (!supabase) return;
    const { data, error: readError } = await supabase
      .from(PROJECTS_TABLE)
      .select("*")
      .order("id", { ascending: true });
    if (readError) {
      setError(readError.message);
      return;
    }
    setRows((data ?? []) as OurWorksRow[]);
  }, [supabase]);

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (!supabase) return;
    setError(null);
    setIsSaving(true);

    const payload = {
      route: draft.route || slugify(draft.title),
      title: draft.title,
      category: draft.category,
      type: draft.type || "image",
      description: draft.description,
      content: draft.content,
      thumbnailURL: draft.thumbnailURL || null,
      demo_link: draft.demo_link || null,
      videoURL: draft.videoURL,
    };

    const { error: writeError } =
      draft.id === null
        ? await supabase.from(PROJECTS_TABLE).insert(payload)
        : await supabase.from(PROJECTS_TABLE).update(payload).eq("id", draft.id);

    setIsSaving(false);

    if (writeError) {
      setError(writeError.message);
      return;
    }

    setStatus(draft.id === null ? "Project created." : "Saved.");
    setDraft(emptyDraft);
    await refresh();
    router.refresh();
  }

  async function handleDelete(row: OurWorksRow) {
    if (!supabase) return;
    const confirmed = window.confirm(
      `Delete "${row.title}" from our-works?\n\nThis table is shared with k2digitalmedia.ca — the entry will disappear from that site too. This cannot be undone.`
    );
    if (!confirmed) return;

    const { error: writeError } = await supabase
      .from(PROJECTS_TABLE)
      .delete()
      .eq("id", row.id);
    if (writeError) {
      setError(writeError.message);
      return;
    }
    if (draft.id === row.id) setDraft(emptyDraft);
    setStatus("Deleted.");
    await refresh();
    router.refresh();
  }

  async function handleSignOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push("/backend/login");
    router.refresh();
  }

  const grouped = useMemo(() => {
    const categories = Array.from(
      new Set(rows.map((row) => row.category ?? "(none)"))
    ).sort((a, b) => {
      const ai = CATEGORY_ORDER.indexOf(a);
      const bi = CATEGORY_ORDER.indexOf(b);
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      return a.localeCompare(b);
    });
    return categories.map((category) => ({
      category,
      label: CATEGORY_LABELS[category] ?? category,
      shownOnThisSite: CATEGORY_ORDER.includes(category),
      items: rows.filter((row) => (row.category ?? "(none)") === category),
    }));
  }, [rows]);

  /** Categories offered in the form: this site's, plus any already in the table. */
  const categoryOptions = useMemo(
    () =>
      Array.from(
        new Set([
          ...CATEGORY_ORDER,
          ...rows.map((row) => row.category).filter((c): c is string => !!c),
        ])
      ),
    [rows]
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
            Backend · {PROJECTS_TABLE}
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[var(--text)]">
            Project content
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {rows.length} entries · signed in as {userEmail}
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/projects"
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            View site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            Sign out
          </button>
        </div>
      </header>

      <p className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
        This table is shared with <strong>k2digitalmedia.ca</strong>. Edits here
        change that site&apos;s Our Works section too.
      </p>

      {error ? (
        <p className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      ) : null}
      {status ? (
        <p className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          {status}
        </p>
      ) : null}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        {/* ---- list ---- */}
        <section className="space-y-8">
          {grouped.map((group) => (
            <div key={group.category}>
              <h2 className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                {group.label} · {group.items.length}
                {group.shownOnThisSite ? null : (
                  <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[0.65rem] tracking-normal text-[var(--muted)]">
                    not shown here
                  </span>
                )}
              </h2>
              <ul className="mt-3 space-y-2">
                {group.items.map((row) => (
                  <li
                    key={row.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--text)]">
                          {row.title}
                        </p>
                        <p className="truncate text-xs text-[var(--muted)]">
                          /{row.route} · id {row.id} ·{" "}
                          {(row.content ?? "").length} chars
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setDraft(toDraft(row))}
                          className="rounded-full border border-[var(--border)] px-3 py-1.5 font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(row)}
                          className="rounded-full border border-red-500/30 px-3 py-1.5 font-semibold text-red-300 transition hover:border-red-500/60"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* ---- editor ---- */}
        <section className="lg:sticky lg:top-8 lg:self-start">
          <form
            onSubmit={handleSave}
            className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[var(--text)]">
                {draft.id === null ? "New project" : `Edit id ${draft.id}`}
              </h2>
              {draft.id === null ? null : (
                <button
                  type="button"
                  onClick={() => setDraft(emptyDraft)}
                  className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] transition hover:text-[var(--accent)]"
                >
                  New
                </button>
              )}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Title
                <input
                  required
                  value={draft.title}
                  onChange={(event) =>
                    setDraft((prev) => ({
                      ...prev,
                      title: event.target.value,
                      route:
                        prev.id !== null || prev.route
                          ? prev.route
                          : slugify(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Route (slug)
                <input
                  required
                  value={draft.route}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, route: event.target.value }))
                  }
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Category
                <select
                  value={draft.category}
                  onChange={(event) =>
                    setDraft((prev) => ({
                      ...prev,
                      category: event.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {CATEGORY_LABELS[category] ?? category}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Type
                <select
                  value={draft.type}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, type: event.target.value }))
                  }
                  className={inputClass}
                >
                  <option value="image">image</option>
                  <option value="video">video</option>
                </select>
              </label>
            </div>

            <label className={`${labelClass} mt-5`}>
              Description (card summary)
              <textarea
                rows={3}
                value={draft.description}
                onChange={(event) =>
                  setDraft((prev) => ({
                    ...prev,
                    description: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>

            <label className={`${labelClass} mt-5`}>
              Content (HTML)
              <textarea
                rows={16}
                value={draft.content}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, content: event.target.value }))
                }
                className={`${inputClass} font-mono text-xs leading-relaxed`}
              />
              <span className="mt-2 block text-[0.7rem] normal-case tracking-normal text-[var(--muted)]">
                Rich-text HTML, as K2&apos;s editor saves it — &lt;h3&gt;
                headings, &lt;hr&gt; rules, &lt;ul&gt;&lt;li&gt;&lt;p&gt; lists,
                &lt;table&gt;. Scripts and iframes are stripped on render.
              </span>
            </label>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Thumbnail URL
                <input
                  value={draft.thumbnailURL}
                  onChange={(event) =>
                    setDraft((prev) => ({
                      ...prev,
                      thumbnailURL: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Demo / live link
                <input
                  value={draft.demo_link}
                  onChange={(event) =>
                    setDraft((prev) => ({
                      ...prev,
                      demo_link: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                Video URL
                <input
                  value={draft.videoURL}
                  onChange={(event) =>
                    setDraft((prev) => ({
                      ...prev,
                      videoURL: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="mt-7 w-full rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 disabled:opacity-60"
            >
              {isSaving
                ? "Saving…"
                : draft.id === null
                  ? "Create project"
                  : "Save changes"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
