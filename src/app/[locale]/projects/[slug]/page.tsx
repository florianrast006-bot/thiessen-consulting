import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import ProjectCover from "@/components/ProjectCover";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    const dict = getDictionary(locale);
    for (const project of dict.projects.items) {
      params.push({ locale, slug: project.slug });
    }
  }
  return params;
}

function findProject(locale: Locale, slug: string) {
  const dict = getDictionary(locale);
  const project = dict.projects.items.find((p) => p.slug === slug);
  return { dict, project };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const l = locale as Locale;
  const { dict, project } = findProject(l, slug);
  if (!project) return {};

  const otherLocale: Locale = l === "de" ? "en" : "de";
  const projectIndex = dict.projects.items.findIndex((p) => p.slug === slug);
  const alternateSlug = getDictionary(otherLocale).projects.items[projectIndex]?.slug ?? slug;

  return pageMetadata({
    locale: l,
    path: `/projects/${slug}`,
    alternatePath: `/projects/${alternateSlug}`,
    title: project.title,
    description: project.summary,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const { dict, project } = findProject(l, slug);
  if (!project) notFound();

  const labels = dict.projects.detailLabels;

  return (
    <article>
      <section className="relative overflow-hidden border-b border-line">
        <div className="relative aspect-[21/9] w-full">
          <ProjectCover variant={project.coverImage.src} className="h-full w-full" alt={project.coverImage.alt} />
        </div>
      </section>

      <section className="section !pb-10">
        <div className="container-page">
          <Reveal>
            <Link
              href={`/${l}/projects`}
              className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-primary"
            >
              <span aria-hidden="true">←</span>
              {dict.projects.backToList}
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_320px]">
            <div>
              <Reveal>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-copper-dark">
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">{project.summary}</p>
              </Reveal>

              <div className="mt-10 space-y-8 border-t border-line pt-10">
                {[
                  { label: labels.situation, value: project.situation },
                  { label: labels.task, value: project.task },
                  { label: labels.contribution, value: project.contribution },
                  { label: labels.approach, value: project.approach },
                ].map((block, i) => (
                  <Reveal key={block.label} delay={i * 0.05}>
                    <h2 className="font-display text-lg font-medium text-ink">{block.label}</h2>
                    <p className="mt-2.5 text-base leading-relaxed text-ink-muted">{block.value}</p>
                  </Reveal>
                ))}

                <Reveal>
                  <h2 className="font-display text-lg font-medium text-ink">{labels.deliverables}</h2>
                  <ul className="mt-3 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-base text-ink-muted">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal>
                  <h2 className="font-display text-lg font-medium text-ink">{labels.outcome}</h2>
                  <p className="mt-2.5 text-base leading-relaxed text-ink-muted">{project.outcome}</p>
                </Reveal>

                {project.note && (
                  <Reveal>
                    <p className="border-l-2 border-copper/60 pl-4 text-sm italic text-ink-faint">{project.note}</p>
                  </Reveal>
                )}
              </div>
            </div>

            <Reveal delay={0.1}>
              <aside className="h-fit space-y-6 border border-line bg-sand-50 p-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{labels.client}</p>
                  <p className="mt-1.5 text-sm text-ink">{project.client}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{labels.location}</p>
                  <p className="mt-1.5 text-sm text-ink">{project.location}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{labels.period}</p>
                  <p className="mt-1.5 text-sm text-ink">{project.period}</p>
                </div>
                <Link href={`/${l}/contact`} className="btn-primary w-full">
                  {dict.projects.ctaBand.cta.label}
                </Link>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </article>
  );
}
