"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PUB } from "@/lib/constants/pena";
import { REAL_BETIS_TEAM_ID } from "@/lib/constants/team";
import { isKickoffConfirmed } from "@/lib/matches/kickoff";
import type { Match } from "@/types/match";

// Kick-off times are shown in Scottish time: that is when we meet at the pub.
const dayFmt = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Europe/London",
});
const timeFmt = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/London",
});
const shortDayFmt = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "Europe/London",
});
const shortFmt = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/London",
});

function title(m: Match) {
  return `${m.homeTeam.shortName || m.homeTeam.name} – ${m.awayTeam.shortName || m.awayTeam.name}`;
}

/** "domingo, 17 de enero, 20:00", or "..., hora por confirmar". */
function longWhen(m: Match) {
  const d = new Date(m.utcDate);
  return isKickoffConfirmed(m.status)
    ? `${dayFmt.format(d)}, ${timeFmt.format(d)}`
    : `${dayFmt.format(d)}, hora por confirmar`;
}

function shortWhen(m: Match) {
  const d = new Date(m.utcDate);
  return isKickoffConfirmed(m.status)
    ? shortFmt.format(d)
    : `${shortDayFmt.format(d)}, hora por confirmar`;
}

function shareLink(m: Match) {
  const d = new Date(m.utcDate);
  const when = isKickoffConfirmed(m.status)
    ? `${dayFmt.format(d)} a las ${timeFmt.format(d)}`
    : `${dayFmt.format(d)} (hora por confirmar)`;
  const text = `${title(m)}, ${when} en el ${PUB.name}. ¿Te vienes?`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * The home page's first card: the next Betis match, in Scottish time, with
 * where we watch it, then the two matches after it.
 */
export default function NextMatchCard() {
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
          Próximo partido{next ? ` · ${next.competition.name}` : ""}
        </p>

        {!matches && !failed && (
          <div className="mt-3 space-y-2" aria-label="Cargando partidos">
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />
          </div>
        )}

        {failed && (
          <p className="mt-2 text-tartan-muted">
            No podemos cargar los partidos ahora mismo.{" "}
            <Link href="/partidos" className="font-semibold underline">
              Ver todos los partidos
            </Link>
          </p>
        )}

        {matches && !next && (
          <p className="mt-2 text-tartan-muted">
            No hay partidos programados todavía. Te avisamos en Facebook e
            Instagram.
          </p>
        )}

        {next && (
          <>
            <p className="mt-2 font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
              {title(next)}
            </p>
            <p className="mt-2 text-lg font-semibold first-letter:uppercase">
              {longWhen(next)}
            </p>
            <p className="text-sm text-tartan-muted">
              Hora de Escocia · {PUB.name}, {PUB.street}
              {next.homeTeam.id === REAL_BETIS_TEAM_ID
                ? " · en casa"
                : " · fuera"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PUB.maps}
                className="rounded bg-tartan-green px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-white hover:opacity-90"
              >
                Cómo llegar
              </a>
              <a
                href={shareLink(next)}
                className="rounded border-2 border-tartan-blue px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-tartan-blue hover:bg-tartan-page"
              >
                Compartir por WhatsApp
              </a>
            </div>
          </>
        )}

        {after.length > 0 && (
          <div className="mt-5 border-t border-gray-100 pt-3">
            <p className="text-xs font-bold uppercase tracking-wider text-tartan-muted">
              Después
            </p>
            <ul className="mt-1 divide-y divide-gray-100 text-sm">
              {after.map((m) => (
                <li key={m.id} className="flex justify-between gap-3 py-2">
                  <span className="font-semibold">{title(m)}</span>
                  <span className="shrink-0 text-tartan-muted">
                    {shortWhen(m)}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/partidos"
              className="mt-1 inline-block text-sm font-semibold text-tartan-blue underline"
            >
              Todos los partidos →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
