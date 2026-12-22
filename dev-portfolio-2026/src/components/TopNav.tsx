"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { K2_CONTACT_URL, K2_LINKS_URL } from "@/data/profile";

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

const iconPaths: Record<string, string> = {
  github:
    "M12 2c5.52 0 10 4.58 10 10.22 0 4.5-2.87 8.3-6.84 9.66-.5.1-.68-.22-.68-.49 0-.34.02-1.46.02-2.65 0-.9-.3-1.5-.66-1.8 2.24-.26 4.6-1.12 4.6-5.02 0-1.12-.38-2.02-1-2.74.1-.26.44-1.32-.1-2.74 0 0-.82-.27-2.72 1.05-.8-.22-1.66-.34-2.52-.34s-1.72.12-2.52.34c-1.9-1.32-2.72-1.05-2.72-1.05-.54 1.42-.2 2.48-.1 2.74-.62.72-1 1.62-1 2.74 0 3.88 2.34 4.76 4.56 5.04-.3.26-.58.7-.66 1.36-.6.28-2.14.78-3.08-.92-.2-.34-.74-1.18-1.52-1.2-.84-.02-.34.48 0 .7.4.26.88 1.24 1 1.58.22.66.98 1.92 3.54 1.34 0 .94.02 1.8.02 2.06 0 .27-.18.58-.68.49C4.87 20.52 2 16.72 2 12.22 2 6.58 6.48 2 12 2z",
  linkedin:
    "M5.64 3.5a2.14 2.14 0 1 1 0 4.28 2.14 2.14 0 0 1 0-4.28zM3.9 8.5h3.48v11.6H3.9V8.5zm5.58 0h3.34v1.58h.04c.46-.88 1.58-1.8 3.26-1.8 3.48 0 4.12 2.3 4.12 5.3v6.52h-3.48v-5.78c0-1.38-.02-3.16-1.92-3.16-1.92 0-2.22 1.5-2.22 3.06v5.88H9.48V8.5z",
  website:
    "M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20zm6.9 6h-3a15.7 15.7 0 0 0-1.3-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4H4.3zm.8 2h3c.3 1.3.8 2.5 1.3 3.6A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.3-3.6C8.9 5.5 8.4 6.7 8.1 8zM12 20c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.5-1.1 1-2.3 1.3-3.6h3a8 8 0 0 1-4.3 3.6zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4h-3.4z",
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

/** "UI/UX" -> "ui-ux", "Home" -> "home": nav labels written as folder names. */
function toDir(label: string) {
  return label
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase())
    .join("-");
}

// The last prompt path typed, kept outside the component: pages remount the
// nav, and this lets the new page's prompt edit the old path instead of
// retyping it from nothing. Empty on first load, so the prompt types in.
let lastPromptPath = "";

/**
 * Site navigation, styled as a Linux terminal:
 *   kkvasan@dev:~/projects$  cd  home/ about/ [projects/] ui-ux/ contact █
 * The brand is the shell prompt (its path follows the current page), each
 * folder is a link, the current one is highlighted like a terminal selection,
 * and the K2 button is "./hire --via k2".
 * Desktop: prompt, the cd line and the K2 button.
 * Below 1024px the links move into a full-screen menu so the bar never wraps
 * or overflows. On-page anchors are tracked with an IntersectionObserver;
 * links to other pages are active when the path matches.
 */
