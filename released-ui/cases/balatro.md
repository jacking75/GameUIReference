# Balatro — 덱빌딩: 카드 자체가 플레이 공간

출시: Feb 20, 2024 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/2379780/)



**장르:** card, roguelike, strategy

**화면:** hud, inventory, shop

**플레이어의 결정:** 손패로 점수 목표를 달성하고 상점에서 다음 선택



## 실제 퍼블리셔 공개 UI

[![왼쪽 목표/점수/남은 행동, 중앙 카드 보드, 위 조커와 아래 손패가 분리된다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/96208723dbedef49d71bf1b0a74aee1689018c50/ss_96208723dbedef49d71bf1b0a74aee1689018c50.600x338.jpg?t=1790693638)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/96208723dbedef49d71bf1b0a74aee1689018c50/ss_96208723dbedef49d71bf1b0a74aee1689018c50.1920x1080.jpg?t=1790693638)

*왼쪽 목표/점수/남은 행동, 중앙 카드 보드, 위 조커와 아래 손패가 분리된다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2379780/)


[![손패와 비활성 행동 영역, 필요 카드 수 안내가 같은 화면에 보인다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_075cb45cbfa97d8139fb11f21667d6e35f908640.600x338.jpg?t=1790693638)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_075cb45cbfa97d8139fb11f21667d6e35f908640.1920x1080.jpg?t=1790693638)

*손패와 비활성 행동 영역, 필요 카드 수 안내가 같은 화면에 보인다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2379780/)


[![덱의 카드 구성과 분류 탭을 별도 화면으로 표시한다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_ae055e0e583ac65000920ce33511df73f40814f4.600x338.jpg?t=1790693638)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_ae055e0e583ac65000920ce33511df73f40814f4.1920x1080.jpg?t=1790693638)

*덱의 카드 구성과 분류 탭을 별도 화면으로 표시한다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2379780/)


[![상점이 기존 점수 축을 유지하면서 구매 카드와 팩을 중심에 둔다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_ddee13031ad8ba66ac7806a46f6e5519d32e767d.600x338.jpg?t=1790693638)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_ddee13031ad8ba66ac7806a46f6e5519d32e767d.1920x1080.jpg?t=1790693638)

*상점이 기존 점수 축을 유지하면서 구매 카드와 팩을 중심에 둔다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2379780/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 게임 보드, 카드 손패·현재 조합·목표·남은 기회를 고정 배치. 카드가 선택될 때 명확한 높이/외곽 변화, 불가 행동은 이유 표시. 상점은 카드 중심.

- **입력·상태:** 패드 그룹 이동과 마우스 클릭/드래그의 선택 상태 공유. 선택→해제→확인→결과, 덱 미리보기 후 복귀.

- **검수:** 선택 카드 수 제한과 조합 점수·잔여 기회·금액 정확, 조건 미충족 플레이 비활성, 구매 비용 부족·취소 처리.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
