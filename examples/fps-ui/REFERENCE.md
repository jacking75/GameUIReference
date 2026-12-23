# Console-first reference notes

The project applies GameUIReference's console-first policy: cinematic world as the dominant canvas, state-specific information hierarchy, directional focus, action hints and deliberate full-screen transitions. Avoid persistent app navigation, floating card dashboards and identical styling for every game state.

## References
- [Titanfall 2 — Pilot HUD](https://interfaceingame.com/screenshots/titanfall-2-pilot-hud/): inspected screenshot. Key visual observations: a small central reticle, compact equipment/status cluster near an edge, context text near the upper edge and a largely unobstructed world. Adapted these spatial principles, not the original theme, layout or assets.
- [OpenGame — Wallrun Transfer](https://opengame.io/gui/set/wallrun-transfer): indexed concept set for shooter menu, loadout, pause and result coverage. Concept reference, not evidence of a shipped game's behavior.
- The prototype's artwork is original generated sci-fi imagery; no source screenshots or third-party UI assets are included. No interaction claims are inferred from stills.

## Verification
Unit tests cover the deterministic dummy state (resource counter, recharge, health and objective/result logic). Browser inspection checked the title, mission and equipment selection, HUD, changing energy count, map, pause and successful extraction. The visual inspection used the WebGL-unavailable illustration fallback; hardware gamepad and live GPU rendering remain unverified.
