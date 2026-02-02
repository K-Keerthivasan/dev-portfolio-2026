type BadgeRowProps = {
  items: string[];
  variant?: "primary" | "secondary";
};

export default function BadgeRow({ items, variant = "primary" }: BadgeRowProps) {
  return (
    <div className="badge-row">
      {items.map((item) => (
        <span
          key={item}
          className={`badge ${variant === "secondary" ? "secondary" : ""}`.trim()}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
