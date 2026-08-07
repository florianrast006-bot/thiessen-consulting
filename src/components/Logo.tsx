import Image from "next/image";
import Link from "next/link";
import logoSrc from "../../public/images/logo/thiessen-consulting-logo.jpg";

interface LogoProps {
  locale: string;
  variant?: "light" | "dark";
}

export default function Logo({ locale, variant = "light" }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={`/${locale}`}
      className="group flex items-center gap-3"
      aria-label={locale === "de" ? "Thiessen Consulting — Startseite" : "Thiessen Consulting — Homepage"}
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full ${
          isDark ? "bg-sand-100" : "bg-sand-100 ring-1 ring-line"
        }`}
      >
        <Image
          src={logoSrc}
          alt="Thiessen Consulting Emblem"
          fill
          sizes="40px"
          className="scale-[1.28] object-cover"
          priority
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-[1.05rem] font-medium tracking-tight ${
            isDark ? "text-sand-50" : "text-ink"
          }`}
        >
          Thiessen
        </span>
        <span
          className={`font-mono text-[0.62rem] uppercase tracking-[0.24em] ${
            isDark ? "text-sand-200/70" : "text-ink-muted"
          }`}
        >
          Consulting
        </span>
      </span>
    </Link>
  );
}
