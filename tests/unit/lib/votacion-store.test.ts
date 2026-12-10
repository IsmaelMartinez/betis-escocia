// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  addComment,
  COMMENTS_SHOWN,
  MAX_COMMENTS,
  removeComment,
  ballotSchema,
  commentInputSchema,
  emptyResults,
  getResults,
  getStoreConfig,
  hasBallot,
  isVotingClosed,
  saveBallot,
  StoreUnavailableError,
  storeKeys,
  tally,
  withinRateLimit,
} from "@/lib/votacion/store";

const ballot = (b: Record<string, unknown>) =>
  JSON.stringify({ name: "", style: null, domain: null, items: {}, ...b });

describe("getStoreConfig", () => {
  it("reads the Vercel KV variable names", () => {
    expect(
      getStoreConfig({
        KV_REST_API_URL: "https://x.upstash.io/",
        KV_REST_API_TOKEN: "t",
      } as NodeJS.ProcessEnv),
    ).toEqual({ url: "https://x.upstash.io", token: "t" });
  });

  it("falls back to the Upstash variable names", () => {
    expect(
      getStoreConfig({
        UPSTASH_REDIS_REST_URL: "https://y.upstash.io",
        UPSTASH_REDIS_REST_TOKEN: "u",
      } as NodeJS.ProcessEnv),
    ).toEqual({ url: "https://y.upstash.io", token: "u" });
  });

  it("returns null when credentials are missing", () => {
    expect(getStoreConfig({} as NodeJS.ProcessEnv)).toBeNull();
    expect(
      getStoreConfig({ KV_REST_API_URL: "https://x" } as NodeJS.ProcessEnv),
    ).toBeNull();
  });
});

describe("storeKeys", () => {
  const env = (v?: string) =>
    (v === undefined ? {} : { VOTACION_RONDA: v }) as NodeJS.ProcessEnv;

  it("keeps the original key names for round 1", () => {
    expect(storeKeys(env())).toEqual({
      round: "1",
      ballots: "votacion:ballots",
      comments: "votacion:comments",
    });
    expect(storeKeys(env("1")).ballots).toBe("votacion:ballots");
  });

  it("starts a fresh round under new keys", () => {
    expect(storeKeys(env("2"))).toEqual({
      round: "2",
      ballots: "votacion:r2:ballots",
      comments: "votacion:r2:comments",
    });
    expect(storeKeys(env(" 12 ")).ballots).toBe("votacion:r12:ballots");
  });

  it("falls back to round 1 on a bad value", () => {
    for (const v of ["", "0", "abc", "-1", "1000", "2:evil"]) {
      expect(storeKeys(env(v)).round).toBe("1");
    }
  });
});

describe("isVotingClosed", () => {
  it("is only closed when VOTACION_CERRADA is 'true'", () => {
    expect(
      isVotingClosed({ VOTACION_CERRADA: "true" } as NodeJS.ProcessEnv),
    ).toBe(true);
    expect(isVotingClosed({ VOTACION_CERRADA: "1" } as NodeJS.ProcessEnv)).toBe(
      false,
    );
    expect(isVotingClosed({} as NodeJS.ProcessEnv)).toBe(false);
  });
});

describe("schemas", () => {
  it("accepts a partial ballot and fills defaults", () => {
    expect(ballotSchema.parse({ items: { menu4: 1 } })).toEqual({
      name: "",
      style: null,
      domain: null,
      items: { menu4: 1 },
    });
  });

  it("rejects unknown options and vote values", () => {
    expect(ballotSchema.safeParse({ style: "bufanda" }).success).toBe(false);
    expect(ballotSchema.safeParse({ domain: "example.com" }).success).toBe(
      false,
    );
    expect(ballotSchema.safeParse({ items: { menu4: 2 } }).success).toBe(false);
    expect(ballotSchema.safeParse({ items: { nope: 1 } }).success).toBe(false);
    expect(ballotSchema.safeParse({ name: "x".repeat(41) }).success).toBe(
      false,
    );
  });

  it("validates comments", () => {
    expect(commentInputSchema.parse({ text: "  hola  " })).toEqual({
      name: "",
      target: "general",
      text: "hola",
      website: "",
    });
    expect(commentInputSchema.safeParse({ text: "   " }).success).toBe(false);
    expect(
      commentInputSchema.safeParse({ text: "x", target: "estilo:bufanda" })
        .success,
    ).toBe(false);
    expect(
      commentInputSchema.safeParse({
        text: "x",
        target: "dominio:beticosenescocia.scot",
      }).success,
    ).toBe(true);
  });
});

