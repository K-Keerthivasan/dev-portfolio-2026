"use client";

import ScrollReveal from "@/components/ScrollReveal";

type Stat = {
  label: string;
  value: string;
};

type StatChipsProps = {
  stats: Stat[];
};

/** Stats as a spec table row rather than floating pills. */
export default function StatChips({ stats }: StatChipsProps) {
  return (
    <ScrollReveal type="section">
      <div className="bp-spec">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
