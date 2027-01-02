import { createApiHandler } from "@/lib/api/apiUtils";
import {
  getCachedAllMatches,
  getCachedRecentMatches,
  getCachedUpcomingMatches,
} from "@/lib/matches/cachedMatches";
import { z } from "zod";

// Request validation schema
const matchesQuerySchema = z.object({
  type: z.enum(["all", "upcoming", "recent"]).default("all"),
});

const matchLists = {
  all: () => getCachedAllMatches(50),
  upcoming: () => getCachedUpcomingMatches(10),
  recent: () => getCachedRecentMatches(10),
};

// An upstream failure throws, and the handler answers 500. An empty fixture
// list is a normal 200.
export const GET = createApiHandler({
  schema: matchesQuerySchema,
  handler: async ({ type }) => {
    const matches = await matchLists[type]();
    return {
      success: true,
      matches,
      count: matches.length,
      timestamp: new Date().toISOString(),
    };
  },
});

// The route reads the query string, so it is always dynamic; the upstream
// calls themselves are cached in @/lib/matches/cachedMatches.
export const dynamic = "force-dynamic";
export const maxDuration = 10;