describe("tally", () => {
  it("counts styles, domains and items and finds the viewer's ballot", () => {
    const flat = [
      "a",
      ballot({
        style: "partido",
        domain: "beticosenescocia.com",
        items: { menu4: 1 },
      }),
      "b",
      ballot({ style: "partido", items: { menu4: -1, ingles: 1 } }),
      "c",
      ballot({ name: "Ana" }), // nothing chosen: not a voter
      "d",
      "{not json",
      "e",
      ballot({ style: "bufanda" }), // retired option: ignored
    ];
    const comments = [
      JSON.stringify({
        id: "1",
        target: "general",
        name: "Ana",
        text: "Bien",
        at: 2,
      }),
      JSON.stringify({ id: "2", target: "general", text: "Sin nombre", at: 1 }),
      JSON.stringify({ id: "3" }),
      42,
    ];
    const { results, mine } = tally(flat, comments, "b");

    expect(results.voters).toBe(2);
    expect(results.styles.partido).toBe(2);
    expect(results.styles.limpio).toBe(0);
    expect(results.domains["beticosenescocia.com"]).toBe(1);
    expect(results.items.menu4).toEqual({ si: 1, no: 1 });
    expect(results.items.ingles).toEqual({ si: 1, no: 0 });
    expect(results.comments).toEqual([
      { id: "1", target: "general", name: "Ana", text: "Bien", at: 2 },
      { id: "2", target: "general", name: "", text: "Sin nombre", at: 1 },
    ]);
    expect(mine?.style).toBe("partido");
  });

  it("lists the names voters gave, sorted, once each", () => {
    const flat = [
      "a",
      ballot({ name: "Íñigo", style: "partido" }),
      "b",
      ballot({ name: "ana", domain: "rbetisescocia.com" }),
      "c",
      ballot({ name: "Íñigo", items: { menu4: 1 } }),
      "d",
      ballot({ style: "limpio" }), // no name
      "e",
      ballot({ name: "Solo mirando" }), // named but chose nothing: not a voter
    ];
    const { results } = tally(flat, []);
    expect(results.voters).toBe(4);
    expect(results.names).toEqual(["ana", "Íñigo"]);
    // Two voters share "Íñigo"; only ballot d has no name.
    expect(results.anonymous).toBe(1);
  });

  it("handles empty or malformed replies", () => {
    expect(tally(null, null)).toEqual({ results: emptyResults(), mine: null });
  });
});

