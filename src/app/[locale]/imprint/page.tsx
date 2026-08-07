import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import PageHero from "@/components/PageHero";
import { contactEmail } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale as Locale);
  return {
    ...pageMetadata({ locale: locale as Locale, path: "/imprint", title: dict.legal.imprint.title }),
    robots: { index: true, follow: true },
  };
}

export default async function ImprintPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const isDe = locale === "de";

  return (
    <>
      <PageHero
        eyebrow={isDe ? "Rechtliches" : "Legal"}
        title={dict.legal.imprint.title}
        subtitle={isDe ? "Angaben nach § 5 DDG" : "Information pursuant to § 5 German Digital Services Act (DDG)"}
      />

      <section className="section">
        <div className="container-page prose max-w-prose prose-headings:font-display prose-headings:font-medium prose-headings:text-ink prose-p:text-ink-muted prose-a:text-primary">
          {isDe ? (
            <>
              <h2>Angaben nach § 5 DDG</h2>
              <p>
                Kilian Thiessen
                <br />
                Thiessen Consulting
                <br />
                Hugo-Laue-Straße 1
                <br />
                83024 Rosenheim
                <br />
                Deutschland
              </p>

              <h2>Kontakt</h2>
              <p>
                E-Mail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>

              <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
              <p>
                Kilian Thiessen
                <br />
                Hugo-Laue-Straße 1
                <br />
                83024 Rosenheim
                <br />
                Deutschland
              </p>

              <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>

              <h2>Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den
                allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
                verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen
                zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>

              <h2>Haftung für Links</h2>
              <p>
                Unser Angebot enthält gegebenenfalls Links zu externen Websites Dritter, auf deren Inhalte wir
                keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
                verantwortlich.
              </p>

              <h2>Urheberrecht</h2>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
                deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet.
              </p>
            </>
          ) : (
            <>
              <h2>Information pursuant to § 5 German Digital Services Act (DDG)</h2>
              <p>
                Kilian Thiessen
                <br />
                Thiessen Consulting
                <br />
                Hugo-Laue-Straße 1
                <br />
                83024 Rosenheim
                <br />
                Germany
              </p>

              <h2>Contact</h2>
              <p>
                Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>

              <h2>Responsible for content pursuant to § 18 (2) MStV</h2>
              <p>
                Kilian Thiessen
                <br />
                Hugo-Laue-Straße 1
                <br />
                83024 Rosenheim
                <br />
                Germany
              </p>

              <h2>Consumer dispute resolution</h2>
              <p>
                We are not willing or obliged to participate in dispute resolution proceedings before a consumer
                arbitration board.
              </p>

              <h2>Liability for content</h2>
              <p>
                As a service provider, we are responsible for our own content on these pages under general law in
                accordance with § 7 (1) DDG. However, under §§ 8 to 10 DDG we are not obliged to monitor
                transmitted or stored third-party information.
              </p>

              <h2>Liability for links</h2>
              <p>
                Our site may contain links to external third-party websites over whose content we have no
                influence. The respective provider is always responsible for the content of linked pages.
              </p>

              <h2>Copyright</h2>
              <p>
                Content and works created by the site operator on these pages are subject to German copyright law.
                Third-party contributions are marked as such.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
