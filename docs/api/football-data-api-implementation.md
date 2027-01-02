# football-data.org integration

How the site uses the football-data.org v4 API. The decision to use it is recorded in [ADR-002](../adr/002-football-api.md).

## Free tier

- 10 requests per minute.
- La Liga (competition code `PD`) is included. When the API was evaluated, Copa del Rey and the Europa League returned 403 on the free tier.
- No player statistics, lineups or advanced match statistics.

## Endpoints used

All calls are plain `fetch` requests in `src/services/footballDataService.ts`, with the key in the `X-Auth-Token` header and an 8 s timeout. Any non-2xx answer throws.

| Endpoint                                        | Used by                                               |
| ----------------------------------------------- | ----------------------------------------------------- |
| `/teams/90/matches?competitions=PD&season=YYYY` | `fetchBetisMatches`, behind the match lists and pages |
| `/competitions/PD/standings?season=YYYY`        | `fetchLaLigaStandings`, behind the standings table    |

Real Betis is team id 90 (`src/lib/constants/team.ts`).

## Season parameter

`season` is the start year of the season: `2025` for 2025-2026. `getCurrentFootballSeason()` returns the previous calendar year from January to July and the current year from August to December.

Upcoming matches come from the current season. Recent results and the match-page lookup also include the previous one.

## Caching

The caching is what keeps the site inside the quota:

- `src/lib/standings/cachedStandings.ts` caches the La Liga table for 1 h with `unstable_cache` (tag `la-liga-standings`). `/api/standings` and the `/clasificacion` page share it.
- `src/lib/matches/cachedMatches.ts` caches each season's matches for 10 min (tag `betis-matches`), shared by the lists and the match pages. Next includes the compiled function in the cache key, so the API route and the pages each keep a copy: at most four upstream requests per window.
- `/partidos/[matchId]` only resolves ids found in the cached Betis fixtures and never requests `/matches/{id}`. Any other id returns 404; at most it triggers the shared season refresh when that cache is cold.

## Failure behaviour

- A missing or invalid `FOOTBALL_DATA_API_KEY` is refused by upstream and treated like any other failure.
- Failures are logged and never cached. Once a season is cached, Next keeps serving that copy while a refresh fails.
- A 403 for the previous season means the free plan does not include it: it counts as having no matches, is logged as a warning and is cached, so the rest of the list still loads. A 403 for the current season is a failure.
- `/api/matches` and `/api/standings` return HTTP 500 with a generic message, so the widgets show their error state. An empty fixture list is a 200 with `[]`.
- A match page that cannot read the fixtures says the match is not available, rather than 404.
