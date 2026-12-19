# football-data.org integration

How the site uses the football-data.org v4 API. The decision to use it is recorded in [ADR-002](../adr/002-football-api.md).

## Free tier

- 10 requests per minute.
- La Liga (competition code `PD`) is included. When the API was evaluated, Copa del Rey and the Europa League returned 403 on the free tier.
- No player statistics, lineups or advanced match statistics.

## Endpoints used

All calls go through `FootballDataService` in `src/services/footballDataService.ts`, which sends the key in the `X-Auth-Token` header.

| Endpoint                                        | Used by                                                            |
| ----------------------------------------------- | ------------------------------------------------------------------ |
| `/teams/90/matches?competitions=PD&season=YYYY` | `fetchRealBetisMatches`, behind the match lists and match pages    |
| `/competitions/PD/standings?season=YYYY`        | `fetchLaLigaStandings`, behind `getLaLigaStandings`                |
| `/matches/{id}`                                 | `getMatchById` (the match page now uses the cached lookup instead) |

Real Betis is team id 90 (`src/lib/constants/team.ts`).

## Season parameter

`season` is the start year of the season: `2025` for 2025-2026. `getCurrentFootballSeason()` returns the previous calendar year from January to July and the current year from August to December.

Upcoming matches come from the current season. Recent results and the match-page lookup also include the previous season and 2023.

## Rate limiting and caching

`FootballDataService` wraps axios with `axios-rate-limit` at 10 requests per minute. The limit is per server instance, so it is the caching that keeps the site inside the quota:

- `src/lib/standings/cachedStandings.ts` caches the La Liga table for 1 h with `unstable_cache` (tag `la-liga-standings`). `/api/standings` and the `/clasificacion` page share it.
- `src/lib/matches/cachedMatches.ts` caches the upcoming and recent lists for 30 min and the match-page lookup list for 10 min (tag `betis-matches`). Empty results are treated as upstream failures and are not cached.
- `/partidos/[matchId]` only resolves ids found in the cached Betis fixtures and never requests `/matches/{id}`. Any other id returns "not found"; at most it triggers the shared fixture-list refresh when that cache is cold.

## Failure behaviour

- A missing or invalid `FOOTBALL_DATA_API_KEY` gives 401 or 403 from upstream.
- `/api/matches` returns an empty `matches` array when the upstream call fails, so the widgets show their empty state.
- `/api/standings` returns HTTP 500 with a generic message when standings cannot be fetched.
