# AGENTS.md

This file provides guidance to AI coding agents working in this repository. Claude Code reads it natively (v2.1.277+), so there is deliberately no CLAUDE.md: when one exists, Claude Code reads it and ignores this file.

## Project Overview

Real Betis supporters club website in Edinburgh, mobile-first, serving match viewing parties at Polwarth Tavern. Built on Next.js 16 with TypeScript. The site is a public static page: no authentication and no admin surface. Match and standings data come directly from football-data.org via `unstable_cache`. The one exception is `/votacion`, an unlisted page where the peña votes anonymously on the redesign; its ballots and comments live in Upstash Redis (see below).

## Essential Commands

### Development

```bash
npm run dev              # Start dev server with Turbopack
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Run ESLint
npm run type-check       # TypeScript type checking
npm run format           # Format with Prettier (CI runs npm run format:check)
```

### Testing

```bash
npm test                 # Run Vitest unit & integration tests
npm run test:watch       # Vitest watch mode
npm run test:coverage    # Vitest coverage report with v8 provider
npm run test:e2e         # Playwright E2E tests (headless)
npm run test:e2e:headed  # Playwright E2E tests (headed)
```

### Pre-commit Hooks (Lefthook)

Pre-commit hooks run before each commit: ESLint, Prettier, TypeScript. They install via the `prepare` script. Skip with `LEFTHOOK=0 git commit -m "..."` if absolutely necessary.

### Branch Protection & Deployment

- `main` requires PRs; never push directly.
- Vercel's GitHub integration auto-deploys on merge to main.
- Dependabot groups minor/patch updates; `next`, `react`, `react-dom` are excluded from grouping for isolated review.

## Architecture Overview

### Core Technology Stack

- **Frontend**: Next.js 16 App Router, React 19, TypeScript
- **Styling**: Tailwind CSS 4 with custom Betis branding
- **External data**: football-data.org for matches and La Liga standings, cached with `unstable_cache`: standings for 1 h in `src/lib/standings/cachedStandings.ts` (shared by `/api/standings` and `/clasificacion`), match lists for 30 min and the match-page lookup for 10 min in `src/lib/matches/cachedMatches.ts`
- **Testing**: Vitest 5 + Playwright

### Key Directories

```
src/
├── app/                 # Next.js App Router (pages & three API routes)
├── components/          # Reusable React components
├── data/                # Static content (leyendas, efemérides)
├── lib/                 # Utilities, constants, the API handler wrapper
├── services/            # FootballDataService (axios-rate-limited client)
└── types/               # TypeScript type definitions

tests/
├── unit/                # Vitest unit tests
├── integration/         # Vitest integration tests (API routes)
└── setup.ts             # Global Vitest setup

e2e/                     # Playwright E2E tests (all public-route)
```

### Routes

