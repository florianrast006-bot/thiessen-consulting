import Link from "next/link";
import { defaultLocale, getDictionary } from "@/content";
import CompassRose from "@/components/CompassRose";

export default function LocaleNotFound() {
  const dict = getDictionary(defaultLocale);

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-sand-100">
      <CompassRose className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 text-primary/[0.06]" />
      <div className="container-page relative py-24 text-center">
        <p className="eyebrow mb-5">404</p>
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
          {dict.notFound.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-ink-muted">{dict.notFound.body}</p>
        <Link href={`/${defaultLocale}`} className="btn-primary mt-8 inline-flex">
          {dict.notFound.cta.label}
        </Link>
      </div>
    </section>
  );
}
