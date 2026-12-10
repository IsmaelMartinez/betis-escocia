// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const store = vi.hoisted(() => ({
  getResults: vi.fn(),
  saveBallot: vi.fn(),
  addComment: vi.fn(),
  withinRateLimit: vi.fn(),
  hasBallot: vi.fn(),
  removeComment: vi.fn(),
}));

vi.mock("@/lib/votacion/store", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/votacion/store")>();
  return { ...actual, ...store };
});

import { DELETE, GET, POST } from "@/app/api/votacion/route";
import { emptyResults, StoreUnavailableError } from "@/lib/votacion/store";

const VOTER = "0b5e3a2c-1f4d-4c8e-9a7b-2d6f8e1c3b5a";

const COMMENT_ID = "7c9e6679-7425-40de-944b-e07fc1f90ae7";
const ADMIN_TOKEN = "an-owner-token-of-enough-length";

/**
 * Builds a request the way the site's own page sends it: JSON, with the
 * browser's same-origin Origin header. Pass `extra` to override or remove
 * (null) individual headers.
 */
function req(
  method: string,
  body?: unknown,
  cookie?: string,
  extra: Record<string, string | null> = {},
) {
  const headers = new Headers({
    "x-forwarded-for": "9.9.9.9, 10.0.0.1",
    host: "localhost",
  });
  if (cookie) headers.set("cookie", cookie);
  if (body !== undefined) {
    headers.set("content-type", "application/json");
    headers.set("origin", "http://localhost");
  }
  for (const [name, value] of Object.entries(extra)) {
    if (value === null) headers.delete(name);
    else headers.set(name, value);
  }
  return new NextRequest("http://localhost/api/votacion", {
    method,
    headers,
    body:
      body === undefined
        ? undefined
        : typeof body === "string"
          ? body
          : JSON.stringify(body),
  });
}

