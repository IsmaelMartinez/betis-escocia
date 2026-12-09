import Image from "next/image";
import {
  HISTORY,
  JOIN_STEPS,
  PUB,
  SAMPLE_NEXT_MATCH as M,
  SAMPLE_STANDINGS,
  SAMPLE_UPCOMING,
  SOCIALS,
  WHATSAPP_SHARE,
} from "@/lib/votacion/sampleData";

/**
 * "Día de partido": the site as the pub's chalkboard. The next match fills
 * the first screen; three sections live in a bottom tab bar on phones.
 */
export default function PartidoPreview() {
  return (
    <div className="min-h-screen bg-scotland-navy pb-20 text-white md:pb-0">
      {/* Top bar */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Image
            src="/images/logo_no_texto.jpg"
            alt=""
            width={36}
            height={36}
            className="rounded-full"
          />
          <span className="font-display text-sm font-semibold uppercase tracking-[0.12em]">
            Peña Bética Escocesa
          </span>
          <nav className="ml-auto hidden gap-6 font-display text-sm uppercase tracking-wider text-white/60 md:flex">
            <span className="text-oro-bright">Partidos</span>
            <span>Tabla</span>
            <span>La Peña</span>
          </nav>
        </div>
      </header>

      {/* Next match: the whole point of the page */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 md:grid-cols-[1.3fr_1fr] md:pt-16">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-betis-oro">
            Próximo partido · {M.competition}
          </p>
          <p className="mt-3 font-display text-7xl font-bold leading-[0.9] text-oro-bright sm:text-8xl lg:text-9xl">
            {M.dayShort} {M.time}
          </p>
          <p className="mt-2 text-white/60">{M.dayLong} · hora de Edimburgo</p>
          <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
            Betis <span className="text-2xl text-white/50">vs</span> Sevilla
          </h1>
          <p className="mt-3 text-lg text-white/80">
            {PUB.name} · {PUB.street}, {PUB.city}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={PUB.maps}
              className="rounded-lg bg-betis-oro px-6 py-3 font-display font-semibold uppercase tracking-wide text-scotland-navy hover:bg-oro-bright"
            >
              Cómo llegar
            </a>
            <a
              href={WHATSAPP_SHARE}
              className="rounded-lg border border-white/30 px-6 py-3 font-display font-semibold uppercase tracking-wide hover:bg-white/10"
            >
              Compartir por WhatsApp
            </a>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Llega 15 minutos antes. No hace falta reservar.
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-display text-lg uppercase tracking-wider text-betis-oro">
              Después
            </h2>
            <ul className="mt-3 divide-y divide-white/10">
              {SAMPLE_UPCOMING.map((u) => (
                <li key={u.match} className="flex flex-col py-3">
                  <span className="font-display text-lg uppercase">
                    {u.match}
                  </span>
                  <span className="text-sm text-white/60">
                    {u.when} · {u.competition}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-display text-lg uppercase tracking-wider text-betis-oro">
              La tabla
            </h2>
            <table className="mt-3 w-full text-sm">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Posición</th>
                  <th scope="col">Equipo</th>
                  <th scope="col">Puntos</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_STANDINGS.map((r) => (
                  <tr
                    key={r.pos}
                    className={
                      r.betis ? "font-bold text-oro-bright" : "text-white/75"
                    }
                  >
                    <td className="w-8 py-1.5 tabular-nums">{r.pos}</td>
                    <td className="py-1.5">{r.team}</td>
                    <td className="py-1.5 text-right tabular-nums">{r.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* La Peña, short */}
      <section className="bg-betis-verde-dark">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          {JOIN_STEPS.map((s, i) => (
            <div key={s.title}>
              <p className="font-display text-5xl font-bold text-white/25">
                {i + 1}
              </p>
              <h2 className="font-display text-2xl font-bold uppercase">
                {s.title}
              </h2>
              <p className="mt-2 text-white/85">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-2xl font-bold uppercase">La Peña</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {HISTORY.map((h) => (
            <li key={h.year} className="rounded-lg border border-white/10 p-4">
              <span className="font-display text-2xl text-betis-oro">
                {h.year}
              </span>
              <p className="mt-1 text-sm text-white/75">{h.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-6 text-sm text-white/60">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-white">
              {s.label}
            </a>
          ))}
          <span className="ml-auto">No busques más que no hay</span>
        </div>
      </footer>

      {/* Phone tab bar */}
      <nav
        aria-label="Secciones"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-[#070d1a] text-center font-display text-xs uppercase tracking-wider text-white/60 md:hidden"
      >
        <span className="border-t-2 border-oro-bright py-3 text-oro-bright">
          Partidos
        </span>
        <span className="py-3">Tabla</span>
        <span className="py-3">La Peña</span>
      </nav>
    </div>
  );
}
