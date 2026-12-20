---
description: Guidelines and patterns for debugging and problem-solving.
globs:
  - "**/*.ts"
  - "**/*.tsx"
  - "**/*.js"
  - "**/*.jsx"
alwaysApply: false
---

# Debugging Workflow Instructions

## Description

Guidelines for debugging the Peña Bética Escocesa site. The site is a public static page with two football-data.org-backed API routes, so most classical web-app failure modes (auth, RLS) do not apply. The exception is the anonymous vote at `/votacion`, which stores data in Upstash Redis.

## Relevant files

- `src/app/error.tsx` — Next.js page-level error boundary
- `src/app/global-error.tsx` — Next.js global error boundary
- `src/components/ErrorBoundary.tsx` — reusable React error boundary
- `src/services/footballDataService.ts` — axios-rate-limited client; most data-related errors surface here
- `docs/adr/` — Architecture Decision Records for surviving systems

## Guidelines

### Common pitfalls

- **Always use latest stable versions** — research current library versions before implementation.
- **Verify library version compatibility** — Tailwind/PostCSS and Next.js major versions can have breaking peer changes.

### Error resolution patterns

#### football-data.org API errors

- **403 / 401**: `FOOTBALL_DATA_API_KEY` missing or invalid. Verify the value in `.env.local` (local dev) or the Vercel project's Environment Variables panel (prod).
- **429**: rate-limited. `FootballDataService` wraps axios with `axios-rate-limit` at 10 requests per minute, but the limit is per instance. If you see this, several instances are probably sharing the same key, or something is calling the service without going through the cache.
- **Empty match list**: the season parameter expects the _start_ year of the season (e.g. `2025` for the 2025-2026 season). See `getCurrentFootballSeason()` in `footballDataService.ts`.
- **Stale data after deploy**: both caches use `unstable_cache`. Match lists are cached for 30 min and the match-page lookup for 10 min (tag `"betis-matches"`, in `src/lib/matches/cachedMatches.ts`); standings are cached for 24 h (tag `"la-liga-standings"`). Wait for the window, or call `revalidateTag(...)` with the tag from server code.
- **Match page shows "not found"**: `/partidos/[matchId]` only resolves ids that are in the cached list of Betis La Liga fixtures (current season, the previous one and 2023).

#### `/votacion` errors

- **Voting disabled, proposals still shown**: the Redis credentials (`KV_REST_API_URL`, `KV_REST_API_TOKEN`) are missing.
- **403 on a vote or comment**: voting is closed (`VOTACION_CERRADA=true`), or the browser reported the request as cross-site.
- **429**: the per-address rate limit or the daily cap was reached. See `src/app/api/votacion/route.ts`.
- **Votes seem to have disappeared**: check `VOTACION_RONDA`. Each round has its own Redis keys.

### Troubleshooting sections in existing documentation

- Consult relevant ADRs in `docs/adr/` for the architectural decisions that might be biting you.
- `docs/api/football-data-api-implementation.md` documents quirks of the football-data.org integration.
