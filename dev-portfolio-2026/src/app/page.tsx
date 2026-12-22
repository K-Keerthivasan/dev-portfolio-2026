"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import TopNav from "@/components/TopNav";
import SectionHeader from "@/components/SectionHeader";
import StatChips from "@/components/StatChips";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import { K2_CONTACT_URL, K2_QUOTE_URL, profile } from "@/data/profile";

const services = [
  {
    title: "AI that does the busywork",
    description:
      "AI tools shaped around how you work. They draft, sort and answer using your own information, check facts before you see them, and can run privately on your own computer.",
  },
  {
    title: "Automation Pipelines",
    description:
      "n8n and Python orchestration, self-hosted stacks, and scraper-to-output pipelines that remove the manual steps.",
  },
  {
    title: "Websites and apps, start to finish",
    description:
      "The design, the build and everything behind it, handed over live with an editor so you can update it yourself. Built on Next.js and Supabase.",
  },
];

/** What is running right now. Shown as a status readout in the hero. */
const shipping = [
  { name: "Reels Studio", note: "Reels and Shorts editor", live: true },
  { name: "K2 Press", note: "Post studio for K2 and JKR", live: true },
  { name: "Resume Studio", note: "Truth-guarded resume engine", live: true },
  { name: "K2 Link Hub", note: "k2digitalmedia.ca/links", live: true },
];

const uiShowcase = {
  desktop: { src: "/work/ui-k2-home-desktop.webp", caption: "k2digitalmedia.ca home page on desktop" },
  phone: { src: "/work/ui-film-home-mobile.webp", caption: "film.kkvasan.ca on a phone" },
};

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const homeSections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About", href: "/about", track: false },
    { id: "projects", label: "Projects", href: "/projects", track: false },
    { id: "ui-ux", label: "UI/UX", href: "/ui-ux", track: false },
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
      <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-14 md:px-10">
        <section id="home" className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <ScrollReveal type="section" className="flex flex-col gap-7">
            <ScrollReveal type="text">
              <p className="bp-eyebrow">
                {profile.roles[roleIndex]} / Based in {profile.location}
              </p>
            </ScrollReveal>
            <ScrollReveal type="header">
              <h1 className="bp-display">
                Websites, apps and AI, <span className="bp-hl">built end to end.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal type="text">
              <p className="max-w-xl text-base text-[var(--muted)]">
                I design and ship websites with the backend already in place,
                build apps that remove the manual steps, and run AI on your own
                hardware.
              </p>
            </ScrollReveal>
            <ScrollReveal type="text">
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/projects" className="bp-btn bp-btn-primary">
                  View projects <span className="bp-arrow" aria-hidden="true">&#8599;</span>
                </Link>
                <Link href="/ui-ux" className="bp-btn">
                  UI/UX work
                </Link>
                <button type="button" onClick={() => setIsContactOpen(true)} className="bp-btn">
                  Hire me
                </button>
              </div>
            </ScrollReveal>
          </ScrollReveal>

          <ScrollReveal type="card">
            <div className="bp-terminal">
              <div className="bp-terminal-bar">
                <i />
                <i />
                <i />
                <span className="ml-2">~/kkvasan/status</span>
              </div>
              {shipping.map((item) => (
                <div key={item.name} className="bp-terminal-row">
                  <span className={`bp-dot ${item.live ? "" : "is-soon"}`} aria-hidden="true" />
                  <span>
                    {item.name}
                    <br />
                    <small>{item.note}</small>
                  </span>
                  <small className={item.live ? "!text-[var(--signal)]" : "!text-[var(--accent-2)]"}>
                    {item.live ? "Live" : "Soon"}
                  </small>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <div className="mt-14">
          <StatChips stats={profile.stats} />
        </div>

        <section id="services" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="01"
            title="How I can help"
            subtitle="One person for the whole job, from the first sketch to the day it goes live."
          />
          <div className="bp-rows mt-10">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} type="text">
                <div className="bp-row">
                  <span className="bp-row-num">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="ui-ux" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="02"
            title="UI/UX design"
            subtitle="Live sites and product interfaces, designed mobile-first and built by me. The full panel has every case study."
          />
          <ScrollReveal type="section">
            <div className="bp-case mt-10 !border-t-0 !pt-0">
              <div className="bp-case-stage">
                <BrowserFrame image={uiShowcase.desktop} url="k2digitalmedia.ca" />
                <PhoneFrame image={uiShowcase.phone} />
              </div>
              <div>
                <p className="bp-case-index">[K2 / DEV / FILM]</p>
                <h3 className="bp-title mt-4 !text-[clamp(1.6rem,2.8vw,2.3rem)]">
                  Three live sites, three visual languages.
                </h3>
                <p className="mt-4 text-sm text-[var(--muted)]">
                  Information architecture, responsive layouts and the shared
                  component system behind k2digitalmedia.ca and both of my
                  portfolios, plus the Reels Studio editor and the K2 link hub.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/ui-ux" className="bp-btn bp-btn-primary">
                    Open the UI/UX panel <span className="bp-arrow" aria-hidden="true">&#8599;</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* The other sites: film and design, the link hub and K2. */}
        <section id="elsewhere" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="03"
            title="More of my work"
            subtitle="My films and graphic design, my studio, and one page with every link."
          />
          <ScrollReveal type="section">
            <div className="bp-xsite mt-10">
              <a href="https://film.kkvasan.ca/" className="bp-xsite-card is-film">
                <span className="bp-xsite-path">$ open film.kkvasan.ca</span>
                <strong>Film &amp; Design Portfolio</strong>
                <span>
                  Films, VFX, graphic design and social media: the K2 x JKR brand
                  system, brand concepts, Reels Studio, K2 Cut and the pages I run.
                </span>
                <span className="bp-xsite-go">Watch the work &#8599;</span>
              </a>
              <a href="https://kkvasan.ca/" className="bp-xsite-card">
                <span className="bp-xsite-path">$ open kkvasan.ca</span>
                <strong>Link Hub</strong>
                <span>
                  Both portfolios, K2 Digital Media, my apps and every social in
                  one place.
                </span>
                <span className="bp-xsite-go">All links &#8599;</span>
              </a>
              <a href="https://www.k2digitalmedia.ca/" className="bp-xsite-card is-k2">
                <span className="bp-xsite-path">$ open k2digitalmedia.ca</span>
                <strong>K2 Digital Media</strong>
                <span>
                  My studio: websites, branding and video for local businesses.
                  Every project here is booked through it.
                </span>
                <span className="bp-xsite-go">Visit the studio &#8599;</span>
              </a>
            </div>
          </ScrollReveal>
        </section>

        <section id="cta" data-section className="mt-24 scroll-mt-24">
          <ScrollReveal type="section">
            <div className="bp-k2">
              <div>
                <p className="bp-eyebrow">
                  <span className="bp-dot" aria-hidden="true" /> Available for work through K2 Digital Media
                </p>
                <h2 className="bp-title mt-5">
                  Spin up a build in days, <span className="bp-hl">not months.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm text-[var(--muted)]">
                  New projects are scoped, quoted and delivered through my
                  studio, K2 Digital Media.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer" className="bp-btn bp-btn-primary">
                  Contact K2 <span className="bp-arrow" aria-hidden="true">&#8599;</span>
                </a>
                <a href={K2_QUOTE_URL} target="_blank" rel="noreferrer" className="bp-btn">
                  Get a quote
                </a>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>
      <Footer name={profile.name} location={profile.location} socials={profile.socials} />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        socials={profile.socials}
      />
    </div>
  );
}
