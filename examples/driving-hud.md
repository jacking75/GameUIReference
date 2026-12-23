# Example: mission-driving HUD (fictional test fixture)

Request: PC arcade driving, gamepad first, paint three fields. Search `python3 tools/ui_ref.py search --screen hud --genre racing --platform PC --input gamepad` and `--screen quest`. Inspect a racing HUD for spacing/legibility, then an objective UI for next-action feedback. One anchor, optional supporting objective reference. Do not claim any particular shipped game's behavior until seen.

The fictional game requires >=216 painted marks and >=64 in each field. Once qualified, drive to the submit pad and interact. HUD should emphasize the unmet requirement or next action rather than only speed or percent complete.

| Fixture | Mark count | Expected UI | Expected game state |
|---|---|---|---|
| A80/B73/C63 (216) | Sector C short | Cue C; submit locked | In progress |
| A80/B72/C64 (216) | All thresholds met | Show next destination: submit | Ready, not completed |
| Ready and actual submit interaction | 216 | Completion/reward summary | Completed |

These are proposed test cases, NOT measured playtest results. A static HUD saying 216/216 would be misleading in case one. Compare captures at all three states; separately assert the live model and objective completion. Ask an uncoached player where to go before declaring usability a pass. No asset or code from any real game is included.
