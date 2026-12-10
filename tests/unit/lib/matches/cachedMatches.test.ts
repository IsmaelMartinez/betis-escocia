// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";

const service = vi.hoisted(() => ({
  getBetisMatchesForSeasons: vi.fn(),
  getUpcomingBetisMatchesForCards: vi.fn(),
  getRecentBetisResultsForCards: vi.fn(),
  getMatchById: vi.fn(),
}));

vi.mock("@/services/footballDataService", () => ({
  FootballDataService: class {
    getBetisMatchesForSeasons = service.getBetisMatchesForSeasons;
    getUpcomingBetisMatchesForCards = service.getUpcomingBetisMatchesForCards;
    getRecentBetisResultsForCards = service.getRecentBetisResultsForCards;
    getMatchById = service.getMatchById;
  },
  getCurrentFootballSeason: () => 2026,
}));

// A tiny stand-in for Next's cache: one stored result per key, and a thrown
// error is never stored, which is the behaviour the module relies on.
const cacheStore = vi.hoisted(() => new Map<string, unknown>());
vi.mock("next/cache", () => ({
  unstable_cache: (fn: () => Promise<unknown>, keys: string[]) => async () => {
    const key = keys.join("|");
    if (!cacheStore.has(key)) cacheStore.set(key, await fn());
    return cacheStore.get(key);
  },
}));

vi.mock("axios", () => ({ default: { create: vi.fn(() => ({})) } }));
vi.mock("@/lib/utils/logger", () => ({
  log: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
}));

import {
  getCachedMatchById,
  getCachedRecentMatches,
  getCachedUpcomingMatches,
  parseMatchId,
} from "@/lib/matches/cachedMatches";

const fixtures = [{ id: 101 }, { id: 202 }, { id: 303 }];

describe("cachedMatches", () => {
  beforeEach(() => {
    cacheStore.clear();
    vi.clearAllMocks();
    service.getBetisMatchesForSeasons.mockResolvedValue(fixtures);
    service.getUpcomingBetisMatchesForCards.mockResolvedValue(fixtures);
    service.getRecentBetisResultsForCards.mockResolvedValue(fixtures);
  });

  describe("parseMatchId", () => {
    it("accepts plain positive integers", () => {
      expect(parseMatchId("1")).toBe(1);
      expect(parseMatchId("544321")).toBe(544321);
      expect(parseMatchId("999999999")).toBe(999999999);
    });

    it("rejects anything else", () => {
      for (const raw of [
        "",
        "0",
        "-5",
        "012",
        "12abc",
        "1e9",
        "1.5",
        " 12",
        "1234567890",
        "../1",
      ]) {
        expect(parseMatchId(raw)).toBeNull();
      }
    });
  });

  describe("getCachedMatchById", () => {
    it("finds a known fixture", async () => {
      expect(await getCachedMatchById(202)).toEqual({ id: 202 });
      expect(service.getBetisMatchesForSeasons).toHaveBeenCalledWith(
        ["2026", "2025", "2023"],
        200,
      );
    });

    it("answers any number of lookups from one upstream fetch", async () => {
      for (const id of [101, 202, 303, 404, 505, 606]) {
        await getCachedMatchById(id);
      }
      expect(service.getBetisMatchesForSeasons).toHaveBeenCalledTimes(1);
    });

    it("never asks the upstream API about an unknown id", async () => {
      expect(await getCachedMatchById(987654)).toBeNull();
      expect(service.getMatchById).not.toHaveBeenCalled();
    });

    it("does not cache an empty upstream answer", async () => {
      service.getBetisMatchesForSeasons.mockResolvedValueOnce([]);
      expect(await getCachedMatchById(101)).toBeNull();
      expect(await getCachedMatchById(101)).toEqual({ id: 101 });
      expect(service.getBetisMatchesForSeasons).toHaveBeenCalledTimes(2);
    });

    it("returns null when the upstream API fails", async () => {
      service.getBetisMatchesForSeasons.mockRejectedValueOnce(
        new Error("down"),
      );
      expect(await getCachedMatchById(101)).toBeNull();
    });
  });

  describe("match lists", () => {
    it("serves repeated requests from one upstream fetch each", async () => {
      for (let i = 0; i < 5; i += 1) {
        await getCachedUpcomingMatches(10);
        await getCachedRecentMatches(10);
      }
      expect(service.getUpcomingBetisMatchesForCards).toHaveBeenCalledTimes(1);
      expect(service.getRecentBetisResultsForCards).toHaveBeenCalledTimes(1);
    });

    it("applies the caller's limit to the cached list", async () => {
      expect(await getCachedUpcomingMatches(2)).toHaveLength(2);
      expect(await getCachedRecentMatches(1)).toHaveLength(1);
    });

    it("does not cache an empty list of past results", async () => {
      service.getRecentBetisResultsForCards.mockResolvedValueOnce([]);
      expect(await getCachedRecentMatches(10)).toEqual([]);
      expect(await getCachedRecentMatches(10)).toHaveLength(3);
    });
  });
});
