# Tennis sample design record

## Player decision
Before a match: pick an athlete, opponent, court and format; don't bury the start action. During a match: see who serves, current score and whether the next point ends the game; no need to leave the court to read routine status. After completion: know the actual result, replay or return.

Platform: web on PC / responsive layouts. Inputs: keyboard, mouse/touch and basic gamepad mapping. Visual direction: contemporary sports broadcast, dark navy and fluorescent tennis-ball lime, with large italic result typography and a coherent single accent. Use game menus and state overlays, not a website navigation layout.

## Source discovery

- OpenGame [Tour of Five Surfaces](https://opengame.io/gui/set/tour-of-five-surfaces): synthetic set inspired by Virtua Tennis: World Tour, lists title/menu/roster/court/HUD/results/settings. Selected as a discovery source for coherent screen families, not authentic game behavior.
- OpenGame [Baseline Heat 2001](https://opengame.io/gui/set/baseline-heat-2001): synthetic styling reference page, lists sports score bugs and result screens. Its source labels are evidence of categories, not measured UX.
- [TopSpin 2K25 official publisher Steam page](https://store.steampowered.com/app/1785650/TopSpin_2K25/): shipped tennis title and controller context; gallery/media were not replayed or used as assets.
- Other GameUIReference sources remain in the root catalogue. No claim of an inspected screenshot or full match flow from an inaccessible site.

The Tennis UI is an original layout and design; no source media was copied. Source page metadata informed the selection of screens, while the runtime rules below control actual UI states. This small prototype does not claim visual superiority or exact resemblance to any game.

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
