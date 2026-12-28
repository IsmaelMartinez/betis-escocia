import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getCachedMatchById, parseMatchId } from "@/lib/matches/cachedMatches";
import { Match } from "@/types/match";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import LoadingSpinner from "@/components/LoadingSpinner";
import ShareMatch from "@/components/match/ShareMatch";
import BetisLogo from "@/components/BetisLogo";
import { Suspense, type ReactNode } from "react";
import {
  KICKOFF_TBC,
  SCOTTISH_TIME,
  isKickoffConfirmed,
  matchDate,
  matchTime,
} from "@/lib/matches/kickoff";
import { getCompetitionDisplayName } from "@/lib/constants/competitions";
import { PUB } from "@/lib/constants/pena";
import { ROUTES, alternatesFor, type Locale } from "@/lib/i18n/locale";

export interface MatchDetailPageProps {
  params: Promise<{ matchId: string }>;
}

const TEXT = {
  es: {
    notFoundTitle: "Partido no encontrado - Peña Bética Escocesa",
    fallbackTitle: "Detalles del partido - Peña Bética Escocesa",
    description: (opponent: string, date: string) =>
      `Detalles del partido Real Betis vs ${opponent} del ${date}. Información completa del encuentro para los aficionados béticos en Escocia.`,
    matchday: "Jornada",
    halfTime: "Descanso",
    extraTime: "Prórroga",
    penalties: "Penaltis",
    referee: "Árbitro",
    watchAt: "Lo vemos en el",
    directions: "Cómo llegar",
    back: "Volver a Partidos",
    status: {
      IN_PLAY: "En juego",
      PAUSED: "Pausado",
      SUSPENDED: "Suspendido",
      POSTPONED: "Aplazado",
      CANCELLED: "Cancelado",
      AWARDED: "Adjudicado",
    } as Record<string, string>,
  },
  en: {
    notFoundTitle: "Match not found - Peña Bética Escocesa",
    fallbackTitle: "Match details - Peña Bética Escocesa",
    description: (opponent: string, date: string) =>
      `Real Betis vs ${opponent} on ${date}: full match details for Betis fans in Scotland.`,
    matchday: "Matchday",
    halfTime: "Half time",
    extraTime: "Extra time",
    penalties: "Penalties",
    referee: "Referee",
    watchAt: "We are watching it at the",
    directions: "Directions",
    back: "Back to matches",
    status: {
      IN_PLAY: "In play",
      PAUSED: "Paused",
      SUSPENDED: "Suspended",
      POSTPONED: "Postponed",
      CANCELLED: "Cancelled",
      AWARDED: "Awarded",
    } as Record<string, string>,
  },
};

// Generate metadata for the page
export async function matchDetailMetadata(
  { params }: MatchDetailPageProps,
  locale: Locale,
): Promise<Metadata> {
  const t = TEXT[locale];
  const { matchId: matchIdString } = await params;
  const matchId = parseMatchId(matchIdString);

  if (matchId === null) {
    return {
      title: t.notFoundTitle,
    };
  }

  try {
    const match = await getCachedMatchById(matchId);

    if (!match) {
      return {
        title: t.notFoundTitle,
      };
    }

    const opponent =
      match.homeTeam.id === 90 ? match.awayTeam.name : match.homeTeam.name;
    const date = matchDate(match.utcDate);

    return {
      title: `Real Betis vs ${opponent} - ${date} - Peña Bética Escocesa`,
      description: t.description(opponent, date),
      alternates: alternatesFor("matches", locale, `/${matchId}`),
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: t.fallbackTitle,
    };
  }
}

// Get match result display
function getMatchResult(match: Match): string | null {
  if (match.status !== "FINISHED") return null;

  const homeScore = match.score.fullTime.home;
  const awayScore = match.score.fullTime.away;

  if (homeScore === null || awayScore === null) return null;

  return `${homeScore} - ${awayScore}`;
}

// Check if Betis is playing at home
function isBetisHome(match: Match): boolean {
  return match.homeTeam.id === 90; // Real Betis team ID
}

// Get opponent team
function getOpponent(match: Match): { name: string; crest: string } {
  const opponent = isBetisHome(match) ? match.awayTeam : match.homeTeam;
  return {
    name: opponent.name,
    crest: opponent.crest,
  };
}

