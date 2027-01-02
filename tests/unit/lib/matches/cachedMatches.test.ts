import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  getCachedMatchById,
  getCachedRecentMatches,
  getCachedUpcomingMatches,
  parseMatchId,
} from "@/lib/matches/cachedMatches";

// Like unstable_cache: results are kept per arguments, failures are not.
const store = vi.hoisted(() => new Map<string, unknown>());
vi.mock("next/cache", () => ({
  unstable_cache:
    (fn: (...args: unknown[]) => Promise<unknown>) =>
    async (...args: unknown[]) => {
      const key = JSON.stringify(args);
      if (!store.has(key)) store.set(key, await fn(...args));
      return store.get(key);
    },
}));

const match = (id: number, utcDate: string, status = "FINISHED") => ({
  id,
  utcDate,
  status,
});
const CURRENT = [
  match(1, "2026-12-20T20:00:00Z"),
  match(2, "2027-01-10T20:00:00Z", "TIMED"),
  match(3, "2027-01-02T11:00:00Z", "IN_PLAY"),
];
const PREVIOUS = [match(9, "2026-05-20T20:00:00Z")];

/** Upstream answers per season: a list of matches, or an HTTP status. */
let seasons: Record<string, unknown[] | number>;
const fetchMock = vi.fn(async (url: string) => {
  const answer = seasons[new URL(url).searchParams.get("season")!];
  return typeof answer === "number"
    ? new Response("", { status: answer })
    : Response.json({ matches: answer });
});
const ids = (matches: { id: number }[]) => matches.map((m) => m.id);

beforeEach(() => {
  store.clear();
  fetchMock.mockClear();
  seasons = { "2026": CURRENT, "2025": PREVIOUS };
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-01-02T12:00:00Z"));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("cached matches", () => {
  it("serves lists and match pages from one request per season", async () => {
    expect(ids(await getCachedUpcomingMatches(10))).toEqual([3, 2]);
    expect(ids(await getCachedRecentMatches(10))).toEqual([1, 9]);
    expect((await getCachedMatchById(9))?.id).toBe(9);
    expect(await getCachedMatchById(12345)).toBeNull();

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not keep a list that is missing a season", async () => {
    seasons["2026"] = 500;
    await expect(getCachedRecentMatches(10)).rejects.toThrow("500");

    seasons["2026"] = CURRENT;
    expect(ids(await getCachedRecentMatches(10))).toEqual([1, 9]);
  });

  it("carries on without a past season the plan refuses", async () => {
    seasons["2025"] = 403;

    expect(ids(await getCachedRecentMatches(10))).toEqual([1]);
    expect(await getCachedMatchById(9)).toBeNull();
    // The refusal is cached too.
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("treats a 403 for the current season as a failure", async () => {
    seasons["2026"] = 403;

    await expect(getCachedUpcomingMatches(10)).rejects.toThrow("403");
  });

  it("only calls a match unknown when both seasons were read", async () => {
    seasons["2025"] = 500;

    expect((await getCachedMatchById(1))?.id).toBe(1);
    // The page works, but the failed season must not go unnoticed.
    expect(console.error).toHaveBeenCalledWith(
      "Season request failed",
      expect.any(Error),
      { season: 2025 },
    );
    await expect(getCachedMatchById(9)).rejects.toThrow("500");
  });
});

describe("parseMatchId", () => {
  it("accepts plain positive integers only", () => {
    expect(parseMatchId("501")).toBe(501);
    for (const raw of ["0", "-1", "12abc", "1e9", "1234567890", ""]) {
      expect(parseMatchId(raw)).toBeNull();
    }
  });
});