export default function TopNav({ brand, sections, socials, baseHref = "" }: TopNavProps) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating (state reset during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // A link is active when its path matches, or (for sections without a link
  // of their own, like "projects" on /projects) when its id is the first path
  // segment. Home is only active on the home page itself.
  const segment = pathname.split("/")[1] ?? "";
  const routeActive = sections.find(
    (section) =>
      (section.href && section.href !== "/" && pathname.startsWith(section.href)) ||
      (segment !== "" && !section.href && section.id === segment)
  )?.id;
  const isActive = (id: string) => (routeActive ? routeActive === id : activeId === id);

  const trackedIds = useMemo(
    () => sections.filter((s) => s.track !== false && !s.href && !s.onClick).map((s) => s.id),
    [sections]
  );

  useEffect(() => {
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.2 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [trackedIds]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = sections.find((section) => isActive(section.id));
  const promptPath = !current || current.id === "home" ? "~" : `~/${toDir(current.label)}`;

  // --- Terminal behaviour ------------------------------------------------
  // The prompt's path is typed like a shell redrawing its prompt: it deletes
  // back to the shared prefix, then types the new path a character at a time.
  // It starts empty, so on first load the whole path types in after the
  // "kkvasan@dev:" part (which a CSS animation reveals).
  const [shownPath, setShownPath] = useState(lastPromptPath);
  // The intro (prompt typing in, folders printing like `ls`) plays only on
  // the first load, not on every page change.
  const [boot] = useState(lastPromptPath === "");
  useEffect(() => {
    if (shownPath === promptPath) {
      lastPromptPath = promptPath;
      return;
    }
    const delay = lastPromptPath === "" && shownPath === "" ? 650 : 34;
    const id = window.setTimeout(() => {
      setShownPath((cur) =>
        promptPath.startsWith(cur) ? promptPath.slice(0, cur.length + 1) : cur.slice(0, -1)
      );
    }, delay);
    return () => window.clearTimeout(id);
  }, [shownPath, promptPath]);
  const typing = shownPath !== promptPath;

  // The selection bar slides to whichever folder is hovered or focused, like
  // moving through a terminal menu; it rests on the current page otherwise.
  // LEARNING NOTE: it is positioned by writing to the DOM node in an effect,
  // not through state, so measuring never triggers an extra render.
  const railRef = useRef<HTMLElement>(null);
  const selRef = useRef<HTMLSpanElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const hotId = hover ?? current?.id ?? null;
  useEffect(() => {
    const rail = railRef.current;
    const sel = selRef.current;
    if (!rail || !sel) return;
    const place = () => {
      const el = hotId ? rail.querySelector<HTMLElement>(`[data-nav-id="${hotId}"]`) : null;
      if (!el) {
        sel.style.opacity = "0";
        return;
      }
      sel.style.opacity = "1";
      sel.style.transform = `translateX(${el.offsetLeft}px)`;
      sel.style.width = `${el.offsetWidth}px`;
      rail.classList.add("has-sel");
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [hotId, pathname]);

  // Clicking a folder "runs" the command: the entry flashes once.
  const [exec, setExec] = useState<string | null>(null);
  useEffect(() => {
    if (!exec) return;
    const id = window.setTimeout(() => setExec(null), 520);
    return () => window.clearTimeout(id);
  }, [exec]);

  // Left / right arrows move between folders, as in a terminal menu.
  const onRailKey = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const items = [...(railRef.current?.querySelectorAll<HTMLElement>("[data-nav-id]") ?? [])];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const next = items[(at + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length];
    next?.focus();
    event.preventDefault();
  };

  // Each nav click calls a soft lightning strike over the link (WaterBackground).
  const thunder = (event: { clientX: number }) => {
    const x = event.clientX ? event.clientX / window.innerWidth : 0.5;
    window.dispatchEvent(new CustomEvent("kk:thunder", { detail: { x } }));
  };

  const renderItem = (section: NavSection, baseClass: string, index?: number, railIndex?: number) => {
    const inRail = railIndex !== undefined;
    const className = inRail
      ? `${baseClass}${hotId === section.id ? " is-hot" : ""}${exec === section.id ? " is-exec" : ""}`
      : baseClass;
    const railProps = inRail
      ? {
          "data-nav-id": section.id,
          style: { "--i": railIndex } as React.CSSProperties,
          onMouseEnter: () => setHover(section.id),
          onFocus: () => setHover(section.id),
        }
      : {};
    const run = () => {
      if (inRail) setExec(section.id);
    };
    const dir = toDir(section.label);
    // Pages are folders ("projects/"); actions like Contact are commands.
    const suffix = section.onClick || section.href?.startsWith("http") ? "" : "/";
    const label =
      index !== undefined ? (
        <>
          <small>{String(index + 1).padStart(2, "0")}</small>
          <span>
            <span className="bp-term-prompt">$ cd </span>
            <span className="bp-code-fn">{dir}</span>
            <span className="bp-term-dir">{suffix}</span>
          </span>
        </>
      ) : (
        <span aria-hidden="true">
          {dir}
          <span className="bp-term-dir">{suffix}</span>
        </span>
      );
    // Screen readers hear the real label ("UI/UX"), not the identifier.
    const a11y = index === undefined ? { "aria-label": section.label } : {};
    const current = isActive(section.id) ? "page" : undefined;
    if (section.onClick) {
      return (
        <button
          key={section.id}
          type="button"
          className={className}
          {...a11y}
          {...railProps}
          onClick={(event) => {
            run();
            thunder(event);
            section.onClick?.();
            setOpen(false);
          }}
        >
          {label}
        </button>
      );
    }
    const href = section.href ?? `${baseHref}#${section.id}`;
    if (href.startsWith("/") && !href.includes("#")) {
      return (
        <Link key={section.id} href={href} className={className}
          {...a11y} {...railProps} aria-current={current} onClick={(event) => { run(); thunder(event); setOpen(false); }}>
          {label}
        </Link>
      );
    }
    return (
      <a key={section.id} href={href} className={className}
          {...a11y} {...railProps} aria-current={current} onClick={(event) => { run(); thunder(event); setOpen(false); }}>
        {label}
      </a>
    );
  };

  return (
    <header className={`bp-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="bp-nav-bar">
        <Link href="/" onClick={thunder} className={`bp-nav-brand is-term${boot ? " is-boot" : ""}`} aria-label={`${brand}, home`}>
          <span className="bp-nav-mark" aria-hidden="true">&gt;_</span>
          <span className="bp-term-line" aria-hidden="true">
            <span className="bp-term-user">kkvasan</span>
            <span className="bp-term-punc">@</span>
            <span className="bp-term-host">dev</span>
            <span className="bp-term-punc">:</span>
            <span className="bp-term-path">{shownPath}</span>
            {typing ? <span className="bp-term-typecaret" /> : null}
            <span className="bp-term-punc">$</span>
            {/* The prompt waits for input: a dash that comes and goes. */}
            {typing ? null : <span className="bp-term-dash" />}
          </span>
        </Link>

        {/* The film portfolio, as a play button in the film site's red. */}
        <a
          className="bp-film-chip"
          href="https://film.kkvasan.ca/"
          target="_blank"
          rel="noreferrer"
          aria-label="Film and design portfolio, film.kkvasan.ca"
        >
          <span className="bp-film-play" aria-hidden="true">
            <svg viewBox="0 0 10 12" width="9" height="11"><path d="M0 0 10 6 0 12z" fill="currentColor" /></svg>
          </span>
          <span className="bp-film-label" aria-hidden="true">
            <span className="bp-film-rec" />
            FILM
          </span>
        </a>

        <nav
          ref={railRef}
          className={`bp-nav-links is-term${boot ? " is-boot" : ""}`}
          aria-label="Primary"
          onMouseLeave={() => setHover(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) setHover(null);
          }}
          onKeyDown={onRailKey}
        >
          <span ref={selRef} className="bp-term-sel" aria-hidden="true" />
          <span className="bp-term-cmd" aria-hidden="true">cd</span>
          {sections.map((section, i) => renderItem(section, "bp-nav-item", undefined, i))}
          <span className="bp-term-cursor" aria-hidden="true" />
        </nav>

        <div className="bp-nav-actions">
          <div className="bp-nav-socials">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noreferrer"
                className="bp-nav-social"
              >
                <SocialIcon label={social.label} />
              </a>
            ))}
          </div>
          <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer" className="bp-btn bp-btn-primary bp-nav-cta">
            <span className="bp-code-prompt" aria-hidden="true">$</span> ./hire --via k2{" "}
            <span className="bp-arrow" aria-hidden="true">&#8599;</span>
          </a>
          <button
            type="button"
            className="bp-nav-toggle"
            aria-expanded={open}
            aria-controls="bp-nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="bp-nav-menu" className="bp-nav-menu" hidden={!open}>
        <nav aria-label="Menu">
          {sections.map((section, index) => renderItem(section, "bp-nav-menu-link", index))}
        </nav>
        <div className="bp-nav-menu-foot">
          <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer" className="bp-btn bp-btn-primary w-full">
            Available for work via K2 Digital Media <span className="bp-arrow" aria-hidden="true">&#8599;</span>
          </a>
          <div className="flex flex-wrap gap-2">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="bp-tag">
                {social.label}
              </a>
            ))}
            <a href={K2_LINKS_URL} target="_blank" rel="noreferrer" className="bp-tag">
              All K2 links
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
