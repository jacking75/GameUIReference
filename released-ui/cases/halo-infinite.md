# Halo Infinite — 멀티플레이 FPS: 로비/설정/점수판

출시: 2021-11-15 (Steam multiplayer release) · 확인 플랫폼: PC, Xbox · [공식 출시/제품 정보](https://store.steampowered.com/app/1240440/)



**장르:** shooter, action

**화면:** hud, loading, lobby, main-menu, pause, results, settings, tutorial

**플레이어의 결정:** 어떤 모드인지, 파티와 매칭 상태를 확인하고 경기 중 정보 확인



## 실제 퍼블리셔 공개 UI

이 카드에는 직접 검토한 UI 이미지가 없다. 아래 공식 문서로 이동해 확인할 수 있으며, 이미지 증거로 계산하지 않는다.



## 공식 문서에서 확인한 항목

- [main-menu, lobby, loading, tutorial, pause, settings](https://support.halowaypoint.com/hc/en-us/articles/4408368163348-Guide-to-Halo-Infinite-Menus): 공식 문서에서 Play·Customize·Community·Shop 및 플레이리스트/Fireteam, 로딩·Academy·메뉴 진입을 설명한다.

- [settings, hud](https://support.halowaypoint.com/hc/en-us/articles/4407649252116-Guide-to-Halo-Infinite-Game-Settings): HUD 마진, 점수판 hold/toggle, 적/팀 색상 등 설정 항목이 문서화되어 있다.

- [results, pause](https://support.halowaypoint.com/hc/en-us/articles/4408175405716-Halo-Infinite-Support-Glossary): 공식 용어집은 경기 후 보고서와 멀티플레이 중 메뉴에서 게임이 멈추지 않는 점을 설명한다.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 풀스크린 3D 동적 로비를 기준으로 모드/플레이리스트/파티/준비/매칭을 화면 구조에 연결. 경기 중 점수판의 상세 정보를 따로 제공하고 인게임 HUD는 핵심만 표시.

- **입력·상태:** 모드→플레이리스트→파티→매칭 시작→취소/매칭 완료→경기→결과. 방향과 확인/뒤로, Esc/패드 메뉴, 점수판 hold/toggle. 실제 온라인 경기 중 설정 화면은 일시정지를 의미하지 않음.

- **검수:** 리더 및 멤버 상태 불일치, 매칭 취소/완료 경쟁, 점수판 전환과 입력 복구, HUD 표시·색·마진 설정, 실제 경기 및 결과 화면 연동.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
