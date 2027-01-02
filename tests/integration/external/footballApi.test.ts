import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  fetchBetisMatches,
  fetchLaLigaStandings,
  getCurrentFootballSeason,
} from "@/services/footballDataService";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubEnv("FOOTBALL_DATA_API_KEY", "test-key");
  vi.stubGlobal("fetch", fetchMock.mockReset());
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Football-Data.org requests", () => {
  it("asks for Betis LaLiga matches with the token and a timeout", async () => {
    fetchMock.mockResolvedValue(Response.json({ matches: [{ id: 1 }] }));

    await expect(fetchBetisMatches(2026)).resolves.toEqual([{ id: 1 }]);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://api.football-data.org/v4/teams/90/matches?competitions=PD&season=2026",
    );
    expect(init.headers["X-Auth-Token"]).toBe("test-key");
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it("throws on a non-2xx answer without naming the key", async () => {
    fetchMock.mockResolvedValue(new Response("", { status: 429 }));

    const error = await fetchBetisMatches(2026).catch((e: Error) => e);

    expect(error).toMatchObject({ status: 429 });
    expect(String(error)).not.toContain("test-key");
  });

  it("throws when a 200 answer has no match list", async () => {
    fetchMock.mockResolvedValue(Response.json({ message: "?" }));

    await expect(fetchBetisMatches(2026)).rejects.toThrow("no match list");
  });

  it("returns the first standings table, or an empty one", async () => {
    const table = [{ position: 1 }];
    fetchMock.mockResolvedValueOnce(Response.json({ standings: [{ table }] }));
    fetchMock.mockResolvedValueOnce(Response.json({ standings: [] }));

    await expect(fetchLaLigaStandings(2026)).resolves.toEqual({ table });
    await expect(fetchLaLigaStandings(2026)).resolves.toEqual({ table: [] });
  });
});

describe("getCurrentFootballSeason", () => {
  it.each([
    ["2027-01-02", 2026],
    ["2027-07-31", 2026],
    ["2027-08-01", 2027],
  ])("on %s is %i", (date, season) => {
    expect(getCurrentFootballSeason(new Date(`${date}T12:00:00`))).toBe(season);
  });
});
