# ECHO PROTOCOL — FPS Console UI

A Three.js + vanilla JS sci-fi FPS interface prototype, designed as a game rather than a web dashboard. The objective is UI/UX reference, not playable combat.

## Run

```sh
npm ci
npm test
npm run dev
npm run build
```

Open the URL printed by Vite. For a production preview serve `dist/` with a static HTTP server.

## Explore
- Title, command menu, operation selection, equipment selection, in-game HUD.
- Mission map, pause menu, options, success and failure debrief.
- **UI Showcase** in the main menu jumps directly to critical HUD and debrief states.
- Use mouse or keyboard: arrows/Enter to select, Esc to return/pause, F fullscreen.
- In the dummy mission: Space changes the energy counter, R recharges, H simulates damage, E recovers a signal and then confirms extraction, M opens the map.
- Gamepad focus/navigation bindings included; actual controller hardware has not been verified.

The scene uses original artwork and a decorative Three.js world. When WebGL is unavailable an original first-person illustration preserves the UI preview. The cloud browser verified the illustration fallback, not native GPU presentation. No enemies, realistic equipment mechanics, online services or real combat are implemented.

See [REFERENCE.md](REFERENCE.md) for design decisions and reference provenance.
