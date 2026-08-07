import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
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
    path: "/projects",
    title: dict.projects.hero.title,
    description: dict.projects.hero.subtitle,
  });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const l = locale as Locale;

  return (
    <>
      <PageHero eyebrow={dict.projects.hero.eyebrow} title={dict.projects.hero.title} subtitle={dict.projects.hero.subtitle} />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dict.projects.items.map((project, i) => (
              <ProjectCard key={project.slug} project={project} locale={l} index={i} />
            ))}
          </div>
          <Reveal>
            <p className="mt-14 max-w-3xl border-t border-line pt-6 text-sm leading-relaxed text-ink-faint">
              {dict.projects.disclaimer}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-primary text-sand-100">
        <div className="container-page text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium tracking-tight md:text-4xl">
              {dict.projects.ctaBand.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-sand-200/85">
              {dict.projects.ctaBand.body}
            </p>
            <Link href={`/${l}${dict.projects.ctaBand.cta.href}`} className="btn-on-dark mt-9 inline-flex">
              {dict.projects.ctaBand.cta.label}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
