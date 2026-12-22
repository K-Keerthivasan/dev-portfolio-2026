"use client";

import type { CSSProperties, ReactNode } from "react";
import { useMemo, useState } from "react";
import TopNav from "@/components/TopNav";
import SectionHeader from "@/components/SectionHeader";
import ProfilePhoto from "@/components/ProfilePhoto";
import ExperienceRoadmap from "@/components/ExperienceRoadmap";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";
import { K2_CONTACT_URL, profile, resume } from "@/data/profile";
import { Code2, Link as LinkIcon, Database, Boxes, Download, ArrowUpRight } from "lucide-react";

import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiNodedotjs,
  SiFirebase,
  SiSupabase,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiUnity,
  SiUnrealengine,
  SiGit,
  SiDocker,
  SiPostman,
  SiFigma,
  SiWordpress,
  SiJira,
  SiAsana,
  SiSlack,
  SiN8N,
  SiClaude,
} from "react-icons/si";

type IconType = React.ComponentType<{ className?: string; style?: CSSProperties }>;
type ToolIconMeta = { Icon: IconType; color?: string };

const iconMap: Record<string, ToolIconMeta> = {
  Python: { Icon: SiPython, color: "#3776AB" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  "C#": { Icon: Code2, color: "#512BD4" },
  "Node.js": { Icon: SiNodedotjs, color: "#339933" },
  "REST APIs": { Icon: LinkIcon, color: "#A1A1AA" },
  Firebase: { Icon: SiFirebase, color: "#FFCA28" },
  Supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  SQL: { Icon: Database, color: "#8B5CF6" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  Unity: { Icon: SiUnity, color: "#FFFFFF" },
  "Unreal Engine": { Icon: SiUnrealengine, color: "#FFFFFF" },
  Git: { Icon: SiGit, color: "#F05032" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  WordPress: { Icon: SiWordpress, color: "#21759B" },
  Jira: { Icon: SiJira, color: "#0052CC" },
  Asana: { Icon: SiAsana, color: "#F06A6A" },
  Slack: { Icon: SiSlack, color: "#4A154B" },
  n8n: { Icon: SiN8N, color: "#FF6584" },
  Claude: { Icon: SiClaude, color: "#8B5CF6" },
};

const TechGrid = ({ items }: { items: string[] }) => (
  <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => {
      const meta = iconMap[item];
      const Icon = meta?.Icon ?? Code2;
      return (
        <ScrollReveal key={item} type="chip">
          <div className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--card-hover)] hover:shadow-lg">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] transition group-hover:border-[var(--accent)]/30 group-hover:scale-110">
              <Icon
                className="h-5 w-5 transition-colors"
                aria-hidden
                style={meta?.color ? { color: meta.color } : undefined}
              />
            </span>
            <span className="font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--text)]">
              {item}
            </span>
          </div>
        </ScrollReveal>
      );
    })}
  </div>
);

