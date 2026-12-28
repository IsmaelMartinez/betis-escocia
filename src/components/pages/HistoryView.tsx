import type { ReactNode } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Leyendas from "@/components/historia/Leyendas";
import { CHAPTERS, PROPOSAL } from "@/data/pena-historia";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";
import { ROUTES, type Locale } from "@/lib/i18n/locale";

const TEXT = {
  es: {
    eyebrow: "La peña desde 2010",
    title: "Historia",
    lede: "Dos béticos, un partido bajo la lluvia y una pregunta en la barra de un pub de Edimburgo.",
    proposal: "Así empezó",
    proposalBy: "Juan Morata, en el blog de la peña",
    source: "Leer más",
    next: "El siguiente capítulo",
    nextText:
      "Se escribe cada partido en el Polwarth Tavern. Si tienes fotos o historias de la peña, tráelas.",
    join: "Únete a la peña",
    extras: "¿Quieres más Betis?",
    legends: "Leyendas béticas",
    legendsText:
      "De la Copa del 77 a la de 2022. Toca un nombre para ver vídeos.",
    joaquin: "Los mejores momentos de Joaquín",
    joaquinText: "Tan bueno con el balón como con un micrófono delante.",
    videos: "Ver vídeos",
  },
  en: {
    eyebrow: "The club since 2010",
    title: "History",
    lede: "Two Betis fans, a match in the rain and a question at the bar of an Edinburgh pub.",
    proposal: "How it began",
    proposalBy: "Juan Morata, on the club's blog (our translation)",
    source: "Read more (in Spanish)",
    next: "The next chapter",
    nextText:
      "It is written at every match at the Polwarth Tavern. If you have photos or stories of the club, bring them along.",
    join: "Join the club",
    extras: "Want more Betis?",
    legends: "Betis legends",
    legendsText:
      "From the 1977 cup to the 2022 one. Tap a name to watch videos.",
    joaquin: "Joaquín's best moments",
    joaquinText: "As good with a microphone in front of him as with the ball.",
    videos: "Watch videos",
  },
};

/**
 * Closed until someone asks for it. The id sits inside the <details>, so the
 * browser opens it by itself for links such as /historia#leyendas, which the
 * old /jugadores-historicos and /joaquin addresses redirect to.
 */
function Extra({
  id,
  title,
  lede,
  children,
}: {
  id: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <details className="py-3">
      <summary className="cursor-pointer font-semibold text-tartan-blue underline">
        {title}
      </summary>
      <div id={id} className="scroll-mt-28 pt-3">
        <p className="mb-4 text-tartan-muted">{lede}</p>
        {children}
      </div>
    </details>
  );
}

export default function HistoryView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lede={t.lede} />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_1.5fr] md:items-start">
        <figure className="rounded-lg bg-tartan-purple p-6 text-white md:sticky md:top-28">
          <figcaption className="text-xs font-bold uppercase tracking-[0.15em] text-white/90">
            {t.proposal}
          </figcaption>
          <blockquote className="mt-3 space-y-2 text-xl font-semibold italic">
            {PROPOSAL.lines[locale].map((line) => (
              <p key={line}>– {line}</p>
            ))}
          </blockquote>
          <p className="mt-4 text-sm text-white/90">
            <a
              href={PROPOSAL.source}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {t.proposalBy}
            </a>
          </p>
        </figure>

        <ol className="ml-2 border-l-4 border-tartan-green">
          {CHAPTERS.map((c) => (
            <li key={c.title.es} className="relative pb-8 pl-6">
              <span
                className="absolute -left-[12px] top-1 h-5 w-5 rounded-full border-4 border-tartan-green bg-white"
                aria-hidden="true"
              />
              <p className="text-sm font-bold uppercase tracking-wider text-tartan-purple">
                {c.when[locale]}
              </p>
              <h2 className="font-display text-2xl font-bold uppercase leading-tight">
                {c.title[locale]}
              </h2>
              <p className="mt-1 text-lg">{c.text[locale]}</p>
              {c.source && (
                <a
                  href={c.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.source}: ${c.title[locale]}`}
                  className="text-sm font-semibold text-tartan-blue underline"
                >
                  {t.source} →
                </a>
              )}
            </li>
          ))}
          <li className="relative pl-6">
            <span
              className="absolute -left-[12px] top-1 h-5 w-5 rounded-full bg-tartan-green"
              aria-hidden="true"
            />
            <h2 className="font-display text-2xl font-bold uppercase leading-tight">
              {t.next}
            </h2>
            <p className="mt-1 text-lg">{t.nextText}</p>
            <Link
              href={`${ROUTES.club[locale]}#unete`}
              className="mt-3 inline-block rounded bg-tartan-green px-5 py-2.5 font-display font-bold uppercase tracking-wide text-white hover:opacity-90"
            >
              {t.join}
            </Link>
          </li>
        </ol>
      </div>

      <section className="border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-tartan-muted">
            {t.extras}
          </h2>
          <Extra id="leyendas" title={t.legends} lede={t.legendsText}>
            <Leyendas locale={locale} />
          </Extra>
          <Extra id="joaquin" title={t.joaquin} lede={t.joaquinText}>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {JOAQUIN_MOMENTS.map((m) => (
                <li key={m.videos}>
                  <h3 className="font-display text-xl font-bold uppercase">
                    {m.title[locale]}
                  </h3>
                  <p className="text-tartan-muted">{m.text[locale]}</p>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(m.videos)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-tartan-blue underline"
                  >
                    {t.videos} →
                  </a>
                </li>
              ))}
            </ul>
          </Extra>
        </div>
      </section>
    </>
  );
}
