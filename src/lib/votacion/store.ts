import { createHash } from "node:crypto";
import { z } from "zod";
import {
  COMMENT_TARGETS,
  DOMAIN_IDS,
  ITEM_IDS,
  STYLE_IDS,
} from "@/lib/votacion/options";

/**
 * Storage for the /votacion page: anonymous ballots and comments kept in a
 * Redis database reached over the Upstash REST API (what Vercel's
 * "Upstash for Redis" marketplace integration provisions). Plain fetch, no
 * client library.
 *
 * Keys (round 1; later rounds use votacion:r<n>:..., see storeKeys):
 *   votacion:ballots   hash  voterId -> Ballot JSON (one per browser)
 *   votacion:comments  list  newest first; only the newest COMMENTS_SHOWN are
 *                            read, and MAX_COMMENTS is a storage ceiling
 *   votacion:rl:<kind>:<ip hash>  counters for rate limiting
 */

/**
 * Votes are kept per round. Setting VOTACION_RONDA (2, 3, ...) in Vercel
 * starts a fresh vote under new keys; earlier rounds stay in Redis untouched.
 * Round 1 keeps the original key names so the first round's data is the same.
 */
export function storeKeys(env: NodeJS.ProcessEnv = process.env): {
  round: string;
  ballots: string;
  comments: string;
} {
  const raw = (env.VOTACION_RONDA ?? "").trim();
  const round = /^[1-9]\d{0,2}$/.test(raw) ? raw : "1";
  const prefix = round === "1" ? "votacion" : `votacion:r${round}`;
  return {
    round,
    ballots: `${prefix}:ballots`,
    comments: `${prefix}:comments`,
  };
}

/**
 * Storage ceiling for one round's comments, not a display limit. It used to
 * be 300, which let a single connection posting at the rate limit push every
 * genuine comment out of Redis for good within hours. It is now far above
 * what the per-connection daily cap allows anyone to reach, and exists only
 * so the database cannot grow without bound (worst case about 5 MB).
 */
export const MAX_COMMENTS = 5000;
export const COMMENTS_SHOWN = 150;

export const ballotSchema = z.object({
  name: z.string().trim().max(40).optional().default(""),
  style: z.enum(STYLE_IDS).nullable().default(null),
  domain: z.enum(DOMAIN_IDS).nullable().default(null),
  items: z
    .partialRecord(z.enum(ITEM_IDS), z.union([z.literal(1), z.literal(-1)]))
    .default({}),
});
export type Ballot = z.infer<typeof ballotSchema>;

const targetIds = COMMENT_TARGETS.map((t) => t.id) as [string, ...string[]];

export const commentInputSchema = z.object({
  name: z.string().trim().max(40).optional().default(""),
  target: z.enum(targetIds).default("general"),
  text: z.string().trim().min(1).max(1000),
  // Honeypot: real people never see or fill this field.
  website: z.string().optional().default(""),
});
export type CommentInput = z.infer<typeof commentInputSchema>;

export type StoredComment = {
  id: string;
  target: string;
  name: string;
  text: string;
  at: number;
};

export type Results = {
  voters: number;
  /** Names voters chose to give, sorted, each listed once. */
  names: string[];
  /** Voters who gave no name (counted per ballot, not per distinct name). */
  anonymous: number;
  styles: Record<string, number>;
  domains: Record<string, number>;
  items: Record<string, { si: number; no: number }>;
  comments: StoredComment[];
};

type StoreConfig = { url: string; token: string };

/** Reads the REST credentials under either naming the integration uses. */
export function getStoreConfig(
  env: NodeJS.ProcessEnv = process.env,
): StoreConfig | null {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function isVotingClosed(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.VOTACION_CERRADA === "true";
}

export class StoreUnavailableError extends Error {
  constructor(message = "La votación no está disponible ahora mismo") {
    super(message);
    this.name = "StoreUnavailableError";
  }
}

type Command = (string | number)[];

async function pipeline(
  config: StoreConfig,
  commands: Command[],
): Promise<unknown[]> {
  const res = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new StoreUnavailableError();
  }
  const body = (await res.json()) as { result?: unknown; error?: string }[];
  return body.map((entry) => {
    if (entry.error) throw new StoreUnavailableError();
    return entry.result;
  });
}

function requireConfig(): StoreConfig {
  const config = getStoreConfig();
  if (!config) throw new StoreUnavailableError();
  return config;
}

export function emptyResults(): Results {
  return {
    voters: 0,
    styles: Object.fromEntries(STYLE_IDS.map((id) => [id, 0])),
    domains: Object.fromEntries(DOMAIN_IDS.map((id) => [id, 0])),
    items: Object.fromEntries(ITEM_IDS.map((id) => [id, { si: 0, no: 0 }])),
    comments: [],
    names: [],
    anonymous: 0,
  };
}

