# Roadmap

**Last updated:** 2026-12-26

This document tracks planned and possible future work for the Peña Bética Escocesa site. Since the 2026-05 simplification the site is a public static site with two football-data.org-backed API routes. The database, authentication, admin panel, trivia, RSVP/contact surface, feature-flag abstraction, Storybook, MSW and Sentry have all been removed. The site stores no data.

## Completed: redesign vote (December 2026)

The peña voted anonymously on five design directions at `/votacion` (#553, #558, #559) and chose **Tartán bético**, built into the site in #584 and #585. The vote then closed and its pages, API, Redis store and previews were removed; `/votacion` redirects to `/`. The proposals, the result and screenshots of the finished site are in [`docs/redesign/`](redesign/README.md).

Next:

- Move to the voted domain, rbetisescocia.com, with betisedinburgh.com redirecting to it.
- A photo gallery once there are peña photos to show; until then the site links to Instagram.

## Completed: static-site simplification

The simplification ran over twelve PRs in May 2026:

- **#427** — switched `/partidos` to the live football-data.org API, removed the admin panel and background sync.
- **#428** — removed the Supabase dependency, SQL folder, and remaining DB helpers.
- **#429** — removed Clerk authentication, middleware, sign-in/sign-up pages.
- **#430** — removed the feature-flag abstraction and inlined the nav.
- **#431** — removed obsolete ADRs and rewrote the docs to match reality.
- **#432** — deleted orphan components, stripped dead logger helpers, trimmed unused CSP origins, dropped the mock-heavy `matches.test.ts`.
- **#434** — dropped the orphan FacebookSDK and trimmed Facebook CSP origins.
- **#435** — trimmed dead `BusinessLogicError` and unexported `apiUtils` helpers.
- **#436** — stripped dead logger helpers (`auth`, `apiRequest`, `business`, `child`).
- **#437 / #438** — removed Storybook entirely; cleanup sweep removed dead schemas, MSW, stale `.vscode/` directory and Supabase env vars in `vitest.config.ts`, refreshed PWA shortcuts.
- **#439** — removed Sentry error monitoring (never fully wired in Vercel) and the `@sentry/nextjs` dependency.

End state in May 2026: a public static site with one external data source (football-data.org), no DB / auth / admin / trivia / RSVP/contact / feature flags / Storybook / MSW / Sentry.

## Near-term: maintenance

Dependabot runs weekly with a seven-day cooldown. Minor and patch updates are grouped, with development and runtime dependencies in separate groups and `next`, `react`, `react-dom` excluded for isolated review. Development-dependency minor and patch updates merge automatically once CI passes. TypeScript major updates are held in `.github/dependabot.yml` until `typescript-eslint` supports TypeScript 7.

## Future: enhancement ideas

### Performance

- **Bundle Size Analysis**: Use the existing `@next/bundle-analyzer` to audit JavaScript bundles.
- **Image Optimization**: Audit Next.js Image usage across the site.

### Developer experience

- **CI/CD Enhancement**: Add Lighthouse / accessibility audits to the pipeline, and run the Playwright suite in CI.

### Infrastructure

- **E2E Test Coverage**: Expand Playwright tests for the public routes (currently smoke-only, and not run in CI).

## What's working well (preserve)

- `createApiHandler` pattern for API routes (validation + response shaping)
- ADR practice (a slim set of records documenting load-bearing decisions)
- CI/CD pipeline with required vs. non-blocking checks
- Branded design tokens (`bg-betis-verde`, `bg-betis-oro`, `bg-scotland-navy`)
- Repo Butler health monitoring
