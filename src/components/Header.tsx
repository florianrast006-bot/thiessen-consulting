"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { getDictionary } from "@/content";
import type { Dictionary, Locale } from "@/content/types";

interface HeaderProps {
  dict: Dictionary;
  locale: Locale;
}

export default function Header({ dict, locale }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const restPath = pathname.replace(/^\/(de|en)/, "") || "/";
  const alternateLocale: Locale = locale === "de" ? "en" : "de";

  const projectMatch = restPath.match(/^\/projects\/([^/]+)$/);
  let alternateRestPath = restPath;
  if (projectMatch) {
    const currentSlug = projectMatch[1];
    const currentIndex = dict.projects.items.findIndex((p) => p.slug === currentSlug);
    if (currentIndex !== -1) {
      const alternateProject = getDictionary(alternateLocale).projects.items[currentIndex];
      if (alternateProject) {
        alternateRestPath = `/projects/${alternateProject.slug}`;
      }
    }
  }

  const alternateHref = `/${alternateLocale}${alternateRestPath === "/" ? "" : alternateRestPath}`;

  const isActive = (href: string) => {
    const target = `/${locale}${href === "/" ? "" : href}`;
    return href === "/" ? pathname === target : pathname.startsWith(target);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-sand-100/90 shadow-sm backdrop-blur-md" : "bg-sand-100/70 backdrop-blur-md"
      } border-b border-line/70`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}>
          {dict.nav.links.map((link) => (
            <Link
              key={link.href}
              href={`/${locale}${link.href === "/" ? "" : link.href}`}
              className={`text-sm tracking-wide transition-colors ${
                isActive(link.href) ? "text-primary font-medium" : "text-ink-muted hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={alternateHref}
            className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-primary"
            aria-label={dict.nav.langSwitchLabel}
          >
            {locale === "de" ? "DE / EN" : "EN / DE"}
          </Link>
          <Link href={`/${locale}${dict.nav.cta.href}`} className="btn-primary">
            {dict.nav.cta.label}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center border border-line text-ink lg:hidden"
          aria-label={
            locale === "de" ? (open ? "Menü schließen" : "Menü öffnen") : open ? "Close menu" : "Open menu"
          }
          aria-expanded={open}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-200 ${
                open ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 h-[1.5px] w-full bg-ink transition-transform duration-200 ${
                open ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-sand-100 lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label={locale === "de" ? "Mobile Navigation" : "Mobile navigation"}>
            {dict.nav.links.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}${link.href === "/" ? "" : link.href}`}
                className={`border-b border-line/60 py-3 text-base ${
                  isActive(link.href) ? "text-primary font-medium" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-4">
              <Link href={alternateHref} className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                {locale === "de" ? "DE / EN" : "EN / DE"}
              </Link>
              <Link href={`/${locale}${dict.nav.cta.href}`} className="btn-primary">
                {dict.nav.cta.label}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
