"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { REAL_BETIS_TEAM_ID } from "@/lib/constants/team";
import { ROUTES } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/useLocale";
import type { StandingEntry } from "@/services/footballDataService";

const TEXT = {
  es: {
    title: "Clasificación",
    loading: "Cargando clasificación",
    unavailable: "La clasificación no está disponible ahora mismo.",
    position: "Posición",
    team: "Equipo",
    points: "Puntos",
    full: "Clasificación completa",
  },
  en: {
    title: "LaLiga table",
    loading: "Loading table",
    unavailable: "The table is not available right now.",
    position: "Position",
    team: "Team",
    points: "Points",
    full: "Full table",
  },
};

/** LaLiga table around Betis: two places above and below. */
export default function StandingsSnippet() {
  const locale = useLocale();
  const t = TEXT[locale];
  const [table, setTable] = useState<StandingEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/standings")
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = body.success ? body.data : body;
        if (!cancelled) setTable(data?.standings?.table ?? []);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const i = table?.findIndex((r) => r.team.id === REAL_BETIS_TEAM_ID) ?? -1;
  const rows =
    table && i >= 0
      ? table.slice(Math.max(0, i - 2), Math.min(table.length, i + 3))
      : [];

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <h2 className="bg-tartan-blue px-5 py-3 font-display text-xl font-bold uppercase text-white">
        {t.title}
      </h2>
      {!table && !failed && (
        <div className="space-y-2 p-5" aria-label={t.loading}>
          {Array.from({ length: 5 }).map((_, k) => (
            <div key={k} className="h-5 animate-pulse rounded bg-gray-100" />
          ))}
        </div>
      )}
      {(failed || (table && rows.length === 0)) && (
        <p className="p-5 text-sm text-tartan-muted">{t.unavailable}</p>
      )}
      {rows.length > 0 && (
        <table className="w-full text-sm">
          <thead className="sr-only">
            <tr>
              <th scope="col">{t.position}</th>
              <th scope="col">{t.team}</th>
              <th scope="col">{t.points}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const betis = r.team.id === REAL_BETIS_TEAM_ID;
              return (
                <tr
                  key={r.team.id}
                  className={
                    betis
                      ? "bg-tartan-green font-bold text-white"
                      : "border-b border-gray-100"
                  }
                >
                  <td className="w-10 px-5 py-2 tabular-nums">{r.position}</td>
                  <td className="py-2">{r.team.shortName || r.team.name}</td>
                  <td className="px-5 py-2 text-right tabular-nums">
                    {r.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      <Link
        href={ROUTES.standings[locale]}
        className="block px-5 py-3 text-sm font-semibold text-tartan-blue underline"
      >
        {t.full} →
      </Link>
    </div>
  );
}
