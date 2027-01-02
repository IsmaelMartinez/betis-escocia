# ADR-002: Football-Data.org API

## Status

Accepted

## Decision

**Football-Data.org** provides match data for Real Betis.

## Why Football-Data.org

- **Free tier**: 14,400 requests/day (plenty for our needs)
- **Data quality**: Live scores, standings, match results
- **Simple integration**: Straightforward REST API
- **Reliability**: Well-established service with long-term support

## Limitations

- No detailed player statistics
- Rate limiting on some filters

## Important: Season Parameter

The API `season` parameter expects the **start year** of the season (e.g., `2025` for the 2025-2026 season). In January-July, use the previous year since we're still in last year's season.

## Implementation

- API integrated for match display and standings
- Real Betis filtered by team ID (90, exported from `src/lib/constants/team.ts`)
- Requests are plain `fetch` calls with a timeout in `src/services/footballDataService.ts`; failures throw and are never cached
- Results cached server-side with `unstable_cache`: standings for 1 h in `src/lib/standings/cachedStandings.ts` (tag `"la-liga-standings"`), each season's matches for 10 min in `src/lib/matches/cachedMatches.ts` (tag `"betis-matches"`). The caching, not a client-side limiter, keeps the site inside the 10 requests per minute quota

## References

- [Football-Data.org API](https://www.football-data.org/)
- `docs/api/football-data-api-implementation.md`
