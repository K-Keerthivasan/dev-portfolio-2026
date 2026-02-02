type ResumeItem = {
  role: string;
  company: string;
  time: string;
  summary: string;
};

type ResumeBlockProps = {
  title: string;
  items: ResumeItem[];
};

export default function ResumeBlock({ title, items }: ResumeBlockProps) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_18px_40px_rgba(2,8,20,0.45)]">
      <h3 className="text-lg font-semibold text-[var(--text)]">{title}</h3>
      <div className="mt-4 grid gap-4">
        {items.map((item) => (
          <div key={`${item.role}-${item.company}`} className="border-b border-[var(--border)] pb-4 last:border-none last:pb-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-base font-semibold text-[var(--text)]">
                {item.role}
              </span>
              <span className="text-sm text-[var(--muted)]">• {item.company}</span>
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              {item.time}
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
