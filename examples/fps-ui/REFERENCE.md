# Version 2 — genre-specific FPS design

The first version was too much like the tennis prototype: giant italic title and result headline, a sequential mission/equipment wizard, ornate fictional sci-fi panels, and explicit debug controls visible in the normal HUD. A console-first gate alone is not enough; screen structure must match the intended genre and game loop.

## Primary visual references
- [Nat Dart, Modern Warfare visual design](https://natdart.com/modern-warfare) — shipped-game designer portfolio, lobby screenshot observed: horizontal game tabs, a narrow left playlist/roster, dominant in-world character scene, rank/profile and gamepad prompts. Adapted the hierarchy, not the assets or brand.
- [Call of Duty Modern Warfare, scoreboard](https://interfaceingame.com/screenshots/call-of-duty-modern-warfare-scoreboard/) — reference pointer for scoreboard screen category.
- [Halo Infinite multiplayer recap](https://www.cclonline.com/article/1988/news/ccl-gaming-pcs/halo-infinite-multiplayer-beta-a-halo-first-timer-s-review/) — screenshot observed: team match result and individual match statistics; useful for post-match hierarchy.
- [Halo Infinite multiplayer overview](https://www.windowscentral.com/halo-infinite-has-over-200k-concurrent-players-steam) — screenshot observed: compact numerical team score, timer, restrained match HUD. The reference is visual only; no real-world mechanics are implemented.
- [Halo Infinite scoreboard screenshot](https://den.dev/blog/hero-rank-halo-infinite/) — observed team and individual statistics in clearly structured groups. Adapted two-team data hierarchy.

## What changed
- Main menu is a real multiplayer lobby composition, not a cinematic landing page; tabs are game modes/customization, not a web navigation shell.
- Game state drives the visual screen: team score and time, compact map, team feed, center reticle, health and energy on the edges, full scoreboard, pause overlay, match result.
- Normal HUD has no debug toolbar. UI preview states deliberately expose test controls for inspection.
- The palette is subdued slate-blue, white and muted opposing team colors; hard edges and compact rows replace large magazine-style headings and decorative slanted buttons.
- No copied screenshots, logos, game names, or source assets. The scene and equipment artworks are originals.
- References are visual/layout observations, not claims of equivalent controls or production functionality.

## Verification
Seven state tests passed. Browser inspection checked the lobby, normal HUD, counter change, scoreboard, pause, HUD size setting, equipment choice and HUD backing values, victory/defeat, critical health, respawn and return to lobby. Browser rendered the CSS art fallback (native WebGL path not active); physical GPU, controller hardware and human player usability remain unverified. This is a UI-only simulation.
