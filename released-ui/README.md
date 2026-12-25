# 출시 게임 실제 UI/UX 사례

32개 출시 게임 · 28개 게임의 실제 퍼블리셔 공개 화면 69장 · 4개는 공식 문서만 확인. 이미지가 아닌 게임 타이틀·출시일만 확인한 사례는 화면 증거로 세지 않았다.

- [실제 화면 갤러리](gallery.md) — 게임별 대표 UI 스크린샷을 바로 보거나 원본 확대.
- [웹앱처럼 보이지 않는 UI/UX 설계·검수](anti-web-app.md)
- [기계 검색용 JSON](../catalog/released-cases.json)
- [기존 장르별 체크리스트](../checklists/genre-specific.md)

공개된 실제 게임 화면에서 확인 가능한 배치·정보 계층·작업 흐름과, 이를 참고해 새 게임에 적용할 **설계 제안**은 구분한다. 이미지 링크는 원작 권리자 제공 자료이며 복제/배포 권한을 보장하지 않는다. 실제 조작은 실행 검증하지 않았다. 플랫폼은 이미지/문서 출처에서 확인한 범위다.

## 장르·화면별 색인

| 게임 | 장르 | 확인 화면 | 증거 |
|---|---|---|---|
| [TEKKEN 8](cases/tekken-8.md) | fighting, action | hud | 실제 UI 2장 |
| [GUILTY GEAR -STRIVE-](cases/guilty-gear-strive.md) | fighting, action | hud | 실제 UI 2장 |
| [Deep Rock Galactic](cases/deep-rock-galactic.md) | shooter, action | character-select, inventory, progression | 실제 UI 2장 |
| [Metaphor: ReFantazio](cases/metaphor.md) | rpg, adventure | character-select, dialogue, inventory, map | 실제 UI 4장 |
| [Persona 3 Reload](cases/persona-3-reload.md) | rpg, adventure | dialogue, hud, map | 실제 UI 3장 |
| [Clair Obscur: Expedition 33](cases/clair-obscur.md) | rpg, action | hud | 실제 UI 2장 |
| [Hades II](cases/hades-ii.md) | action, roguelike, rpg | dialogue | 실제 UI 2장 |
| [Balatro](cases/balatro.md) | card, roguelike, strategy | hud, inventory, shop | 실제 UI 4장 |
| [Slay the Spire](cases/slay-the-spire.md) | card, roguelike, strategy | hud, inventory, shop | 실제 UI 3장 |
| [Dispatch](cases/dispatch.md) | simulation, strategy, adventure | character-select, dialogue, hud, map, progression | 실제 UI 4장 |
| [Sid Meier's Civilization VII](cases/civilization-vii.md) | strategy, simulation | dialogue, progression, quest | 실제 UI 3장 |
| [Frostpunk 2](cases/frostpunk-2.md) | strategy, simulation | hud, map | 실제 UI 3장 |
| [Mini Motorways](cases/mini-motorways.md) | strategy, simulation, puzzle | hud, map | 실제 UI 2장 |
| [Planet Coaster 2](cases/planet-coaster-2.md) | simulation, strategy | hud, inventory, map | 실제 UI 3장 |
| [Hollow Knight: Silksong](cases/hollow-knight-silksong.md) | platformer, action | hud | 실제 UI 2장 |
| [ANIMAL WELL](cases/animal-well.md) | platformer, puzzle, adventure | hud | 실제 UI 2장 |
| [Celeste](cases/celeste.md) | platformer, adventure | dialogue, hud | 실제 UI 2장 |
| [Rift of the NecroDancer](cases/rift-necrodancer.md) | rhythm, action | hud, level-select | 실제 UI 3장 |
| [DJMAX RESPECT V](cases/djmax-respect-v.md) | rhythm | hud, main-menu, results | 실제 UI 4장 |
| [Blue Prince](cases/blue-prince.md) | puzzle, adventure | hud, level-select | 실제 UI 2장 |
| [Sea of Stars: Sunset Edition](cases/sea-of-stars.md) | rpg, adventure | hud, progression | 실제 UI 2장 |
| [DAVE THE DIVER](cases/dave-the-diver.md) | simulation, adventure | hud | 실제 UI 1장 |
| [Cyberpunk 2077](cases/cyberpunk-2077.md) | rpg, action | character-select | 실제 UI 1장 |
| [It Takes Two](cases/it-takes-two.md) | platformer, adventure | hud | 실제 UI 2장 |
| [Unpacking](cases/unpacking.md) | puzzle, simulation | hud | 실제 UI 2장 |
| [Gran Turismo 7](cases/gran-turismo-7.md) | racing, simulation | hud, level-select, lobby, pause, settings | 공식 문서 |
| [Halo Infinite](cases/halo-infinite.md) | shooter, action | hud, loading, lobby, main-menu, pause, results, settings, tutorial | 공식 문서 |
| [Forza Horizon 6](cases/forza-horizon-6.md) | racing | hud, settings | 공식 문서 |
| [EA SPORTS F1 25](cases/f1-25.md) | racing, sports, simulation | character-select, hud, settings, tutorial | 실제 UI 2장 |
| [Mario Kart World](cases/mario-kart-world.md) | racing, sports | character-select, hud, level-select, lobby, main-menu, pause, settings | 실제 UI 2장 |
| [EA SPORTS FC 27](cases/fc27.md) | sports, simulation | hud, pause, settings, tutorial | 실제 UI 3장 |
| [Call of Duty: Black Ops 6](cases/black-ops-6.md) | shooter, action | hud, map, results, settings | 공식 문서 |

## 검색

```bash
python tools/ui_ref.py cases --genre fighting --screen hud
python tools/ui_ref.py cases --screen inventory --query Metaphor
python tools/ui_ref.py cases --screen settings
python tools/ui_ref.py search --screen hud --genre racing
```
