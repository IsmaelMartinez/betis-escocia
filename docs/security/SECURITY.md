# Security

The site is a public static page reading match data from football-data.org. There is no authentication and no admin surface. The only place that accepts and stores visitor input is the anonymous redesign vote at `/votacion`, covered below.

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
- `/api/votacion` validates ballots and comments with Zod schemas from `src/lib/votacion/store.ts`.

## Upstream API quota

football-data.org allows 10 requests per minute on the free tier. Calls made for the API routes and the match pages go through `unstable_cache`, which keeps a burst of visitors from turning into a burst of upstream requests. It is not a hard bound: empty results are not cached, so visitors retry during an outage, and each list has its own cache entry. See the caching section of `docs/deployment-guide.md`.

## Voting (`/votacion`)

Voting is anonymous. There are no accounts.

- Each browser gets a random id in an httpOnly, `SameSite=Lax` cookie (`votacion_id`). A ballot is stored under that id, so voting again changes the vote instead of adding one.
- Ballot and comment POSTs that a browser reports as coming from another site are rejected (`Sec-Fetch-Site`, or an `Origin` that matches neither the request host nor `NEXT_PUBLIC_SITE_URL`). The voter cookie is set by the GET that loads the page; the owner-only DELETE is authenticated by its token instead.
- Writes are rate-limited per client address. The address is stored only as a SHA-256 hash. One connection can add at most 20 new voters and 20 comments per day; changing an existing vote is not limited by the daily cap.
- The comment form has a honeypot field. Submissions that fill it are dropped without being stored.
- Comments are rendered through React's default escaping.
- `VOTACION_CERRADA=true` closes voting. Results stay visible.
- The owner can delete one comment with `DELETE /api/votacion?id=<comment id>` and the header `x-votacion-admin: <VOTACION_ADMIN_TOKEN>`. The route answers 404 unless the token is set to at least 24 characters. Attempts are rate-limited and the token is compared in constant time.

The Redis credentials (`KV_REST_API_URL`, `KV_REST_API_TOKEN`) are server-only and never sent to the browser.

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
