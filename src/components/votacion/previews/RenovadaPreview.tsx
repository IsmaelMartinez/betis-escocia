import Image from "next/image";
import {
  JOIN_STEPS,
  PUB,
  SAMPLE_NEXT_MATCH as M,
  SAMPLE_STANDINGS,
  SAMPLE_UPCOMING,
  SIMPLE_NAV,
  SOCIALS,
} from "@/lib/votacion/sampleData";

/**
 * "La de siempre, renovada": today's look (navy header, gold, Oswald,
 * Playfair taglines) with one texture instead of four, a four-item menu,
 * and the next match straight under the hero.
 */
export default function RenovadaPreview() {
  const betis = SAMPLE_STANDINGS.find((r) => r.betis);
  return (
    <div className="min-h-screen bg-canvas-warm text-scotland-navy">
      <header className="border-b-4 border-betis-oro bg-scotland-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Image
            src="/images/logo_no_texto.jpg"
            alt=""
            width={44}
            height={44}
            className="rounded-lg bg-white"
          />
          <div className="leading-tight">
            <p className="font-display text-lg font-bold uppercase">
              No busques más
            </p>
            <p className="font-accent text-sm italic text-betis-oro">
              que no hay
            </p>
          </div>
          <nav className="ml-auto hidden gap-8 font-display text-sm uppercase tracking-wider md:flex">
            {SIMPLE_NAV.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-hero-fusion text-center text-white">
        <div className="absolute inset-0 pattern-tartan-navy opacity-25" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:py-20">
          <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm">
            {PUB.name} · Edimburgo · desde 2010
          </span>
          <h1 className="mt-6 font-display text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">
            No busques más que no hay
          </h1>
          <p className="mt-5 font-accent text-2xl italic text-oro-bright sm:text-3xl">
            ¡Ven a ver los partidos con nosotros!
          </p>
          <span className="mt-8 inline-block rounded-2xl bg-oro-bright px-10 py-4 font-display text-lg font-black uppercase tracking-wide text-scotland-navy">
            Únete a la familia
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
          Próximo partido
        </h2>
        <div className="mt-3 h-1 w-32 rounded-full bg-gradient-to-r from-betis-verde via-betis-oro to-scotland-navy" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-wider text-betis-verde-dark">
              {M.competition} · {M.dayLong} · {M.time} (Edimburgo)
            </p>
            <p className="mt-2 font-display text-4xl font-black uppercase">
              {M.home} <span className="text-gray-400">vs</span> {M.away}
            </p>
            <p className="mt-2 text-gray-600">
              {PUB.name}, {PUB.street}. Llega 15 minutos antes.
            </p>
            <ul className="mt-6 grid gap-3 border-t border-gray-100 pt-4 sm:grid-cols-3">
              {SAMPLE_UPCOMING.map((u) => (
                <li key={u.match} className="text-sm">
                  <p className="font-semibold">{u.match}</p>
                  <p className="text-gray-500">{u.when}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-betis-verde-light p-6">
            <p className="font-display uppercase tracking-wider text-betis-verde-dark">
              Clasificación
            </p>
            <p className="font-display text-7xl font-black text-betis-verde-dark">
              {betis?.pos}º
            </p>
            <p className="text-gray-700">
              {betis?.pts} puntos tras {betis?.played} jornadas
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-display text-4xl font-black uppercase tracking-tight">
            Únete en tres pasos
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {JOIN_STEPS.map((s, i) => (
              <div
                key={s.title}
                className="rounded-2xl border border-gray-100 p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-betis-verde font-display text-xl font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl font-black uppercase">
                  {s.title}
                </h3>
                <p className="mt-2 text-gray-700">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-scotland-navy text-white/75">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-8 text-sm">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-betis-oro">
              {s.label}
            </a>
          ))}
          <span className="ml-auto font-accent italic text-betis-oro">
            No busques más que no hay
          </span>
        </div>
      </footer>
    </div>
  );
}
