import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import PageHero from "@/components/PageHero";
import Timeline from "@/components/Timeline";
import CraftGallery from "@/components/CraftGallery";
import SectionHeading from "@/components/SectionHeading";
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
    path: "/about",
    title: dict.about.hero.title,
    description: dict.about.hero.subtitle,
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const closeLabel = locale === "de" ? "Schließen" : "Close";
  const prevLabel = locale === "de" ? "Vorheriges Bild" : "Previous image";
  const nextLabel = locale === "de" ? "Nächstes Bild" : "Next image";

  return (
    <>
      <PageHero eyebrow={dict.about.hero.eyebrow} title={dict.about.hero.title} subtitle={dict.about.hero.subtitle} />

      <section className="section">
        <div className="container-page grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            {dict.about.intro.map((paragraph) => (
              <Reveal key={paragraph}>
                <p className="text-lg leading-relaxed text-ink-muted">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal>
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow mb-4">{dict.about.qualificationsTitle}</p>
                  <ul className="space-y-2.5">
                    {dict.about.qualifications.map((q) => (
                      <li key={q} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-4">{dict.about.languagesTitle}</p>
                  <ul className="space-y-2.5">
                    {dict.about.languages.map((lang) => (
                      <li key={lang.name} className="flex items-center justify-between border-b border-line pb-2 text-sm">
                        <span className="text-ink">{lang.name}</span>
                        <span className="text-ink-muted">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <h2 className="eyebrow mb-8">{dict.about.timelineTitle}</h2>
            <Timeline items={dict.about.timeline} />
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-page">
          <SectionHeading title={dict.about.craftTitle} subtitle={dict.about.craftSubtitle} />
          <div className="mt-12">
            <CraftGallery images={dict.about.craftImages} closeLabel={closeLabel} prevLabel={prevLabel} nextLabel={nextLabel} />
          </div>
        </div>
      </section>
    </>
  );
}
