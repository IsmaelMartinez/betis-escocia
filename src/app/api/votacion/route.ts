import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { log } from "@/lib/utils/logger";
import {
  addComment,
  ballotSchema,
  commentInputSchema,
  getResults,
  getStoreConfig,
  hasBallot,
  isVotingClosed,
  saveBallot,
  StoreUnavailableError,
  storeKeys,
  withinRateLimit,
} from "@/lib/votacion/store";

/**
 * Anonymous voting for the redesign. No accounts: each browser gets a random
 * id in an httpOnly cookie, and its ballot is stored under that id, so
 * people can change their vote. Comments are anonymous with an optional
 * name. Writes are rate-limited per client address.
 */

export const dynamic = "force-dynamic";

const COOKIE = "votacion_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const DAY = 60 * 60 * 24;
/** New voters (first ballot from a browser) allowed per connection per day. */
const NEW_VOTERS_PER_DAY = 20;
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const postSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("ballot"), ballot: ballotSchema }),
  z.object({ type: z.literal("comment"), comment: commentInputSchema }),
]);

function voterIdFrom(request: NextRequest): string | null {
  const value = request.cookies.get(COOKIE)?.value;
  return value && UUID_RE.test(value) ? value : null;
}

function clientAddress(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function setVoterCookie(response: NextResponse, voterId: string) {
  response.cookies.set(COOKIE, voterId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}

function error(message: string, status: number) {
  return NextResponse.json({ success: false, error: message }, { status });
}

export async function GET(request: NextRequest) {
  if (!getStoreConfig()) {
    return NextResponse.json({
      success: true,
      configured: false,
      closed: isVotingClosed(),
    });
  }
  // The id is handed out here, on page load, before the page enables any
  // writes. Otherwise a first vote and a first comment sent together could
  // each mint their own id and count the same browser twice.
  const existingId = voterIdFrom(request);
  try {
    const { results, mine } = await getResults(existingId);
    const response = NextResponse.json({
      success: true,
      configured: true,
      closed: isVotingClosed(),
      results,
      mine,
    });
    if (!existingId) setVoterCookie(response, randomUUID());
    return response;
  } catch (e) {
    log.error("votacion GET failed", e);
    return error("No se pueden cargar los votos ahora mismo", 503);
  }
}

export async function POST(request: NextRequest) {
  if (!getStoreConfig()) {
    return error("La votación todavía no está activa", 503);
  }
  if (isVotingClosed()) {
    return error("La votación está cerrada", 403);
  }

  let body: z.infer<typeof postSchema>;
  try {
    body = postSchema.parse(await request.json());
  } catch {
    return error("Datos de voto no válidos", 400);
  }

  const existingId = voterIdFrom(request);
  const voterId = existingId ?? randomUUID();
  const address = clientAddress(request);

  try {
    if (body.type === "ballot") {
      if (!(await withinRateLimit("ballot", address, 40, 60))) {
        return error("Demasiados votos seguidos. Espera un minuto.", 429);
      }
      // Changing your own vote is never limited. A browser voting for the
      // first time counts against a daily cap per connection, so clearing
      // cookies or switching browsers over and over can't stuff the vote.
      // The cap is generous because a whole pub can share one wifi, and each
      // round has its own allowance so a reset doesn't lock anyone out.
      if (
        !(await hasBallot(voterId)) &&
        !(await withinRateLimit(
          `newvoter-r${storeKeys().round}`,
          address,
          NEW_VOTERS_PER_DAY,
          DAY,
        ))
      ) {
        return error(
          "Ya se han registrado muchos votos nuevos desde esta conexión hoy. Si ya votaste, puedes cambiar tu voto desde el mismo navegador.",
          429,
        );
      }
      await saveBallot(voterId, body.ballot);
    } else {
      const { website, ...comment } = body.comment;
      // Bots fill the hidden field; pretend it worked and store nothing.
      if (!website) {
        if (!(await withinRateLimit("comment", address, 5, 300))) {
          return error(
            "Has enviado muchos comentarios seguidos. Espera unos minutos.",
            429,
          );
        }
        await addComment({ id: randomUUID(), at: Date.now(), ...comment });
      }
    }
  } catch (e) {
    if (!(e instanceof StoreUnavailableError)) log.error("votacion POST", e);
    return error("No se ha podido guardar. Inténtalo de nuevo.", 503);
  }

  // The write is committed from here on: report success and keep the
  // cookie even if refreshing the results fails, so a retry never
  // duplicates a comment or creates a second voter.
  let refreshed: Awaited<ReturnType<typeof getResults>> | null = null;
  try {
    refreshed = await getResults(voterId);
  } catch (e) {
    log.error("votacion POST refresh failed", e);
  }
  const response = NextResponse.json({
    success: true,
    configured: true,
    closed: false,
    ...(refreshed && { results: refreshed.results, mine: refreshed.mine }),
  });
  if (!existingId) setVoterCookie(response, voterId);
  return response;
}
