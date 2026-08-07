interface TechnicalGraphicProps {
  variant: "flow" | "grid" | "document" | "network";
  className?: string;
  label?: string;
}

export default function TechnicalGraphic({ variant, className = "", label }: TechnicalGraphicProps) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-primary-700 bg-primary ${className}`}
    >
      <div className="absolute inset-0 bg-technical-grid-dark opacity-70" />
      <svg
        viewBox="0 0 240 240"
        className="relative h-2/3 w-2/3 text-sand-100/90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {variant === "flow" && (
          <g>
            <circle cx="40" cy="60" r="10" />
            <circle cx="120" cy="40" r="10" />
            <circle cx="120" cy="140" r="10" />
            <circle cx="200" cy="90" r="10" />
            <circle cx="200" cy="180" r="10" />
            <path d="M50 60 H90 M90 60 V40 M90 60 V140 M130 40 H190 M130 140 H190 M190 90 V90 M190 180 V180" />
            <path d="M90 60 H110" />
            <path d="M130 90 H190" strokeDasharray="2 4" />
            <circle cx="40" cy="60" r="2.5" fill="currentColor" stroke="none" />
            <circle cx="200" cy="90" r="2.5" fill="currentColor" stroke="none" />
            <circle cx="200" cy="180" r="2.5" fill="currentColor" stroke="none" />
          </g>
        )}
        {variant === "grid" && (
          <g>
            <rect x="30" y="30" width="60" height="60" />
            <rect x="100" y="30" width="60" height="60" />
            <rect x="170" y="30" width="40" height="60" />
            <rect x="30" y="100" width="60" height="60" />
            <rect x="100" y="100" width="60" height="60" />
            <rect x="170" y="100" width="40" height="60" />
            <circle cx="60" cy="60" r="4" />
            <circle cx="130" cy="60" r="4" />
            <circle cx="60" cy="130" r="4" />
            <line x1="30" y1="190" x2="210" y2="190" strokeDasharray="2 4" />
            <line x1="30" y1="200" x2="30" y2="182" />
            <line x1="210" y1="200" x2="210" y2="182" />
          </g>
        )}
        {variant === "document" && (
          <g>
            <rect x="55" y="20" width="90" height="120" rx="2" />
            <line x1="70" y1="45" x2="130" y2="45" />
            <line x1="70" y1="60" x2="130" y2="60" />
            <line x1="70" y1="75" x2="115" y2="75" />
            <rect x="95" y="100" width="90" height="120" rx="2" />
            <line x1="110" y1="125" x2="170" y2="125" />
            <line x1="110" y1="140" x2="170" y2="140" />
            <line x1="110" y1="155" x2="155" y2="155" />
            <circle cx="70" cy="180" r="3" />
          </g>
        )}
        {variant === "network" && (
          <g>
            <circle cx="120" cy="70" r="12" />
            <circle cx="50" cy="150" r="8" />
            <circle cx="120" cy="170" r="8" />
            <circle cx="190" cy="150" r="8" />
            <circle cx="150" cy="40" r="6" />
            <circle cx="90" cy="40" r="6" />
            <path d="M120 82 L50 150 M120 82 L120 170 M120 82 L190 150 M120 58 L150 40 M120 58 L90 40" />
            <circle cx="120" cy="70" r="3" fill="currentColor" stroke="none" />
            <circle cx="50" cy="150" r="2" fill="currentColor" stroke="none" />
            <circle cx="120" cy="170" r="2" fill="currentColor" stroke="none" />
            <circle cx="190" cy="150" r="2" fill="currentColor" stroke="none" />
          </g>
        )}
      </svg>
    </div>
  );
}
