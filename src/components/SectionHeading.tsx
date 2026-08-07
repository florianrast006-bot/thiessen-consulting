interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 ${isDark ? "text-copper-light" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`font-display text-3xl font-medium tracking-tight md:text-4xl ${
          isDark ? "text-sand-50" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${isDark ? "text-sand-200/80" : "text-ink-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
