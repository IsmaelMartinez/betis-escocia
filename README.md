# Peña Bética Escocesa 🟢⚪

Real Betis supporters club website in Edinburgh. We watch matches at **Polwarth Tavern**.

## Quick Start

```bash
npm install
cp .env.local.example .env.local  # set FOOTBALL_DATA_API_KEY
npm run dev                       # http://localhost:3000
```

### Required Environment Variables

```bash
FOOTBALL_DATA_API_KEY=your-key   # free at https://www.football-data.org/
```

Everything else is optional. See `docs/developer-guide.md` for the full list.

## Commands

```bash
npm run dev           # Development server
npm run build         # Production build
npm test              # Run tests
npm run test:e2e      # E2E tests
npm run lint          # ESLint
npm run type-check    # TypeScript
```

## Tech Stack

- **Next.js 16** + React 19 + TypeScript
- **Tailwind CSS 4** with custom Betis branding
- **football-data.org** for match and standings data, cached with `unstable_cache` (standings 1 h, matches 30 min)
- **Vitest** + **Playwright**

No authentication and no admin surface. The site is a static public page; match data comes directly from football-data.org.

## Features

- Match listing and individual match pages (`/partidos`)
- La Liga standings (`/clasificacion`)
- About the peña and how to join (`/la-pena`)
- The peña's story, Betis legends and Joaquín (`/historia`)
- Guide for visiting béticos (`/visita`)
- All of the above in English under `/en`
- Daily Betis "efemérides" on the homepage

## Documentation

- [Developer Guide](docs/developer-guide.md): setup and code patterns
- [Testing Guide](docs/testing-guide.md): how the test suites are organised
- [Deployment Guide](docs/deployment-guide.md): Vercel, CI and caching
- [Design System](docs/design-system.md): colours, typography, components
- [ADRs](docs/adr/README.md): architecture decisions
- [AGENTS.md](AGENTS.md): orientation for AI coding agents

## Social

- [Facebook](https://www.facebook.com/groups/beticosenescocia/)
- [Instagram](https://www.instagram.com/rbetisescocia/)

---

**¡Viva er Betis manque pierda!** 🟢⚪
