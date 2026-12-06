# PLAYZONE

**PLAY MORE. HAVE FUN. LEVEL UP.**

PLAYZONE is a responsive browser-based gaming catalog built with React, TypeScript, Vite, and React Router.

## Current Stage 1 scope

- 57 catalog entries across 7 categories.
- Responsive home page, category discovery, and game catalog.
- Search by game title, description, and category.
- Category filtering and reset.
- Individual game detail routes.
- Browser-based mini-game interactions and responsive navigation.
- Correct 3×3 Tic Tac Toe win detection.
- Connect Four win detection across horizontal, vertical, and diagonal lines.
- Automated catalog integrity check and production build in GitHub Actions.

## Run locally

```bash
npm install
npm run dev
```

## Verify before publishing

```bash
npm run test:catalog
npm run build
```

GitHub Actions runs both checks on pushes and pull requests.

## Stage boundaries

Stage 1 covers the UI, catalog, routing, responsive layout, basic game interactions, and build validation. Authentication, persistent accounts, online leaderboards, database integration, and admin tools are planned for later stages.
