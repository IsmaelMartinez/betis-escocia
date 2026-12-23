import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Leyendas from "@/components/historia/Leyendas";
import { HISTORY, ORIGIN_STORY } from "@/lib/constants/pena";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";

export const metadata: Metadata = {
  title: "Historia",
  description:
    "La historia de la Peña Bética Escocesa desde 2010, las leyendas del Real Betis y los mejores momentos de Joaquín.",
};

export default function HistoriaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Desde 2010"
        title="Historia"
        lede="La historia de la peña, las leyendas del Betis y los mejores momentos de Joaquín."
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-3xl font-bold uppercase">La peña</h2>
        <p className="mt-2 max-w-3xl text-lg text-tartan-muted">
          {ORIGIN_STORY}
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {HISTORY.map((h) => (
            <li
              key={h.year}
              className="rounded-lg bg-tartan-purple p-5 text-white"
            >
              <p className="font-display text-4xl font-bold">{h.year}</p>
              <p className="mt-1 text-white/90">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" id="leyendas">
        <h2 className="font-display text-3xl font-bold uppercase">
          Leyendas béticas
        </h2>
        <p className="mt-1 max-w-3xl text-tartan-muted">
          De los clásicos del 78 a los campeones de Copa de 2022.
        </p>
        <div className="mt-5">
          <Leyendas />
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white" id="joaquin">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase">
            Joaquín, la alegría del Betis
          </h2>
          <p className="mt-1 max-w-3xl text-tartan-muted">
            Veinte años de Betis y otros tantos de risas. Seis momentos para
            recordar.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {JOAQUIN_MOMENTS.map((m) => (
              <li
                key={m.id}
                className="flex flex-col rounded-lg border border-gray-200 p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-tartan-blue">
                  {m.year}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold uppercase">
                  {m.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-tartan-muted">
                  {m.description}
                </p>
                <a
                  href={`https://www.youtube.com/results?search_query=${m.videoSearchQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sm font-semibold text-tartan-blue underline"
                >
                  Ver vídeos →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
