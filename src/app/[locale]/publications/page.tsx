import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import PageHero from "@/components/PageHero";
import CompassRose from "@/components/CompassRose";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale as Locale);
  return pageMetadata({
    locale: locale as Locale,
    path: "/publications",
    title: dict.publications.hero.title,
    description: dict.publications.workbook.description,
  });
}

export default async function PublicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const { workbook } = dict.publications;

  return (
    <>
      <PageHero
        eyebrow={dict.publications.hero.eyebrow}
        title={dict.publications.hero.title}
        subtitle={dict.publications.hero.subtitle}
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-primary-800">
              <div className="absolute inset-0 bg-technical-grid-dark opacity-60" />
              <CompassRose className="absolute h-2/3 w-2/3 text-sand-100/15" />
              <div className="relative flex flex-col items-center px-8 text-center text-sand-100">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-copper-light">
                  {workbook.publisher} · {workbook.year}
                </p>
                <p className="mt-4 font-display text-2xl font-medium leading-snug">{workbook.title}</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink-muted">{workbook.description}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {workbook.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 border border-line bg-sand-50 px-4 py-3 text-sm text-ink">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 border-l-2 border-copper/60 pl-4 text-sm leading-relaxed text-ink-faint">
                {workbook.note}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
