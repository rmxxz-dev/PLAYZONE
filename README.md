# PLAYZONE

**PLAY MORE. HAVE FUN. LEVEL UP.**

PLAYZONE is a responsive gaming and entertainment platform built with React, TypeScript, Vite, and React Router.

## Stage 1 — UI/UX & Foundation

- 57 catalog entries across 7 categories.
- Responsive home page, category discovery, and game catalog.
- Search by game title, description, and category.
- Category filtering, reset, and safe category deep links.
- Individual game detail routes and fallback for unknown routes.
- Responsive desktop navigation, mobile bottom navigation, and footer.
- Fully playable Neon Snake with keyboard/touch controls, food, growth, collision, score, and restart.
- Fully playable Space Shooter with movement, shooting, enemy waves, score, and game-over/restart.
- Correct 3×3 Tic Tac Toe with player/computer turns, win/draw detection, and replay.
- Connect Four with horizontal, vertical, and diagonal four-in-a-row detection and replay.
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

GitHub Actions runs both checks on branch pushes and pull requests.

## Later stages

Full game mechanics for the complete game catalog, authentication, persistent accounts, database integration, online leaderboards, gamification, and admin tools are planned for later stages. Stage 1 interaction previews should not be mistaken for the completed versions of all 57 games.
