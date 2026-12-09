import Image from "next/image";
import Thistle from "@/components/votacion/Thistle";
import {
  HISTORY,
  JOIN_STEPS,
  PUB,
  SAMPLE_NEXT_MATCH as M,
  SAMPLE_STANDINGS,
  SAMPLE_UPCOMING,
  SIMPLE_NAV,
  SOCIALS,
  WHATSAPP_SHARE,
} from "@/lib/votacion/sampleData";
import { SALTIRE_BG, TARTAN, TARTAN_BG } from "@/lib/votacion/tartan";

const T = TARTAN;
const sectionTones = [T.green, T.blue, T.purple];

/**
 * "Tartán bético": Betis and Scotland at full strength. A bold tartan in
 * Betis green, saltire blue and thistle purple carries the identity; white
 * cards keep the information easy to read on top of it.
 */
export default function TartanPreview() {
  return (
    <div className="min-h-screen" style={{ background: T.page, color: T.navy }}>
      <header style={{ background: T.blue }} className="text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Image
            src="/images/logo_no_texto.jpg"
            alt=""
            width={40}
            height={40}
            className="rounded-full bg-white"
          />
          <span className="font-display text-lg font-bold uppercase tracking-wide">
            Peña Bética Escocesa
          </span>
          <nav className="ml-auto hidden gap-1 font-display text-sm uppercase tracking-wider md:flex">
            {SIMPLE_NAV.map((n, i) => (
              <span
                key={n}
                className="rounded px-3 py-1.5"
                style={i === 0 ? { background: T.green } : undefined}
              >
                {n}
              </span>
            ))}
          </nav>
        </div>
      </header>

      <section style={{ background: TARTAN_BG }}>
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 md:grid-cols-[1.2fr_1fr] md:py-16">
          <div className="rounded-lg bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center gap-3">
              <Thistle className="h-12 w-12" />
              <span
                className="rounded px-2.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-white"
                style={{ background: T.purple }}
              >
                Edimburgo · desde 2010
              </span>
            </div>
            <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-6xl">
              Béticos en Escocia
            </h1>
            <p
              className="mt-2 font-accent text-2xl italic"
              style={{ color: T.purple }}
            >
              No busques más que no hay
            </p>
            <p className="mt-3 max-w-md text-lg text-[#4b5a7a]">
              Vemos todos los partidos en el {PUB.name}. Sin cuotas, sin
              reservas y con los niños bienvenidos.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={PUB.maps}
                className="rounded px-6 py-3 font-display font-bold uppercase tracking-wide text-white"
                style={{ background: T.green }}
              >
                Cómo llegar
              </a>
              <a
                href={WHATSAPP_SHARE}
                className="rounded border-2 px-6 py-3 font-display font-bold uppercase tracking-wide"
                style={{ borderColor: T.blue, color: T.blue }}
              >
                Compartir por WhatsApp
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-white shadow-2xl">
            <div className="h-24" style={{ background: SALTIRE_BG }} />
            <div className="border-l-8 p-6" style={{ borderColor: T.green }}>
              <p
                className="text-xs font-bold uppercase tracking-[0.15em]"
                style={{ color: T.blue }}
              >
                Próximo partido · {M.competition}
              </p>
              <p className="mt-2 font-display text-3xl font-bold uppercase">
                {M.home} – {M.away}
              </p>
              <p className="mt-1 text-[#4b5a7a]">
                {M.dayLong}, {M.time} (hora de Edimburgo)
              </p>
              <p className="text-[#4b5a7a]">
                {PUB.name}, {PUB.street}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <h2
            className="px-5 py-3 font-display text-xl font-bold uppercase text-white"
            style={{ background: T.green }}
          >
            Próximos partidos
          </h2>
          <ul className="divide-y divide-gray-100">
            {SAMPLE_UPCOMING.map((u) => (
              <li
                key={u.match}
                className="flex justify-between gap-4 px-5 py-3 text-sm"
              >
                <span className="font-semibold">{u.match}</span>
                <span className="shrink-0 text-[#4b5a7a]">{u.when}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <h2
            className="px-5 py-3 font-display text-xl font-bold uppercase text-white"
            style={{ background: T.blue }}
          >
            Clasificación
          </h2>
          <table className="w-full text-sm">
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
                  className={r.betis ? "font-bold text-white" : ""}
                  style={r.betis ? { background: T.green } : undefined}
                >
                  <td className="w-10 px-5 py-2 tabular-nums">{r.pos}</td>
                  <td className="py-2">{r.team}</td>
                  <td className="px-5 py-2 text-right tabular-nums">{r.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="font-display text-3xl font-bold uppercase">
          Únete en tres pasos
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {JOIN_STEPS.map((s, i) => (
            <div
              key={s.title}
              className="rounded-lg border-t-8 bg-white p-6 shadow-sm"
              style={{ borderColor: sectionTones[i] }}
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full font-display text-lg font-bold text-white"
                style={{ background: sectionTones[i] }}
              >
                {i + 1}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase">
                {s.title}
              </h3>
              <p className="mt-1 text-[#4b5a7a]">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: T.purple }} className="text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
          {HISTORY.map((h) => (
            <div key={h.year}>
              <p className="font-display text-4xl font-bold">{h.year}</p>
              <p className="mt-1 text-white/85">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ background: T.navy }} className="text-white/80">
        <div
          className="h-3"
          style={{ background: TARTAN_BG }}
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-6 text-sm">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-white">
              {s.label}
            </a>
          ))}
          <span className="ml-auto flex items-center gap-2">
            <Thistle className="h-6 w-6" />
            {PUB.name}, {PUB.city}
          </span>
        </div>
      </footer>
    </div>
  );
}
