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
    ...pageMetadata({ locale: locale as Locale, path: "/ai-disclosure", title: dict.legal.aiDisclosure.title }),
    robots: { index: true, follow: true },
  };
}

export default async function AiDisclosurePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const isDe = locale === "de";

  return (
    <>
      <PageHero
        eyebrow={isDe ? "Rechtliches" : "Legal"}
        title={dict.legal.aiDisclosure.title}
        subtitle={
          isDe
            ? "Offenlegung, wo und wie KI-Werkzeuge bei dieser Website eingesetzt wurden."
            : "Disclosure of where and how AI tools were used in building this website."
        }
      />

      <section className="section">
        <div className="container-page prose max-w-prose prose-headings:font-display prose-headings:font-medium prose-headings:text-ink prose-p:text-ink-muted prose-li:text-ink-muted prose-a:text-primary">
          {isDe ? (
            <>
              <h2>Einsatz von KI bei Aufbau und Pflege dieser Website</h2>
              <p>
                Diese Website wurde unter Einsatz KI-gestützter Werkzeuge (u. a. KI-gestützte
                Programmier- und Textwerkzeuge) konzipiert, entwickelt und redaktionell
                unterstützt. Layout, Code und Formulierungen sind mit KI-Unterstützung entstanden
                und wurden von Kilian Thiessen inhaltlich geprüft und freigegeben.
              </p>

              <h2>Projekt- und Erfahrungsangaben</h2>
              <p>
                Alle Projekt-, Qualifikations- und Erfahrungsangaben auf dieser Website
                beschreiben tatsächliche Tätigkeiten von Kilian Thiessen und wurden von ihm
                bereitgestellt und verantwortet. Es werden keine KI-generierten Referenzen,
                Bewertungen oder Fallstudien verwendet.
              </p>

              <h2>Bildmaterial und Grafiken</h2>
              <p>
                Die auf dieser Website gezeigten Fotografien handwerklicher Arbeiten sind reale
                Aufnahmen abgeschlossener Projekte, keine KI-generierten Bilder. Die
                abstrakten technischen Illustrationen (z. B. Diagramme zu Prozessen, Standorten
                oder Wissenstransfer) sind eigens gestaltete Grafiken ohne Abbildung realer
                Personen oder Orte. Sie ersetzen an einigen Stellen bewusst Fotomaterial, unter
                anderem aus Vertraulichkeitsgründen gegenüber internationalen Partnerorganisationen.
              </p>

              <h2>Kontaktformular</h2>
              <p>
                Anfragen über das Kontaktformular werden nicht automatisiert durch KI
                beantwortet, sondern persönlich von Kilian Thiessen bearbeitet.
              </p>

              <h2>Fragen</h2>
              <p>
                Bei Fragen zum Einsatz von KI auf dieser Website wenden Sie sich gerne per
                E-Mail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
            </>
          ) : (
            <>
              <h2>Use of AI in building and maintaining this website</h2>
              <p>
                This website was designed, developed and editorially supported with the help of
                AI-assisted tools (including AI-assisted coding and writing tools). Layout, code
                and wording were produced with AI assistance and were reviewed and approved by
                Kilian Thiessen.
              </p>

              <h2>Project and experience details</h2>
              <p>
                All project, qualification and experience details on this website describe
                actual work carried out by Kilian Thiessen and were provided and are vouched for
                by him. No AI-generated references, reviews or case studies are used.
              </p>

              <h2>Images and graphics</h2>
              <p>
                The photographs of craft work shown on this website are genuine photos of
                completed projects, not AI-generated images. The abstract technical
                illustrations (e.g. diagrams of processes, locations or knowledge transfer) are
                custom-designed graphics that do not depict real people or places. They
                deliberately replace photography in some places, partly for reasons of
                confidentiality toward international partner organisations.
              </p>

              <h2>Contact form</h2>
              <p>
                Enquiries submitted via the contact form are not answered automatically by AI —
                they are handled personally by Kilian Thiessen.
              </p>

              <h2>Questions</h2>
              <p>
                If you have questions about the use of AI on this website, feel free to get in
                touch by email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
