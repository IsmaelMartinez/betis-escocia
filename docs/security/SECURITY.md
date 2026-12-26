# Security

The site is a public static page reading match data from football-data.org. There is no authentication and no admin surface, and the site stores no visitor input. (The anonymous redesign vote at `/votacion`, which stored ballots in Upstash Redis, closed in December 2026 and was removed.)

To report a vulnerability, follow [`.github/SECURITY.md`](../../.github/SECURITY.md).

## Browser security headers

The headers are configured in `next.config.js` and applied to every route:

- **Content-Security-Policy**: restricts sources for scripts, styles, images, fonts, connections and frames. Sets `frame-ancestors 'none'` to prevent clickjacking.
- **X-Content-Type-Options**: `nosniff`
- **X-Frame-Options**: `DENY`
- **X-XSS-Protection**: `1; mode=block`
- **Referrer-Policy**: `strict-origin-when-cross-origin`
- **Permissions-Policy**: blocks `camera`, `microphone`, `geolocation`
- **Strict-Transport-Security** (HSTS): max-age one year, includeSubDomains, preload

Static assets (`/images/*`, `/_next/static/*`, `/fonts/*`) carry an immutable one-year cache header.

## Input validation

- `/api/matches` accepts the query parameters `type` and `live`, validated by a Zod schema in the route through `createApiHandler` (`src/lib/api/apiUtils.ts`). `/api/standings` takes no input. Invalid input returns HTTP 400 with a Spanish error message. Unexpected errors return a generic HTTP 500, so internal error text never reaches the browser.
- `/partidos/[matchId]` accepts only plain digits as the id and looks it up among the Betis fixtures already cached. It never requests `/matches/{id}` from upstream, so guessing ids costs at most the shared fixture-list refresh, not one request per id.

## Upstream API quota

football-data.org allows 10 requests per minute on the free tier. Calls made for the API routes and the match pages go through `unstable_cache`, which keeps a burst of visitors from turning into a burst of upstream requests. It is not a hard bound: empty results are not cached, so visitors retry during an outage, and each list has its own cache entry. See the caching section of `docs/deployment-guide.md`.

## XSS

React's default escaping handles HTML rendering. No raw HTML injection helpers are used in product code.

## Third-party origins

The CSP allows these external origins (see `next.config.js`):

- `script-src`: `'self'`, `'unsafe-inline'`, `'unsafe-eval'`, plus Vercel Live and Analytics (`vercel.live`, `va.vercel-scripts.com`, `vercel.app`).
- `style-src`: `'self'` plus `'unsafe-inline'`.
- `font-src`: `'self' data:` only. Google Fonts are self-hosted through `next/font/google`, which downloads the font files at build time.
- `connect-src`: `'self'`, `vercel.live`, `vercel.app`.
- `frame-src`: `'self'` and Vercel Live.
- `img-src`: `'self' data: https: blob:`, which allows the club crests served by football-data.org.
