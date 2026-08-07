import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-sand-100">
      <div className="absolute inset-0 bg-technical-grid opacity-60" />
      <div className="container-page relative py-20 md:py-24">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
