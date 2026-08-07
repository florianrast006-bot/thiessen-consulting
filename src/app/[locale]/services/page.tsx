import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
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
    path: "/services",
    title: dict.services.hero.title,
    description: dict.services.hero.subtitle,
  });
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const l = locale as Locale;

  return (
    <>
      <PageHero eyebrow={dict.services.hero.eyebrow} title={dict.services.hero.title} subtitle={dict.services.hero.subtitle} />

      <section className="section">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dict.services.items.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              locale={l}
              index={i}
              taskLabel={l === "de" ? "Aufgabe" : "Brief"}
              benefitLabel={l === "de" ? "Nutzen" : "Benefit"}
              ctaLabel={dict.home.contactTeaser.cta.label}
            />
          ))}
        </div>
      </section>

      <section className="section bg-primary text-sand-100">
        <div className="container-page text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium tracking-tight md:text-4xl">
              {dict.services.ctaBand.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-sand-200/85">
              {dict.services.ctaBand.body}
            </p>
            <Link href={`/${l}${dict.services.ctaBand.cta.href}`} className="btn-on-dark mt-9 inline-flex">
              {dict.services.ctaBand.cta.label}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
