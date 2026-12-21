"use client";

import ScrollReveal from "@/components/ScrollReveal";

type SectionHeaderProps = {
  number: string;
  title: string;
  subtitle?: string;
};

/** Blueprint-style header: a mono index on a hairline rule, then a display title. */
export default function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <ScrollReveal type="header">
      <div className="bp-section-head">
        <div className="bp-section-rule">[{number}]</div>
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <h2 className="bp-title text-[var(--text)]">{title}</h2>
          {subtitle ? (
            <p className="max-w-xl text-sm text-[var(--muted)] sm:text-base md:justify-self-end">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </ScrollReveal>
  );
}
