import axios from "axios";
import { unstable_cache } from "next/cache";
import {
  FootballDataService,
  getCurrentFootballSeason,
} from "@/services/footballDataService";
import type { Match } from "@/types/match";
import { log } from "@/lib/utils/logger";

/**
 * Cached access to Football-Data.org for the match pages and /api/matches.
 *
 * These used to call the upstream API on every request, so anyone looping
 * over /api/matches or /partidos/<any number> could use up the free tier's
 * ten requests a minute and blank the match widgets for everybody. Now the
 * upstream is asked at most once per window however many visitors arrive,
 * the same way /api/standings already works.
 */

/** How long match lists are reused before asking the upstream API again. */
export const MATCHES_CACHE_SECONDS = 30 * 60;
/** Shorter window for the list behind match pages, so live scores move. */
export const MATCH_LOOKUP_CACHE_SECONDS = 10 * 60;

/** Largest match id accepted; Football-Data ids are well below this. */
const MAX_MATCH_ID = 999_999_999;

class EmptyUpstreamError extends Error {}

const fetchUpcoming = unstable_cache(
  async (): Promise<Match[]> => {
    const service = new FootballDataService(axios.create());
    const matches = (await service.getUpcomingBetisMatchesForCards(50)) || [];
    // The service turns an upstream failure into an empty list. Throwing
    // keeps that out of the cache, so a brief outage is not shown as "no
    // upcoming matches" for the whole window. A genuinely empty fixture
    // list (off-season) just asks upstream again on the next request.
    if (matches.length === 0) throw new EmptyUpstreamError();
    return matches;
  },
  ["betis-upcoming-matches"],
  { revalidate: MATCHES_CACHE_SECONDS, tags: ["betis-matches"] },
);

const fetchRecent = unstable_cache(
  async (): Promise<Match[]> => {
    const service = new FootballDataService(axios.create());
    const matches = (await service.getRecentBetisResultsForCards(50)) || [];
    // Betis always has past results, so an empty list means the upstream
    // call failed. Throwing keeps that failure out of the cache.
    if (matches.length === 0) throw new EmptyUpstreamError();
    return matches;
  },
  ["betis-recent-matches"],
  { revalidate: MATCHES_CACHE_SECONDS, tags: ["betis-matches"] },
);

const fetchKnownMatches = unstable_cache(
  async (): Promise<Match[]> => {
    const service = new FootballDataService(axios.create());
    const current = getCurrentFootballSeason();
    const matches = await service.getBetisMatchesForSeasons(
      [current.toString(), (current - 1).toString(), "2023"],
      200,
    );
    if (matches.length === 0) throw new EmptyUpstreamError();
    return matches;
  },
  ["betis-known-matches"],
  { revalidate: MATCH_LOOKUP_CACHE_SECONDS, tags: ["betis-matches"] },
);

export async function getCachedUpcomingMatches(
  limit: number,
): Promise<Match[]> {
  try {
    return (await fetchUpcoming()).slice(0, limit);
  } catch (error) {
    if (error instanceof EmptyUpstreamError) return [];
    throw error;
  }
}

export async function getCachedRecentMatches(limit: number): Promise<Match[]> {
  try {
    return (await fetchRecent()).slice(0, limit);
  } catch (error) {
    if (error instanceof EmptyUpstreamError) return [];
    throw error;
  }
}

/**
 * Reads a match id from the URL. Only plain digits within a sane range are
 * accepted ("12abc" and "1e9" are not), so nothing odd reaches the lookup.
 */
export function parseMatchId(raw: string): number | null {
  if (!/^[1-9]\d{0,8}$/.test(raw)) return null;
  const id = Number(raw);
  return id <= MAX_MATCH_ID ? id : null;
}

/**
 * Looks a match up among the Betis fixtures the site links to (LaLiga, this
 * season and the two before). An id that is not one of those costs no
 * upstream request at all, so guessing ids cannot drain the API quota.
 */
export async function getCachedMatchById(
  matchId: number,
): Promise<Match | null> {
  try {
    const matches = await fetchKnownMatches();
    return matches.find((match) => match.id === matchId) ?? null;
  } catch (error) {
    if (!(error instanceof EmptyUpstreamError)) {
      log.error("Match lookup failed", error as Error, { matchId });
    }
    return null;
  }
}
