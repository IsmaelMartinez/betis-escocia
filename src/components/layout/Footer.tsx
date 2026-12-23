import Link from "next/link";
import { MapPin, MessageCircle, Camera, Hash, Video } from "lucide-react";
import BetisLogo from "@/components/BetisLogo";
import { PRESS_LINKS, PUB, SOCIALS } from "@/lib/constants/pena";

const ICONS: Record<string, typeof Camera> = {
  Facebook: MessageCircle,
  Instagram: Camera,
  X: Hash,
  YouTube: Video,
};

/** Tartán bético footer: navy, tartan strip, the essentials. */
export default function Footer() {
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
            La peña del Real Betis en Edimburgo desde 2010. No busques más que
            no hay.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-white">
            Dónde estamos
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
              Cómo llegar
            </a>
            <Link href="/visita" className="underline hover:text-white">
              Guía para visitantes
            </Link>
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-white">
            Más
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {PRESS_LINKS.map((l) => (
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
              <Link href="/en" lang="en" className="hover:text-white">
                In English
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-white">
            Síguenos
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
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs sm:px-6">
          © {new Date().getFullYear()} Peña Bética Escocesa · ¡Viva er Betis
          manque pierda!
        </p>
      </div>
    </footer>
  );
}
