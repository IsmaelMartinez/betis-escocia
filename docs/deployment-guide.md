# Deployment Guide

The site deploys to Vercel through its GitHub integration. Merging to `main` triggers a production deploy. Opening a PR triggers a preview deploy.

## Required setup (Vercel)

1. Connect the GitHub repository to a Vercel project.
2. Set the environment variables (see below).
3. `main` is protected by a repository ruleset: changes go through a PR, and the `Tests (Required)` check must pass before merge.

`vercel.json` installs with `npm ci`, pins the region to `lhr1` (London) and limits API functions to 10 seconds.

## Environment variables

Set these in the Vercel project's "Environment Variables" panel. Required ones must be present in the Production environment. Preview environments can copy them as needed.

| Variable                               | Scope           | Required? | Purpose                                                                         |
| -------------------------------------- | --------------- | --------- | ------------------------------------------------------------------------------- |
| `FOOTBALL_DATA_API_KEY`                | Server          | Yes       | Auth token for football-data.org.                                               |
| `NEXT_PUBLIC_SITE_URL`                 | Client + server | Optional  | Used by `sitemap.ts`, `metadataBase` and the `/api/votacion` same-origin check. |
| `GOOGLE_SITE_VERIFICATION`             | Server (build)  | Optional  | Google Search Console verification.                                             |
| `FOOTBALL_DATA_API_URL`                | Server          | Optional  | Overrides the football-data.org base URL.                                       |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Server          | Optional  | Upstash Redis for `/votacion`. Set by Vercel's "Upstash for Redis" integration. |
| `VOTACION_CERRADA`                     | Server          | Optional  | `true` closes voting. Results stay visible.                                     |
| `VOTACION_RONDA`                       | Server          | Optional  | Voting round, default 1. Raising it starts a fresh vote.                        |
| `VOTACION_ADMIN_TOKEN`                 | Server          | Optional  | Enables the owner-only comment deletion. At least 24 characters.                |

Vercel Analytics and Speed Insights are rendered only when `VERCEL=1`, which Vercel sets on its own builds.

## CI

`.github/workflows/ci.yml` runs on PRs to `main` and on pushes to `main` and `staging`. It has two jobs:

- `Tests (Required)` runs lint, type-check, the Vitest suite with coverage (failing below the thresholds in `vitest.config.ts`), and the production build. It uploads coverage to Codecov and is the merge gate. Only the build step receives `FOOTBALL_DATA_API_KEY`.
- `E2E (Playwright)` builds the site and runs the Playwright suite in Chromium against `next start`. It runs without the football-data.org key, so every page must render when the API is unavailable. It is not a required check.

GitHub's default CodeQL setup runs separately, and `.github/workflows/osv-scanner.yml` scans dependencies for known vulnerabilities. The Vercel preview deploy is non-blocking but useful for a manual check.

Other workflows:

- `dependabot-auto-merge.yml` enables auto-merge on Dependabot PRs that are patch or minor updates of development dependencies. Runtime dependencies and GitHub Actions updates wait for a person.
- `refresh-standings.yml` ("Standings health check") requests `/api/standings` on the production site every day at 06:00 UTC and fails if the response is not HTTP 200, the table does not have exactly 20 teams, or the table is more than three hours old after one retry. The last check is what catches an expired API key, because the cache keeps serving the last good table.
- `release.yml` (added by Repo Butler) cuts a patch release twice a month if the latest release is at least 60 days old and there are new commits.

## Caching

All upstream calls to football-data.org are cached with `unstable_cache`:

- `/api/standings` and the `/clasificacion` page share one cached copy of the table for 1 h (tag `la-liga-standings`, in `src/lib/standings/cachedStandings.ts`).
- `src/lib/matches/cachedMatches.ts` caches the upcoming and recent match lists for 30 min and the list behind `/partidos/[matchId]` for 10 min (tag `betis-matches`). `/api/matches` reads from it. An empty upstream result is not cached, so a short outage does not blank the widgets for the whole window.

To invalidate by hand, call `revalidateTag` with one of the tags above from server code. Both API routes export `dynamic = "force-dynamic"`, so they run as functions on Vercel.

Static assets (`/images/*`, `/_next/static/*`, `/fonts/*`) have one-year immutable cache headers set in `next.config.js`.

## Domains and DNS

Vercel handles the canonical Vercel URL and SSL. If a custom domain is added, set `NEXT_PUBLIC_SITE_URL` so the sitemap, the Open Graph metadata and the voting route's same-origin check use it.

## Rollback

Vercel keeps every deploy. Promote any previous successful build to production from the Vercel dashboard. Cached data may take up to the windows above to refresh after a rollback.
