import Image from "next/image";
import {
  JOIN_STEPS,
  ORIGIN_STORY,
  PUB,
  SAMPLE_NEXT_MATCH as M,
  SAMPLE_STANDINGS,
  SAMPLE_UPCOMING,
  SIMPLE_NAV,
  SOCIALS,
} from "@/lib/votacion/sampleData";

const stripes = {
  background:
    "repeating-linear-gradient(90deg, var(--betis-verde) 0 28px, #fff 28px 56px)",
};

/**
 * "Verdiblanco limpio": white page, one stripe band as the signature, two
 * typefaces, plain cards. No textures or glows.
 */
export default function LimpioPreview() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="h-3" style={stripes} aria-hidden="true" />
      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
          <Image
            src="/images/logo_no_texto.jpg"
            alt=""
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-display text-lg font-bold uppercase text-betis-verde-dark">
            Peña Bética Escocesa
          </span>
          <nav className="ml-auto hidden gap-7 text-sm font-semibold text-gray-700 md:flex">
            {SIMPLE_NAV.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] text-scotland-navy sm:text-6xl">
            La peña del Betis en Edimburgo
          </h1>
          <p className="mt-5 max-w-md text-lg text-gray-600">
            Vemos todos los partidos en el {PUB.name}. Sin cuotas, sin reservas
            y con los niños bienvenidos. Si eres bético, ya eres de la peña.
          </p>
          <a
            href={PUB.maps}
            className="mt-7 inline-block rounded-md bg-betis-verde px-6 py-3 font-semibold text-white hover:bg-betis-verde-dark"
          >
            Ven al próximo partido
          </a>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-betis-verde-dark">
            Próximo partido · {M.competition}
          </p>
          <p className="mt-2 font-display text-3xl font-bold uppercase text-scotland-navy">
            {M.home} – {M.away}
          </p>
          <p className="mt-1 text-gray-600">
            {M.dayLong}, {M.time} (hora de Edimburgo)
          </p>
          <p className="text-gray-600">
            {PUB.name}, {PUB.street}
          </p>
          <ul className="mt-5 divide-y divide-gray-100 border-t border-gray-100 text-sm">
            {SAMPLE_UPCOMING.map((u) => (
              <li key={u.match} className="flex justify-between gap-4 py-2.5">
                <span className="font-medium">{u.match}</span>
                <span className="shrink-0 text-gray-500">{u.when}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-scotland-navy">
              Clasificación
            </h2>
            <table className="mt-5 w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-xs uppercase tracking-wider text-gray-500">
                  <th className="w-8 py-2">#</th>
                  <th className="py-2">Equipo</th>
                  <th className="py-2 text-right">PJ</th>
                  <th className="py-2 text-right">Pts</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_STANDINGS.map((r) => (
                  <tr
                    key={r.pos}
                    className={`border-b border-gray-100 ${
                      r.betis
                        ? "bg-betis-verde-light font-bold text-betis-verde-dark"
                        : ""
                    }`}
                  >
                    <td className="py-2 tabular-nums">{r.pos}</td>
                    <td className="py-2">{r.team}</td>
                    <td className="py-2 text-right tabular-nums">{r.played}</td>
                    <td className="py-2 text-right tabular-nums">{r.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-scotland-navy">
              Cómo unirte
            </h2>
            <ol className="mt-5 space-y-5">
              {JOIN_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-betis-verde font-bold text-betis-verde-dark">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="text-gray-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 text-center">
        <h2 className="font-display text-3xl font-bold uppercase text-scotland-navy">
          Desde 2010
        </h2>
        <p className="mt-4 text-lg text-gray-600">{ORIGIN_STORY}</p>
      </section>

      <footer className="border-t border-gray-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-6 text-sm text-gray-600">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="hover:text-betis-verde-dark"
            >
              {s.label}
            </a>
          ))}
          <span className="ml-auto font-display uppercase text-betis-verde-dark">
            No busques más que no hay
          </span>
        </div>
        <div className="h-2" style={stripes} aria-hidden="true" />
      </footer>
    </div>
  );
}