// Main component for rendering match details
async function MatchDetailContent({
  matchId,
  locale,
}: {
  matchId: number;
  locale: Locale;
}) {
  const t = TEXT[locale];
  const match = await getCachedMatchById(matchId);

  if (!match) {
    notFound();
  }

  const date = matchDate(match.utcDate);
  const time = matchTime(match.utcDate);
  const timeConfirmed = isKickoffConfirmed(match.status);
  const opponent = getOpponent(match);
  const result = getMatchResult(match);
  const betisHome = isBetisHome(match);
  const zone = SCOTTISH_TIME[locale];
  // The big figure is the score or the kick-off time; this line completes it.
  let when = date;
  if (timeConfirmed) {
    when += result ? ` · ${time} (${zone})` : ` · ${zone}`;
  } else {
    when += ` · ${KICKOFF_TBC[locale]}`;
  }

  const status = t.status[match.status];
  const referee = match.referees?.find((r) => r.type === "REFEREE")?.name;
  const { halfTime, extraTime, penalties } = match.score;
  const facts = [
    [t.halfTime, halfTime],
    [t.extraTime, extraTime],
    [t.penalties, penalties],
  ] as const;
  const details = facts
    .filter(([, s]) => match.status === "FINISHED" && s && s.home !== null)
    .map(([label, s]) => `${label}: ${s!.home} - ${s!.away}`);
  if (referee) details.push(`${t.referee}: ${referee}`);
  const toBePlayed = ["SCHEDULED", "TIMED", "IN_PLAY", "PAUSED"].includes(
    match.status,
  );

  const betisTeam = (
    <Team
      name="Real Betis"
      isBetis
      crest={<BetisLogo width={64} height={64} />}
    />
  );
  const opponentTeam = (
    <Team
      name={opponent.name}
      crest={
        <Image src={opponent.crest} alt="" width={64} height={64} unoptimized />
      }
    />
  );

  return (
    <div className="min-h-screen bg-tartan-page">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link
          href={ROUTES.matches[locale]}
          className="font-semibold text-tartan-blue underline"
        >
          ← {t.back}
        </Link>

        <article className="mt-4 rounded-lg bg-white p-5 shadow-sm sm:p-8">
          <h1 className="sr-only">
            {betisHome
              ? `Real Betis – ${opponent.name}`
              : `${opponent.name} – Real Betis`}
          </h1>
          <p className="text-center text-sm font-bold uppercase tracking-wider text-tartan-blue">
            {getCompetitionDisplayName(match.competition.name)}
            {match.matchday && ` · ${t.matchday} ${match.matchday}`}
          </p>
          {status && (
            <p className="mt-2 text-center">
              <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800">
                {status}
              </span>
            </p>
          )}

          <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
            {betisHome ? betisTeam : opponentTeam}
            <p className="max-w-28 text-center font-display text-3xl font-bold sm:max-w-none sm:text-4xl">
              {result ?? (timeConfirmed ? time : "VS")}
            </p>
            {betisHome ? opponentTeam : betisTeam}
          </div>

          <div className="mt-6 space-y-1 text-center text-tartan-muted">
            <p>{when}</p>
            {betisHome && <p>Estadio Benito Villamarín</p>}
            {details.length > 0 && <p>{details.join(" · ")}</p>}
          </div>

          {toBePlayed && (
            <p className="mt-5 border-t border-gray-200 pt-5 text-center">
              {t.watchAt} <strong>{PUB.name}</strong>, {PUB.street}.{" "}
              <a
                href={PUB.maps}
                className="font-semibold text-tartan-blue underline"
              >
                {t.directions}
              </a>
            </p>
          )}

          <div className="mt-6 flex justify-center">
            <ShareMatch match={match} opponent={opponent} />
          </div>
        </article>
      </div>
    </div>
  );
}

function Team({
  name,
  crest,
  isBetis = false,
}: {
  name: string;
  crest: ReactNode;
  isBetis?: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2 text-center">
      {crest}
      <p
        className={`max-w-full break-words text-lg font-bold leading-tight sm:text-2xl ${isBetis ? "text-tartan-green" : ""}`}
      >
        {name}
      </p>
    </div>
  );
}

// Main page component with error boundary and loading
export async function renderMatchDetail(
  { params }: MatchDetailPageProps,
  locale: Locale,
) {
  const { matchId: matchIdString } = await params;
  const matchId = parseMatchId(matchIdString);

  if (matchId === null) {
    notFound();
  }

  return (
    <ErrorBoundary>
      <Suspense
        fallback={
          <div className="min-h-screen bg-tartan-page flex items-center justify-center">
            <LoadingSpinner />
          </div>
        }
      >
        <MatchDetailContent matchId={matchId} locale={locale} />
      </Suspense>
    </ErrorBoundary>
  );
}