/** The About page body; `github` is the server-rendered GitHub panel. */
export default function AboutView({ github }: { github?: ReactNode }) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const roadmapNodes = useMemo(() => {
    return [
      ...resume.experience.map((item) => ({
        title: item.role,
        subtitle: item.company,
        date: item.time,
        points: [item.summary],
      })),
      ...resume.education.map((item) => ({
        title: item.program,
        subtitle: item.school,
        date: item.time,
        points: [item.detail],
      })),
    ];
  }, []);

  const navSections = [
    { id: "home", label: "Home", href: "/", track: false },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects", href: "/projects", track: false },
    { id: "ui-ux", label: "UI/UX", href: "/ui-ux", track: false },
    { id: "experience", label: "Timeline" },
    { id: "skills", label: "Tech" },
    { id: "contact", label: "Contact", onClick: () => setIsContactOpen(true), track: false },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)]/30">
      <TopNav brand={profile.name} sections={navSections} socials={profile.socials} baseHref="/about" />

      <main className="mx-auto w-full max-w-6xl px-6 pb-32 pt-16 md:px-10">
        <section id="about" data-section className="scroll-mt-32">
          <SectionHeader
            number="01"
            title="About Me"
            subtitle="Bridging the gap between cinematic storytelling and technical engineering."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm transition hover:border-[var(--accent)]/30 md:col-span-8">
              <div className="grid gap-8 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-start">
                {/* Portrait as a framed 4:5 plate: the photo is a 4:5 crop
                    already, so a square thumbnail was cutting it off. */}
                <figure className="bp-portrait">
                  <ProfilePhoto className="aspect-[4/5] w-full" rounded="rounded-[10px]" />
                  <span className="bp-portrait-tick is-tl" aria-hidden="true" />
                  <span className="bp-portrait-tick is-tr" aria-hidden="true" />
                  <span className="bp-portrait-tick is-bl" aria-hidden="true" />
                  <span className="bp-portrait-tick is-br" aria-hidden="true" />
                  <figcaption>
                    <span>FIG. 01</span>
                    <span>{profile.location}</span>
                  </figcaption>
                </figure>
                <div className="min-w-0">
                  <p className="bp-case-index">[ID] kkvasan@dev</p>
                  <h1 className="mt-3 text-3xl font-bold text-[var(--text)] md:text-5xl">
                    {profile.name}
                  </h1>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {profile.roles.map((role) => (
                      <span key={role} className="bp-tag">
                        {role}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-[var(--muted)] md:text-lg">
                    {profile.shortBio} I build local-first AI tooling and the
                    backend systems around it, while keeping a creative eye on
                    the frontend experience.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      onClick={() => setIsContactOpen(true)}
                      className="bp-btn bp-btn-primary"
                    >
                      Let&apos;s Talk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a href="/resume.pdf" className="bp-btn">
                      Resume <Download className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:col-span-4">
              <div className="flex-1 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Status
                </h3>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                    </span>
                    <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-[var(--accent-2)]">Open for work via K2 Digital Media</a>
                  </div>
                  <hr className="border-[var(--border)]" />
                  <div className="text-sm text-[var(--muted)]">
                    <p className="mb-1 font-medium text-[var(--text)]">Location</p>
                    {profile.location}
                  </div>
                  <div className="text-sm text-[var(--muted)]">
                    <p className="mb-1 font-medium text-[var(--text)]">Focus</p>
                    Backend &amp; Integration
                  </div>
                </div>
              </div>

              <a
                href="https://www.k2digitalmedia.ca/"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--card)] to-[var(--bg)] p-6 transition hover:border-[var(--accent)]"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 transition group-hover:opacity-20">
                  <Boxes className="h-24 w-24" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Agency
                </h3>
                <p className="mt-2 text-lg font-bold text-[var(--text)]">K2 Digital Media</p>
                <p className="text-sm text-[var(--muted)]">View my full-service studio work.</p>
              </a>
            </div>
          </div>

          {github ? <div className="mt-6">{github}</div> : null}
        </section>

        <section id="experience" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="02"
            title="Experience"
            subtitle="My professional journey through tech and production."
          />
          <div className="mt-12">
            <ExperienceRoadmap nodes={roadmapNodes} />
          </div>
        </section>

        <section id="skills" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="03"
            title="Technical Arsenal"
            subtitle="The languages and frameworks I use to build products."
          />
          <TechGrid items={resume.skills} />
        </section>

        <section id="ai" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="04"
            title="AI & LLM Stack"
            subtitle="Local-first AI tooling: the models, guards, and pipelines I build with."
          />
          <TechGrid items={resume.aiStack} />
        </section>

        <section id="tools" data-section className="mt-24 scroll-mt-24">
          <SectionHeader
            number="05"
            title="Workflow"
            subtitle="The essential software for collaboration and delivery."
          />
          <TechGrid items={resume.tools} />
        </section>

        <section id="agency" data-section className="mt-32">
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card)] px-6 py-16 text-center md:px-16">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[var(--muted)]">
                My Studio
              </span>
              <h2 className="mt-6 text-4xl font-bold tracking-tight text-[var(--text)] md:text-5xl">
                K2 Digital Media
              </h2>
              <p className="mt-6 text-lg text-[var(--muted)]">
                Looking for a full-scale production? I run a digital studio offering cinematic
                editing, VFX polish, and custom web development.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="https://www.k2digitalmedia.ca/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-8 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110"
                >
                  Visit Studio Website <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={K2_CONTACT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-8 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--card-hover)]"
                >
                  Work with me through K2
                </a>
              </div>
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