describe("store calls", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("KV_REST_API_URL", "https://kv.example");
    vi.stubEnv("KV_REST_API_TOKEN", "secret");
    fetchMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  const reply = (body: unknown, ok = true) =>
    Promise.resolve({ ok, json: () => Promise.resolve(body) });

  it("reads ballots and comments in one pipeline", async () => {
    fetchMock.mockReturnValue(
      reply([{ result: ["v1", ballot({ style: "album" })] }, { result: [] }]),
    );
    const { results, mine } = await getResults("v1");

    expect(results.styles.album).toBe(1);
    expect(mine?.style).toBe("album");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://kv.example/pipeline");
    expect(init.headers.Authorization).toBe("Bearer secret");
    expect(JSON.parse(init.body)).toEqual([
      ["HGETALL", "votacion:ballots"],
      ["LRANGE", "votacion:comments", 0, 149],
    ]);
  });

  it("saves a ballot under the voter id", async () => {
    fetchMock.mockReturnValue(reply([{ result: 1 }]));
    const b = ballotSchema.parse({ style: "limpio" });
    await saveBallot("v1", b);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual([
      ["HSET", "votacion:ballots", "v1", JSON.stringify(b)],
    ]);
  });

  it("adds a comment under a storage ceiling far above what is shown", async () => {
    fetchMock.mockReturnValue(reply([{ result: 1 }, { result: "OK" }]));
    const c = { id: "x", target: "general", name: "", text: "hola", at: 1 };
    await addComment(c);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual([
      ["LPUSH", "votacion:comments", JSON.stringify(c)],
      ["LTRIM", "votacion:comments", 0, 4999],
    ]);
    // New comments must not be able to push genuine ones out of storage:
    // the ceiling has to stay well clear of the page size.
    expect(MAX_COMMENTS).toBeGreaterThanOrEqual(COMMENTS_SHOWN * 20);
  });

  it("removes one comment by id", async () => {
    const keep = JSON.stringify({
      id: "a",
      target: "general",
      text: "sí",
      at: 1,
    });
    const drop = JSON.stringify({
      id: "b",
      target: "general",
      text: "no",
      at: 2,
    });
    fetchMock
      .mockReturnValueOnce(reply([{ result: [keep, "not json", drop] }]))
      .mockReturnValueOnce(reply([{ result: 1 }]));
    expect(await removeComment("b")).toBe(true);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual([
      ["LRANGE", "votacion:comments", 0, -1],
    ]);
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual([
      ["LREM", "votacion:comments", 1, drop],
    ]);
  });

  it("reports an unknown comment id without deleting anything", async () => {
    fetchMock.mockReturnValueOnce(reply([{ result: [] }]));
    expect(await removeComment("missing")).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("uses the current round's keys", async () => {
    vi.stubEnv("VOTACION_RONDA", "2");
    fetchMock.mockReturnValue(reply([{ result: [] }, { result: [] }]));
    await getResults();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual([
      ["HGETALL", "votacion:r2:ballots"],
      ["LRANGE", "votacion:r2:comments", 0, 149],
    ]);
  });

  it("checks whether a browser already voted this round", async () => {
    fetchMock.mockReturnValueOnce(reply([{ result: 1 }]));
    expect(await hasBallot("v1")).toBe(true);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual([
      ["HEXISTS", "votacion:ballots", "v1"],
    ]);
    fetchMock.mockReturnValueOnce(reply([{ result: 0 }]));
    expect(await hasBallot("v2")).toBe(false);
  });

  it("rate-limits per hashed address", async () => {
    fetchMock.mockReturnValueOnce(reply([{ result: 3 }, { result: 0 }]));
    expect(await withinRateLimit("ballot", "1.2.3.4", 3, 60)).toBe(true);
    const [[incr, key], expire] = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(incr).toBe("INCR");
    expect(key).toMatch(/^votacion:rl:ballot:[0-9a-f]{32}$/);
    expect(key).not.toContain("1.2.3.4");
    expect(expire).toEqual(["EXPIRE", key, 60, "NX"]);

    fetchMock.mockReturnValueOnce(reply([{ result: 4 }, { result: 0 }]));
    expect(await withinRateLimit("ballot", "1.2.3.4", 3, 60)).toBe(false);
  });

  it("throws StoreUnavailableError on HTTP or command errors", async () => {
    fetchMock.mockReturnValueOnce(reply({}, false));
    await expect(getResults()).rejects.toBeInstanceOf(StoreUnavailableError);
    fetchMock.mockReturnValueOnce(
      reply([{ error: "WRONGTYPE" }, { result: [] }]),
    );
    await expect(getResults()).rejects.toBeInstanceOf(StoreUnavailableError);
  });

  it("throws StoreUnavailableError when not configured", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    await expect(getResults()).rejects.toBeInstanceOf(StoreUnavailableError);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
