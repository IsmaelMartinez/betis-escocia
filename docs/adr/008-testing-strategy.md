# ADR-008: Testing Strategy

## Status

Accepted

## Decision

**Vitest** for unit/integration tests, **Playwright** for E2E tests.

## Why Vitest

- 20-40% faster than Jest
- Native TypeScript support
- Same build tool as development (Vite)
- Jest-compatible API for easy migration

## Why Playwright

- Real browser automation
- Multi-browser support (Chrome, Firefox, Safari)
- Excellent debugging tools
- All E2E specs target public routes (no auth setup required)

## Test Structure

```
tests/
├── unit/           # Vitest unit tests
├── integration/    # Vitest integration tests (API routes)
└── setup.ts        # Global Vitest setup

e2e/                # Playwright E2E tests
```

## Commands

```bash
npm test              # Vitest unit & integration
npm run test:watch    # Vitest watch mode
npm run test:coverage # Coverage report
npm run test:e2e      # Playwright E2E tests
```

## Coverage Thresholds

The original target was 80% for lines, functions, branches and statements. The thresholds actually enforced are the ones in `vitest.config.ts`.
