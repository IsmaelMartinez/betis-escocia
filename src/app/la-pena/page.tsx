import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import {
  INSTAGRAM,
  JOIN_STEPS,
  ORIGIN_STORY,
  PRESS_LINKS,
  PUB,
  SOCIALS,
} from "@/lib/constants/pena";

export const metadata: Metadata = {
  title: "La Peña",
  description:
    "Quiénes somos y cómo unirte a la Peña Bética Escocesa: vemos todos los partidos del Betis en el Polwarth Tavern de Edimburgo.",
};

const tones = ["bg-tartan-green", "bg-tartan-blue", "bg-tartan-purple"];

export default function LaPenaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Edimburgo · desde 2010"
        title="La Peña"
        lede="La primera peña oficial del Real Betis en Reino Unido. Si eres bético y estás en Escocia, este es tu sitio."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase">
            Quiénes somos
          </h2>
          <p className="mt-3 text-lg">{ORIGIN_STORY}</p>
          <p className="mt-3 text-tartan-muted">
            Desde entonces hemos acogido a béticos de toda España que viven en
            Escocia, estudiantes de intercambio y turistas de paso. Hemos
            celebrado títulos, llorado derrotas y sabemos que el año que viene
            será el nuestro. LaLiga nos ha reconocido como bastión del betismo
            en Escocia.
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            {PRESS_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-tartan-blue underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="bg-saltire h-20" aria-hidden="true" />
          <div className="border-l-8 border-tartan-green p-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-tartan-blue">
              Dónde nos vemos
            </p>
            <p className="mt-1 font-display text-3xl font-bold uppercase">
              {PUB.name}
            </p>
            <p className="text-tartan-muted">
              {PUB.street}, {PUB.city}
            </p>
            <p className="mt-2">
              Todos los partidos del Betis, desde 15 minutos antes del comienzo.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PUB.maps}
                className="rounded bg-tartan-green px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-white"
              >
                Cómo llegar
              </a>
              <Link
                href="/visita"
                className="rounded border-2 border-tartan-blue px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-tartan-blue"
              >
                Guía para visitantes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" id="unete">
        <h2 className="font-display text-3xl font-bold uppercase">
          Únete en tres pasos
        </h2>
        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {JOIN_STEPS.map((s, i) => (
            <li key={s.title} className="rounded-lg bg-white p-6 shadow-sm">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full ${tones[i]} font-display text-lg font-bold text-white`}
              >
                {i + 1}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase">
                {s.title}
              </h3>
              <p className="mt-1 text-tartan-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-tartan-purple text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase">
            Síguenos
          </h2>
          <p className="mt-1 max-w-2xl text-white/85">
            Avisamos de cada partido y subimos las fotos de la peña.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block rounded px-4 py-2 font-display font-bold uppercase tracking-wide ${
                    s.href === INSTAGRAM
                      ? "bg-white text-tartan-purple"
                      : "border border-white/60"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
