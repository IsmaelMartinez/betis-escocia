# Developer Guide

This guide covers what you need to develop on the Peña Bética Escocesa site.

## Quick Start

```bash
git clone git@github.com:IsmaelMartinez/betis-escocia.git
cd betis-escocia
npm install
cp .env.local.example .env.local   # fill in FOOTBALL_DATA_API_KEY
npm run dev
```

The dev server runs on http://localhost:3000 with Turbopack. Match and standings data are fetched from football-data.org on demand. Without a valid `FOOTBALL_DATA_API_KEY` the `/partidos` and `/clasificacion` pages show error states, but the rest of the site renders.

## Required Tools

- Node.js 22.13+ or 24+ (see `engines` in `package.json`)
- npm (no other package manager is configured)
- A Vercel account is only needed if you want to deploy a preview

## Environment Variables

Only `FOOTBALL_DATA_API_KEY` is required. Get a free key at https://www.football-data.org/.

Optional:

| Variable                               | Purpose                                                                                                            |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                 | Used by `sitemap.ts`, `metadataBase` and the same-origin check in `/api/votacion`. Defaults to the production URL. |
| `GOOGLE_SITE_VERIFICATION`             | Google Search Console verification tag.                                                                            |
| `FOOTBALL_DATA_API_URL`                | Overrides the football-data.org base URL (rare).                                                                   |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis REST credentials for `/votacion`. `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work. |
| `VOTACION_CERRADA`                     | Set to `true` to close voting. Results stay visible.                                                               |
| `VOTACION_RONDA`                       | Voting round, default 1. Raising it starts a fresh vote and keeps earlier rounds in Redis.                         |
| `VOTACION_ADMIN_TOKEN`                 | Enables the owner-only `DELETE /api/votacion` for removing one comment. Must be at least 24 characters.            |

Without the Redis credentials `/votacion` still renders the proposals, but voting is disabled.

`.env.local.example` also lists `API_RATE_LIMIT_PER_MINUTE`, `API_CACHE_TTL_HOURS` and `API_CACHE_TTL_LIVE_HOURS`. They are read by `src/lib/utils/config.ts`, which nothing in the app imports, so they have no effect today. The rate limit (10 requests per minute) and the cache windows are constants in the code.

Pre-commit hooks (ESLint, Prettier, type-check) run through Lefthook. They are installed by the `prepare` script on `npm install`.

## Architecture

- **Next.js 16 App Router** with React 19 and TypeScript.
- **Static pages**: `/`, `/nosotros`, `/unete`, `/jugadores-historicos`, `/joaquin` and `/partidos`. The match widgets on these pages are client components that fetch from `/api/matches` and `/api/standings`.
- **Dynamic pages**: `/clasificacion` calls `FootballDataService` on every request. `/partidos/[matchId]` looks the match up through `src/lib/matches/cachedMatches.ts`.
- **API routes**: `/api/matches` and `/api/standings` use the `createApiHandler` wrapper. Upstream calls are cached with `unstable_cache`: standings for 24 h in the route itself, match lists for 30 min and the match-page lookup for 10 min in `src/lib/matches/cachedMatches.ts`.
- **Static content** lives in `src/data/` as TypeScript constants (`leyendas`, `efemerides`).
- **Voting**: `/votacion`, `/votacion/resultados`, `/votacion/estilos/[estilo]` and `/api/votacion` are the only part of the site that stores data. Ballots and comments go to Upstash Redis over its REST API (`src/lib/votacion/store.ts`). `AGENTS.md` describes the rules in detail.
- **No authentication and no admin surface.**

## Code Patterns

### Adding a new API route

```typescript
// src/app/api/example/route.ts
import { createApiHandler } from "@/lib/api/apiUtils";
import { z } from "zod";

const querySchema = z.object({
  limit: z.coerce.number().min(1).max(50).default(10),
});

export const GET = createApiHandler({
  schema: querySchema,
  handler: async ({ limit }) => {
    const items = await fetchSomething(limit);
    return { success: true, items };
  },
});
```

The wrapper validates the query string (or the JSON body for non-GET requests) with the Zod schema and returns HTTP 400 with Spanish messages when validation fails. If the handler returns an object with a `success` field, it is passed through as is. Otherwise the result is wrapped as `{ success: true, data }`. Any error thrown by the handler is logged and returned as a generic HTTP 500, so internal error text never reaches the browser.

### Adding a new page

Create `src/app/<route>/page.tsx`. If the page depends on external data, wrap the fetch in `unstable_cache` and choose a `revalidate` window. Public pages should be static where possible. Use `force-dynamic` only when the page must be rendered per request.

### Adding a new component

Create the component under `src/components/`. Build mobile-first and use the Betis brand tokens (see `docs/design-system.md` and `AGENTS.md`). Cover behaviour with a unit test in `tests/unit/components/`.

## Common Tasks

### Re-pull dependencies cleanly

If `node_modules` gets into a bad state (for example after reverting a major version bump):

```bash
git checkout main -- package.json package-lock.json
rm -rf node_modules
npm install
```

Avoid `--legacy-peer-deps`. Use the `overrides` field in `package.json` for real peer-dependency conflicts.

### Verify before a PR

```bash
npm run lint
npm run type-check
npm test
npm run build
```

Lefthook runs ESLint, Prettier and the type-check on commit. The tests and the build only run in CI unless you run them yourself.

## References

- `AGENTS.md`: orientation for AI coding agents, including the `/votacion` rules
- `docs/testing-guide.md`: how the test suites are structured
- `docs/deployment-guide.md`: Vercel, CI and caching
- `docs/design-system.md`: colour, typography, accessibility
- `docs/adr/`: architecture decision records
