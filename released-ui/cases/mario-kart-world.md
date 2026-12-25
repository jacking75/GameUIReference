# Mario Kart World — 아케이드 레이싱: 모드와 여러 플레이어

출시: 2025-06-05 · 확인 플랫폼: Nintendo Switch 2 · [공식 출시/제품 정보](https://www.nintendo.com/us/store/products/mario-kart-world-switch-2/)



**장르:** racing, sports

**화면:** character-select, hud, level-select, lobby, main-menu, pause, settings

**플레이어의 결정:** 누가 준비됐고 다음 경기에서 무엇을 선택할지 결정



## 실제 퍼블리셔 공개 UI

[![분할 화면에서 각 플레이어의 코인·랩 정보가 각 화면 하단에 독립적으로 표시된다.](https://assets.nintendo.com/image/upload/q_auto/f_auto/c_fill,w_813/dpr_2.0/ncom/en_US/articles/2025/get-to-know-the-multiplayer-modes-in-mario-kart-world/1184x666_MKmultiplayer_screen_1)](https://assets.nintendo.com/image/upload/q_auto/f_auto/c_fill,w_813/dpr_2.0/ncom/en_US/articles/2025/get-to-know-the-multiplayer-modes-in-mario-kart-world/1184x666_MKmultiplayer_screen_1)

*분할 화면에서 각 플레이어의 코인·랩 정보가 각 화면 하단에 독립적으로 표시된다.* · [퍼블리셔 출처](https://www.nintendo.com/en-ca/whatsnew/get-to-know-the-multiplayer-modes-in-mario-kart-world/)


[![좌상 아이템과 우상 타이머, 우하 지도가 경기 플레이 공간을 남긴다.](https://assets.nintendo.com/image/upload/q_auto/f_auto/c_fill,w_813/dpr_2.0/ncom/en_US/articles/2025/get-to-know-the-multiplayer-modes-in-mario-kart-world/1184x666_MKmultiplayer_screen_3)](https://assets.nintendo.com/image/upload/q_auto/f_auto/c_fill,w_813/dpr_2.0/ncom/en_US/articles/2025/get-to-know-the-multiplayer-modes-in-mario-kart-world/1184x666_MKmultiplayer_screen_3)

*좌상 아이템과 우상 타이머, 우하 지도가 경기 플레이 공간을 남긴다.* · [퍼블리셔 출처](https://www.nintendo.com/en-ca/whatsnew/get-to-know-the-multiplayer-modes-in-mario-kart-world/)




## 공식 문서에서 확인한 항목

- [main-menu, lobby](https://www.nintendo.com/en-ca/whatsnew/get-to-know-the-multiplayer-modes-in-mario-kart-world/): 공식 설명은 로컬 2P~4P/무선/온라인 모드, 룸 생성 및 룸 ID 흐름을 구분한다.

- [settings, pause](https://en-americas-support.nintendo.com/app/answers/detail/a_id/68611/~/how-to-change-in-game-control-settings-%28mario-kart-world%29): 공식 지원은 카트 선택 또는 일시정지에서 Settings/Controller로 접근 및 플레이어별 설정을 설명한다.

- [character-select, level-select, lobby](https://en-americas-support.nintendo.com/app/answers/detail/a_id/68610/~/how-to-start-a-multiplayer-game-%28mario-kart-world%29): 공식 가이드에서 각 플레이어의 캐릭터/카트 선택 및 코스 투표/경기 모드 흐름을 확인할 수 있다.



## 코딩 에이전트에 전달할 요구사항 (설계 제안, 원작 동작 단정 아님)

- **구성:** 제목 화면과 캐릭터/카트, 인원·경기 모드 선택을 명확히 분리. 참가자별 상태를 유지하고 온라인 연결/방 ID/준비 상태는 해당 단계에만 표시. 분할 화면에서는 각자 HUD를 독립적으로 유지.

- **입력·상태:** 제목→인원/컨트롤러 확인→캐릭터/카트→경기 모드/규칙→대기→시작; P1 권한과 P2~P4 선택 분리. 각자 보조 설정 및 Back.

- **검수:** 2~4인 준비, 컨트롤러 재연결, 친구 방 비어 있음/참가/실패, 맵·규칙 확정 주체 일치. 분할 화면 안전 영역.



## 증거 범위

퍼블리셔 공개 화면의 시각 관찰 및/또는 공식 문서 확인. 게임 실행·상태 전이·내부 구현을 독립 검증하지 않았음.

이미지 저작권은 해당 권리자에게 있으며 링크만 제공한다. 원작 UI·로고·아이콘 복제 또는 자산 재사용을 허가하는 것이 아니다.
