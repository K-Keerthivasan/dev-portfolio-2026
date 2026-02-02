type RatingDotsProps = {
  level: number;
  max?: number;
};

export default function RatingDots({ level, max = 5 }: RatingDotsProps) {
  const safeLevel = Math.min(Math.max(level, 0), max);
  return (
    <div className="rating-dots" aria-label={`Proficiency ${safeLevel} of ${max}`}>
      {Array.from({ length: max }).map((_, index) => (
        <span
          key={index}
          className={`dot ${index < safeLevel ? "dot-filled" : ""}`.trim()}
        />
      ))}
    </div>
  );
}
