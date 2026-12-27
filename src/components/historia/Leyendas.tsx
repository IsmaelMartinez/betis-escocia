"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Play, Trophy } from "lucide-react";
import {
  ERA_ORDER,
  eraConfig,
  legends,
  type Player,
  type PlayerEra,
} from "@/data/leyendas";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: { all: "Todos", filter: "Filtrar por época", videos: "Ver vídeos" },
  en: { all: "All", filter: "Filter by era", videos: "Watch videos" },
};

type EraFilter = PlayerEra | "todos";

function PlayerCard({ player }: { player: Player }) {
  const t = TEXT[useLocale()];
  const [open, setOpen] = useState(false);
  return (
    <li className="rounded-lg border-t-4 border-tartan-green bg-white p-5 shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-3 text-left"
      >
        <span className="min-w-0">
          <span className="block font-display text-lg font-bold uppercase leading-tight">
            {player.name}
          </span>
          <span className="block text-sm font-semibold text-tartan-green">
            {player.position}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="rounded bg-tartan-blue px-2 py-0.5 text-xs font-bold text-white">
            {player.years}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-tartan-muted transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>
      <p className="mt-3 flex items-start gap-2 text-sm font-semibold">
        <Trophy
          className="mt-0.5 h-4 w-4 shrink-0 text-tartan-purple"
          aria-hidden="true"
        />
        {player.highlight}
      </p>
      {open && (
        <div className="mt-3 space-y-3 border-t border-gray-100 pt-3 text-sm">
          <p className="text-tartan-muted">{player.description}</p>
          {player.quote && (
            <blockquote className="border-l-4 border-tartan-purple pl-3 italic">
              “{player.quote}”
            </blockquote>
          )}
          {player.stats && (
            <p className="text-xs text-tartan-muted">{player.stats}</p>
          )}
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(player.videoSearchQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-tartan-green px-3 py-1.5 text-xs font-bold uppercase text-white"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            {t.videos}
          </a>
        </div>
      )}
    </li>
  );
}

/** Betis legends by era, with a filter. Tap a card for the full story. */
export default function Leyendas() {
  const locale = useLocale();
  const t = TEXT[locale];
  const players = useMemo(() => legends(locale), [locale]);
  const eras = eraConfig(locale);
  const [era, setEra] = useState<EraFilter>("todos");
  const groups = useMemo(
    () =>
      ERA_ORDER.filter((e) => era === "todos" || e === era)
        .map((e) => ({
          era: e,
          config: eraConfig(locale)[e],
          players: players.filter((p) => p.era === e),
        }))
        .filter((g) => g.players.length > 0),
    [era, locale, players],
  );
  const filters: { id: EraFilter; label: string; n: number }[] = [
    { id: "todos", label: t.all, n: players.length },
    ...ERA_ORDER.map((e) => ({
      id: e as EraFilter,
      label: eras[e].title,
      n: players.filter((p) => p.era === e).length,
    })),
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.filter}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setEra(f.id)}
            aria-pressed={era === f.id}
            className={`rounded px-3 py-1.5 text-sm font-semibold ${
              era === f.id
                ? "bg-tartan-blue text-white"
                : "border border-gray-200 bg-white hover:border-tartan-blue"
            }`}
          >
            {f.label} <span className="opacity-70">({f.n})</span>
          </button>
        ))}
      </div>
      {groups.map(({ era: e, config, players: inEra }) => (
        <section key={e} className="mt-8" aria-label={config.title}>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-tartan-purple">
            {config.years}
          </p>
          <h3 className="font-display text-2xl font-bold uppercase">
            {config.title}
          </h3>
          <p className="text-tartan-muted">{config.subtitle}</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inEra.map((p) => (
              <PlayerCard key={p.name} player={p} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
