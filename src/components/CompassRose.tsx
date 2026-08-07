interface CompassRoseProps {
  className?: string;
}

export default function CompassRose({ className = "" }: CompassRoseProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="160" />
      <circle cx="200" cy="200" r="120" strokeDasharray="1 4" />
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i * 360) / 36;
        const major = i % 9 === 0;
        return (
          <line
            key={i}
            x1="200"
            y1={major ? 22 : 32}
            x2="200"
            y2="40"
            strokeWidth={major ? 1.1 : 0.5}
            style={{ transformOrigin: "200px 200px", transform: `rotate(${angle}deg)` }}
          />
        );
      })}
      <path d="M200 40 L212 200 L200 360 L188 200 Z" opacity="0.5" />
      <path d="M40 200 L200 212 L360 200 L200 188 Z" opacity="0.5" />
      <circle cx="200" cy="200" r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}
