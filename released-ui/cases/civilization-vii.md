# Sid Meier's Civilization VII — 4X: 결정별 밀도 높은 패널

출시: Feb 10, 2025 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/1295660/)



**장르:** strategy, simulation

**화면:** dialogue, progression, quest

**플레이어의 결정:** 어떤 지도 목표/성장 경로/외교 결정을 할지



## 실제 퍼블리셔 공개 UI

[![외교 상황에서 양쪽 인물과 가운데 결정 선택 영역이 지도 배경에 겹친다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/a8e4b446968bd5b29c7d8562b1cdc655de2798bf/ss_a8e4b446968bd5b29c7d8562b1cdc655de2798bf.600x338.jpg?t=1792718077)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/a8e4b446968bd5b29c7d8562b1cdc655de2798bf/ss_a8e4b446968bd5b29c7d8562b1cdc655de2798bf.1920x1080.jpg?t=1792718077)

*외교 상황에서 양쪽 인물과 가운데 결정 선택 영역이 지도 배경에 겹친다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1295660/)


[![여러 색상의 선택 노드가 큰 계층 그래프로 배열된다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/6461e684c0ddb02f3058ea0a4d3d7a7eb3167759/ss_6461e684c0ddb02f3058ea0a4d3d7a7eb3167759.600x338.jpg?t=1792718077)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/6461e684c0ddb02f3058ea0a4d3d7a7eb3167759/ss_6461e684c0ddb02f3058ea0a4d3d7a7eb3167759.1920x1080.jpg?t=1792718077)

*여러 색상의 선택 노드가 큰 계층 그래프로 배열된다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1295660/)


[![분류된 목표/경로가 여러 열로 정리되는 분석 화면.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/925610202aa7ff380a8a62100262605e9049fd40/ss_925610202aa7ff380a8a62100262605e9049fd40.600x338.jpg?t=1792718077)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/925610202aa7ff380a8a62100262605e9049fd40/ss_925610202aa7ff380a8a62100262605e9049fd40.1920x1080.jpg?t=1792718077)

*분류된 목표/경로가 여러 열로 정리되는 분석 화면.* · [퍼블리셔 출처](https://store.steampowered.com/app/1295660/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 전략 화면에서 표·카드·트리는 허용하지만 각 패널은 턴·외교·목표 상태에 직접 연결. 현재 선택, 선행 조건, 다음 결과를 계층화.

- **입력·상태:** 지도 이동 후 외교 모달 진입, 그룹 탭 전환, 확인/취소; 모달 닫으면 원래 지도·초점 복원.

- **검수:** 잠긴 성장 옵션·충족 조건·턴 정보 정확. 외교 선택은 상태를 실제로 변경하고 다른 선택지와 혼동되지 않음.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
