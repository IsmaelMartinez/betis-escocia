import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/matches/route";

// unstable_cache only works inside a running Next.js server.
vi.mock("next/cache", () => ({
  unstable_cache: (fn: (...args: unknown[]) => unknown) => fn,
}));

const fetchMock = vi.fn();
const get = (query: string) =>
  GET(new NextRequest(`http://localhost/api/matches${query}`));
const answer = (matches: unknown[]) => async () => Response.json({ matches });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-01-02T12:00:00Z"));
  vi.stubGlobal("fetch", fetchMock.mockReset());
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("GET /api/matches", () => {
  it("lists upcoming matches first, then results", async () => {
    fetchMock.mockImplementation(async (url: string) =>
      Response.json({
        matches: url.endsWith("season=2026")
          ? [
              { id: 2, status: "TIMED", utcDate: "2027-01-10T20:00:00Z" },
              { id: 1, status: "FINISHED", utcDate: "2026-12-20T20:00:00Z" },
            ]
          : [{ id: 0, status: "FINISHED", utcDate: "2026-05-20T20:00:00Z" }],
      }),
    );

    const response = await get("");
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.matches.map((m: { id: number }) => m.id)).toEqual([2, 1, 0]);
    expect(body.count).toBe(3);
  });

  it.each(["", "?type=upcoming", "?type=recent"])(
    "answers 500, not an empty list, when upstream fails (%s)",
    async (query) => {
      fetchMock.mockImplementation(
        async () => new Response("", { status: 503 }),
      );

      const response = await get(query);

      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({
        success: false,
        error: "Error interno del servidor",
      });
    },
  );

  it("answers 200 with [] when there really are no fixtures", async () => {
    fetchMock.mockImplementation(answer([]));

    const response = await get("?type=upcoming");

    expect(response.status).toBe(200);
    expect((await response.json()).matches).toEqual([]);
  });

  it("rejects an unknown type without calling upstream", async () => {
    const response = await get("?type=friendlies");

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
