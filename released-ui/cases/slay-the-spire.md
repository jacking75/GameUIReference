# Slay the Spire — 덱빌딩: 선택 비용과 대상

출시: Jan 23, 2019 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/646570/)



**장르:** card, roguelike, strategy

**화면:** hud, inventory, shop

**플레이어의 결정:** 사용 가능한 카드, 자원과 상점의 거래



## 실제 퍼블리셔 공개 UI

[![적과 플레이어가 중심인 전투 공간과 아래쪽 손패, 우측 Turn 종료 버튼, 위 자원 표시.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/ss_01aa3e7759e457bfbf2422f31c325d7b3ba8a6eb.600x338.jpg?t=1774015376)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/ss_01aa3e7759e457bfbf2422f31c325d7b3ba8a6eb.1920x1080.jpg?t=1774015376)

*적과 플레이어가 중심인 전투 공간과 아래쪽 손패, 우측 Turn 종료 버튼, 위 자원 표시.* · [퍼블리셔 출처](https://store.steampowered.com/app/646570/)


[![색/분류별 카드 목록과 상세 표시가 독립 화면으로 나타난다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/ss_8af73365121b1b1e2d8004fca2cbffb9b9f6d7a5.600x338.jpg?t=1774015376)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/ss_8af73365121b1b1e2d8004fca2cbffb9b9f6d7a5.1920x1080.jpg?t=1774015376)

*색/분류별 카드 목록과 상세 표시가 독립 화면으로 나타난다.* · [퍼블리셔 출처](https://store.steampowered.com/app/646570/)


[![카드 및 유물의 가격과 소지품을 배열한 상점 화면.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/ss_5b2b32f09da5a5bed99d5c5168b50fd681a4690c.600x338.jpg?t=1774015376)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/ss_5b2b32f09da5a5bed99d5c5168b50fd681a4690c.1920x1080.jpg?t=1774015376)

*카드 및 유물의 가격과 소지품을 배열한 상점 화면.* · [퍼블리셔 출처](https://store.steampowered.com/app/646570/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 손패의 카드 정보·비용·현재 에너지를 전투 화면에 결합하고, 사용 가능한 대상과 턴 종료를 분리. 카드 목록/상점은 전투와 별도 화면.

- **입력·상태:** 카드 단일 선택→대상 이동→확인(또는 뒤로); 마우스 드래그와 패드 선택이 동등한 유효성 판정 사용.

- **검수:** 자원 부족/카드 미선택/잘못된 대상에서 무효 처리, 카드 사용 후 비용·손패 1회 갱신. 상점에서 취소 가능.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
