---
description: Guidelines and patterns for code development workflows.
globs:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "src/**/*.js"
  - "src/**/*.jsx"
alwaysApply: false
---

# Development Workflow Instructions

## Description

Guidelines and patterns for the code development workflow on the Peña Bética Escocesa site. The site is a public static page with two football-data.org-backed API routes, no authentication and no admin surface. The anonymous redesign vote at `/votacion` is the only part that stores data (Upstash Redis).

## Relevant files

> For the complete architecture overview, see [AGENTS.md](../../AGENTS.md).

Key development files:

- `src/lib/api/apiUtils.ts` — `createApiHandler` (Zod validation + response shaping)
- `src/services/footballDataService.ts` — axios-rate-limited football-data.org client
- `src/lib/matches/cachedMatches.ts` — cached match lists and match lookup
- `src/lib/constants/team.ts` — `REAL_BETIS_TEAM_ID`
- `src/data/` — static TypeScript data (`leyendas`, `efemerides`)

## Guidelines

### API route pattern

```typescript
// Standard API route structure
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
  handler: async ({ type, live }) => {
    return { success: true, items: await fetchItems(type, live) };
  },
});
```

The wrapper validates input with the Zod schema (HTTP 400 on failure) and shapes the response. Handlers that return an object with a `success` field have it passed through as is; otherwise the result is wrapped as `{ success: true, data }`. Errors thrown by the handler are logged and returned as a generic HTTP 500.

### External data fetching

`FootballDataService` is the only client for football-data.org. It is rate-limited with `axios-rate-limit` and sends the API key. For match data, use the helpers in `src/lib/matches/cachedMatches.ts`. Any new server-side fetch should wrap the call in `unstable_cache`:

```typescript
import { unstable_cache } from "next/cache";

const fetchStandings = unstable_cache(
  async () => new FootballDataService(axios.create()).getLaLigaStandings(),
  ["la-liga-standings"],
  { revalidate: 24 * 60 * 60, tags: ["la-liga-standings"] },
);
```

### Component patterns

#### Mobile-first styling

- Always start with mobile breakpoints and scale up.
- Use branded classes (`bg-betis-verde`, `bg-betis-verde-dark`, `bg-betis-oro`, `bg-scotland-navy`) — never generic Tailwind greens. See `docs/design-system.md` for the full palette.
- Gold accents (`text-betis-oro`) for highlights on dark backgrounds.
- Hamburger menu pattern lives in `src/components/layout/Header.tsx`.
