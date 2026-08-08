import Link from "next/link";
import Logo from "./Logo";
import type { Dictionary, Locale } from "@/content/types";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

export default function Footer({ dict, locale }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand-100/10 bg-primary-800 text-sand-100">
      <div className="container-page section !py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo locale={locale} variant="dark" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-200/70">{dict.footer.tagline}</p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-copper-light">{dict.footer.servicesTitle}</p>
            <ul className="space-y-2.5">
              {dict.services.items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${locale}/services#${service.slug}`}
                    className="text-sm text-sand-200/80 transition-colors hover:text-sand-50"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="eyebrow mb-4 text-copper-light">{dict.footer.contactTitle}</p>
              <a
                href={`mailto:${dict.contact.details.email}`}
                className="block text-sm text-sand-200/80 transition-colors hover:text-sand-50"
              >
                {dict.contact.details.email}
              </a>
              <p className="mt-1 text-sm text-sand-200/80">{dict.contact.details.location}</p>
            </div>
            <div className="mt-8 flex gap-6">
              {dict.footer.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={`/${locale}${link.href}`}
                  className="text-xs uppercase tracking-[0.14em] text-sand-200/60 transition-colors hover:text-sand-50"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-sand-100/10 pt-6 text-xs text-sand-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {dict.footer.rights}
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">
            {locale === "de" ? "Rosenheim, Deutschland" : "Rosenheim, Germany"}
          </p>
        </div>
      </div>
    </footer>
  );
}
