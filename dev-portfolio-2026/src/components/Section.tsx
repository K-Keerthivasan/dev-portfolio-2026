import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({
  id,
  title,
  children,
  className,
}: SectionProps) {
  const headingId = title ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      className={`section ${className ?? ""}`.trim()}
      aria-labelledby={headingId}
    >
      {title ? (
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
