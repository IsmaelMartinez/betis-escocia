# Deployment Workflow Instructions

## Description

Guidelines for CI/CD and deployment workflows. The project deploys to Vercel via its native Git integration; CI runs lint, type-check, the Vitest suite, build, and (non-blocking) coverage.

## Relevant files

- `.github/workflows/ci.yml` — required and non-blocking jobs.
- `vercel.json` — region and function limits.
- `next.config.js` — Next.js configuration, CSP, image patterns.
- `.env.local.example` — required and optional environment variables.

## Guidelines

### CI pipeline (GitHub Actions)

Two jobs run on PRs to `main` and on pushes to `main` and `staging`:

- **Tests (Required)** — `npm run lint`, `npm run type-check`, `npm test`, `npm run build`. This is the merge gate.
- **Quality Checks (Non-blocking)** — `npm run test:coverage`, Codecov upload. Failures do not block merge.

Both jobs run on Node 22. Only the build step receives `FOOTBALL_DATA_API_KEY`; the coverage upload uses `CODECOV_TOKEN`. Playwright E2E tests are not run in CI.

### Vercel deployment

Vercel's GitHub integration deploys on every PR (preview) and on every merge to `main` (production). The CI pipeline does not handle deploys.

### Environment setup

Required:

- `FOOTBALL_DATA_API_KEY` — football-data.org API key.

Optional:

- `NEXT_PUBLIC_SITE_URL` — overrides the canonical site URL for the sitemap and Open Graph metadata.
- `GOOGLE_SITE_VERIFICATION` — Google Search Console verification.
- `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `VOTACION_CERRADA`, `VOTACION_RONDA`, `VOTACION_ADMIN_TOKEN` — the `/votacion` redesign vote.

See `docs/deployment-guide.md` for the full table including scope (client/server/build) and `docs/developer-guide.md` for local-dev specifics.
