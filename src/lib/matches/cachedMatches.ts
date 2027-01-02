import { cache } from "react";
import { unstable_cache } from "next/cache";
import {
  FootballDataError,
  fetchBetisMatches,
  getCurrentFootballSeason,
} from "@/services/footballDataService";
import type { Match } from "@/types/match";
import { log } from "@/lib/utils/logger";

/**
 * Cached access to Football-Data.org for the match pages and /api/matches.
 *
 * Each season is cached on its own and shared by the lists and the match
 * pages, so upstream is not asked again within a window however many
 * visitors arrive. (Next keeps one copy for the API route and one for the
 * pages, as the cache key includes the compiled function.) A failed request
 * throws and is not cached, so a list is never stored with a season missing.
 */

/** Short enough for the scores on match pages to move. */
const SEASON_CACHE_SECONDS = 10 * 60;

const fetchSeason = unstable_cache(
  async (season: number, mayBeRefused: boolean): Promise<Match[]> => {
    try {
      return await fetchBetisMatches(season);
    } catch (error) {
      // The free tier answers 403 for seasons it does not include. For a
      // past season that is permanent, so it counts as "no matches" rather
      // than taking the whole list down.
      if (
        mayBeRefused &&
        error instanceof FootballDataError &&
        error.status === 403
      ) {
        log.warn("Season not included in the Football-Data plan", { season });
        return [];
      }
      // Logged here because callers may not see it: a lookup can succeed
      // from the other season, and Next refreshes the cache in the background.
      log.error("Season request failed", error, { season });
      throw error;
    }
  },
  ["betis-season-matches"],
  { revalidate: SEASON_CACHE_SECONDS, tags: ["betis-matches"] },
);

const currentSeasonMatches = () =>
  fetchSeason(getCurrentFootballSeason(), false);
const previousSeasonMatches = () =>
  fetchSeason(getCurrentFootballSeason() - 1, true);

const kickoff = (match: Match) => Date.parse(match.utcDate);

function upcoming(matches: Match[], limit: number): Match[] {
  const now = Date.now();
  return matches
    .filter(
      (match) =>
        // A match being played is neither in the future nor finished, so
        // without this it would be in no list until it ends.
        match.status === "IN_PLAY" ||
        match.status === "PAUSED" ||
        kickoff(match) > now,
    )
    .sort((a, b) => kickoff(a) - kickoff(b))
    .slice(0, limit);
}

function recent(matches: Match[], limit: number): Match[] {
  const now = Date.now();
  return matches
    .filter((match) => match.status === "FINISHED" && kickoff(match) < now)
    .sort((a, b) => kickoff(b) - kickoff(a))
    .slice(0, limit);
}

const bothSeasons = () =>
  Promise.all([currentSeasonMatches(), previousSeasonMatches()]);

export async function getCachedUpcomingMatches(
  limit: number,
): Promise<Match[]> {
  return upcoming(await currentSeasonMatches(), limit);
}

export async function getCachedRecentMatches(limit: number): Promise<Match[]> {
  return recent((await bothSeasons()).flat(), limit);
}

/** Upcoming then recent, reading each season once. */
export async function getCachedAllMatches(limit: number): Promise<Match[]> {
  const [current, previous] = await bothSeasons();
  return [
    ...upcoming(current, limit),
    ...recent([...current, ...previous], limit),
  ];
}

/**
 * Reads a match id from the URL. Only plain digits within a sane range are
 * accepted ("12abc" and "1e9" are not), so nothing odd reaches the lookup.
 */
export function parseMatchId(raw: string): number | null {
  return /^[1-9]\d{0,8}$/.test(raw) ? Number(raw) : null;
}

/**
 * Looks a match up among the fixtures the lists link to (LaLiga, this season
 * and the previous one), so guessing ids costs no request per id.
 *
 * Returns null only when both seasons were read and neither has the id;
 * throws when it cannot tell. `cache` shares the lookup between a page and
 * its metadata.
 */
export const getCachedMatchById = cache(
  async (matchId: number): Promise<Match | null> => {
    const seasons = await Promise.allSettled([
      currentSeasonMatches(),
      previousSeasonMatches(),
    ]);
    for (const season of seasons) {
      if (season.status !== "fulfilled") continue;
      const match = season.value.find(({ id }) => id === matchId);
      if (match) return match;
    }
    const failed = seasons.find((season) => season.status === "rejected");
    if (failed) throw failed.reason;
    return null;
  },
);
