# ECHO PROTOCOL v2 — Multiplayer FPS UI

A Three.js browser UI prototype of a conventional console multiplayer FPS: no actual combat, online services or realistic weapon logic. Version 2 replaces the original cinematic campaign menu with an original multiplayer lobby, playlist, loadouts, operator preview, player record, compact in-game HUD, scoreboard, pause, settings and match summary.

Run `npm ci`, `npm test`, `npm run dev` or `npm run build`. The production bundle is static.

Controls: mouse or arrows/Enter for focus, Esc for pause/back, Tab for scoreboard in a match, F fullscreen. In the simulated match, Space updates the counter, R refills, H simulates health loss, E and Q increment team scores. Enter to respawn when health reaches zero. UI PREVIEW STATES jumps to live, critical, empty, scoreboard, pause, victory and defeat; the preview includes explicit test buttons. Timer only runs in the normal simulated match. Settings for HUD size, contrast and hints update the screen; volume is a displayed dummy choice. Gamepad bindings are included but hardware unverified.

Three.js renders an original first-person artwork on an orthographic plane, with a CSS background fallback using the same art when WebGL is unavailable. No real FPS gameplay is implied. All player names and statistics are dummy values. See [REFERENCE.md](REFERENCE.md) for sources and design decisions.