- Public pages: `/` (next match first), `/partidos`, `/partidos/[matchId]`, `/clasificacion`, `/la-pena` (who we are + how to join), `/historia` (the peña's story, Betis legends and a short Joaquín section), `/visita` (guide for visiting béticos) and `/en` (short English page). The four menu sections are Partidos, Clasificación, La Peña and Historia (`NAV_ITEMS` in `src/lib/constants/pena.ts`, which also holds the address, socials and join steps).
- Old addresses redirect permanently (`redirects()` in `next.config.js`): `/nosotros` → `/la-pena`, `/unete` → `/la-pena#unete`, `/jugadores-historicos` → `/historia#leyendas`, `/joaquin` → `/historia#joaquin`.
- API: `/api/matches` and `/api/standings`. Both set `dynamic = "force-dynamic"` and cache the upstream calls with `unstable_cache`: `/api/standings` through `src/lib/standings/cachedStandings.ts` (1 h, tag `la-liga-standings`), `/api/matches` through `src/lib/matches/cachedMatches.ts` (30 min, tag `betis-matches`). `/partidos/[matchId]` uses the same module (10 min), and only looks ids up among known Betis fixtures, never requesting `/matches/{id}`, so guessing ids costs no per-id upstream request. The `/clasificacion` page reads the same cached standings as `/api/standings`.
- Voting: `/votacion` (unlisted, `noindex`, not in the menu or sitemap), `/votacion/resultados` (live results of the current round, server-rendered on every visit, `noindex`) and `/api/votacion` (GET results, POST a ballot or comment, and an owner-only DELETE of one comment that exists only when `VOTACION_ADMIN_TOKEN` is set). Options live in `src/lib/votacion/options.ts`; never rename an option id once voting has started, because ballots store ids. Storage is Upstash Redis over its REST API with plain `fetch` (`src/lib/votacion/store.ts`). Each browser gets a random id in an httpOnly `votacion_id` cookie, so voting again from the same browser changes that browser's vote instead of adding one. Writes are rate-limited per hashed IP, a connection can add at most 20 new voters per day per round (changing a vote is never limited), and comments have a honeypot field. Votes are kept per round: `VOTACION_RONDA` (default 1) picks the Redis keys, so raising it starts a clean vote and leaves earlier rounds stored. Without Redis credentials the page still renders the proposals read-only. Full-page previews of each style live at `/votacion/estilos/[estilo]` (static, sample data, `noindex`); `SiteChrome` hides the site header and footer on `/votacion` and those paths: each preview shows its own, and the voting page re-themes itself (`src/components/votacion/theme.module.css`) to whichever style a visitor taps or votes for. Screenshots are in `docs/redesign/`.
- `/sitemap.xml` is generated by `src/app/sitemap.ts`

## Design System (CRITICAL FOR AI AGENTS)

### Tartán bético (current look, December 2026)

The peña voted for the "Tartán bético" design in `/votacion`. Build new UI with it:

- Colours: `tartan-blue` (#0065bd, saltire blue: header, section heads), `tartan-green` (#007f40, Betis green darkened for 4.5:1 text contrast: primary buttons, active nav, Betis row; the `.bg-tartan` pattern keeps the vivid #00954c), `tartan-purple` (#6b2c91, thistle: eyebrows, highlight bands), `tartan-navy` (#0e1b3d: text, footer), `tartan-page` (#f2f5fb: page background), `tartan-muted` (#4b5a7a: secondary text). Use them as Tailwind classes, e.g. `bg-tartan-blue`, `text-tartan-muted`.
- One tartan treatment: `.bg-tartan` (and `.bg-saltire` for the flag band) as a frame only (header strip, page hero band, footer strip). Never put running text on it: titles sit on white cards (`PageHeader`).
- No decorative layers: no `pattern-*` overlays, glows or hero-fusion gradients.
- Two typefaces: Oswald (`font-display`) for headings, Source Sans 3 for everything else. `font-accent` now maps to the body face.

The older brand colours below still exist and remain valid for existing components.

**Never use generic Tailwind greens.** Always use branded color classes.

### Brand Colors

- **Primary Green**: `bg-betis-verde` (not `bg-green-600`)
- **Dark Green**: `bg-betis-verde-dark` (not `bg-green-700`)
- **Light Green**: `bg-betis-verde-light` (not `bg-green-100`)
- **Pale Green**: `bg-betis-verde-pale` (not `bg-green-50`)
- **Gold Accent**: `bg-betis-oro` (not `bg-yellow-400`)
- **Scottish Navy**: `bg-scotland-navy` (for footer/dark sections)

### Color Migration Reference

| DON'T USE                     | USE INSTEAD                                     |
| ----------------------------- | ----------------------------------------------- |
| `bg-green-50/100`             | `bg-betis-verde-pale/light`                     |
| `bg-green-500/600`            | `bg-betis-verde`                                |
| `bg-green-700`                | `bg-betis-verde-dark`                           |
| `text-green-*`                | `text-betis-verde` or `text-betis-verde-dark`   |
| `text-green-400` (on dark bg) | `text-betis-oro`                                |
| `hover:bg-green-700`          | `hover:bg-betis-verde-dark`                     |
| `border-green-*`              | `border-betis-verde` or `border-betis-verde/20` |

### CSS Variables (defined in `globals.css`)

```css
--betis-verde: #048d47 /* Authentic Betis green */ --betis-verde-dark: #036b38
  /* Hover states, headers */ --betis-verde-light: #e8f5ed
  /* Light backgrounds */ --betis-oro: #d4af37 /* Gold highlights, CTAs */
  --scotland-navy: #0b1426 /* Footer, dark sections */;
```

### Mobile-First Design

Always start mobile and scale up with responsive breakpoints. See `docs/design-system.md` for the complete palette, typography, accessibility requirements, and component examples.

## API Route Pattern

`/api/matches` and `/api/standings` use the small `createApiHandler` wrapper for Zod validation and consistent error/response shaping. `/api/votacion` has its own handlers because it sets cookies and returns its own status codes.

```typescript
import { createApiHandler } from "@/lib/api/apiUtils";
import { z } from "zod";

const querySchema = z.object({
  type: z.enum(["all", "upcoming", "recent"]).default("all"),
  live: z
    .string()
    .default("false")
    .transform((val) => val === "true"),
});

export const GET = createApiHandler({
  schema: querySchema,
  handler: async (data) => {
    return { success: true, items: await fetchItems(data.type, data.live) };
  },
});
```

All routes are anonymous; there is no auth context.

## Testing Patterns

### Vitest

- jsdom environment for React components.
- v8 coverage; thresholds are set in `vitest.config.ts`.
- Global setup in `tests/setup.ts`.

### Mocking external data

- API-route integration tests: mock `FootballDataService` directly (see `tests/integration/api/matches-comprehensive.test.ts`).
- Component unit tests (`AllMatches`, `UpcomingMatchesWidget`): stub `global.fetch` with `vi.stubGlobal("fetch", vi.fn())`.

### E2E (Playwright)

- All specs target public routes; no auth setup is required.
- Base URL defaults to `http://localhost:3000`; set `PLAYWRIGHT_BASE_URL` to test another environment.
- CI runs the suite in the `E2E (Playwright)` job against a production build without the football-data.org key, so pages must render an unavailable state when the API fails.

## Environment Setup

Only one variable is required:

- `FOOTBALL_DATA_API_KEY` — get one free at football-data.org

For `/votacion` (set automatically by Vercel's "Upstash for Redis" marketplace integration):

- `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`)
- `VOTACION_CERRADA=true` closes voting; results stay visible
- `VOTACION_RONDA=2` (3, ...) starts a fresh round of voting; earlier rounds stay in Redis
- `VOTACION_ADMIN_TOKEN` (24 characters or more) lets the owner delete one comment: `DELETE /api/votacion?id=<comment id>` with the header `x-votacion-admin: <token>`

Optional:

- `NEXT_PUBLIC_SITE_URL`: used by `sitemap.ts`, `metadataBase` and the same-origin check in `/api/votacion`; defaults to the production Vercel URL
- `GOOGLE_SITE_VERIFICATION`: Google Search Console verification meta tag
- `FOOTBALL_DATA_API_URL`: overrides the football-data.org base URL

## Repo Butler

This repo is monitored by [Repo Butler](https://github.com/IsmaelMartinez/repo-butler), a portfolio health agent.

- **Per-repo report**: https://ismaelmartinez.github.io/repo-butler/betis-escocia.html
- **Portfolio dashboard**: https://ismaelmartinez.github.io/repo-butler/
- **Consumer guide**: https://github.com/IsmaelMartinez/repo-butler/blob/main/docs/consumer-guide.md

Add the butler MCP server once (adjust the path to your local checkout):

```bash
claude mcp add repo-butler node /path/to/repo-butler/src/mcp.js
```

Available tools: `get_health_tier`, `get_campaign_status`, `query_portfolio`, `get_snapshot_diff`, `get_governance_findings`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