function parseJson(value: unknown): unknown {
  if (typeof value !== "string") return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

/** Tallies ballots from HGETALL's flat [field, value, ...] reply. */
export function tally(
  flatBallots: unknown,
  rawComments: unknown,
  voterId?: string | null,
): { results: Results; mine: Ballot | null } {
  const results = emptyResults();
  let mine: Ballot | null = null;
  const flat = Array.isArray(flatBallots) ? flatBallots : [];
  const names = new Set<string>();

  for (let i = 0; i + 1 < flat.length; i += 2) {
    const parsed = ballotSchema.safeParse(parseJson(flat[i + 1]));
    if (!parsed.success) continue;
    const ballot = parsed.data;
    if (voterId && flat[i] === voterId) mine = ballot;

    const voted =
      ballot.style !== null ||
      ballot.domain !== null ||
      Object.keys(ballot.items).length > 0;
    if (!voted) continue;
    results.voters += 1;
    if (ballot.name) names.add(ballot.name);
    else results.anonymous += 1;
    if (ballot.style) results.styles[ballot.style] += 1;
    if (ballot.domain) results.domains[ballot.domain] += 1;
    for (const [id, v] of Object.entries(ballot.items)) {
      if (v === 1) results.items[id].si += 1;
      else results.items[id].no += 1;
    }
  }

  results.names = [...names].sort((a, b) => a.localeCompare(b, "es"));

  const list = Array.isArray(rawComments) ? rawComments : [];
  for (const raw of list) {
    const c = parseJson(raw) as Partial<StoredComment> | null;
    if (
      c &&
      typeof c.id === "string" &&
      typeof c.target === "string" &&
      typeof c.text === "string" &&
      typeof c.at === "number"
    ) {
      results.comments.push({
        id: c.id,
        target: c.target,
        name: typeof c.name === "string" ? c.name : "",
        text: c.text,
        at: c.at,
      });
    }
  }

  return { results, mine };
}

export async function getResults(
  voterId?: string | null,
): Promise<{ results: Results; mine: Ballot | null }> {
  const config = requireConfig();
  const [ballots, comments] = await pipeline(config, [
    ["HGETALL", storeKeys().ballots],
    ["LRANGE", storeKeys().comments, 0, COMMENTS_SHOWN - 1],
  ]);
  return tally(ballots, comments, voterId);
}

export async function saveBallot(voterId: string, ballot: Ballot) {
  const config = requireConfig();
  await pipeline(config, [
    ["HSET", storeKeys().ballots, voterId, JSON.stringify(ballot)],
  ]);
}

/** Whether this browser already has a ballot in the current round. */
export async function hasBallot(voterId: string): Promise<boolean> {
  const config = requireConfig();
  const [exists] = await pipeline(config, [
    ["HEXISTS", storeKeys().ballots, voterId],
  ]);
  return exists === 1;
}

export async function addComment(comment: StoredComment) {
  const config = requireConfig();
  await pipeline(config, [
    ["LPUSH", storeKeys().comments, JSON.stringify(comment)],
    ["LTRIM", storeKeys().comments, 0, MAX_COMMENTS - 1],
  ]);
}

/**
 * Removes one comment from the current round by id. Returns whether a
 * comment was removed. LREM needs the stored value itself, so the list is
 * read first; it is small and this runs only on the owner's request.
 */
export async function removeComment(id: string): Promise<boolean> {
  const config = requireConfig();
  const key = storeKeys().comments;
  const [raw] = await pipeline(config, [["LRANGE", key, 0, -1]]);
  const list = Array.isArray(raw) ? raw : [];
  const stored = list.find((entry) => {
    const parsed = parseJson(entry) as Partial<StoredComment> | null;
    return parsed?.id === id;
  });
  if (typeof stored !== "string") return false;
  const [count] = await pipeline(config, [["LREM", key, 1, stored]]);
  return typeof count === "number" && count > 0;
}

/**
 * Fixed-window rate limit per client address. Returns true when the request
 * is within `limit` for the current window.
 */
export async function withinRateLimit(
  kind: string,
  clientAddress: string,
  limit: number,
  windowSeconds: number,
): Promise<boolean> {
  const config = requireConfig();
  const hash = createHash("sha256")
    .update(clientAddress)
    .digest("hex")
    .slice(0, 32);
  const key = `votacion:rl:${kind}:${hash}`;
  const [count] = await pipeline(config, [
    ["INCR", key],
    ["EXPIRE", key, windowSeconds, "NX"],
  ]);
  return typeof count === "number" && count <= limit;
}
