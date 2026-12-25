# Planet Coaster 2 — 건설 경영: 컨텍스트 도구와 3D 미리보기

출시: Nov 6, 2024 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/2688950/)



**장르:** simulation, strategy

**화면:** hud, inventory, map

**플레이어의 결정:** 배치 후보·위치와 비용 결정



## 실제 퍼블리셔 공개 UI

[![3D 테마파크 장면이 우선이고, 하단에 배치 후보 도구 띠와 우측 속성 패널이 있다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/587c98479eb40f66f0d2cdd43778293159a639f6/ss_587c98479eb40f66f0d2cdd43778293159a639f6.600x338.jpg?t=1796814336)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/587c98479eb40f66f0d2cdd43778293159a639f6/ss_587c98479eb40f66f0d2cdd43778293159a639f6.1920x1080.jpg?t=1796814336)

*3D 테마파크 장면이 우선이고, 하단에 배치 후보 도구 띠와 우측 속성 패널이 있다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2688950/)


[![선택 구조물의 주황색 하이라이트와 우측 맥락별 수치 패널.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/a8328a36f34eb8011659df5dd2b9cf8b4da494b2/ss_a8328a36f34eb8011659df5dd2b9cf8b4da494b2.600x338.jpg?t=1796814336)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/a8328a36f34eb8011659df5dd2b9cf8b4da494b2/ss_a8328a36f34eb8011659df5dd2b9cf8b4da494b2.1920x1080.jpg?t=1796814336)

*선택 구조물의 주황색 하이라이트와 우측 맥락별 수치 패널.* · [퍼블리셔 출처](https://store.steampowered.com/app/2688950/)


[![지도가 분석 오버레이 색으로 전환된다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/19e25646147308bcd230728f7704a71625c94c6d/ss_19e25646147308bcd230728f7704a71625c94c6d.600x338.jpg?t=1796814336)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/19e25646147308bcd230728f7704a71625c94c6d/ss_19e25646147308bcd230728f7704a71625c94c6d.1920x1080.jpg?t=1796814336)

*지도가 분석 오버레이 색으로 전환된다.* · [퍼블리셔 출처](https://store.steampowered.com/app/2688950/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 큰 3D 건설 월드에 클릭/포커스 상태에 따라 도구 띠와 상세 패널 제공. 프리뷰와 유효성·비용을 건설 위치 근처에서 표시. 분석 뷰는 별도 토글.

- **입력·상태:** 도구 선택→배치 후보→회전/이동→유효성 체크→확정; 목록으로 돌아올 때 포커스와 필터 복구. 패드/마우스 zoom·pan을 분리.

- **검수:** 유효/충돌/범위 밖/예산 부족, 설치 전 미리보기와 이후 실제 객체 생성·비용 1회 차감. 취소 후 후보 제거.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
