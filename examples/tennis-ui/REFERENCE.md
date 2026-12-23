# Tennis sample design record

## Player decision
Before a match: pick an athlete, opponent, court and format; don't bury the start action. During a match: see who serves, current score and whether the next point ends the game; no need to leave the court to read routine status. After completion: know the actual result, replay or return.

Platform: web on PC / responsive layouts. Inputs: keyboard, mouse/touch and basic gamepad mapping. Visual direction: premium console sports presentation, dark navy and fluorescent tennis-ball lime, with large italic result typography and a coherent single accent. The V1 multi-card setup and framed modal looked like a web app; V2 replaces them with full-screen title key art, one focused selected athlete with a roster strip, sequential opponent/court selection, a minimal in-match broadcast HUD and a left-side pause overlay over the game. Confirm/back and controller/keyboard focus are consistently indicated. UI SHOWCASE is a developer-facing entry point, not a dashboard.

## Source discovery

- OpenGame [Tour of Five Surfaces](https://opengame.io/gui/set/tour-of-five-surfaces): synthetic set inspired by Virtua Tennis: World Tour, lists title/menu/roster/court/HUD/results/settings. Selected as a discovery source for coherent screen families, not authentic game behavior.
- OpenGame [Baseline Heat 2001](https://opengame.io/gui/set/baseline-heat-2001): synthetic styling reference page, lists sports score bugs and result screens. Its source labels are evidence of categories, not measured UX.
- [TopSpin 2K25 official publisher Steam page](https://store.steampowered.com/app/1785650/TopSpin_2K25/): shipped tennis title and controller context; gallery/media were not replayed or used as assets.
- Other GameUIReference sources remain in the root catalogue. No claim of an inspected screenshot or full match flow from an inaccessible site.

The Tennis UI is an original layout and design; no source media was copied. Hero and four fictional player portraits were generated as original art for this sample (WebP format); the match court remains a live Three.js scene with 2D projection fallback. Do not confuse the original key art with real-time rendering. Source page metadata informed the selection of screens, while the runtime rules below control actual UI states. This small prototype does not claim visual superiority or exact resemblance to any game.

## State contract (own runtime)
| State | Cue | Next action | Expected outcome |
| --- | --- | --- | --- |
| Start 0-0 | ready to serve; names/score | player or CPU point | 15-0 or 0-15 |
| 40-40 | DEUCE | point by either side | AD-40 or 40-AD; no completion |
| 40-15 | MATCH POINT | next player point | VICTORY; result 1-0 |
| 15-40 | BREAK POINT | next CPU point | DEFEAT; result 0-1 |
| Paused | full modal | resume / quit confirmation / restart | no score mutation on point key while paused |
| Completed | victory or defeat, score, simulated points | replay or return | completed score cannot be changed; replay resets |

Preset points are not counted as events in the result's awarded-points statistics. Basic rules have automated tests. Browser state and screenshots were checked in Canvas fallback, not a physical GPU; no real player usability evidence.

## Console-feel acceptance

Desktop browser visually reviewed title, main menu, focused athlete, court, HUD, pause and victory/defeat. Keyboard Right changed the selected athlete and Enter advanced; opponent prevented same-player selection; the CLAY choice changed match presentation. Space scored 15 and pause blocked L; victory and defeat followed rule state. Cloud GPU was disabled, so the rendered court here was the projection fallback. Actual WebGL, physical pad, mobile device and human preference remain unverified.
