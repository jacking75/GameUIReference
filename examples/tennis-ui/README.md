# BASELINE OPEN — Tennis UI/UX prototype

A fictional Three.js tennis game, built to demonstrate GameUIReference's workflow. This is a genuine game-shaped UI shell, not a website dashboard and not a complete tennis simulator. All names, layouts, characters and assets are original procedural/vector designs.

## Run locally

Node.js 20.19+ or 22.12+ (Vite 7). In this directory:

```sh
npm ci
npm run dev
npm test
npm run build
```

Open the Vite URL. The production build in `dist/` is static and bundles Three.js 0.180.0.

- **QUICK MATCH**: select one of four fictional players, CPU opponent, hard/clay/grass court and one-game or 7-point tiebreak format.
- **UI SHOWCASE**: enter six states directly including deuce, match point, opponent match point, pause and results.
- **SPACE** or the green on-screen button simulates a player point; **L** or the other button simulates a CPU point. The score and result obey the chosen simplified match rules. No racket skill, ball physics, AI opponent or full sets are simulated.
- **Esc** pauses/back; directional keys and Enter navigate. Mouse/touch controls are present. Basic standard gamepad mappings (D-pad/stick, A select/point, X CPU point, B back, Start pause) are implemented, not verified on a physical pad.
- OPTIONS: quality, sound, motion. No accounts, server or online dependencies once bundled. Normal WebGL2 renders a procedural Three.js stadium; a projected Canvas 2D fallback shows a simplified court if GPU context creation is unavailable.

## Reference notes

See [UI design record](REFERENCE.md). The OpenGame examples are generated, not evidence of released-game behavior. No third-party game screenshots/videos/assets are included.

## Scope and checks

Node tests cover 0→15→30→40, deuce/advantage, tiebreak win-by-two, separate preset statistics and invalid/post-result input. The browser UI was checked using the Canvas fallback (cloud WebGL disabled), including menu, player/court selection, point scoring, paused input, 40-0 match point, victory, opponent match-point defeat, and return-to-menu. WebGL2 on a real GPU, physical gamepad, touch and end-user usability are not independently verified.
