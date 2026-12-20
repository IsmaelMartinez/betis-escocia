import { Metadata } from "next";
import type { StandingEntry } from "@/services/footballDataService";
import {
  getCachedStandings,
  type StandingsResponse,
} from "@/lib/standings/cachedStandings";
import { log } from "@/lib/utils/logger";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import LoadingSpinner from "@/components/LoadingSpinner";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CulturalFusionHero from "@/components/hero/CulturalFusionHero";

export const metadata: Metadata = {
  title: "Clasificación de La Liga",
  description:
    "Clasificación actual de La Liga Santander con la posición del Real Betis. Puntos, partidos jugados y estadísticas completas.",
};

// Render at request time. Static prerender would call football-data.org during
// `next build`, which fails when the workflow lacks the API key — e.g. on
// Dependabot CI runs that don't get repository secrets. The table itself is
// cached for an hour (see cachedStandings.ts), so rendering per request does
// not mean an upstream call per request.
export const dynamic = "force-dynamic";

import {
  getPositionStyle,
  getPositionBadge,
  formatForm,
  getFormResultStyle,
} from "./utils";

// Standing row component
function StandingRow({
  entry,
  isBetis,
}: {
  entry: StandingEntry;
  isBetis: boolean;
}) {
  const positionBadge = getPositionBadge(entry.position);
  const formResults = formatForm(entry.form);

  return (
    <tr
      className={`${isBetis ? "bg-betis-verde-pale border-betis-verde/20" : "hover:bg-gray-50"} transition-colors`}
    >
      {/* Position */}
      <td className="px-3 py-4 text-sm">
        <div className="flex items-center space-x-2">
          <span className={`font-medium ${getPositionStyle(entry.position)}`}>
            {entry.position}
          </span>
          {positionBadge && (
            <span
              className={`px-2 py-1 text-xs font-medium rounded-full ${positionBadge.color}`}
            >
              {positionBadge.text}
            </span>
          )}
        </div>
      </td>

      {/* Team */}
      <td className="px-3 py-4">
        <div className="flex items-center space-x-3">
          <Image
            src={entry.team.crest}
            alt={entry.team.name}
            width={24}
            height={24}
            className="rounded"
            unoptimized
          />
          <div className="flex flex-col">
            <span
              className={`font-medium text-sm ${isBetis ? "text-betis-verde-dark" : "text-gray-900"}`}
            >
              {entry.team.shortName || entry.team.name}
            </span>
            <span className="text-xs text-gray-500 sm:hidden">
              {entry.team.tla}
            </span>
          </div>
        </div>
      </td>

      {/* Points */}
      <td className="px-3 py-4 text-sm font-bold text-center">
        <span className={isBetis ? "text-betis-verde-dark" : "text-gray-900"}>
          {entry.points}
        </span>
      </td>

      {/* Played Games */}
      <td className="px-3 py-4 text-sm text-center text-gray-600 hidden sm:table-cell">
        {entry.playedGames}
      </td>

      {/* Won */}
      <td className="px-3 py-4 text-sm text-center text-gray-600 hidden md:table-cell">
        {entry.won}
      </td>

      {/* Draw */}
      <td className="px-3 py-4 text-sm text-center text-gray-600 hidden md:table-cell">
        {entry.draw}
      </td>

      {/* Lost */}
      <td className="px-3 py-4 text-sm text-center text-gray-600 hidden md:table-cell">
        {entry.lost}
      </td>

      {/* Goal Difference */}
      <td className="px-3 py-4 text-sm text-center text-gray-600 hidden lg:table-cell">
        <span
          className={
            entry.goalDifference >= 0 ? "text-betis-verde" : "text-red-600"
          }
        >
          {entry.goalDifference > 0 ? "+" : ""}
          {entry.goalDifference}
        </span>
      </td>

      {/* Form */}
      <td className="px-3 py-4 hidden lg:table-cell">
        <div className="flex space-x-1">
          {formResults.map((result, index) => (
            <span
              key={`form-${formResults.length}-${index}-${result}`}
              className={`w-6 h-6 text-xs font-bold rounded-full flex items-center justify-center ${getFormResultStyle(result)}`}
            >
              {result}
            </span>
          ))}
        </div>
      </td>
    </tr>
  );
}

