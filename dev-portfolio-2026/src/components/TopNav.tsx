"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { K2_CONTACT_URL } from "@/data/profile";

type NavSection = {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  track?: boolean;
};

type SocialLink = {
  label: string;
  href: string;
};

type TopNavProps = {
  brand: string;
  sections: NavSection[];
  socials: SocialLink[];
  baseHref?: string;
};

const sectionIconPaths: Record<string, string> = {
  home: "M12 3l8.5 7.2v9.3h-5.4v-5.6h-6.2v5.6H3.5v-9.3L12 3z",
  about:
    "M12 3a5 5 0 1 0 0 10a5 5 0 0 0 0-10zm-7.5 17.8c1.6-3.2 4.7-5.1 7.5-5.1s5.9 1.9 7.5 5.1H4.5z",
  projects:
    "M4 6.5h6.5V4H4v2.5zm0 6h6.5V10H4v2.5zm0 6h6.5V16H4v2.5zm9.5-12H20V4h-6.5v2.5zm0 6H20V10h-6.5v2.5zm0 6H20V16h-6.5v2.5z",
  contact: "M4 5h16v10H4V5zm0 12h6l2 2h4l2-2h2v2H4v-2z",
  "ui-ux":
    "M3 4h18v13H3V4zm2 2v9h14V6H5zm3 13h8v2H8v-2zm-1-11h4v3H7V8zm6 0h4v1.5h-4V8zm0 2.5h4V12h-4v-1.5z",
};

