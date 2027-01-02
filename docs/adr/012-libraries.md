# ADR-012: Core Libraries

## Status

Accepted

## Libraries Chosen

### Dates and HTTP: no library

- **Why**: native `Date`, `Intl.DateTimeFormat` and `fetch` cover what the site needs
- **Removed**: date-fns, axios and axios-rate-limit (January 2027)

### Validation: Zod

- **Why**: TypeScript-first, excellent inference, composable schemas
- **Usage**: API route query validation via `createApiHandler`

```typescript
import { z } from "zod";
const matchesQuerySchema = z.object({
  type: z.enum(["all", "upcoming", "recent"]).default("all"),
});
```
