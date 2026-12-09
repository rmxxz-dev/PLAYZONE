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
- Playable Neon Snake and Space Shooter.
- Correct 3×3 Tic Tac Toe with player/computer turns, win/draw detection, and replay.
- Connect Four with horizontal, vertical, and diagonal four-in-a-row detection and replay.
- Automated catalog integrity check and production build in GitHub Actions.

## Stage 2 — Arcade gameplay expansion (in progress)

- Add playable browser mechanics for Brick Breaker, Whack-a-Mole, Dodge Drop, Flappy Rocket, Bubble Pop, Meteor Escape, Fruit Slice, Light Runner, and Music Tiles.
- Keep the existing 57-game catalog, routes, visual identity, and mobile navigation.
- Use timed rounds, scoring, restart, and touch-friendly controls.
- Expand the remaining Puzzle, Brain, Casual, Sports, Racing, and Strategy games in subsequent Stage 2 batches.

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

Authentication, persistent accounts, database integration, online leaderboards, broader gamification, and admin tools are planned after the core game mechanics are complete. Current game scores are session-only and are not an online leaderboard.
