import type { Match } from "@/types/match";
import { REAL_BETIS_TEAM_ID } from "@/lib/constants/team";

/**
 * Requests to Football-Data.org. Every failure throws: callers decide what a
 * visitor sees, and nothing failed is ever cached as data.
 */
const BASE_URL =
  process.env.FOOTBALL_DATA_API_URL || "https://api.football-data.org/v4";
/** Below the 10 s the API routes are allowed to run. */
const TIMEOUT_MS = 8000;

export class FootballDataError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super(`Football-Data.org answered ${status} for ${path}`);
    this.name = "FootballDataError";
  }
}

/**
 * The season's start year, which is what the API expects: 2026 for 2026-27.
 * January to July belong to the season that started the year before.
 */
export function getCurrentFootballSeason(now = new Date()): number {
  return now.getMonth() < 7 ? now.getFullYear() - 1 : now.getFullYear();
}

export interface StandingEntry {
  position: number;
  team: {
    id: number;
    name: string;
    shortName: string;
    tla: string;
    crest: string;
  };
  playedGames: number;
  form: string;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "X-Auth-Token": process.env.FOOTBALL_DATA_API_KEY ?? "",
      "User-Agent": "Betis-Escocia-App/1.0",
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new FootballDataError(response.status, path);
  return (await response.json()) as T;
}

/** Betis's LaLiga fixtures for one season. */
export async function fetchBetisMatches(season: number): Promise<Match[]> {
  const path = `/teams/${REAL_BETIS_TEAM_ID}/matches?competitions=PD&season=${season}`;
  const { matches } = await request<{ matches?: Match[] }>(path);
  if (!Array.isArray(matches)) {
    throw new Error(`Football-Data.org sent no match list for ${path}`);
  }
  return matches;
}

export async function fetchLaLigaStandings(
  season: number,
): Promise<{ table: StandingEntry[] }> {
  const { standings } = await request<{
    standings?: { table: StandingEntry[] }[];
  }>(`/competitions/PD/standings?season=${season}`);
  // The first table is the regular season one.
  return standings?.[0] ?? { table: [] };
}
