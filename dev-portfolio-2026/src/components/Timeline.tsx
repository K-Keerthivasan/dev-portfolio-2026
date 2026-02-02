type TimelineEntry = {
  role: string;
  company: string;
  time: string;
  bullets: string[];
};

type TimelineProps = {
  items: TimelineEntry[];
};

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div
          key={`${item.role}-${item.company}`}
          className="timeline-item reveal-item"
          style={{ transitionDelay: `${index * 90}ms` }}
        >
          <span className="timeline-marker" aria-hidden="true" />
          <div className="timeline-role">
            <strong>{item.role}</strong>
            <span className="muted">@ {item.company}</span>
          </div>
          <div className="timeline-time">{item.time}</div>
          <ul className="card-list">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
