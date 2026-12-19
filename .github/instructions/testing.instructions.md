---
description: Guidelines and patterns for testing workflows.
globs:
  - "tests/**/*.ts"
  - "tests/**/*.tsx"
  - "e2e/**/*.ts"
alwaysApply: false
---

# Testing Workflow Instructions

## Description

This document outlines the guidelines and patterns for the testing workflow, covering unit, integration, E2E, and component testing strategies.

## Relevant Files

> For complete testing architecture, see [AGENTS.md](../../AGENTS.md)

Key testing files:

- `tests/`: Unit and integration tests (Vitest)
- `e2e/`: End-to-end tests (Playwright)
- `vitest.config.ts`: Test runner configuration

## Guidelines

### Testing Strategy Overview

> See [AGENTS.md](../../AGENTS.md) for complete testing patterns and examples

- **Unit tests**: Vitest in `tests/unit/` (component tests live under `tests/unit/components/`)
- **Integration tests**: API routes in `tests/integration/`
- **E2E tests**: Playwright (public routes only, no auth setup)

### Mocking external surfaces

For football-data.org, mock `FootballDataService` (and `next/cache`) at the top of API-route tests. See `tests/integration/api/matches-comprehensive.test.ts`. For `/votacion`, mock the store module or stub `fetch`, as in `tests/integration/api/votacion.test.ts` and `tests/unit/lib/votacion-store.test.ts`.
