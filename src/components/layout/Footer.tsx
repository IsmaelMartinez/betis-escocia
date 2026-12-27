"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, MessageCircle, Camera, Hash, Video } from "lucide-react";
import BetisLogo from "@/components/BetisLogo";
import { PUB, SOCIALS, pressLinks } from "@/lib/constants/pena";
import { ROUTES, localeFromPath, translatePath } from "@/lib/i18n/locale";

const ICONS: Record<string, typeof Camera> = {
  Facebook: MessageCircle,
  Instagram: Camera,
  X: Hash,
  YouTube: Video,
};

const TEXT = {
  es: {
    about: "La peña del Real Betis en Edimburgo desde 2010.",
    where: "Dónde estamos",
    directions: "Cómo llegar",
    guide: "Guía para visitantes",
    more: "Más",
    follow: "Síguenos",
  },
  en: {
    about: "The Real Betis supporters club in Edinburgh since 2010.",
    where: "Where we are",
    directions: "Directions",
    guide: "Visitors' guide",
    more: "More",
    follow: "Follow us",
  },
};

/** Tartán bético footer: navy, tartan strip, the essentials. */
export default function Footer() {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPath(pathname);
  const other = locale === "es" ? "en" : "es";
  const t = TEXT[locale];
  return (
    <footer className="bg-tartan-navy text-white/80">
      <div className="bg-tartan h-3" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <BetisLogo
              width={36}
              height={36}
              className="rounded-full bg-white p-0.5"
            />
            <p className="font-display text-lg font-bold uppercase leading-tight text-white">
              Peña Bética Escocesa
            </p>
          </div>
          <p className="mt-3 text-sm">
            {t.about} <span lang="es">No busques más que no hay.</span>
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-white">
            {t.where}
          </h2>
          <p className="mt-3 flex gap-2 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {PUB.name}
              <br />
              {PUB.street}
              <br />
              {PUB.city}
            </span>
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a href={PUB.maps} className="underline hover:text-white">
              {t.directions}
            </a>
            <Link
              href={ROUTES.visit[locale]}
              className="underline hover:text-white"
            >
              {t.guide}
            </Link>
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-white">
            {t.more}
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {pressLinks(locale).map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={translatePath(pathname, other)}
                lang={other}
                hrefLang={other}
                className="hover:text-white"
              >
                {other === "en" ? "In English" : "En español"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-white">
            {t.follow}
          </h2>
          <ul className="mt-3 flex gap-2">
            {SOCIALS.map((s) => {
              const Icon = ICONS[s.label] ?? Camera;
              return (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-tartan-green"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        {/* Prerendered pages keep the year of the last deploy; at New Year
            the browser's may differ, which is harmless. */}
        <p
          lang="es"
          suppressHydrationWarning
          className="mx-auto max-w-6xl px-4 py-4 text-xs sm:px-6"
        >
          {`© ${new Date().getFullYear()} Peña Bética Escocesa · ¡Viva er Betis manque pierda!`}
        </p>
      </div>
    </footer>
  );
}
