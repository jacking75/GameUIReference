# Gran Turismo 7 — 레이싱 HUD·경기 진입: 경주 조건과 계기판

출시: 2022-03-04 · 확인 플랫폼: PS4, PS5 · [공식 출시/제품 정보](https://www.gran-turismo.com/us/products/gt7/)



**장르:** racing, simulation

**화면:** hud, level-select, lobby, pause, settings

**플레이어의 결정:** 경주 전 참가 요건을 확인하고 주행 중 속도·기록을 읽음



## 실제 퍼블리셔 공개 UI

이 카드에는 직접 검토한 UI 이미지가 없다. 아래 공식 문서로 이동해 확인할 수 있으며, 이미지 증거로 계산하지 않는다.



## 공식 문서에서 확인한 항목

- [hud](https://www.gran-turismo.com/ie/gt7/manual/race/02): 공식 Race Screen 설명은 속도·기어·랩/구간 기록·주행 보조·MFD를 구분한다.

- [pause, settings](https://www.gran-turismo.com/us/gt7/manual/race/01): 공식 Quick Menu는 경주 전 설정, 참가 및 레이스 정보를 분리한다.

- [level-select](https://www.gran-turismo.com/us/gt7/manual/worldcircuit/02): 공식 Event Selection은 참가 조건 및 선물 획득 여부를 표시하며 조건 미충족 항목은 빨간색으로 표시한다.

- [lobby](https://www.gran-turismo.com/gb/gt7/manual/multiplayer/06): 공식 Room Screen은 호스트, 참가, 채팅, 관람 등 실제 룸 동작을 구분한다.

- [hud](https://www.gran-turismo.com/us/gt7/manual/race/04): 컨트롤러 방향 버튼으로 주행 중 MFD 기능을 전환할 수 있다는 설명이 있다.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 대시보드 카드가 아닌 실제 트랙/차량 중심. 경주 전 참가 요건, 차량·코스/보상 및 유효/불가 상태. 주행 중 속도·기어·랩·타임·순위·MFD를 우선, 추가 데이터는 요청했을 때만 표시.

- **입력·상태:** 경기 선택→참가 조건→차량 선택→퀵 메뉴→시작→결과. 패드 버튼으로 MFD의 그룹을 전환, 게임 내 주행 입력과 메뉴 입력 분리.

- **검수:** 차량 요건 불충족, 경주 진입 및 취소, 속도/기어/랩 기록, MFD 전환, 중단/종료 후 재진입. 실제 주행과 UI 데이터 일치.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
