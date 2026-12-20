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
 * The current table. Throws when the upstream call fails or returns no
 * rows: the service reports a failure as an empty table, and throwing keeps
 * that out of the cache, so a brief outage does not blank the page for an
 * hour.
 */
export const getCachedStandings = unstable_cache(
  async (): Promise<StandingsResponse> => {
    const service = new FootballDataService(axios.create());
    const standings = await service.getLaLigaStandings();

    if (!standings?.table?.length) {
      throw new Error("No se pudieron obtener las clasificaciones");
    }

    log.info("Fetched fresh LaLiga standings", undefined, {
      teamCount: standings.table.length,
    });

    return {
      standings,
      lastUpdated: new Date().toISOString(),
    };
  },
  ["la-liga-standings"],
  { revalidate: STANDINGS_CACHE_SECONDS, tags: ["la-liga-standings"] },
);
