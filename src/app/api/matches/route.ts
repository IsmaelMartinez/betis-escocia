import { createApiHandler } from "@/lib/api/apiUtils";
import {
  getCachedRecentMatches,
  getCachedUpcomingMatches,
} from "@/lib/matches/cachedMatches";
import type { Match, MatchCardProps } from "@/types/match";
import { z } from "zod";
import { log } from "@/lib/utils/logger";

// Request validation schema
const matchesQuerySchema = z.object({
  type: z
    .enum(["all", "upcoming", "recent", "conference", "friendlies"])
    .default("all"),
  live: z
    .string()
    .default("false")
    .transform((val) => val === "true"),
});

type MatchesResponse = {
  success: boolean;
  matches: (Match | MatchCardProps)[];
  count: number;
  timestamp: string;
  source: "live-api" | "local-data";
};

async function getMatches(
  params: z.infer<typeof matchesQuerySchema>,
): Promise<MatchesResponse> {
  const { type, live: useLive } = params;
  let matches: (Match | MatchCardProps)[] = [];

  if (useLive) {
    // Use live Football-Data.org API
    try {
      // Both lists come from a shared cache, so a burst of requests costs
      // the upstream API at most one refresh per cache window.
      switch (type) {
        case "upcoming":
          matches = await getCachedUpcomingMatches(10);
          break;
        case "recent":
          matches = await getCachedRecentMatches(10);
          break;
        case "all": {
          const upcoming = await getCachedUpcomingMatches(50);
          const recent = await getCachedRecentMatches(50);
          matches = [...upcoming, ...recent];
          break;
        }
        default:
          matches = [];
          break;
      }

      log.info("Successfully fetched live match data", undefined, {
        type,
        matchCount: matches.length,
        source: "football-data-api",
      });
    } catch (apiError) {
      log.warn("Live API error, falling back to empty results", undefined, {
        error: apiError instanceof Error ? apiError.message : String(apiError),
        type,
      });
      matches = [];
    }
  } else {
    matches = [];
  }

  return {
    success: true,
    matches,
    count: matches.length,
    timestamp: new Date().toISOString(),
    source: useLive ? "live-api" : "local-data",
  };
}

export const GET = createApiHandler({
  schema: matchesQuerySchema,
  handler: async (validatedData) => {
    return await getMatches(validatedData);
  },
});

// The route reads the query string, so it is always dynamic; the upstream
// calls themselves are cached in @/lib/matches/cachedMatches.
export const dynamic = "force-dynamic";
export const maxDuration = 10;
