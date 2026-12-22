"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";
import DesignCanvas from "@/components/DesignCanvas";
import { K2_CONTACT_URL, profile } from "@/data/profile";
import { CATEGORY_LABELS, type ProjectRow } from "@/lib/supabase/types";

export type SiteCard = {
  slug: string;
  title: string;
  category: string;
  live_url: string | null;
  image: string;
  screens: number;
};

const process = [
  { step: "01", title: "Questions", note: "The top three things each audience needs answered first." },
  { step: "02", title: "Structure", note: "Sitemap, content model and the path to the main action." },
  { step: "03", title: "Wireframe", note: "Mobile first, then tablet and desktop." },
  { step: "04", title: "System", note: "One type ramp, spacing scale and card pattern." },
  { step: "05", title: "Build", note: "Next.js components wired to a real CMS." },
  { step: "06", title: "Ship", note: "SEO, performance and accessibility checks, then launch." },
];

/**
 * Graphic design is the supporting act on this page: one row of pieces that
 * links out to the two projects and to the film site, where the full set lives.
 * `ratio` (width / height) lets every piece share one height without cropping.
 */
const FILM_DESIGN_URL = "https://film.kkvasan.ca/design";
const designPieces = [
  { src: "/work/k2-post-title.webp", label: "K2 post template", ratio: 0.8, slug: "k2-jkr-brand-system" },
  { src: "/work/jkr-post-breaking.webp", label: "JKR post template", ratio: 0.8, slug: "k2-jkr-brand-system" },
  { src: "/work/k2-reel-hook.webp", label: "K2 reel template", ratio: 0.5625, slug: "k2-jkr-brand-system" },
  { src: "/work/jkr-reel-split.webp", label: "JKR reel template", ratio: 0.5625, slug: "k2-jkr-brand-system" },
  { src: "/work/spotify-wrapped-ads.webp", label: "Ad concept", ratio: 1.6, slug: "brand-concept-series" },
];

