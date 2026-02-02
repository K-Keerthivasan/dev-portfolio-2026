"use client";

import ScrollReveal from "@/components/ScrollReveal";

type Stat = {
  label: string;
  value: string;
};

type StatChipsProps = {
  stats: Stat[];
};

export default function StatChips({ stats }: StatChipsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {stats.map((stat) => (
        <ScrollReveal key={stat.label} type="chip">
          <div className="glow-chip flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--muted)]">
            <span className="text-base font-semibold text-[var(--text)]">
              {stat.value}
            </span>
            <span>{stat.label}</span>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
