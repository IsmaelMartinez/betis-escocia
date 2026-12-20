import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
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
  removeComment,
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
export const maxDuration = 10;

const COOKIE = "votacion_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const DAY = 60 * 60 * 24;
/** New voters (first ballot from a browser) allowed per connection per day. */
const NEW_VOTERS_PER_DAY = 20;
/** Comments allowed per connection per day, on top of the 5-minute burst limit. */
const COMMENTS_PER_DAY = 20;
/** Shortest owner token accepted; anything shorter leaves deletion disabled. */
const MIN_ADMIN_TOKEN_LENGTH = 24;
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

function originOf(value: string | undefined | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

/**
 * Whether a write comes from this site's own pages.
 *
 *  - "same": a browser told us so (Sec-Fetch-Site, or an Origin that matches
 *    the host it is talking to or the configured site URL).
 *  - "cross": a browser told us another site sent it. Rejected: without this,
 *    any page could cast votes and post comments from its visitors' addresses.
 *  - "unknown": neither header is present. Every current browser sends at
 *    least Origin on a cross-site POST, so this is a non-browser client
 *    (curl, a script, a test). There is no victim's browser to ride on, so
 *    it is allowed, but it is never handed a voter cookie.
 */
function requestSource(request: NextRequest): "same" | "cross" | "unknown" {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite) {
    return fetchSite === "same-origin" || fetchSite === "none"
      ? "same"
      : "cross";
  }
  const origin = request.headers.get("origin");
  if (!origin) return "unknown";
  const sent = originOf(origin);
  if (!sent) return "cross";
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const allowed = [
    host ? new URL(sent).host === host : false,
    sent === originOf(process.env.NEXT_PUBLIC_SITE_URL),
  ];
  return allowed.some(Boolean) ? "same" : "cross";
}

function isJsonRequest(request: NextRequest): boolean {
  const type = request.headers.get("content-type") ?? "";
  return type.split(";")[0].trim().toLowerCase() === "application/json";
}

/** Constant-time comparison that does not leak the expected length. */
function tokensMatch(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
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
  // Only JSON sent by this site's own pages. A form or a "no-cors" fetch on
  // another site cannot set this content type, and a browser labels where
  // the request came from.
  if (!isJsonRequest(request)) {
    return error("Datos de voto no válidos", 415);
  }
  const source = requestSource(request);
  if (source === "cross") {
    return error("Petición no permitida", 403);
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
        // The burst limit alone lets one connection post all day long and
        // bury everyone else's comments, so there is a daily cap too. Like
        // the new-voter cap, each round has its own allowance.
        if (
          !(await withinRateLimit(
            `comment-day-r${storeKeys().round}`,
            address,
            COMMENTS_PER_DAY,
            DAY,
          ))
        ) {
          return error(
            "Ya se han enviado muchos comentarios desde esta conexión hoy. Vuelve mañana.",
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
  // Only a request known to come from this site's own pages gets a cookie.
  // Anything else could be used to swap a visitor's voter id for a new one,
  // which would lock them out of changing their real vote.
  if (!existingId && source === "same") setVoterCookie(response, voterId);
  return response;
}

/**
 * Owner-only removal of one comment, for abuse on the public wall. There is
 * no screen for it: send `DELETE /api/votacion?id=<comment id>` with the
 * header `x-votacion-admin: <VOTACION_ADMIN_TOKEN>`. Without that variable
 * set (to at least 24 characters) the route does not exist.
 */
export async function DELETE(request: NextRequest) {
  const expected = process.env.VOTACION_ADMIN_TOKEN ?? "";
  if (expected.length < MIN_ADMIN_TOKEN_LENGTH || !getStoreConfig()) {
    return error("No encontrado", 404);
  }
  try {
    if (
      !(await withinRateLimit("admin", clientAddress(request), 10, 60 * 60))
    ) {
      return error("Demasiados intentos. Espera un rato.", 429);
    }
    const given = request.headers.get("x-votacion-admin") ?? "";
    if (!tokensMatch(given, expected)) {
      return error("No autorizado", 401);
    }
    const id = request.nextUrl.searchParams.get("id") ?? "";
    if (!UUID_RE.test(id)) {
      return error("Identificador de comentario no válido", 400);
    }
    const removed = await removeComment(id);
    if (!removed) return error("Comentario no encontrado", 404);
    log.info("votacion comment removed by owner", undefined, { id });
    return NextResponse.json({ success: true });
  } catch (e) {
    if (!(e instanceof StoreUnavailableError)) log.error("votacion DELETE", e);
    return error("No se ha podido borrar. Inténtalo de nuevo.", 503);
  }
}
