# BASELINE OPEN — Tennis UI/UX prototype

A fictional Three.js tennis game, built to demonstrate GameUIReference's workflow. This is a genuine game-shaped UI shell, not a website dashboard and not a complete tennis simulator. Names and layouts are original. The menu key art and portraits are original generated illustrations; the arena is procedural Three.js geometry with a Canvas projection fallback. No third-party game art was copied.

## Run locally

Node.js 20.19+ or 22.12+ (Vite 7). In this directory:

```sh
npm ci
npm run dev
npm test
npm run build
```

Open the Vite URL. The production build in `dist/` is static and bundles Three.js 0.180.0.

- **PRESS START** → console-style main menu. **QUICK MATCH** leads through separate player, opponent and court/rules screens. Directional navigation previews the highlighted athlete; Enter/A confirms the roster selection.
- **UI SHOWCASE**: enter six states directly including deuce, match point, opponent match point, pause and results.
- **SPACE** or the green on-screen button simulates a player point; **L** or the other button simulates a CPU point. The score and result obey the chosen simplified match rules. No racket skill, ball physics, AI opponent or full sets are simulated.
- **Esc** pauses/back; directional keys and Enter navigate. Mouse/touch controls are present. Basic standard gamepad mappings (D-pad/stick, A select/point, X CPU point, B back, Start pause) are implemented, not verified on a physical pad.
- OPTIONS: quality, sound, motion. F toggles fullscreen where supported. No accounts, server or online dependencies once bundled. Normal WebGL2 renders a procedural Three.js stadium; a projected Canvas 2D fallback shows a simplified court if GPU context creation is unavailable.

## Reference notes

See [UI design record](REFERENCE.md). The OpenGame examples are generated, not evidence of released-game behavior. No third-party game screenshots/videos/assets are included.

## Scope and checks

Node tests cover 0→15→30→40, deuce/advantage, tiebreak win-by-two, separate preset statistics and invalid/post-result input. The browser UI was checked using the Canvas fallback (cloud WebGL disabled), including title→menu, keyboard roster selection and confirmation, opponent and court steps, point scoring, paused input, 40–0 match point, victory and opponent match-point defeat. The previous web-card layout was replaced with cinematic title art, focused player presentation, sequential screens, minimal broadcast HUD and a left-side pause overlay. WebGL2 on a real GPU, physical gamepad, touch and end-user usability are not independently verified.
