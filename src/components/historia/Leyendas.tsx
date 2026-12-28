import { ERAS } from "@/data/leyendas";
import type { Locale } from "@/lib/i18n/locale";

/** Betis legends by era. Each name opens a search for videos of the player. */
export default function Leyendas({ locale }: { locale: Locale }) {
  return (
    <div className="gap-5 space-y-5 md:columns-2">
      {ERAS.map((era) => (
        <section
          key={era.title.es}
          aria-label={era.title[locale]}
          className="break-inside-avoid rounded-lg bg-white p-5 shadow-sm"
        >
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-tartan-purple">
            {era.years[locale]}
          </p>
          <h3 className="font-display text-2xl font-bold uppercase">
            {era.title[locale]}
          </h3>
          <ul className="mt-2 divide-y divide-gray-200">
            {era.players.map((p) => (
              <li key={p.name} className="py-3">
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${p.name} Real Betis`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-tartan-blue underline"
                >
                  {p.name}
                </a>
                <span className="block text-sm text-tartan-muted">
                  {p.position[locale]} · {p.years}
                </span>
                <span className="mt-1 block">{p.text[locale]}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
