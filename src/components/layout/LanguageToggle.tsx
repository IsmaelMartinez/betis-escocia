"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath, translatePath, type Locale } from "@/lib/i18n/locale";

const LOCALES: Locale[] = ["es", "en"];
const NAMES = { es: "Español", en: "English" };

/** ES | EN pill, always in the header. Tapping anywhere on it switches. */
export default function LanguageToggle() {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPath(pathname);
  const other = locale === "es" ? "en" : "es";

  return (
    <Link
      href={translatePath(pathname, other)}
      lang={other}
      hrefLang={other}
      aria-label={NAMES[other]}
      title={NAMES[other]}
      className="flex shrink-0 rounded-full border border-white/50 p-0.5 text-xs font-bold hover:bg-white/15"
    >
      {LOCALES.map((l) => (
        <span
          key={l}
          aria-hidden="true"
          className={`rounded-full px-2 py-1.5 uppercase leading-none ${
            l === locale ? "bg-white text-tartan-blue" : "text-white"
          }`}
        >
          {l}
        </span>
      ))}
    </Link>
  );
}
