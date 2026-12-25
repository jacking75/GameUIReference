# It Takes Two — 2인 협동: 분할 화면과 세계형 피드백

출시: Mar 25, 2021 · 확인 플랫폼: PC · [공식 출시/제품 정보](https://store.steampowered.com/app/1426210/)



**장르:** platformer, adventure

**화면:** hud

**플레이어의 결정:** 두 플레이어 각자의 진행 공간·공동 정보 이해



## 실제 퍼블리셔 공개 UI

[![게임 공간 속 화면에 막대 형태의 미니게임 정보를 배치한다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_3e59753eefaba9a7704a18e902b48e8d38e95e0b.600x338.jpg?t=1796999535)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_3e59753eefaba9a7704a18e902b48e8d38e95e0b.1920x1080.jpg?t=1796999535)

*게임 공간 속 화면에 막대 형태의 미니게임 정보를 배치한다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1426210/)


[![두 시점이 수직으로 나뉘어 각 플레이어 공간을 동시에 보여준다.](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_fdac523e3ea4d2f32a44449bb8c224857563bd7d.600x338.jpg?t=1796999535)](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_fdac523e3ea4d2f32a44449bb8c224857563bd7d.1920x1080.jpg?t=1796999535)

*두 시점이 수직으로 나뉘어 각 플레이어 공간을 동시에 보여준다.* · [퍼블리셔 출처](https://store.steampowered.com/app/1426210/)




## 공식 문서에서 확인한 항목

- 별도 공식 동작 문서 없음. 위 화면의 시각적 구성만 확인.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 분할 시 양측 각각 독립 좌표계/플레이어 상태, 공동 정보만 공유 축에 배치. 레벨 내 미니게임은 공간 속 피드백을 먼저 활용.

- **입력·상태:** 각 플레이어 컨트롤러 식별, 준비/확정 충돌 방지, 한 플레이어 입력이 상대 화면의 포커스를 바꾸지 않도록.

- **검수:** 한쪽 빠른 입력·일시정지·다른 쪽 연결 해제, 분할/합쳐지는 카메라 전환에서 HUD safe area와 소유권 유지.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
