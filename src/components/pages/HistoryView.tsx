import PageHeader from "@/components/layout/PageHeader";
import Leyendas from "@/components/historia/Leyendas";
import { HISTORY, ORIGIN_STORY } from "@/lib/constants/pena";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";
import type { Locale } from "@/lib/i18n/locale";

const TEXT = {
  es: {
    eyebrow: "Desde 2010",
    title: "Historia",
    lede: "La historia de la peña, las leyendas del Betis y los mejores momentos de Joaquín.",
    club: "La peña",
    legends: "Leyendas béticas",
    legendsText:
      "De la Copa del 77 a la de 2022. Toca un nombre para ver vídeos.",
    joaquin: "Joaquín, la alegría del Betis",
    joaquinText: "Tan bueno con el balón como con un micrófono delante.",
    videos: "Ver vídeos",
  },
  en: {
    eyebrow: "Since 2010",
    title: "History",
    lede: "The story of our club, the Betis legends and Joaquín's best moments.",
    club: "Our club",
    legends: "Betis legends",
    legendsText:
      "From the 1977 cup to the 2022 one. Tap a name to watch videos.",
    joaquin: "Joaquín, the joy of Betis",
    joaquinText: "As good with a microphone in front of him as with the ball.",
    videos: "Watch videos",
  },
};

export default function HistoryView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lede={t.lede} />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-3xl font-bold uppercase">{t.club}</h2>
        <p className="mt-2 max-w-3xl text-lg text-tartan-muted">
          {ORIGIN_STORY[locale]}
        </p>
        <ol className="mt-5 divide-y divide-white/20 rounded-lg bg-tartan-purple px-5 text-white sm:grid sm:grid-cols-3 sm:gap-5 sm:divide-y-0 sm:py-2">
          {HISTORY[locale].map((h) => (
            <li
              key={h.year}
              className="flex items-baseline gap-4 py-3 sm:block"
            >
              <p className="w-16 shrink-0 font-display text-2xl font-bold sm:w-auto sm:text-4xl">
                {h.year}
              </p>
              <p className="text-white/90">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" id="leyendas">
        <h2 className="font-display text-3xl font-bold uppercase">
          {t.legends}
        </h2>
        <p className="mt-1 max-w-3xl text-tartan-muted">{t.legendsText}</p>
        <div className="mt-5">
          <Leyendas locale={locale} />
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white" id="joaquin">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase">
            {t.joaquin}
          </h2>
          <p className="mt-1 max-w-3xl text-tartan-muted">{t.joaquinText}</p>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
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
        </div>
      </section>
    </>
  );
}
