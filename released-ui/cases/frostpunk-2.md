# Frostpunk 2 — 도시 생존: 의미 있는 데이터 오버레이

출시: Sep 20, 2024 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/1601580/)



**장르:** strategy, simulation

**화면:** hud, map

**플레이어의 결정:** 도시의 자원/상태와 위험 구역을 판단



## 실제 퍼블리셔 공개 UI

[![지도 색상 영역과 점·기호, 왼쪽 설명, 상단 자원 수치가 결합한다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/c6ef7c158fb7021f840c9ef00331265b9a34ecf1/ss_c6ef7c158fb7021f840c9ef00331265b9a34ecf1.600x338.jpg?t=1797276661)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/c6ef7c158fb7021f840c9ef00331265b9a34ecf1/ss_c6ef7c158fb7021f840c9ef00331265b9a34ecf1.1920x1080.jpg?t=1797276661)

*지도 색상 영역과 점·기호, 왼쪽 설명, 상단 자원 수치가 결합한다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1601580/)


[![실제 도시와 상단/하단의 고정 지표가 한 화면에 표시된다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/672ff9b24ea49282857a311e0c86c94d60c311fb/ss_672ff9b24ea49282857a311e0c86c94d60c311fb.600x338.jpg?t=1797276661)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/672ff9b24ea49282857a311e0c86c94d60c311fb/ss_672ff9b24ea49282857a311e0c86c94d60c311fb.1920x1080.jpg?t=1797276661)

*실제 도시와 상단/하단의 고정 지표가 한 화면에 표시된다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1601580/)


[![같은 도시 지도에 색상 레이어를 덧씌워 구역 상태를 읽게 한다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/ss_f4e245bf6ec85b5306c789c27aadf56fe98cc1d6.600x338.jpg?t=1797276661)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/ss_f4e245bf6ec85b5306c789c27aadf56fe98cc1d6.1920x1080.jpg?t=1797276661)

*같은 도시 지도에 색상 레이어를 덧씌워 구역 상태를 읽게 한다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1601580/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 도시 지도를 중심에 두고 지도 모드와 선택 구역의 피드백을 상태 기반으로 전환, 자원 요약은 화면 테두리에 고정. 색뿐 아니라 기호와 값.

- **입력·상태:** 지도 레이어 선택→구역 클릭/포커스→구역 상세→건설/승인→복귀. 정보를 모달에 지나치게 숨기지 않기.

- **검수:** 자원 부족/건설 불가·위험 상태, 지도 레이어 전환, 구역 선택 및 현재 데이터 동기화. 카메라 이동/스케일에서 지도 아이콘 판독.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
