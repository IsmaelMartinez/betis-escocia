import { describe, it, expect, vi, beforeEach } from "vitest";

const cacheCalls = vi.hoisted(
  () => [] as { keys: string[]; options: Record<string, unknown> }[],
);
vi.mock("next/cache", () => ({
  unstable_cache: (
    fn: (...args: unknown[]) => unknown,
    keys: string[],
    options: Record<string, unknown>,
  ) => {
    cacheCalls.push({ keys, options });
    return fn;
  },
}));

const getLaLigaStandings = vi.hoisted(() => vi.fn());
vi.mock("@/services/footballDataService", () => ({
  FootballDataService: class {
    getLaLigaStandings = getLaLigaStandings;
  },
}));

vi.mock("@/lib/utils/logger", () => ({
  log: { info: vi.fn(), error: vi.fn(), warn: vi.fn() },
}));

import {
  getCachedStandings,
  STANDINGS_CACHE_SECONDS,
} from "@/lib/standings/cachedStandings";

describe("getCachedStandings", () => {
  beforeEach(() => {
    getLaLigaStandings.mockReset();
  });

  it("is cached for an hour under one shared key", () => {
    expect(STANDINGS_CACHE_SECONDS).toBe(3600);
    expect(cacheCalls).toEqual([
      {
        keys: ["la-liga-standings"],
        options: { revalidate: 3600, tags: ["la-liga-standings"] },
      },
    ]);
  });

  it("returns the table with the time it was fetched", async () => {
    const table = [{ position: 1, team: { id: 90, name: "Real Betis" } }];
    getLaLigaStandings.mockResolvedValue({ table });

    const result = await getCachedStandings();

    expect(result.standings).toEqual({ table });
    expect(Number.isNaN(Date.parse(result.lastUpdated))).toBe(false);
  });

  it.each([
    [
      "an empty table, which is how the service reports a failure",
      { table: [] },
    ],
    ["nothing", null],
  ])(
    "throws when the upstream returns %s, so it is not cached",
    async (_label, response) => {
      getLaLigaStandings.mockResolvedValue(response);

      await expect(getCachedStandings()).rejects.toThrow(
        "No se pudieron obtener las clasificaciones",
      );
    },
  );
});
