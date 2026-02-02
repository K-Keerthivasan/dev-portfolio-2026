"use client";

import ScrollReveal from "@/components/ScrollReveal";

type SectionHeaderProps = {
  number: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <ScrollReveal type="header">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            {number}
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-[var(--accent)]/60 via-[var(--accent-2)]/30 to-transparent" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </ScrollReveal>
  );
}
