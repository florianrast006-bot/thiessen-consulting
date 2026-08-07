import type { Metadata } from "next";
import { siteUrl, siteName } from "./site";
import type { Locale } from "@/content/types";

interface PageMetadataInput {
  locale: Locale;
  /** Path (starting with "/", or "" for the home page) for the current locale. */
  path: string;
  /**
   * Path for the other locale, if it differs from `path` (e.g. a translated
   * project slug). Defaults to `path` when the route is identical in both
   * locales.
   */
  alternatePath?: string;
  title: string;
  description?: string;
}

export function pageMetadata({ locale, path, alternatePath, title, description }: PageMetadataInput): Metadata {
  const otherPath = alternatePath ?? path;
  const dePath = locale === "de" ? path : otherPath;
  const enPath = locale === "en" ? path : otherPath;
  const url = `${siteUrl}/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        de: `${siteUrl}/de${dePath}`,
        en: `${siteUrl}/en${enPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: locale === "de" ? "de_DE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
