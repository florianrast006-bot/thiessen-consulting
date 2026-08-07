import Link from "next/link";
import Image from "next/image";
import TechnicalGraphic from "./TechnicalGraphic";
import Reveal from "./Reveal";
import type { Service } from "@/content/types";

interface ServiceCardProps {
  service: Service;
  locale: string;
  taskLabel: string;
  benefitLabel: string;
  ctaLabel: string;
  index: number;
}

export default function ServiceCard({ service, locale, taskLabel, benefitLabel, ctaLabel, index }: ServiceCardProps) {
  const isPattern = service.image.startsWith("pattern:");
  const patternVariant = service.image.replace("pattern:", "") as "flow" | "grid" | "document" | "network";

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article id={service.slug} className="card group flex h-full scroll-mt-24 flex-col overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {isPattern ? (
            <TechnicalGraphic variant={patternVariant} className="h-full w-full" label={service.imageAlt} />
          ) : (
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <span className="font-mono text-xs text-copper-dark">{String(index + 1).padStart(2, "0")}</span>
          <h2 className="mt-2 font-display text-xl font-medium text-ink">{service.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{service.summary}</p>

          <div className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
            <p>
              <span className="font-medium text-ink">{taskLabel}: </span>
              <span className="text-ink-muted">{service.task}</span>
            </p>
            <p>
              <span className="font-medium text-ink">{benefitLabel}: </span>
              <span className="text-ink-muted">{service.benefit}</span>
            </p>
          </div>

          <Link
            href={`/${locale}/contact`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-copper-dark"
          >
            {ctaLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
