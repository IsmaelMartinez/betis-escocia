import { createApiHandler } from "@/lib/api/apiUtils";
import {
  getCachedStandings,
  type StandingsResponse,
} from "@/lib/standings/cachedStandings";

export const dynamic = "force-dynamic";

export const GET = createApiHandler({
  handler: async (): Promise<StandingsResponse> => getCachedStandings(),
});