function StandingsHero({ betisEntry }: { betisEntry?: StandingEntry }) {
  return (
    <CulturalFusionHero containerClassName="max-w-4xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="text-center md:text-left flex-1">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black mb-6 text-white text-shadow-xl uppercase tracking-tight">
            Clasificación
          </h1>
          <p className="font-accent text-2xl sm:text-3xl text-oro-bright text-shadow-lg italic">
            La Liga
          </p>
        </div>

        {betisEntry && (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center">
            <div className="font-heading text-sm text-oro-bright mb-2 uppercase tracking-wide">
              Posición Betis
            </div>
            <div className="font-display text-5xl font-black text-white mb-2">
              {betisEntry.position}º
            </div>
            <div className="font-body text-lg text-white/90">
              {betisEntry.points} puntos
            </div>
          </div>
        )}
      </div>
    </CulturalFusionHero>
  );
}

// Shown when football-data.org cannot be reached. Rendering it here, rather
// than throwing to the error boundary, keeps the page and the site chrome
// usable and avoids showing React's minified production error text.
function StandingsUnavailable() {
  return (
    <div className="min-h-screen">
      <StandingsHero />
      <div className="container mx-auto px-4 py-8">
        <div
          role="alert"
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-xl mx-auto text-center"
        >
          <h2 className="font-heading text-xl font-bold text-scotland-navy mb-3 uppercase tracking-wide">
            Clasificación no disponible
          </h2>
          <p className="font-body text-gray-700 mb-6">
            No hemos podido cargar la clasificación de La Liga. Vuelve a
            intentarlo en unos minutos.
          </p>
          <Link
            href="/partidos"
            className="inline-block bg-betis-verde hover:bg-betis-verde-dark text-white font-heading font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Ver partidos
          </Link>
        </div>
      </div>
    </div>
  );
}

// Main standings content component
async function StandingsContent() {
  let standings: StandingsResponse["standings"];
  try {
    ({ standings } = await getCachedStandings());
  } catch (error) {
    log.error("Standings page could not load the table", error as Error);
    return <StandingsUnavailable />;
  }

  const betisEntry = standings.table.find((entry) => entry.team.id === 90);

  return (
    <div className="min-h-screen">
      <StandingsHero betisEntry={betisEntry} />

      <div className="container mx-auto px-4 py-8">
        {/* Competition Legend */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8 p-6">
          <h2 className="font-heading text-lg font-bold text-scotland-navy mb-4 uppercase tracking-wide">
            Leyenda de Competiciones
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-betis-verde rounded-full"></span>
              <span className="font-body text-sm text-gray-700">
                Champions League (1-4)
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-scotland-navy rounded-full"></span>
              <span className="font-body text-sm text-gray-700">
                Europa League (5-6)
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              <span className="font-body text-sm text-gray-700">
                Conference League (7)
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="font-body text-sm text-gray-700">
                Descenso (18-20)
              </span>
            </div>
          </div>
        </div>

        {/* Standings Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pos
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Equipo
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pts
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    PJ
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    G
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    E
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    P
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    DG
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    Forma
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {standings.table.map((entry) => (
                  <StandingRow
                    key={entry.team.id}
                    entry={entry}
                    isBetis={entry.team.id === 90}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/partidos"
            className="inline-flex items-center justify-center px-8 py-4 bg-betis-verde text-white font-heading font-bold rounded-xl hover:bg-betis-verde-dark transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl uppercase tracking-wide"
          >
            Ver Partidos del Betis
          </Link>
        </div>
      </div>
    </div>
  );
}

// Main page component with error boundary and loading
async function StandingsPage() {
  return (
    <ErrorBoundary>
      <Suspense
        fallback={
          <div className="min-h-screen bg-gradient-to-b from-betis-verde-pale to-white flex items-center justify-center">
            <LoadingSpinner />
          </div>
        }
      >
        <StandingsContent />
      </Suspense>
    </ErrorBoundary>
  );
}

export default StandingsPage;
