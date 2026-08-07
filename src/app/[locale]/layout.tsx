import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteUrl, contactEmail } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: { default: dict.home.hero.title, template: dict.meta.titleTemplate },
    description: dict.meta.defaultDescription,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        de: `${siteUrl}/de`,
        en: `${siteUrl}/en`,
      },
    },
    openGraph: {
      title: dict.meta.siteName,
      description: dict.meta.defaultDescription,
      url: `${siteUrl}/${locale}`,
      siteName: dict.meta.siteName,
      locale: locale === "de" ? "de_DE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteName,
      description: dict.meta.defaultDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Thiessen Consulting",
    founder: {
      "@type": "Person",
      name: "Kilian Thiessen",
      jobTitle: locale === "de" ? "Schreinermeister und technischer Berater" : "Master Craftsman and Technical Consultant",
    },
    email: contactEmail,
    url: `${siteUrl}/${locale}`,
    areaServed: ["Germany", "Rwanda"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hugo-Laue-Straße 1",
      postalCode: "83024",
      addressLocality: "Rosenheim",
      addressCountry: "DE",
    },
    description: dict.meta.defaultDescription,
    knowsAbout: [
      "Woodworking",
      "CNC machining",
      "CAD/CAM",
      "Vocational training",
      "Workshop planning",
      "Production optimisation",
    ],
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:bg-primary focus:px-4 focus:py-2 focus:text-sand-50"
      >
        {locale === "de" ? "Zum Inhalt springen" : "Skip to content"}
      </a>
      <Header dict={dict} locale={locale as Locale} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer dict={dict} locale={locale as Locale} />
    </div>
  );
}
