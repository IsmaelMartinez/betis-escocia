"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Match, MatchCardProps } from "@/types/match";
import { useLocale } from "@/lib/i18n/useLocale";
import MatchCard, { convertFootballDataMatchToCardProps } from "./MatchCard";

const TEXT = {
  es: {
    title: "Todos los Partidos",
    errorTitle: "Error al cargar partidos",
    error: "Error al cargar los partidos",
    retry: "Reintentar",
    empty: "No hay partidos disponibles",
    count: { all: "total", upcoming: "próximos", past: "pasados" },
    filters: { all: "Todos", upcoming: "Próximos", past: "Pasados" },
    allCompetitions: "Todas",
    noneInCompetition: {
      all: "No hay partidos en esta competición.",
      upcoming: "No hay partidos próximos en esta competición.",
      past: "No hay partidos pasados en esta competición.",
    },
    showing: (from: number, to: number, total: number) =>
      `Mostrando ${from}-${to} de ${total} partidos`,
    timeNote: "Horas en hora de Escocia.",
    previous: "Anterior",
    next: "Siguiente",
  },
  en: {
    title: "All matches",
    errorTitle: "Could not load the matches",
    error: "There was a problem loading the matches",
    retry: "Try again",
    empty: "No matches available",
    count: { all: "total", upcoming: "upcoming", past: "past" },
    filters: { all: "All", upcoming: "Upcoming", past: "Past" },
    allCompetitions: "All competitions",
    noneInCompetition: {
      all: "No matches in this competition.",
      upcoming: "No upcoming matches in this competition.",
      past: "No past matches in this competition.",
    },
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}-${to} of ${total} matches`,
    timeNote: "All times are Scottish time.",
    previous: "Previous",
    next: "Next",
  },
};

type Filter = "upcoming" | "past" | "all";

interface AllMatchesProps {
  className?: string;
}

const MATCHES_PER_PAGE = 6;

export default function AllMatches({ className = "" }: AllMatchesProps) {
  const t = TEXT[useLocale()];
  const [matches, setMatches] = useState<MatchCardProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Filter>("upcoming");
  const [competitionFilter, setCompetitionFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  // State starts as loading, so the first load sets state only once the
  // request settles; a retry shows the loading state again first.
  const fetchAllMatches = useCallback(
    () =>
      fetch("/api/matches?type=all&live=true")
        .then(async (response) => {
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          const payload = (await response.json()) as { matches: Match[] };
          setMatches(
            (payload.matches ?? []).map(convertFootballDataMatchToCardProps),
          );
        })
        .catch((err) => {
          console.error("Error fetching matches:", err);
          setFailed(true);
        })
        .finally(() => setIsLoading(false)),
    [],
  );

  useEffect(() => {
    fetchAllMatches();
  }, [fetchAllMatches]);

  const availableCompetitions = useMemo(
    () => Array.from(new Set(matches.map((m) => m.competition))).sort(),
    [matches],
  );

  const isUpcoming = (match: MatchCardProps): boolean =>
    new Date(match.date) > new Date();

  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      const passesTimeFilter =
        filter === "all" ||
        (filter === "upcoming" ? isUpcoming(match) : !isUpcoming(match));
      const passesCompetitionFilter =
        competitionFilter === "all" || match.competition === competitionFilter;
      return passesTimeFilter && passesCompetitionFilter;
    });
  }, [matches, filter, competitionFilter]);

  const sortedMatches = useMemo(() => {
    return [...filteredMatches].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return filter === "past" ? dateB - dateA : dateA - dateB;
    });
  }, [filteredMatches, filter]);

  const totalMatches = sortedMatches.length;
  const totalPages = Math.max(1, Math.ceil(totalMatches / MATCHES_PER_PAGE));
  const startIndex = (currentPage - 1) * MATCHES_PER_PAGE;
  const endIndex = startIndex + MATCHES_PER_PAGE;
  const pagedMatches = sortedMatches.slice(startIndex, endIndex);

  const counts = useMemo(() => {
    const competitionScoped =
      competitionFilter === "all"
        ? matches
        : matches.filter((m) => m.competition === competitionFilter);
    const upcoming = competitionScoped.filter(isUpcoming).length;
    const past = competitionScoped.length - upcoming;
    return {
      all: competitionScoped.length,
      upcoming,
      past,
    } as Record<Filter, number>;
  }, [matches, competitionFilter]);

  if (isLoading) {
    return (
      <div className={className}>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.title}</h2>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden animate-pulse"
            >
              <div className="bg-gray-300 h-10" />
              <div className="p-4 space-y-4">
                <div className="h-8 bg-gray-300 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (failed) {
    return (
      <div className={className}>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.title}</h2>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="text-red-600 text-lg mb-2">⚠️</div>
          <h3 className="text-lg font-medium text-red-800 mb-2">
            {t.errorTitle}
          </h3>
          <p className="text-red-600 mb-4">{t.error}</p>
          <button
            onClick={() => {
              setIsLoading(true);
              setFailed(false);
              void fetchAllMatches();
            }}
            className="bg-betis-verde hover:bg-betis-verde-dark text-white px-4 py-2 rounded-md font-medium transition-colors"
          >
            {t.retry}
          </button>
        </div>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className={className}>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.title}</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <div className="text-gray-400 text-4xl mb-4">📅</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t.empty}</h3>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {t.title}
          <span className="text-lg font-normal text-gray-600 ml-2">
            ({counts[filter]} {t.count[filter]})
          </span>
        </h2>

        <div className="flex flex-wrap gap-2 mb-4">
          {(["all", "upcoming", "past"] as Filter[]).map((value) => (
            <button
              key={value}
              onClick={() => {
                setFilter(value);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                filter === value
                  ? "bg-betis-verde text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {t.filters[value]} ({counts[value]})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setCompetitionFilter("all");
              setCurrentPage(1);
            }}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              competitionFilter === "all"
                ? "bg-betis-verde text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {t.allCompetitions}
          </button>
          {availableCompetitions.map((competition) => (
            <button
              key={competition}
              onClick={() => {
                setCompetitionFilter(competition);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                competitionFilter === competition
                  ? "bg-betis-verde text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {competition}
            </button>
          ))}
        </div>
      </div>

      {pagedMatches.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <div className="text-gray-400 text-4xl mb-4">📅</div>
          <p className="text-gray-600">{t.noneInCompetition[filter]}</p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-gray-600">{t.timeNote}</p>
          <div className="grid gap-6 md:grid-cols-2">
            {pagedMatches.map((match) => (
              <MatchCard key={match.id} {...match} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 px-4">
              <div className="text-sm text-gray-600 text-center mb-4">
                {t.showing(
                  startIndex + 1,
                  Math.min(endIndex, totalMatches),
                  totalMatches,
                )}
              </div>
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    currentPage === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  ← {t.previous}
                </button>
                <span className="text-sm text-gray-700">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    currentPage === totalPages
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {t.next} →
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
