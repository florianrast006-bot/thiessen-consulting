interface LocationMeta {
  label: string;
  coordinates: string;
}

const LOCATIONS: Record<string, LocationMeta> = {
  "pattern:coordinates-rwanda": { label: "Rwanda", coordinates: "2.00° S 30.00° E" },
  "pattern:coordinates-kigali": { label: "Kigali", coordinates: "1.94° S 30.06° E" },
  "pattern:coordinates-kigali-2": { label: "Kigali", coordinates: "1.94° S 30.06° E" },
  "pattern:coordinates-rubengera": { label: "Rubengera", coordinates: "2.05° S 29.41° E" },
  "pattern:coordinates-rubengera-2": { label: "Rubengera", coordinates: "2.05° S 29.41° E" },
  "pattern:coordinates-berlin": { label: "Berlin", coordinates: "52.52° N 13.41° E" },
};

interface ProjectCoverProps {
  variant: string;
  index?: number;
  className?: string;
  alt?: string;
}

export default function ProjectCover({ variant, index = 0, className = "", alt }: ProjectCoverProps) {
  const meta = LOCATIONS[variant] ?? { label: "Standort", coordinates: "—" };
  const rotation = (index * 37) % 360;

  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-primary-800 ${className}`}
    >
      <div className="absolute inset-0 bg-primary-800" />
      <div className="absolute inset-0 bg-technical-grid-dark opacity-60" />
      <svg viewBox="0 0 200 200" className="relative h-3/5 w-3/5 text-sand-100/80" fill="none" stroke="currentColor" strokeWidth="0.75">
        <g style={{ transformOrigin: "100px 100px", transform: `rotate(${rotation}deg)` }}>
          <circle cx="100" cy="100" r="78" />
          <circle cx="100" cy="100" r="60" strokeDasharray="1 3" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 360) / 24;
            const major = i % 6 === 0;
            return (
              <line
                key={i}
                x1="100"
                y1={major ? 12 : 18}
                x2="100"
                y2="22"
                stroke="currentColor"
                strokeWidth={major ? 1.1 : 0.6}
                style={{ transformOrigin: "100px 100px", transform: `rotate(${angle}deg)` }}
              />
            );
          })}
          <path d="M100 22 L106 60 L100 100 L94 60 Z" fill="currentColor" stroke="none" opacity="0.85" />
        </g>
        <circle cx="100" cy="100" r="3" fill="currentColor" stroke="none" />
      </svg>
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between font-mono text-[0.65rem] uppercase tracking-[0.16em] text-sand-100/70">
        <span>{meta.label}</span>
        <span>{meta.coordinates}</span>
      </div>
    </div>
  );
}
