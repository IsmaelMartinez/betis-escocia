# AI Coding Agent Instructions — Peña Bética Escocesa

## Project Overview

Real Betis supporters club website in Edinburgh, mobile-first, serving match viewing parties at Polwarth Tavern. Built on Next.js 16 with TypeScript. The site is a public static page: no authentication and no admin surface. Match and standings data come directly from football-data.org and are cached with `unstable_cache` (standings 1 h, matches 30 min). The one exception is `/votacion`, an unlisted page where the peña votes anonymously on the redesign; its ballots and comments live in Upstash Redis.

**For comprehensive project details, architecture decisions, and implementation guides, see [AGENTS.md](../AGENTS.md).**

## Workflow Routing

- **Development**: `.github/instructions/development.instructions.md`
- **Testing**: `.github/instructions/testing.instructions.md`
- **Debugging**: `.github/instructions/debugging.instructions.md`
- **Deployment**: `.github/instructions/deployment.instructions.md`
- **Maintenance**: `.github/instructions/maintenance.instructions.md`

## Structured Feature Development Workflow

- `.github/instructions/create-prd.instructions.md` — generate PRDs with guided clarifying questions
- `.github/instructions/generate-tasks.instructions.md` — create detailed task lists from PRDs
- `.github/instructions/process-tasks-list.instructions.md` — implement tasks systematically with completion tracking and git integration

## Critical file locations

- `src/app/` — App Router pages and API routes (`/api/matches`, `/api/standings`, `/api/votacion`)
- `src/services/footballDataService.ts` — axios-rate-limited football-data.org client
- `src/lib/api/apiUtils.ts` — `createApiHandler` (Zod validation + response shaping)
- `src/lib/matches/cachedMatches.ts` — cached match lists and match lookup
- `src/lib/votacion/` — voting options and the Upstash Redis store
- `src/lib/constants/team.ts` — `REAL_BETIS_TEAM_ID = 90`
- `src/data/` — static TypeScript constants (`leyendas`, `efemerides`)
- `next.config.js` — CSP, security headers, image patterns, package import optimisation

## Testing infrastructure

- `tests/setup.ts` — Vitest configuration and DOM testing setup
- `vitest.config.ts` — Vitest test runner configuration with v8 coverage provider
- `e2e/*.spec.ts` — Playwright E2E tests, all targeting public routes
- `playwright.config.ts` — E2E test configuration (no auth setup required)

## Data flow

`/api/matches` and `/api/standings` return football-data.org data as JSON. Upstream calls are cached with `unstable_cache`: `/api/standings` and `/clasificacion` through `src/lib/standings/cachedStandings.ts` (1 h, tag `"la-liga-standings"`), `/api/matches` through `src/lib/matches/cachedMatches.ts` (30 min, tag `"betis-matches"`). Client components (`AllMatches`, `UpcomingMatchesWidget`, `ClassificationWidget`, `BetisPositionWidget`) fetch from these routes. `/partidos/[matchId]` uses the cached lookup in `cachedMatches.ts`; `/clasificacion` calls `FootballDataService` on every request. `/api/votacion` reads and writes the redesign vote in Upstash Redis; see AGENTS.md for its rules.

## Additional resources

- **[AGENTS.md](../AGENTS.md)** — primary project reference with architecture and patterns
- **ADRs** — `docs/adr/` for the surviving architecture decisions

## Quick Reference

- **Public pages**: `/`, `/partidos`, `/partidos/[matchId]`, `/clasificacion`, `/nosotros`, `/unete`, `/jugadores-historicos`, `/joaquin`
- **Voting pages** (unlisted, `noindex`): `/votacion`, `/votacion/resultados`, `/votacion/estilos/[estilo]`
- **API endpoints**: `/api/matches`, `/api/standings`, `/api/votacion`
- **API wrapper**: `src/lib/api/apiUtils.ts` (`createApiHandler`)
- **External data source**: football-data.org via `src/services/footballDataService.ts`
