# Testing Guide

The site uses Vitest for unit and integration tests, and Playwright for end-to-end tests.

## Running tests

```bash
npm test                 # Full Vitest run
npm run test:watch       # Watch mode
npm run test:coverage    # Vitest run with v8 coverage
npm run test:e2e         # Playwright (headless)
npm run test:e2e:headed  # Playwright with browser UI
```

## Layout

```
tests/
├── unit/                # Components, pages, hooks, data and library functions
├── integration/         # API routes and the football-data.org client
└── setup.ts             # jest-dom matchers and polyfills for jsdom

e2e/                     # Playwright specs (public routes only)
```

## Patterns

### Component tests

Use `@testing-library/react` with the `jest-dom` matchers loaded in `tests/setup.ts`. Mock heavy children with `vi.mock(...)`:

```typescript
vi.mock("@/components/match/MatchCard", () => ({
  default: ({ opponent }: { opponent: string }) => (
    <div data-testid="match-card">{opponent}</div>
  ),
}));
```

### Mocking `fetch` for client components

`AllMatches` and `UpcomingMatchesWidget` fetch from `/api/matches`. Stub `fetch` per test:

```typescript
beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
});
afterEach(() => {
  vi.unstubAllGlobals();
});

(fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
  ok: true,
  json: async () => ({ matches: sampleMatches }),
});
```

### API route tests

Call the route handler directly. `createApiHandler` validates query parameters with Zod and shapes the response, so assert against the parsed JSON.

```typescript
import { NextRequest } from "next/server";
import { GET } from "@/app/api/matches/route";

const request = new NextRequest(
  "http://localhost:3000/api/matches?type=all&live=true",
);
const response = await GET(request);
const data = await response.json();

expect(response.status).toBe(200);
expect(data.matches).toBeInstanceOf(Array);
```

Mock `FootballDataService` and `next/cache` so tests do not hit the live API or the Next.js cache. See `tests/integration/api/matches-comprehensive.test.ts` for a working example. `tests/integration/api/votacion.test.ts` and `tests/unit/lib/votacion-store.test.ts` show how the voting route and its Redis store are tested without a real Redis.

## E2E

All Playwright specs target public routes (`/`, `/partidos`, `/clasificacion` and so on), in Chromium only. There is no auth setup. `playwright.config.ts` starts `npm run dev` for you and loads `.env.local`, so the matches and standings pages need `FOOTBALL_DATA_API_KEY` there to show real data. Set `PLAYWRIGHT_BASE_URL` to run against another environment.

Import `test` and `expect` from `e2e/fixtures.ts` rather than from `@playwright/test`.

CI runs the suite in the `E2E (Playwright)` job against a production build, without the football-data.org key. Pages that show API data must therefore render an empty or unavailable state, and the specs accept either that or real data.

## Coverage

`npm run test:coverage` writes text, HTML, JSON and lcov reports to `coverage/`. Thresholds are set in `vitest.config.ts`. In CI, coverage runs in the required `Tests (Required)` job, so a drop below the thresholds blocks the merge. The result is uploaded to Codecov.
