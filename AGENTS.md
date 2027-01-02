# AGENTS.md

This file provides guidance to AI coding agents working in this repository. Claude Code reads it natively (v2.1.277+), so there is deliberately no CLAUDE.md: when one exists, Claude Code reads it and ignores this file.

## Project Overview

Real Betis supporters club website in Edinburgh, mobile-first, serving match viewing parties at Polwarth Tavern. Built on Next.js 16 with TypeScript. The site is a public static page: no authentication and no admin surface. Match and standings data come directly from football-data.org via `unstable_cache`. Nothing is stored: the anonymous redesign vote that used Upstash Redis closed in December 2026 and its code was removed.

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
├── app/                 # Next.js App Router (pages & API routes)
├── components/          # Reusable React components
├── data/                # Static content (pena-historia, the peña's story; leyendas and joaquin, one line per entry with both languages; efemérides, add new dates to efemerides.ts, both languages side by side: real dates, told as jokes in the style of La Hora Chanante, and only happy, silly or football things, never disasters or sadness; battles and old Scottish history are fine if the joke is funny enough)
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

- Public pages: `/` (next match first), `/partidos`, `/partidos/[matchId]`, `/clasificacion`, `/la-pena` (who we are + how to join), `/historia` (the peña's own story, from `src/data/pena-historia.ts`, with a source for each chapter where there is one; the Betis legends and Joaquín stay in closed `<details>` at the end, because the peña asked not to see them when the page opens), `/visita` (guide for visiting béticos) and the same pages in English under `/en` (see Languages). The four menu sections are Partidos, Clasificación, La Peña and Historia (`navItems()` in `src/lib/constants/pena.ts`, which also holds the address, socials and join steps).
- Languages: Spanish has no prefix, English is under `/en` (`/en/matches`, `/en/matches/[matchId]`, `/en/table`, `/en/club`, `/en/history`, `/en/visit`). `ROUTES` in `src/lib/i18n/locale.ts` pairs the addresses, and the ES/EN toggle in the header (`LanguageToggle`) uses it to stay on the same page. Route files only set metadata and render a shared view from `src/components/pages/` with a `locale`; client components call `useLocale()`. Texts sit in a `TEXT = { es, en }` object in each component, and long content in `src/data/*.en.ts`. Any new text or page needs both languages, and internal links must use `ROUTES`, never a literal path.
- Old addresses redirect permanently (`redirects()` in `next.config.js`): `/nosotros` → `/la-pena`, `/unete` → `/la-pena#unete`, `/jugadores-historicos` → `/historia#leyendas`, `/joaquin` → `/historia#joaquin`.
- API: `/api/matches` and `/api/standings`. Both set `dynamic = "force-dynamic"` and cache the upstream calls with `unstable_cache`: `/api/standings` through `src/lib/standings/cachedStandings.ts` (1 h, tag `la-liga-standings`), `/api/matches` through `src/lib/matches/cachedMatches.ts` (30 min, tag `betis-matches`). `/partidos/[matchId]` uses the same module (10 min), and only looks ids up among known Betis fixtures, never requesting `/matches/{id}`, so guessing ids costs no per-id upstream request. The `/clasificacion` page reads the same cached standings as `/api/standings`.
- `/api/efemerides/[locale]/[day]` (`es`/`en`, `MM-DD`): «Tal día como hoy», one JSON file per day and language written at build time, unknown ones 404. `BetisEfemerides` fetches the visitor's day, so the home page stays static and client code must never import `src/data/efemerides.ts` (types and category labels are in `src/lib/efemerides.ts`).
- `/votacion` and everything under it redirect to `/`: the redesign vote is over and its pages and API were removed. Its result is recorded in `docs/redesign/README.md`.
- `/sitemap.xml` is generated by `src/app/sitemap.ts`

## Design System (CRITICAL FOR AI AGENTS)

### Tartán bético (current look, December 2026)

The peña voted for the "Tartán bético" design in December 2026. Build new UI with it:

- Colours: `tartan-blue` (#0065bd, saltire blue: header, section heads), `tartan-green` (#007f40, Betis green darkened for 4.5:1 text contrast: primary buttons, active nav, Betis row; the `.bg-tartan` pattern keeps the vivid #00954c), `tartan-purple` (#6b2c91, thistle: eyebrows, highlight bands), `tartan-navy` (#0e1b3d: text, footer), `tartan-page` (#f2f5fb: page background), `tartan-muted` (#4b5a7a: secondary text). Use them as Tailwind classes, e.g. `bg-tartan-blue`, `text-tartan-muted`.
- One tartan treatment: `.bg-tartan` (and `.bg-saltire` for the flag band) as a frame only (header strip, page hero band, footer strip). Never put running text on it: titles sit on white cards (`PageHeader`).
- No decorative layers: no `pattern-*` overlays, glows or hero-fusion gradients. The one exception is seasonal: from 1 December to 6 January `SeasonalBanner` shows a greeting (dates in `src/lib/seasonal.ts`) with light snow, plus fireworks on 31 December and 1 January. Visitors can switch the effects off for two days, and they never run with `prefers-reduced-motion`.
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

`/api/matches` and `/api/standings` use the small `createApiHandler` wrapper for Zod validation and consistent error/response shaping.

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
- Component unit tests (`AllMatches`, `NextMatchCard`, `StandingsSnippet`): stub `global.fetch` with `vi.stubGlobal("fetch", vi.fn())`.

### E2E (Playwright)

- All specs target public routes; no auth setup is required.
- Base URL defaults to `http://localhost:3000`; set `PLAYWRIGHT_BASE_URL` to test another environment.
- CI runs the suite in the `E2E (Playwright)` job against a production build without the football-data.org key, so pages must render an unavailable state when the API fails.

## Environment Setup

Only one variable is required:

- `FOOTBALL_DATA_API_KEY` — get one free at football-data.org

Optional:

- `NEXT_PUBLIC_SITE_URL`: used by `sitemap.ts` and `metadataBase`; defaults to the production Vercel URL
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
