import Link from "next/link";
import Image from "next/image";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import FactStrip from "@/components/FactStrip";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectCard from "@/components/ProjectCard";
import CompassRose from "@/components/CompassRose";
import Reveal from "@/components/Reveal";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const l = locale as Locale;

  return (
    <>
      <Hero dict={dict} locale={l} />
      <FactStrip title={dict.home.facts.title} items={dict.home.facts.items} />

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={dict.home.servicesIntro.eyebrow}
              title={dict.home.servicesIntro.title}
              subtitle={dict.home.servicesIntro.subtitle}
            />
            <Link
              href={`/${l}${dict.home.servicesIntro.viewAll.href}`}
              className="btn-secondary shrink-0"
            >
              {dict.home.servicesIntro.viewAll.label}
            </Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      <ProcessSteps
        eyebrow={dict.home.process.eyebrow}
        title={dict.home.process.title}
        subtitle={dict.home.process.subtitle}
        statement={dict.home.process.statement}
        steps={dict.home.process.steps}
      />

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={dict.home.projectsIntro.eyebrow}
              title={dict.home.projectsIntro.title}
              subtitle={dict.home.projectsIntro.subtitle}
            />
            <Link href={`/${l}${dict.home.projectsIntro.viewAll.href}`} className="btn-secondary shrink-0">
              {dict.home.projectsIntro.viewAll.label}
            </Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dict.projects.items.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.slug} project={project} locale={l} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden border border-line bg-sand-100 shadow-sm">
              <Image
                src="/images/craft/kitchen-oak-counter-1.jpg"
                alt={dict.home.aboutTeaser.imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <SectionHeading eyebrow={dict.home.aboutTeaser.eyebrow} title={dict.home.aboutTeaser.title} />
            <div className="mt-6 space-y-4">
              {dict.home.aboutTeaser.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-ink-muted">
                  {paragraph}
                </p>
              ))}
            </div>
            <Link
              href={`/${l}${dict.home.aboutTeaser.cta.href}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-copper-dark"
            >
              {dict.home.aboutTeaser.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-primary-800 text-sand-100">
        <CompassRose className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 text-sand-100/[0.05]" />
        <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow={dict.home.international.eyebrow}
              title={dict.home.international.title}
              tone="dark"
            />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-sand-200/80">
              {dict.home.international.body}
            </p>
            <div className="mt-8 flex gap-8 border-t border-sand-100/15 pt-6">
              {dict.home.international.regions.map((region) => (
                <div key={region}>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper-light">{region}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5 text-copper-light">{dict.home.international.focusTitle}</p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {dict.home.international.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2.5 text-sm text-sand-200/85">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper-light" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 border border-line bg-sand-50 p-10 md:grid-cols-[1fr_auto] md:items-center md:p-14">
          <div>
            <p className="eyebrow mb-4">{dict.home.publicationTeaser.eyebrow}</p>
            <h2 className="font-display text-2xl font-medium text-ink md:text-3xl">
              {dict.home.publicationTeaser.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              {dict.home.publicationTeaser.body}
            </p>
          </div>
          <Link href={`/${l}${dict.home.publicationTeaser.cta.href}`} className="btn-primary shrink-0">
            {dict.home.publicationTeaser.cta.label}
          </Link>
        </div>
      </section>

      <section className="section bg-primary text-sand-100">
        <div className="container-page text-center">
          <Reveal>
            <p className="eyebrow mb-5 text-copper-light">{dict.home.contactTeaser.eyebrow}</p>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium tracking-tight md:text-4xl">
              {dict.home.contactTeaser.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-sand-200/85">
              {dict.home.contactTeaser.body}
            </p>
            <Link href={`/${l}${dict.home.contactTeaser.cta.href}`} className="btn-on-dark mt-9 inline-flex">
              {dict.home.contactTeaser.cta.label}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
