# GameUIReference

## 출시 게임 실제 UI/UX (우선 참고)

- [32개 출시작 UI/UX 사례](released-ui/README.md): 실제 퍼블리셔 공개 UI 69장(28개 게임), 나머지 4개는 공식 문서 근거.
- [실제 스크린샷 갤러리](released-ui/gallery.md): 장르별 화면을 바로 확인하고 개별 카드로 이동.
- [웹앱과 게임 UI의 차이 / 코딩 에이전트 구현·검수 기준](released-ui/anti-web-app.md)
- [검색용 데이터](catalog/released-cases.json): 화면·장르·플랫폼·게임명·UI 특징 검색.

```bash
python tools/ui_ref.py cases --genre fighting --screen hud
python tools/ui_ref.py cases --screen settings --query F1
```

기존 검색 경로는 유지한다. 먼저 실제 출시 사례를 선택해 관찰 근거와 새 게임의 설계 요구사항을 구분한다.

**Game UI/UX reference research for AI coding agents.**
게임 UI/UX를 만들 때 AI 코딩 에이전트가 적합한 레퍼런스를 찾고, 플레이어의 의사결정에 맞게 설계하고, 실제 빌드에서 검증하도록 돕는 엔진 독립형 프로젝트입니다.

## Core purpose: Stop web-app-looking game UI

**게임을 HTML/CSS, Three.js, React 등으로 만들더라도 웹앱 같은 UI를 만들어서는 안 됩니다.** AI coding agents tend to default to familiar website shells, panels and card grids. This project exists specifically to prevent that. Default to the visual and interaction conventions of relevant shipped console games, regardless of the target platform or rendering stack. Use [the mandatory console-first gate](checklists/console-first.md) and [machine-readable design policy](catalog/design-policy.json); document only justified genre-specific exceptions.

**Genre-specific gate:** even a console-like game UI must resemble the intended genre's screen hierarchy and decisions, not a reusable skin from another game. See [genre-specific UI gate](checklists/genre-specific.md).

## Why this exists

A screenshot can inspire layout and visual style, but it cannot prove that a player can complete a task. GameUIReference combines reference discovery, source provenance, reusable interaction patterns, and game-specific acceptance checks. It does not copy other games' assets or generate final art automatically.

## Reference sources

