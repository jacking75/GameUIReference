# Call of Duty: Black Ops 6 — 멀티플레이 UI: HUD와 상세 정보 화면

출시: 2024-10-25 · 확인 플랫폼: PC, PlayStation, Xbox · [공식 출시/제품 정보](https://www.callofduty.com/guides/blackops6/training/call-of-duty-guides-black-ops-6-multiplayer-how-to-play)



**장르:** shooter, action

**화면:** hud, map, results, settings

**플레이어의 결정:** 현재 경기 상태·지도·설정을 상황별로 확인



## 실제 퍼블리셔 공개 UI

이 카드에는 직접 검토한 UI 이미지가 없다. 아래 공식 문서로 이동해 확인할 수 있으며, 이미지 증거로 계산하지 않는다.



## 공식 문서에서 확인한 항목

- [hud, map, results, settings](https://www.callofduty.com/guides/blackops6/training/call-of-duty-guides-black-ops-6-multiplayer-how-to-play): 공식 UI 설명은 경기 중 미니맵과 전체 지도, 점수판·설정 메뉴를 서로 다른 화면으로 구분한다.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 실시간 HUD는 시야를 방해하지 않는 주변 정보만, 전체 지도/점수판은 명시된 입력으로 따로 열고 닫기. 대기 로비와 실제 경기 화면을 서로 다른 정보 계층으로 구성. 게임 UI 참고에만 범위를 제한.

- **입력·상태:** 실시간 입력→점수판/지도 열기→닫기→플레이 복귀, 설정을 변경할 수 있는 상태 분리, 패드 메뉴와 키보드 단축키. 화면 전환 때 입력 누출 방지.

- **검수:** 열린 UI에서 게임 월드/상태 전환이 모드 정책대로 동작. 점수판·지도·HUD 상태 일치, 설정 변경과 복원, 결과 화면 뒤로 이동.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