function hostOf(url: string | null) {
  if (!url) return undefined;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

export default function UiUxView({ cases, sites }: { cases: ProjectRow[]; sites: SiteCard[] }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const sections = [
    { id: "home", label: "Home", href: "/", track: false },
    { id: "about", label: "About", href: "/about", track: false },
    { id: "projects", label: "Projects", href: "/projects", track: false },
    { id: "ui-ux", label: "UI/UX", href: "/ui-ux", track: false },
    { id: "contact", label: "Contact", onClick: () => setIsContactOpen(true), track: false },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <TopNav brand={profile.name} sections={sections} socials={profile.socials} />
      <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-14 md:px-10">
        <section className="grid gap-10 md:grid-cols-[1.4fr_0.6fr] md:items-end">
          <ScrollReveal type="header">
            <p className="bp-eyebrow">UI/UX design panel</p>
            <h1 className="bp-display mt-6">
              Interfaces that <span className="bp-hl">ship.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-[var(--muted)]">
              Case studies from live work: client sites, my own portfolios,
              product UI for the tools I use every day, and the link hub for my
              studio. Every one is designed mobile-first and built by me, so the
              design is the product, not a mockup of it. Each case opens on a
              design canvas: drag around the real screens, zoom in, or expand it
              to full screen.
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">
              I also do{" "}
              <a href="#graphic-design" className="text-[var(--accent)] underline underline-offset-4">
                graphic design
              </a>
              : brand systems and social templates.
            </p>
          </ScrollReveal>
          <ScrollReveal type="card">
            <div className="bp-spec !grid-cols-2 md:!grid-cols-1">
              <div>
                <strong>{cases.length}</strong>
                <span>Case studies</span>
              </div>
              <div>
                <strong>{cases.filter((c) => c.live_url).length}</strong>
                <span>Live in production</span>
              </div>
            </div>
          </ScrollReveal>
        </section>

        <ScrollReveal type="section" className="mt-16 block">
          <div className="bp-process">
            {process.map((item) => (
              <div key={item.step}>
                <b>{item.step}</b>
                <span>{item.title}</span>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <section className="mt-16 grid gap-20">
          {cases.map((project, index) => {
            const screens = project.gallery.length
              ? project.gallery
              : project.thumbnail
                ? [{ src: project.thumbnail, caption: `${project.title} screen` }]
                : [];
            const host = hostOf(project.live_url);
            return (
              <ScrollReveal key={project.slug} type="section">
                <article className="bp-case2">
                  <header className="bp-case2-head">
                    <div>
                      <p className="bp-case-index">
                        [{String(index + 1).padStart(2, "0")}] {project.subtitle}
                      </p>
                      <h2 className="bp-title mt-4 !text-[clamp(1.8rem,3.4vw,2.8rem)]">{project.title}</h2>
                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                        {project.short_description}
                      </p>
                    </div>
                    <dl className="bp-case2-spec">
                      <div>
                        <dt>Screens</dt>
                        <dd>{screens.length}</dd>
                      </div>
                      <div>
                        <dt>Breakpoints</dt>
                        <dd>
                          {screens.some((s) => /mobile/i.test(s.src)) ? "Desktop + mobile" : "Desktop"}
                        </dd>
                      </div>
                      <div>
                        <dt>Status</dt>
                        <dd>{project.live_url ? "Live" : "Shipped"}</dd>
                      </div>
                      {host ? (
                        <div>
                          <dt>URL</dt>
                          <dd>{host}</dd>
                        </div>
                      ) : null}
                    </dl>
                  </header>

                  {screens.length ? <DesignCanvas images={screens} title={project.title} /> : null}

                  <footer className="bp-case2-foot">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span key={tag} className="bp-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link href={`/projects/${project.slug}`} className="bp-btn bp-btn-primary">
                        Read the case study <span className="bp-arrow" aria-hidden="true">&#8599;</span>
                      </Link>
                      {project.live_url ? (
                        <a href={project.live_url} target="_blank" rel="noreferrer" className="bp-btn">
                          Visit live
                        </a>
                      ) : null}
                    </div>
                  </footer>
                </article>
              </ScrollReveal>
            );
          })}
        </section>

        {sites.length ? (
          <section id="more-sites" className="mt-24 scroll-mt-28" aria-labelledby="more-sites-title">
            <ScrollReveal type="header">
              <p className="bp-case-index">$ ls ./websites --all</p>
              <h2 id="more-sites-title" className="bp-title mt-4 !text-[clamp(1.6rem,3vw,2.4rem)]">
                Every site <span className="bp-hl">I&apos;ve built.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
                {sites.length} more websites: client and studio sites, portfolios and the
                templates on K2&apos;s Launchpad. Open one to see its interface on the canvas.
              </p>
            </ScrollReveal>
            <div className="bp-sites mt-8">
              {sites.map((site) => {
                const host = hostOf(site.live_url);
                return (
                  <ScrollReveal key={site.slug} type="card">
                    <article className="bp-site">
                      <Link href={`/projects/${site.slug}#ui`} className="bp-site-shot" aria-label={`${site.title}: view the interface`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={site.image} alt={`${site.title} home page`} loading="lazy" />
                        <span className="bp-site-chip">{site.screens > 1 ? `${site.screens} screens` : "Full page"}</span>
                      </Link>
                      <div className="bp-site-body">
                        <p className="bp-site-cat">{CATEGORY_LABELS[site.category] ?? site.category}</p>
                        <h3>{site.title}</h3>
                        {host ? <p className="bp-site-host">{host}</p> : null}
                        <div className="bp-site-actions">
                          <Link href={`/projects/${site.slug}#ui`}>View UI &#8599;</Link>
                          {site.live_url ? (
                            <a href={site.live_url} target="_blank" rel="noreferrer">
                              Live site
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>
        ) : null}

        <section id="graphic-design" className="mt-20 scroll-mt-28" aria-labelledby="graphic-design-title">
          <ScrollReveal type="section">
            <div className="bp-gd-head">
              <div>
                <p className="bp-case-index">$ ls ./graphic-design | head -{designPieces.length}</p>
                <h2 id="graphic-design-title" className="bp-gd-title">
                  Also: graphic design
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
                  Brand systems, social templates and ad concepts that sit alongside the interfaces.
                </p>
              </div>
              <a href={FILM_DESIGN_URL} target="_blank" rel="noreferrer" className="bp-btn">
                Full design panel <span className="bp-arrow" aria-hidden="true">&#8599;</span>
              </a>
            </div>
            <ul className="bp-gd-row">
              {designPieces.map((piece) => (
                <li key={piece.src} style={{ "--ratio": piece.ratio } as CSSProperties}>
                  <Link href={`/projects/${piece.slug}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={piece.src} alt={`${piece.label} design`} loading="lazy" />
                    <span>{piece.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="bp-gd-note">Ad concepts are self-initiated and not affiliated with the brands shown.</p>
          </ScrollReveal>
        </section>

        <ScrollReveal type="section" className="mt-16 block">
          <div className="bp-k2">
            <div>
              <p className="bp-eyebrow">
                <span className="bp-dot" aria-hidden="true" /> Available for work
              </p>
              <h2 className="bp-title mt-5">
                Need a site or app designed <span className="bp-hl">and built?</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm text-[var(--muted)]">
                UI/UX and web projects are booked through my studio, K2 Digital Media.
              </p>
            </div>
            <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer" className="bp-btn bp-btn-primary">
              Contact K2 Digital Media <span className="bp-arrow" aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </ScrollReveal>
      </main>
      <Footer name={profile.name} location={profile.location} socials={profile.socials} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} socials={profile.socials} />
    </div>
  );
}
