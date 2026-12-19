import axios from "axios";
import { unstable_cache } from "next/cache";
import {
  FootballDataService,
  StandingEntry,
} from "@/services/footballDataService";
import { log } from "@/lib/utils/logger";

/**
 * Cached access to the La Liga table for /clasificacion and /api/standings.
 *
 * The page used to call Football-Data.org on every request, so a crawler
 * or anyone reloading it could use up the free tier's ten requests a minute
 * and blank the match widgets too. Both callers now share one cached copy.
 */

/** How long the table is reused before asking the upstream API again. */
export const STANDINGS_CACHE_SECONDS = 60 * 60;

export type StandingsResponse = {
  standings: { table: StandingEntry[] };
  lastUpdated: string;
};

/**
 * The current table. Throws when the upstream call fails, which also keeps
 * the failure out of the cache.
 */
export const getCachedStandings = unstable_cache(
  async (): Promise<StandingsResponse> => {
    const service = new FootballDataService(axios.create());
    const standings = await service.getLaLigaStandings();

    if (!standings) {
      throw new Error("No se pudieron obtener las clasificaciones");
    }

    log.info("Fetched fresh LaLiga standings", undefined, {
      teamCount: standings.table?.length || 0,
    });

    return {
      standings,
      lastUpdated: new Date().toISOString(),
    };
  },
  ["la-liga-standings"],
  { revalidate: STANDINGS_CACHE_SECONDS, tags: ["la-liga-standings"] },
);
