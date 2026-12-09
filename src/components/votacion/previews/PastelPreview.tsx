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

// Pastel take on Betis and Scotland: mint for the verdiblanco, heather lilac
// and thistle purple, saltire sky blue, navy ink. Fixed on purpose: this is
// a picture of a proposed design, not the current site's theme.
const C = {
  page: "#f7f9fb",
  ink: "#1d2a44",
  muted: "#5b667a",
  mint: "#d8eee1",
  mintInk: "#2f6b4f",
  mintLine: "#8cc8a5",
  lilac: "#e8def3",
  lilacInk: "#5d4580",
  sky: "#dbe8f6",
  skyInk: "#2d5a8c",
};

const tartan = {
  background: `repeating-linear-gradient(90deg, rgba(140,200,165,.55) 0 18px, transparent 18px 40px, rgba(186,166,214,.5) 40px 50px, transparent 50px 72px),
    repeating-linear-gradient(0deg, rgba(160,196,232,.55) 0 14px, transparent 14px 32px), #eef6f1`,
};

const softSaltire = {
  background: `linear-gradient(35deg, transparent 46%, rgba(255,255,255,.75) 46% 54%, transparent 54%),
    linear-gradient(-35deg, transparent 46%, rgba(255,255,255,.75) 46% 54%, transparent 54%), ${C.sky}`,
};

/**
 * "Escocia en pastel": the most Scottish of the five. Soft Betis mint with
 * heather lilac, saltire blue, a gentle tartan and the thistle.
 */
export default function PastelPreview() {
  const stepTones = [
    { bg: C.mint, ink: C.mintInk },
    { bg: C.lilac, ink: C.lilacInk },
    { bg: C.sky, ink: C.skyInk },
  ];
  return (
    <div style={{ background: C.page, color: C.ink }} className="min-h-screen">
      <div className="h-5" style={tartan} aria-hidden="true" />
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
        <Image
          src="/images/logo_no_texto.jpg"
          alt=""
          width={40}
          height={40}
          className="rounded-full"
        />
        <span
          className="font-display text-lg font-bold uppercase"
          style={{ color: C.mintInk }}
        >
          Peña Bética Escocesa
        </span>
        <nav className="ml-auto hidden gap-2 text-sm font-semibold md:flex">
          {SIMPLE_NAV.map((n, i) => (
            <span
              key={n}
              className="rounded-full px-4 py-1.5"
              style={{
                background: [C.mint, C.lilac, C.sky, C.mint][i],
                color: [C.mintInk, C.lilacInk, C.skyInk, C.mintInk][i],
              }}
            >
              {n}
            </span>
          ))}
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-6 md:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Thistle className="h-12 w-12" />
            <span
              className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.15em]"
              style={{ background: C.lilac, color: C.lilacInk }}
            >
              Edimburgo · desde 2010
            </span>
          </div>
          <h1 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-6xl">
            Béticos en Escocia
          </h1>
          <p
            className="mt-3 font-accent text-2xl italic"
            style={{ color: C.lilacInk }}
          >
            No busques más que no hay
          </p>
          <p className="mt-4 max-w-md text-lg" style={{ color: C.muted }}>
            Vemos todos los partidos en el {PUB.name}. Sin cuotas, sin reservas
            y con los niños bienvenidos.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={PUB.maps}
              className="rounded-full px-6 py-3 font-semibold"
              style={{ background: C.mintLine, color: C.ink }}
            >
              Cómo llegar
            </a>
            <a
              href={WHATSAPP_SHARE}
              className="rounded-full px-6 py-3 font-semibold"
              style={{ background: C.lilac, color: C.lilacInk }}
            >
              Compartir por WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-3xl p-6 sm:p-8" style={softSaltire}>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p
              className="text-xs font-bold uppercase tracking-[0.15em]"
              style={{ color: C.skyInk }}
            >
              Próximo partido · {M.competition}
            </p>
            <p className="mt-2 font-display text-3xl font-bold uppercase">
              {M.home} – {M.away}
            </p>
            <p className="mt-1" style={{ color: C.muted }}>
              {M.dayLong}, {M.time} (hora de Edimburgo)
            </p>
            <p style={{ color: C.muted }}>
              {PUB.name}, {PUB.street}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-14 md:grid-cols-2">
        <div className="rounded-3xl p-6" style={{ background: C.mint }}>
          <h2
            className="font-display text-2xl font-bold uppercase"
            style={{ color: C.mintInk }}
          >
            Próximos partidos
          </h2>
          <ul className="mt-4 space-y-2">
            {SAMPLE_UPCOMING.map((u) => (
              <li
                key={u.match}
                className="flex justify-between gap-4 rounded-xl bg-white/80 px-4 py-3 text-sm"
              >
                <span className="font-semibold">{u.match}</span>
                <span className="shrink-0" style={{ color: C.muted }}>
                  {u.when}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl p-6" style={{ background: C.sky }}>
          <h2
            className="font-display text-2xl font-bold uppercase"
            style={{ color: C.skyInk }}
          >
            Clasificación
          </h2>
          <table className="mt-4 w-full overflow-hidden rounded-xl bg-white/80 text-sm">
            <tbody>
              {SAMPLE_STANDINGS.map((r) => (
                <tr
                  key={r.pos}
                  className={r.betis ? "font-bold" : ""}
                  style={
                    r.betis ? { background: C.mint, color: C.mintInk } : {}
                  }
                >
                  <td className="w-10 px-4 py-2 tabular-nums">{r.pos}</td>
                  <td className="py-2">{r.team}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{r.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="font-display text-3xl font-bold uppercase">
          Únete en tres pasos
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {JOIN_STEPS.map((s, i) => (
            <div
              key={s.title}
              className="rounded-3xl p-6"
              style={{ background: stepTones[i].bg }}
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-display text-lg font-bold"
                style={{ color: stepTones[i].ink }}
              >
                {i + 1}
              </span>
              <h3
                className="mt-3 font-display text-2xl font-bold uppercase"
                style={{ color: stepTones[i].ink }}
              >
                {s.title}
              </h3>
              <p className="mt-1" style={{ color: C.ink }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {HISTORY.map((h) => (
            <div
              key={h.year}
              className="rounded-2xl border-2 bg-white p-5"
              style={{ borderColor: C.lilac }}
            >
              <p
                className="font-accent text-3xl italic"
                style={{ color: C.lilacInk }}
              >
                {h.year}
              </p>
              <p className="mt-1 text-sm" style={{ color: C.muted }}>
                {h.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ background: C.lilac, color: C.lilacInk }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-6 text-sm font-semibold">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="hover:underline">
              {s.label}
            </a>
          ))}
          <span className="ml-auto flex items-center gap-2">
            <Thistle className="h-6 w-6" />
            {PUB.name}, {PUB.city}
          </span>
        </div>
        <div className="h-3" style={tartan} aria-hidden="true" />
      </footer>
    </div>
  );
}
