import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";
import type { Dictionary, Locale } from "@/content/types";

interface HeroProps {
  dict: Dictionary;
  locale: Locale;
}

export default function Hero({ dict, locale }: HeroProps) {
  const { hero } = dict.home;

  return (
    <section className="relative overflow-hidden bg-sand-100">
      <div className="absolute inset-0 bg-technical-grid opacity-60" />
      <div className="container-page relative grid gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-6">{hero.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 font-display text-lg italic text-primary/90">{hero.titleAlt}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">{hero.subtitle}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={`/${locale}${hero.ctaPrimary.href}`} className="btn-primary">
                {hero.ctaPrimary.label}
              </Link>
              <Link href={`/${locale}${hero.ctaSecondary.href}`} className="btn-secondary">
                {hero.ctaSecondary.label}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6">
              {hero.competencies.map((item, i) => (
                <span key={item} className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  {i > 0 && <span className="text-copper">·</span>}
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] w-full max-w-md justify-self-end overflow-hidden border border-line bg-sand-50 shadow-sm lg:max-w-none">
            <Image
              src="/images/craft/oak-sideboard-espresso.jpg"
              alt={hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
