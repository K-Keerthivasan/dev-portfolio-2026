"use client";

import { useMemo, useState } from "react";
import TopNav from "@/components/TopNav";
import SectionHeader from "@/components/SectionHeader";
import ExperienceRoadmap from "@/components/ExperienceRoadmap";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";
import { profile, resume } from "@/data/profile";

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const roadmapNodes = useMemo(() => {
    const experienceNodes = resume.experience.map((item) => ({
      title: item.role,
      subtitle: item.company,
      date: item.time,
      points: [item.summary],
    }));
    const educationNodes = resume.education.map((item) => ({
      title: item.program,
      subtitle: item.school,
      date: item.time,
      points: [item.detail],
    }));
    return [...experienceNodes, ...educationNodes];
  }, []);
  const aboutSections = [
    { id: "home", label: "Home", href: "/", track: false },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects", href: "/projects", track: false },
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
        sections={aboutSections}
        socials={profile.socials}
        baseHref="/about"
      />
      <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:px-10">
        <section id="about" data-section className="scroll-mt-24">
          <SectionHeader
            number="01"
            title="About Me"
            subtitle="Backend and integration-focused developer with full-stack experience."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <ScrollReveal type="card">
              <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <h1 className="text-3xl font-semibold text-[var(--text)]">
                {profile.name}
              </h1>
              <p className="mt-4 text-sm text-[var(--muted)]">
                {profile.shortBio}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {profile.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-[var(--border)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
                  >
                    {role}
                  </span>
                ))}
              </div>
              </div>
            </ScrollReveal>
            <ScrollReveal type="card">
              <div className="glow-card rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                Quick Facts
              </p>
              <ul className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
                <li>Location: {profile.location}</li>
                <li>Availability: Open to backend + integration roles</li>
                <li>Focus: APIs, automation, and cloud services</li>
                <li>Contact: {profile.email}</li>
              </ul>
              <a
                href="/cv.pdf"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Download CV
              </a>
              </div>
            </ScrollReveal>
          </div>
        </section>
        <section id="experience" data-section className="mt-20 scroll-mt-24">
          <SectionHeader
            number="02"
            title="Experience & Education"
            subtitle="A continuous timeline of roles and education."
          />
          <ExperienceRoadmap nodes={roadmapNodes} />
        </section>

        <section id="skills" data-section className="mt-20 scroll-mt-24">
          <SectionHeader
            number="03"
            title="Skills"
            subtitle="Core front-end and product strengths."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {resume.skills.map((skill) => (
              <ScrollReveal key={skill} type="chip">
                <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {skill}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="tools" data-section className="mt-20 scroll-mt-24">
          <SectionHeader
            number="04"
            title="Tools"
            subtitle="The software stack used for collaboration and delivery."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {resume.tools.map((tool) => (
              <ScrollReveal key={tool} type="chip">
                <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {tool}
                </span>
              </ScrollReveal>
            ))}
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