| Source | Best for | Evidence type / access |
|---|---|---|
| [Magnific – MMO game UI](https://www.magnific.com/free-photos-vectors/mmo-game-ui/2) | Frames, buttons, icons, visual style | Stock/style reference; manual browse, verify individual asset license |
| [OpenGame GUI](https://opengame.io/gui) | Coherent generated concepts, searchable UI sets | **AI-generated**, not screenshots or footage of a released game; official public API, CLI, MCP |
| [Game UI Database](https://www.gameuidatabase.com/) | Released-game UI reference | Manual browsing where permitted; no collector/API verified |
| [Interface In Game](https://interfaceingame.com/) | Real game screenshots by genre and element | Manual links only; [terms prohibit scraping](https://interfaceingame.com/terms-and-conditions/) |
| [Gamelooks](https://gamelooks.dev/game-ui) | HUDs, menus, shops and maps of released games, by screen type | Pictures of real games; manual browsing, or a hosted MCP server with an account. Closed source, the full library is paid |

See [source policy](sources/README.md) and [machine-readable sources](catalog/sources.json). The OpenGame [upstream database](https://github.com/opengamehq/game-ui-database) already provides a large searchable catalogue. This project consumes that service optionally, not a mirror. [game-ux-ui-skill](https://github.com/SillyToolValley/game-ux-ui-skill) is a useful related anchor-first workflow; our focus is attaching source evidence to the **player's next decision and real game-state checks**.

## Quick start

Requires Python 3.10+; no dependencies or API key for local commands. On Windows use `py -3` instead of `python3` if needed.

```sh
git clone https://github.com/jacking75/GameUIReference.git
cd GameUIReference
python3 tools/ui_ref.py validate
python3 tools/ui_ref.py policy
python3 tools/ui_ref.py types
python3 tools/ui_ref.py search --screen hud --genre racing --platform PC --input gamepad
python3 tools/ui_ref.py search --screen 인벤토리 --genre rpg --source interfaceingame
```

Optional, explicitly online: use the provider's public API rather than crawling a gallery.

```sh
python3 tools/ui_ref.py search --screen hud --genre racing --source opengame --live --limit 5
```

Local search returns JSON with a selected interaction pattern, a filtered shortlist of curated page pointers and four tagged discovery routes (or selected source), search hints, and acceptance conditions. Results are **routes, not inspected screenshots**. Genre/platform/style are hints for manual sites; OpenGame accepts documented filters but input device is not an API filter. On API error, the CLI returns the local routes with `status: partial`, explicit error, and exit code 2. A successful live result is generated concept evidence only. If the host cannot reach the API, use permitted manual browsing. No download or external request by default.

Run tests:
```sh
python3 -m unittest discover -s tests -v
```

## Use with a coding agent (Codex, Claude Code, others)

Clone this repository beside the game checkout or vend a copy into your project. Ask the agent to read [SKILL.md](SKILL.md) (or copy this skill folder with its relative resources to your agent's supported skills directory). Nothing requires a particular AI vendor, MCP connection, or engine. Example:

> Read GameUIReference/SKILL.md. Apply the console-first gate even though the game runs in a browser. Design a PC arcade-driving HUD with controller-first controls. Search reference routes, pick one relevant visual anchor, document why, then implement original UI and verify actual player states (locked, ready, completed). Do not copy source images into the game.

The agent must reject a generic web-app shell unless explicitly justified by game genre. Search using the requirements, inspect a few candidates (never falsely report inaccessible refs as observed), choose one coherent anchor and optionally one or two limited supports, capture its own implementation, and report behavioral checks separately from visual quality.

## What is included

- [16 screen patterns](catalog/patterns.json): HUD, inventory, main menu, map, objectives, dialogue, settings, shop, results, skills, lobby, tutorial, character / level selection, pause, loading. English and Korean aliases.
- [Agent skill](SKILL.md) and [agent instructions](AGENTS.md).
- [Source guide](sources/README.md), [pattern guide](patterns/README.md), [review checklist](checklists/ui-review.md).
- [Reference/implementation record template](templates/reference-record.md).
- [Worked driving-HUD example](examples/driving-hud.md), using fictional program states to explain acceptance. No real game run claimed.
- [Seed reference catalogue](catalog/references.json): game/concept page pointers with genre and screen tags, explicitly marked as listing/API metadata only (not an inspected screenshot). Expand by adding verified page pointers, not images.
- Python CLI, tests, and CI.

## Interactive sample: BASELINE OPEN Tennis

[Try the Three.js tennis UI prototype locally](examples/tennis-ui/README.md). It includes player/court selection, a working dummy scoring flow, HUD, pause, victory/defeat, settings and direct state presets, with a cinematic title, full-screen athlete selection, gamepad-first navigation, original art and procedural court, plus [reference decision record](examples/tennis-ui/REFERENCE.md). No full tennis gameplay required.

## Interactive sample: ECHO PROTOCOL (FPS)

[Try the Three.js console FPS UI prototype locally](examples/fps-ui/README.md). V2 is based on shipped multiplayer FPS references: playlist/party lobby, loadouts, operator preview, compact score/time HUD, team scoreboard, pause, settings and match recap. The previous campaign-like composition was replaced after it resembled the tennis sample. Dummy state transitions only; no combat. See [reference decision record](examples/fps-ui/REFERENCE.md).

## Design principles

1. A web implementation is **not** a website visual brief. Use a console-game composition, focus-first controls and real state feedback.
2. Solve a player decision, not a picture.
3. Separate shipped screenshots, synthetic styling examples, stock assets, standards, and your own runtime evidence.
4. Prefer a single strong visual anchor. If more support is needed, name its role; never blend arbitrary unrelated designs.
5. Derive content and interaction from the target game's contract. Test edge states and real inputs, not just a normal screenshot.
6. Keep original art, data, icons, names and layout composition; respect source permissions. External links are references, not included assets. No automatic scraping of other sites, no redistribution of game captures, no login credentials.
7. Report unknowns honestly. A static screenshot, a headless state test and a real player usability assessment are different evidence.

## Status

Initial working release: local reference routing and checks; optional public OpenGame API client. This is not an exhaustive database or a measured superiority claim. Remote availability varies; tests use mocked responses rather than requiring the internet. Contributions should add verifiable source links and original design observations, not dump images. See [source policy](sources/README.md).
