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
    ...pageMetadata({ locale: locale as Locale, path: "/privacy", title: dict.legal.privacy.title }),
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const isDe = locale === "de";

  return (
    <>
      <PageHero
        eyebrow={isDe ? "Rechtliches" : "Legal"}
        title={dict.legal.privacy.title}
        subtitle={isDe ? "Informationen zur Verarbeitung personenbezogener Daten" : "Information on the processing of personal data"}
      />

      <section className="section">
        <div className="container-page prose max-w-prose prose-headings:font-display prose-headings:font-medium prose-headings:text-ink prose-p:text-ink-muted prose-li:text-ink-muted prose-a:text-primary">
          {isDe ? (
            <>
              <h2>1. Verantwortlicher</h2>
              <p>
                Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
                <br />
                Kilian Thiessen, Thiessen Consulting
                <br />
                Hugo-Laue-Straße 1, 83024 Rosenheim, Deutschland
                <br />
                E-Mail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>

              <h2>2. Allgemeines zur Datenverarbeitung</h2>
              <p>
                Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur
                Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich
                ist. Die Verarbeitung erfolgt nur mit Einwilligung des Nutzers oder auf Grundlage einer gesetzlichen
                Erlaubnis (Art. 6 Abs. 1 DSGVO).
              </p>

              <h2>3. Bereitstellung der Website und Erstellung von Logfiles</h2>
              <p>
                Beim Aufruf dieser Website erfasst der Hosting-Anbieter automatisiert Informationen in
                Server-Logfiles, die Ihr Browser übermittelt (u. a. IP-Adresse, Datum und Uhrzeit der Anfrage,
                Browsertyp, verwendetes Betriebssystem). Diese Daten sind technisch erforderlich, um die Website
                auszuliefern, und werden nicht mit anderen Datenquellen zusammengeführt. Rechtsgrundlage ist
                Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und funktionsfähigen Betrieb der
                Website).
              </p>
              <p>
                Der Hosting-Anbieter verarbeitet Server-Logfiles im Rahmen des technischen Betriebs der Website.
                Die konkrete Anbieterkennzeichnung wird in den Projektunterlagen geführt.
              </p>

              <h2>4. Kontaktformular</h2>
              <p>
                Das Kontaktformular übermittelt Ihre Angaben nicht an einen Server. Beim Absenden öffnet sich
                stattdessen das auf Ihrem Gerät eingerichtete E-Mail-Programm mit einer vorausgefüllten E-Mail an
                uns; wir erhalten Ihre Angaben erst, wenn Sie diese E-Mail dort tatsächlich versenden. Die auf
                diesem Weg übermittelten Daten verarbeiten wir im Rahmen der gewöhnlichen E-Mail-Kommunikation
                zwecks Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen. Diese Daten geben wir nicht
                ohne Ihre Einwilligung weiter. Rechtsgrundlage für die Verarbeitung ist Art. 6 Abs. 1 lit. b DSGVO,
                sofern Ihre Anfrage der Anbahnung eines Vertrags dient, andernfalls Art. 6 Abs. 1 lit. f DSGVO
                (berechtigtes Interesse an der Beantwortung von Anfragen). Die Daten werden gelöscht, sobald sie
                für die Erreichung des Zwecks ihrer Erhebung nicht mehr erforderlich sind.
              </p>

              <h2>5. Cookies und externe Dienste</h2>
              <p>
                Diese Website verwendet keine Analyse- oder Marketing-Cookies und bindet keine externen
                Kartendienste, Videoplayer oder Social-Media-Plugins ein. Verwendete Schriftarten werden lokal
                bereitgestellt; es findet keine Verbindung zu externen Schriftarten-Servern statt.
              </p>

              <h2>6. Ihre Rechte</h2>
              <p>Ihnen stehen im Rahmen der gesetzlichen Vorgaben folgende Rechte zu:</p>
              <ul>
                <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Widerspruchsrecht gegen die Verarbeitung (Art. 21 DSGVO)</li>
                <li>Recht auf Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
              </ul>

              <h2>7. Speicherdauer</h2>
              <p>
                Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Zweck
                erforderlich ist oder gesetzliche Aufbewahrungsfristen dies vorsehen.
              </p>

              <p className="text-sm italic text-ink-faint">
                Stand: {new Date().toLocaleDateString("de-DE", { year: "numeric", month: "long" })}.
              </p>
            </>
          ) : (
            <>
              <h2>1. Controller</h2>
              <p>
                The controller within the meaning of the General Data Protection Regulation (GDPR) is:
                <br />
                Kilian Thiessen, Thiessen Consulting
                <br />
                Hugo-Laue-Straße 1, 83024 Rosenheim, Germany
                <br />
                Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>

              <h2>2. General information on data processing</h2>
              <p>
                We process personal data of our users only to the extent necessary to provide a functioning
                website and our content and services. Processing takes place only with the user&apos;s consent or
                on the basis of a legal permission (Art. 6 (1) GDPR).
              </p>

              <h2>3. Provision of the website and creation of log files</h2>
              <p>
                When you access this website, our hosting provider automatically collects information in server
                log files transmitted by your browser (including IP address, date and time of the request, browser
                type, operating system used). This data is technically necessary to deliver the website and is not
                combined with other data sources. The legal basis is Art. 6 (1)(f) GDPR (legitimate interest in the
                secure and functional operation of the website).
              </p>
              <p>
                The hosting provider processes server log files as part of the technical operation of this
                website. The specific provider record is maintained in the project documentation.
              </p>

              <h2>4. Contact form</h2>
              <p>
                The contact form does not transmit your details to a server. When you submit it, your device&apos;s
                configured email application opens instead, with a pre-filled email addressed to us; we only
                receive your details once you actually send that email from there. Data transmitted this way is
                then processed as part of ordinary email correspondence for the purpose of handling your enquiry
                and any follow-up questions. We do not share this data without your consent. The legal basis is
                Art. 6 (1)(b) GDPR where your enquiry relates to entering into a contract, otherwise Art. 6 (1)(f)
                GDPR (legitimate interest in responding to enquiries). Data is deleted once it is no longer
                required for the purpose for which it was collected.
              </p>

              <h2>5. Cookies and third-party services</h2>
              <p>
                This website does not use analytics or marketing cookies and does not embed external map
                services, video players or social media plugins. Fonts used are self-hosted; no connection is made
                to external font servers.
              </p>

              <h2>6. Your rights</h2>
              <p>Subject to applicable law, you have the following rights:</p>
              <ul>
                <li>Right of access (Art. 15 GDPR)</li>
                <li>Right to rectification (Art. 16 GDPR)</li>
                <li>Right to erasure (Art. 17 GDPR)</li>
                <li>Right to restriction of processing (Art. 18 GDPR)</li>
                <li>Right to data portability (Art. 20 GDPR)</li>
                <li>Right to object to processing (Art. 21 GDPR)</li>
                <li>Right to lodge a complaint with a supervisory authority (Art. 77 GDPR)</li>
              </ul>

              <h2>7. Retention period</h2>
              <p>
                Personal data is stored only as long as necessary for the respective purpose or as required by
                statutory retention periods.
              </p>

              <p className="text-sm italic text-ink-faint">
                Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long" })}.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