describe("/api/votacion", () => {
  beforeEach(() => {
    vi.stubEnv("KV_REST_API_URL", "https://kv.example");
    vi.stubEnv("KV_REST_API_TOKEN", "secret");
    vi.stubEnv("VOTACION_CERRADA", "");
    store.getResults.mockResolvedValue({ results: emptyResults(), mine: null });
    store.saveBallot.mockResolvedValue(undefined);
    store.addComment.mockResolvedValue(undefined);
    store.withinRateLimit.mockResolvedValue(true);
    store.hasBallot.mockResolvedValue(false);
    store.removeComment.mockResolvedValue(true);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  describe("GET", () => {
    it("reports an unconfigured store without failing", async () => {
      vi.stubEnv("KV_REST_API_URL", "");
      const res = await GET(req("GET"));
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({
        success: true,
        configured: false,
        closed: false,
      });
      expect(store.getResults).not.toHaveBeenCalled();
    });

    it("returns results and the voter's own ballot from the cookie", async () => {
      const res = await GET(req("GET", undefined, `votacion_id=${VOTER}`));
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(body.configured).toBe(true);
      expect(body.results.voters).toBe(0);
      expect(store.getResults).toHaveBeenCalledWith(VOTER);
    });

    it("hands out a voter id on first load so later writes share it", async () => {
      const res = await GET(req("GET"));
      const cookie = res.cookies.get("votacion_id");
      expect(cookie?.value).toMatch(/^[0-9a-f-]{36}$/);
      expect(cookie?.httpOnly).toBe(true);
    });

    it("keeps an existing voter id", async () => {
      const res = await GET(req("GET", undefined, `votacion_id=${VOTER}`));
      expect(res.cookies.get("votacion_id")).toBeUndefined();
    });

    it("does not hand out an id when the store is not configured", async () => {
      vi.stubEnv("KV_REST_API_URL", "");
      const res = await GET(req("GET"));
      expect(res.cookies.get("votacion_id")).toBeUndefined();
    });

    it("ignores a malformed cookie", async () => {
      await GET(req("GET", undefined, "votacion_id=not-a-uuid"));
      expect(store.getResults).toHaveBeenCalledWith(null);
    });

    it("returns 503 when the store fails", async () => {
      store.getResults.mockRejectedValueOnce(new Error("down"));
      const res = await GET(req("GET"));
      expect(res.status).toBe(503);
    });
  });

  describe("POST", () => {
    it("returns 503 when the store is not configured", async () => {
      vi.stubEnv("KV_REST_API_URL", "");
      const res = await POST(req("POST", { type: "ballot", ballot: {} }));
      expect(res.status).toBe(503);
    });

    it("returns 403 when voting is closed", async () => {
      vi.stubEnv("VOTACION_CERRADA", "true");
      const res = await POST(req("POST", { type: "ballot", ballot: {} }));
      expect(res.status).toBe(403);
      expect(store.saveBallot).not.toHaveBeenCalled();
    });

    it("rejects invalid input", async () => {
      const res = await POST(
        req("POST", { type: "ballot", ballot: { style: "bufanda" } }),
      );
      expect(res.status).toBe(400);
    });

    it("saves a first ballot under a new id and sets the cookie", async () => {
      const res = await POST(
        req("POST", {
          type: "ballot",
          ballot: { style: "partido", name: "Ana" },
        }),
      );
      expect(res.status).toBe(200);
      const [voterId, saved] = store.saveBallot.mock.calls[0];
      expect(voterId).toMatch(/^[0-9a-f-]{36}$/);
      expect(saved).toEqual({
        name: "Ana",
        style: "partido",
        domain: null,
        items: {},
      });
      const cookie = res.cookies.get("votacion_id");
      expect(cookie?.value).toBe(voterId);
      expect(cookie?.httpOnly).toBe(true);
      expect(store.withinRateLimit).toHaveBeenCalledWith(
        "ballot",
        "9.9.9.9",
        40,
        60,
      );
    });

    it("reuses the existing id and does not reset the cookie", async () => {
      const res = await POST(
        req(
          "POST",
          { type: "ballot", ballot: { domain: "beticosenescocia.scot" } },
          `votacion_id=${VOTER}`,
        ),
      );
      expect(store.saveBallot.mock.calls[0][0]).toBe(VOTER);
      expect(res.cookies.get("votacion_id")).toBeUndefined();
    });

    it("caps first-time voters per connection per day", async () => {
      store.withinRateLimit
        .mockResolvedValueOnce(true) // per-minute limit
        .mockResolvedValueOnce(false); // daily new-voter cap
      const res = await POST(
        req("POST", { type: "ballot", ballot: { style: "tartan" } }),
      );
      expect(res.status).toBe(429);
      expect((await res.json()).error).toMatch(
        /votos nuevos desde esta conexión/,
      );
      expect(store.withinRateLimit).toHaveBeenLastCalledWith(
        "newvoter-r1",
        "9.9.9.9",
        20,
        86400,
      );
      expect(store.saveBallot).not.toHaveBeenCalled();
    });

    it("gives each round its own new-voter allowance", async () => {
      vi.stubEnv("VOTACION_RONDA", "2");
      await POST(req("POST", { type: "ballot", ballot: { style: "tartan" } }));
      expect(store.withinRateLimit).toHaveBeenLastCalledWith(
        "newvoter-r2",
        "9.9.9.9",
        20,
        86400,
      );
    });

    it("never caps a browser changing its own vote", async () => {
      store.hasBallot.mockResolvedValueOnce(true);
      const res = await POST(
        req(
          "POST",
          { type: "ballot", ballot: { style: "limpio" } },
          `votacion_id=${VOTER}`,
        ),
      );
      expect(res.status).toBe(200);
      expect(store.withinRateLimit).toHaveBeenCalledTimes(1);
      expect(store.withinRateLimit).not.toHaveBeenCalledWith(
        "newvoter-r1",
        expect.anything(),
        expect.anything(),
        expect.anything(),
      );
      expect(store.saveBallot).toHaveBeenCalledWith(
        VOTER,
        expect.objectContaining({ style: "limpio" }),
      );
    });

    it("returns 429 when rate-limited", async () => {
      store.withinRateLimit.mockResolvedValueOnce(false);
      const res = await POST(req("POST", { type: "ballot", ballot: {} }));
      expect(res.status).toBe(429);
      expect(store.saveBallot).not.toHaveBeenCalled();
    });

    it("stores a comment", async () => {
      const res = await POST(
        req("POST", {
          type: "comment",
          comment: { text: "¡Viva el Betis!", target: "estilo:renovada" },
        }),
      );
      expect(res.status).toBe(200);
      expect(store.addComment).toHaveBeenCalledWith(
        expect.objectContaining({
          text: "¡Viva el Betis!",
          target: "estilo:renovada",
          name: "",
        }),
      );
      expect(store.addComment.mock.calls[0][0]).not.toHaveProperty("website");
    });

    it("silently drops comments that fill the honeypot", async () => {
      const res = await POST(
        req("POST", {
          type: "comment",
          comment: { text: "spam", website: "http://spam" },
        }),
      );
      expect(res.status).toBe(200);
      expect(store.addComment).not.toHaveBeenCalled();
    });

    it("rate-limits comments separately", async () => {
      store.withinRateLimit.mockResolvedValueOnce(false);
      const res = await POST(
        req("POST", { type: "comment", comment: { text: "otra vez" } }),
      );
      expect(res.status).toBe(429);
      expect(store.withinRateLimit).toHaveBeenCalledWith(
        "comment",
        "9.9.9.9",
        5,
        300,
      );
    });

    it("caps comments per connection per day", async () => {
      store.withinRateLimit
        .mockResolvedValueOnce(true) // 5-minute burst limit
        .mockResolvedValueOnce(false); // daily cap
      const res = await POST(
        req("POST", { type: "comment", comment: { text: "uno más" } }),
      );
      expect(res.status).toBe(429);
      expect((await res.json()).error).toMatch(
        /comentarios desde esta conexión/,
      );
      expect(store.withinRateLimit).toHaveBeenLastCalledWith(
        "comment-day-r1",
        "9.9.9.9",
        20,
        86400,
      );
      expect(store.addComment).not.toHaveBeenCalled();
    });

    it("gives each round its own daily comment allowance", async () => {
      vi.stubEnv("VOTACION_RONDA", "3");
      await POST(req("POST", { type: "comment", comment: { text: "hola" } }));
      expect(store.withinRateLimit).toHaveBeenLastCalledWith(
        "comment-day-r3",
        "9.9.9.9",
        20,
        86400,
      );
    });

    describe("cross-site protection", () => {
      const ballot = { type: "ballot", ballot: { style: "tartan" } };

      it("rejects a POST from another site's Origin", async () => {
        const res = await POST(
          req("POST", ballot, undefined, { origin: "https://evil.example" }),
        );
        expect(res.status).toBe(403);
        expect(store.saveBallot).not.toHaveBeenCalled();
        expect(store.withinRateLimit).not.toHaveBeenCalled();
        expect(res.cookies.get("votacion_id")).toBeUndefined();
      });

      it("rejects a POST the browser labels cross-site, whatever the Origin", async () => {
        for (const site of ["cross-site", "same-site"]) {
          const res = await POST(
            req("POST", ballot, undefined, { "sec-fetch-site": site }),
          );
          expect(res.status).toBe(403);
        }
        expect(store.saveBallot).not.toHaveBeenCalled();
      });

      it("rejects an unparseable or null Origin", async () => {
        const res = await POST(
          req("POST", ballot, undefined, { origin: "null" }),
        );
        expect(res.status).toBe(403);
      });

      it("rejects bodies that are not sent as JSON", async () => {
        // What a cross-site form or a no-cors fetch can send.
        for (const type of [
          "text/plain",
          "application/x-www-form-urlencoded",
          null,
        ]) {
          const res = await POST(
            req("POST", JSON.stringify(ballot), undefined, {
              "content-type": type,
            }),
          );
          expect(res.status).toBe(415);
        }
        expect(store.saveBallot).not.toHaveBeenCalled();
        expect(store.addComment).not.toHaveBeenCalled();
      });

      it("accepts JSON with a charset parameter", async () => {
        const res = await POST(
          req("POST", ballot, undefined, {
            "content-type": "application/json; charset=utf-8",
          }),
        );
        expect(res.status).toBe(200);
      });

      it("accepts a same-origin request identified by Sec-Fetch-Site", async () => {
        const res = await POST(
          req("POST", ballot, undefined, {
            origin: null,
            "sec-fetch-site": "same-origin",
          }),
        );
        expect(res.status).toBe(200);
        expect(res.cookies.get("votacion_id")?.value).toMatch(
          /^[0-9a-f-]{36}$/,
        );
      });

      it("accepts the configured site URL as an Origin", async () => {
        vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://betis.example/");
        const res = await POST(
          req("POST", ballot, undefined, { origin: "https://betis.example" }),
        );
        expect(res.status).toBe(200);
      });

      it("lets a non-browser client write but never gives it a cookie", async () => {
        const res = await POST(
          req("POST", ballot, undefined, { origin: null }),
        );
        expect(res.status).toBe(200);
        expect(store.saveBallot).toHaveBeenCalledTimes(1);
        expect(res.cookies.get("votacion_id")).toBeUndefined();
      });
    });

    it("reports success and sets the cookie when only the refresh fails", async () => {
      store.getResults.mockRejectedValueOnce(new Error("refresh down"));
      const res = await POST(
        req("POST", { type: "comment", comment: { text: "guardado" } }),
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body).toEqual({ success: true, configured: true, closed: false });
      expect(store.addComment).toHaveBeenCalledTimes(1);
      expect(res.cookies.get("votacion_id")?.value).toMatch(/^[0-9a-f-]{36}$/);
    });

    it("returns 503 when saving fails", async () => {
      store.saveBallot.mockRejectedValueOnce(new StoreUnavailableError());
      const res = await POST(req("POST", { type: "ballot", ballot: {} }));
      expect(res.status).toBe(503);
      store.saveBallot.mockRejectedValueOnce(new Error("boom"));
      const res2 = await POST(req("POST", { type: "ballot", ballot: {} }));
      expect(res2.status).toBe(503);
    });
  });

  describe("DELETE", () => {
    function del(id: string | null, token?: string) {
      const headers = new Headers({ "x-forwarded-for": "9.9.9.9" });
      if (token !== undefined) headers.set("x-votacion-admin", token);
      const query = id === null ? "" : `?id=${id}`;
      return new NextRequest(`http://localhost/api/votacion${query}`, {
        method: "DELETE",
        headers,
      });
    }

    it("does not exist while no owner token is configured", async () => {
      const res = await DELETE(del(COMMENT_ID, ""));
      expect(res.status).toBe(404);
      expect(store.removeComment).not.toHaveBeenCalled();
      expect(store.withinRateLimit).not.toHaveBeenCalled();
    });

    it("stays disabled when the configured token is too short", async () => {
      vi.stubEnv("VOTACION_ADMIN_TOKEN", "short");
      const res = await DELETE(del(COMMENT_ID, "short"));
      expect(res.status).toBe(404);
      expect(store.removeComment).not.toHaveBeenCalled();
    });

    it("rejects a missing or wrong token", async () => {
      vi.stubEnv("VOTACION_ADMIN_TOKEN", ADMIN_TOKEN);
      expect((await DELETE(del(COMMENT_ID))).status).toBe(401);
      expect((await DELETE(del(COMMENT_ID, `${ADMIN_TOKEN}x`))).status).toBe(
        401,
      );
      expect(store.removeComment).not.toHaveBeenCalled();
    });

    it("limits attempts per connection", async () => {
      vi.stubEnv("VOTACION_ADMIN_TOKEN", ADMIN_TOKEN);
      store.withinRateLimit.mockResolvedValueOnce(false);
      const res = await DELETE(del(COMMENT_ID, ADMIN_TOKEN));
      expect(res.status).toBe(429);
      expect(store.withinRateLimit).toHaveBeenCalledWith(
        "admin",
        "9.9.9.9",
        10,
        3600,
      );
      expect(store.removeComment).not.toHaveBeenCalled();
    });

    it("removes the comment for the owner", async () => {
      vi.stubEnv("VOTACION_ADMIN_TOKEN", ADMIN_TOKEN);
      const res = await DELETE(del(COMMENT_ID, ADMIN_TOKEN));
      expect(res.status).toBe(200);
      expect(store.removeComment).toHaveBeenCalledWith(COMMENT_ID);
    });

    it("rejects a malformed id and reports an unknown one", async () => {
      vi.stubEnv("VOTACION_ADMIN_TOKEN", ADMIN_TOKEN);
      expect((await DELETE(del("not-a-uuid", ADMIN_TOKEN))).status).toBe(400);
      store.removeComment.mockResolvedValueOnce(false);
      expect((await DELETE(del(COMMENT_ID, ADMIN_TOKEN))).status).toBe(404);
    });
  });
});