function SectionIcon({ id, size }: { id: string; size: "sm" | "md" }) {
  const path = sectionIconPaths[id] ?? sectionIconPaths.home;
  const classes = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const wrapper = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className={`inline-flex items-center justify-center text-[var(--accent)] ${wrapper}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={classes}>
        <path fill="currentColor" d={path} />
      </svg>
    </span>
  );
}

const iconPaths: Record<string, string> = {
  github:
    "M12 2c5.52 0 10 4.58 10 10.22 0 4.5-2.87 8.3-6.84 9.66-.5.1-.68-.22-.68-.49 0-.34.02-1.46.02-2.65 0-.9-.3-1.5-.66-1.8 2.24-.26 4.6-1.12 4.6-5.02 0-1.12-.38-2.02-1-2.74.1-.26.44-1.32-.1-2.74 0 0-.82-.27-2.72 1.05-.8-.22-1.66-.34-2.52-.34s-1.72.12-2.52.34c-1.9-1.32-2.72-1.05-2.72-1.05-.54 1.42-.2 2.48-.1 2.74-.62.72-1 1.62-1 2.74 0 3.88 2.34 4.76 4.56 5.04-.3.26-.58.7-.66 1.36-.6.28-2.14.78-3.08-.92-.2-.34-.74-1.18-1.52-1.2-.84-.02-.34.48 0 .7.4.26.88 1.24 1 1.58.22.66.98 1.92 3.54 1.34 0 .94.02 1.8.02 2.06 0 .27-.18.58-.68.49C4.87 20.52 2 16.72 2 12.22 2 6.58 6.48 2 12 2z",
  linkedin:
    "M5.64 3.5a2.14 2.14 0 1 1 0 4.28 2.14 2.14 0 0 1 0-4.28zM3.9 8.5h3.48v11.6H3.9V8.5zm5.58 0h3.34v1.58h.04c.46-.88 1.58-1.8 3.26-1.8 3.48 0 4.12 2.3 4.12 5.3v6.52h-3.48v-5.78c0-1.38-.02-3.16-1.92-3.16-1.92 0-2.22 1.5-2.22 3.06v5.88H9.48V8.5z",
  dribbble:
    "M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm6.96 5.26a8.38 8.38 0 0 0-4.2-2.36 28.9 28.9 0 0 1 1.36 3.06c1.06-.42 2.04-.66 2.84-.7zm1.1 4.62a8.66 8.66 0 0 0-3.2.24c.34 1 .64 2.12.88 3.36a8.15 8.15 0 0 0 2.32-3.6zm-5.6-5.14a26.9 26.9 0 0 0-1.48-3.16 8.22 8.22 0 0 0-5.34 1.48 25.9 25.9 0 0 1 6.82 1.68zm-7.98 2.72a8.12 8.12 0 0 0-.86 3.3c0 .3.02.6.06.9a26.92 26.92 0 0 1 6.68-1.52c-.24-.66-.5-1.3-.76-1.9a25.18 25.18 0 0 0-5.12-.78zm2.24 7.1a8.18 8.18 0 0 0 3.28 1.4 24.46 24.46 0 0 0-.1-4.36 25.78 25.78 0 0 0-3.18 2.96zm5.9 1.38a8.14 8.14 0 0 0 3.06-2.2 25.1 25.1 0 0 0-2.52-1.04c.2 1.18.34 2.28.46 3.24zm-.82-4.84a23.3 23.3 0 0 0-.66-2.12 24.7 24.7 0 0 0-5.8 1.34 23 23 0 0 0 1.34 4.66 23.36 23.36 0 0 1 5.12-3.88z",
};

function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  const path = iconPaths[key];
  if (!path) {
    return (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[var(--border)] text-[10px]">
        {label.slice(0, 1)}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path fill="currentColor" d={path} />
    </svg>
  );
}

export default function TopNav({
  brand,
  sections,
  socials,
  baseHref = "",
}: TopNavProps) {
  const pathname = usePathname();
  // Links to other pages are active when their path matches; on-page anchors
  // are tracked by the IntersectionObserver below.
  const routeActive = sections.find(
    (section) => section.href && section.href !== "/" && pathname.startsWith(section.href)
  )?.id;
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const trackableSections = useMemo(
    () => sections.filter((section) => section.track !== false && !section.href && !section.onClick),
    [sections]
  );
  const sectionIds = useMemo(() => trackableSections.map((section) => section.id), [trackableSections]);

  useEffect(() => {
    if (!sectionIds.length) return;
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-6 py-4 md:grid-cols-[1fr_auto_1fr] md:px-10">
        <nav className="hidden items-center gap-5 text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)] md:flex">
          {sections.map((section, index) => {
            const isActive = routeActive ? routeActive === section.id : activeId === section.id;
            const href = section.href ?? `${baseHref}#${section.id}`;
            const classes = `bp-nav-link flex items-center gap-2 uppercase transition-colors hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              isActive ? "text-[var(--text)]" : ""
            }`;

            if (section.onClick) {
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={section.onClick}
                  className={classes}
                >
                  <SectionIcon id={section.id} size="md" />
                  <span>{section.label}</span>
                </button>
              );
            }

            return (
              <a key={section.id} href={href} aria-current={isActive ? "page" : undefined} className={classes}>
                <SectionIcon id={section.id} size="md" />
                <span>{section.label}</span>
              </a>
            );
          })}
        </nav>
        <a
          href={baseHref || "#home"}
          className="hidden text-center text-sm font-semibold tracking-[0.24em] uppercase text-[var(--accent)] md:block"
        >
          {brand}
        </a>
        <div className="hidden items-center justify-end gap-3 text-[var(--muted)] md:flex">
          <a
            href={K2_CONTACT_URL}
            target="_blank"
            rel="noreferrer"
            className="bp-btn bp-btn-primary order-last !min-h-[36px] !px-3.5 !text-[11px]"
          >
            Hire via K2
          </a>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(10,16,26,0.6)] text-sm transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <SocialIcon label={social.label} />
            </a>
          ))}
        </div>
        <div className="flex items-center justify-between md:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(10,16,26,0.6)] text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1">
              <span className={`h-0.5 w-4 rounded-full bg-current transition ${mobileOpen ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`h-0.5 w-4 rounded-full bg-current transition ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-4 rounded-full bg-current transition ${mobileOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </div>
          </button>
          <a
            href={baseHref || "#home"}
            className="text-sm font-semibold tracking-[0.24em] uppercase text-[var(--accent)]"
          >
            {brand}
          </a>
          <div className="w-9" aria-hidden="true" />
        </div>
      </div>
      {mobileOpen ? (
        <div className="border-t border-[var(--border)] bg-[rgba(6,10,18,0.9)] px-6 py-6 text-sm uppercase tracking-[0.24em] text-[var(--muted)] md:hidden">
          <div className="flex flex-col gap-4">
            {sections.map((section) => {
              const href = section.href ?? `${baseHref}#${section.id}`;
              const classes =
                "flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

              if (section.onClick) {
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      section.onClick?.();
                      setMobileOpen(false);
                    }}
                    className={classes}
                  >
                    <SectionIcon id={section.id} size="md" />
                    <span>{section.label}</span>
                  </button>
                );
              }

              return (
                <a
                  key={section.id}
                  href={href}
                  className={classes}
                  onClick={() => setMobileOpen(false)}
                >
                  <SectionIcon id={section.id} size="md" />
                  <span>{section.label}</span>
                </a>
              );
            })}
            <a
              href={K2_CONTACT_URL}
              target="_blank"
              rel="noreferrer"
              className="bp-btn bp-btn-primary mt-2"
            >
              Hire me via K2 Digital Media
            </a>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
