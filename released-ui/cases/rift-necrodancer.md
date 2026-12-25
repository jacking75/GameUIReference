# Rift of the NecroDancer — 리듬: 타이밍 레인과 효율적 곡 선택

출시: Feb 5, 2025 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/2073250/)



**장르:** rhythm, action

**화면:** hud, level-select

**플레이어의 결정:** 다음 노트 타이밍과 난이도/트랙 선택



## 실제 퍼블리셔 공개 UI

[![중앙 3개 방향 레인, 좌우 캐릭터와 체력/정보, 하단 판정선이 명확하다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073250/ss_1e34d0331e3d1aa046fb2dd55d23c1abb0c75f37.600x338.jpg?t=1797375315)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073250/ss_1e34d0331e3d1aa046fb2dd55d23c1abb0c75f37.1920x1080.jpg?t=1797375315)

*중앙 3개 방향 레인, 좌우 캐릭터와 체력/정보, 하단 판정선이 명확하다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2073250/)


[![곡 목록과 난이도·포커스 표시, 트랙 미리보기/순위가 한 화면에 배치된다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073250/ss_2dbc53c066a0dabf99f981cc0baff812bbe03323.600x338.jpg?t=1797375315)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073250/ss_2dbc53c066a0dabf99f981cc0baff812bbe03323.1920x1080.jpg?t=1797375315)

*곡 목록과 난이도·포커스 표시, 트랙 미리보기/순위가 한 화면에 배치된다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2073250/)


[![판정 문구와 콤보 표시가 게임 레인에 종속된다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073250/ss_76cd1811d933326fe41f124c7cdbfdf9dcf47da9.600x338.jpg?t=1797375315)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073250/ss_76cd1811d933326fe41f124c7cdbfdf9dcf47da9.1920x1080.jpg?t=1797375315)

*판정 문구와 콤보 표시가 게임 레인에 종속된다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2073250/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 중앙 고정 리듬 레인·판정선·노트가 가장 높은 대비, 콤보/점수/생명은 주변. 곡·난이도 목록은 가독성과 포커스 강조.

- **입력·상태:** 메뉴 탐색과 레인 입력을 서로 다른 상태로 분리. 키보드/패드 레인 재매핑, 옵션에서 입력 지연 보정·프리뷰. 확인 버튼 중복 발화 방지.

- **검수:** 정확/늦음/빠름/MISS, 콤보 끊김, 판정과 실제 타임스탬프 일치, 재시도/곡 전환 후 이전 노트 제거.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
