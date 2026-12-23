# Genre-specific UI gate

Console-like is necessary, not sufficient. A tennis menu, RPG inventory and multiplayer shooter should not share the same composition merely because all are games.

## Inspect before designing
- Identify genre **and subgenre/game loop** (e.g. online arena FPS, campaign FPS, tactical round-based FPS). They differ in screen relationships, controls and steady-state HUD.
- For each major screen family (front end/lobby, setup/customization, gameplay, pause/map, match result), inspect a relevant shipped-game visual where permitted. One game can cover several families; a HUD reference alone cannot validate a menu.
- Pick one coherent game or family as the primary anchor. Label limited secondary references by screen/purpose. Synthetic concepts are supplements, never proof of shipped conventions.
- Record the observed arrangement and player decision, not just color, type or art. A reference link without inspecting the relevant screen is discovery only.

## Similarity rejection pass
Compare rendered screenshots at the same aspect ratio against another genre and the actual genre reference. Mentally hide the game title, artwork, color and logo. If the layout is interchangeable with an unrelated game, explain why the same structure suits both player decisions or redesign it. Do not satisfy console-first by repeatedly applying a cinematic hero, giant italic headings, left stacked menu, bottom strip and result poster.

For example:
- **Multiplayer FPS:** playlist and party presence in lobby, quick match entry, compact score/time/health/resource HUD, map or contextual overlays, team scoreboard and personal result stats. Keep developer test controls out of the normal HUD.
- **Campaign FPS:** objective/navigation hierarchy, checkpoint/difficulty and narrative progress; no party or match scoreboard without a reason.
- **Tennis:** athlete/opponent and court selection, score/serve information, replay/results appropriate to tennis. Do not import this wizard into unrelated game genres.

Use these as questions, not as required components for every product. Verify actual game rules and selected shipped references. For unusual genres or unavailable sources, state the gaps and provide a justified original solution.

Document each reviewed screen: anchor, observed genre convention, original implementation, screenshot path, state/input evidence, and remaining limitations. See [FPS V2 reference record](../examples/fps-ui/REFERENCE.md) for a correction prompted by the original cross-genre resemblance.
