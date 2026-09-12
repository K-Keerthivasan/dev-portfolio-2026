"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import TopNav from "@/components/TopNav";
import SectionHeader from "@/components/SectionHeader";
import StatChips from "@/components/StatChips";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";
import ProfilePhoto from "@/components/ProfilePhoto";
import { profile } from "@/data/profile";

const services = [
  {
    title: "AI & LLM Engineering",
    description:
      "Local-first AI tools with deterministic guards — truth-checked generation, tool calling, and agent workflows that run on your own hardware.",
  },
  {
    title: "Automation Pipelines",
    description:
      "n8n and Python orchestration, self-hosted stacks, and scraper-to-output pipelines that remove the manual steps.",
  },
  {
    title: "Full-Stack Delivery",
    description:
      "Next.js frontends backed by Supabase, Node.js, or Firebase, shipped as production-ready products with their own CMS.",
  },
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const homeSections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About", href: "/about", track: false },
    { id: "projects", label: "Projects", href: "/projects", track: false },
    {
      id: "contact",
      label: "Contact",
      onClick: () => setIsContactOpen(true),
      track: false,
    },
  ];

  useEffect(() => {
    if (profile.roles.length < 2) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <TopNav brand={profile.name} sections={homeSections} socials={profile.socials} />
      <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:px-10">
        <section id="home" className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal type="section" className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <ScrollReveal type="text">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--muted)]">
                  AI Developer · Automation Builder
                </p>
              </ScrollReveal>
              <ScrollReveal type="header">
                <h1 className="glow-text text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
                  Building local-first AI tools, automation, and premium web products.
                </h1>
              </ScrollReveal>
              <ScrollReveal type="text">
                <div className="flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.3em] text-[var(--muted)]">
                  <span className="rounded-full border border-[var(--border)] px-4 py-2 text-[var(--accent)]">
                    {profile.roles[roleIndex]}
                  </span>
                  <span className="text-[var(--muted)]">Based in {profile.location}</span>
                </div>
              </ScrollReveal>
              <ScrollReveal type="text">
                <p className="max-w-xl text-base text-[var(--muted)]">
                  I build AI systems that run on your own hardware, automation that removes the
                  manual steps, and web products that ship with the backend already in place.
                </p>
              </ScrollReveal>
              <ScrollReveal type="text">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    View projects
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsContactOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    Let&apos;s talk
                  </button>
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal type="text">
              <div className="scroll-indicator">
                <span>Scroll</span>
                <div className="scroll-line" aria-hidden="true" />
              </div>
            </ScrollReveal>
          </ScrollReveal>

          <div className="flex flex-col gap-6">
            <ScrollReveal type="card">
              <ProfilePhoto className="aspect-[4/3] w-full" />
            </ScrollReveal>
            <ScrollReveal type="card">
              <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                Currently
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[var(--text)]">
                Building local AI tooling and the systems around it.
              </h2>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Truth-guarded LLM pipelines, self-hosted automation, and full-stack delivery.
              </p>
              </div>
            </ScrollReveal>
            <ScrollReveal type="card">
              <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                Focus
              </p>
              <ul className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
                <li>Local LLM tooling + AI agents</li>
                <li>Automation and integration pipelines</li>
                <li>Full-stack product delivery</li>
              </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <div className="mt-12">
          <StatChips stats={profile.stats} />
        </div>

        <section id="services" data-section className="mt-20 scroll-mt-24">
          <SectionHeader
            number="01"
            title="Services"
            subtitle="Design and build support for every stage of the product lifecycle."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <ScrollReveal key={service.title} type="card">
                <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]">
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--muted)]">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="cta" data-section className="mt-20 scroll-mt-24">
          <div className="glow-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 text-center shadow-[0_20px_45px_rgba(2,8,20,0.35)]">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
              Tech Stack Ready
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--text)]">
              Spin up a build in days, not months.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--muted)]">
              Modular architecture, clean APIs, and performance-first UI with launch support.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href="https://www.k2digitalmedia.ca/"
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                K2 Digital Media - main collab hub
              </a>
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Book a discovery call
              </button>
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
