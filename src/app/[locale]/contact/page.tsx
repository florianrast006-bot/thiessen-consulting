import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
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
    path: "/contact",
    title: dict.contact.hero.title,
    description: dict.contact.hero.subtitle,
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const l = locale as Locale;
  const { details } = dict.contact;

  return (
    <>
      <PageHero eyebrow={dict.contact.hero.eyebrow} title={dict.contact.hero.title} subtitle={dict.contact.hero.subtitle} />

      <section className="section">
        <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{details.emailLabel}</p>
                <a href={`mailto:${details.email}`} className="mt-1.5 block text-lg text-primary hover:text-copper-dark">
                  {details.email}
                </a>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{details.locationLabel}</p>
                <p className="mt-1.5 text-lg text-ink">{details.location}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{details.areaLabel}</p>
                <p className="mt-1.5 text-lg text-ink">{details.area}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-line bg-sand-50 p-6 md:p-10">
              <ContactForm dict={dict} locale={l} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
