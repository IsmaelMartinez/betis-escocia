"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PUB } from "@/lib/constants/pena";
import { REAL_BETIS_TEAM_ID } from "@/lib/constants/team";
import { ROUTES, type Locale } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/useLocale";
import { KICKOFF_TBC, isKickoffConfirmed } from "@/lib/matches/kickoff";
import type { Match } from "@/types/match";

// Kick-off times are shown in Scottish time: that is when we meet at the pub.
function formatters(lang: string) {
  const make = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(lang, { ...options, timeZone: "Europe/London" });
  const day = { day: "numeric" } as const;
  const time = { hour: "2-digit", minute: "2-digit" } as const;
  const short = { ...day, weekday: "short", month: "short" } as const;
  return {
    day: make({ ...day, weekday: "long", month: "long" }),
    time: make(time),
    shortDay: make(short),
    short: make({ ...short, ...time }),
  };
}
const FORMATTERS = { es: formatters("es-ES"), en: formatters("en-GB") };

const TEXT = {
  es: {
    next: "Próximo partido",
    loading: "Cargando partidos",
    failed: "No podemos cargar los partidos ahora mismo.",
    seeAll: "Ver todos los partidos",
    none: "No hay partidos programados todavía. Te avisamos en Facebook e Instagram.",
    timeZone: "Hora de Escocia",
    home: "en casa",
    away: "fuera",
    directions: "Cómo llegar",
    share: "Compartir por WhatsApp",
    after: "Después",
    all: "Todos los partidos",
    tbcShort: "hora por confirmar",
    at: "a las",
    invite: (match: string, when: string) =>
      `${match}, ${when} en el ${PUB.name}. ¿Te vienes?`,
  },
  en: {
    next: "Next match",
    loading: "Loading matches",
    failed: "We can't load the matches right now.",
    seeAll: "See all matches",
    none: "No matches scheduled yet. We'll post them on Facebook and Instagram.",
    timeZone: "Scottish time",
    home: "home",
    away: "away",
    directions: "Directions",
    share: "Share on WhatsApp",
    after: "After that",
    all: "All matches",
    tbcShort: "time TBC",
    at: "at",
    invite: (match: string, when: string) =>
      `${match}, ${when} at the ${PUB.name}. Are you coming?`,
  },
};

function title(m: Match) {
  return `${m.homeTeam.shortName || m.homeTeam.name} – ${m.awayTeam.shortName || m.awayTeam.name}`;
}

const tbc = (locale: Locale) => KICKOFF_TBC[locale].toLowerCase();

/** "domingo, 17 de enero, 20:00", or "..., hora por confirmar". */
function longWhen(m: Match, locale: Locale) {
  const d = new Date(m.utcDate);
  const f = FORMATTERS[locale];
  return isKickoffConfirmed(m.status)
    ? `${f.day.format(d)}, ${f.time.format(d)}`
    : `${f.day.format(d)}, ${tbc(locale)}`;
}

function shortWhen(m: Match, locale: Locale) {
  const d = new Date(m.utcDate);
  const f = FORMATTERS[locale];
  return isKickoffConfirmed(m.status)
    ? f.short.format(d)
    : `${f.shortDay.format(d)}, ${TEXT[locale].tbcShort}`;
}

function shareLink(m: Match, locale: Locale) {
  const d = new Date(m.utcDate);
  const f = FORMATTERS[locale];
  const t = TEXT[locale];
  const when = isKickoffConfirmed(m.status)
    ? `${f.day.format(d)} ${t.at} ${f.time.format(d)}`
    : `${f.day.format(d)} (${tbc(locale)})`;
  return `https://wa.me/?text=${encodeURIComponent(t.invite(title(m), when))}`;
}

/**
 * The home page's first card: the next Betis match, in Scottish time, with
 * where we watch it, then the two matches after it.
 */
export default function NextMatchCard() {
  const locale = useLocale();
  const t = TEXT[locale];
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/matches?type=upcoming&live=true")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = (await res.json()) as { matches?: Match[] };
        if (!cancelled) setMatches(body.matches ?? []);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const next = matches?.[0];
  const after = matches?.slice(1, 3) ?? [];

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-2xl">
      <div className="bg-saltire h-16 sm:h-20" aria-hidden="true" />
      <div className="border-l-8 border-tartan-green p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-tartan-blue">
          {t.next}
          {next ? ` · ${next.competition.name}` : ""}
        </p>

        {!matches && !failed && (
          <div className="mt-3 space-y-2" aria-label={t.loading}>
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />
          </div>
        )}

        {failed && (
          <p className="mt-2 text-tartan-muted">
            {t.failed}{" "}
            <Link
              href={ROUTES.matches[locale]}
              className="font-semibold underline"
            >
              {t.seeAll}
            </Link>
          </p>
        )}

        {matches && !next && <p className="mt-2 text-tartan-muted">{t.none}</p>}

        {next && (
          <>
            <p className="mt-2 font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
              {title(next)}
            </p>
            <p className="mt-2 text-lg font-semibold first-letter:uppercase">
              {longWhen(next, locale)}
            </p>
            <p className="text-sm text-tartan-muted">
              {t.timeZone} · {PUB.name}, {PUB.street}
              {next.homeTeam.id === REAL_BETIS_TEAM_ID
                ? ` · ${t.home}`
                : ` · ${t.away}`}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PUB.maps}
                className="rounded bg-tartan-green px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-white hover:opacity-90"
              >
                {t.directions}
              </a>
              <a
                href={shareLink(next, locale)}
                className="rounded border-2 border-tartan-blue px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-tartan-blue hover:bg-tartan-page"
              >
                {t.share}
              </a>
            </div>
          </>
        )}

        {after.length > 0 && (
          <div className="mt-5 border-t border-gray-100 pt-3">
            <p className="text-xs font-bold uppercase tracking-wider text-tartan-muted">
              {t.after}
            </p>
            <ul className="mt-1 divide-y divide-gray-100 text-sm">
              {after.map((m) => (
                <li key={m.id} className="flex justify-between gap-3 py-2">
                  <span className="font-semibold">{title(m)}</span>
                  <span className="shrink-0 text-tartan-muted">
                    {shortWhen(m, locale)}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={ROUTES.matches[locale]}
              className="mt-1 inline-block text-sm font-semibold text-tartan-blue underline"
            >
              {t.all} →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
