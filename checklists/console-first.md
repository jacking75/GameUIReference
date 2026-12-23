# Console-first gate (mandatory default)

The goal of this repository is to stop AI coding agents from producing web-app-looking interfaces when making games. Implementing a game with HTML, CSS, Three.js, Canvas, React, or any other web stack **does not mean designing a website**. The product is a game. Treat console-game UI and UX as the default visual and interaction target, including PC and browser delivery.

## Before making UI
- Identify the game genre, fantasy, camera, platform/input, viewing distance, screen role and player's primary decision.
- Inspect at least one relevant **shipped-game** screen where permitted. Select one anchor, not a collage of references. If unavailable, say so; use a permitted generated concept as style evidence only. Do not claim an unseen screenshot is observed.
- List what the reference does well, what the target game needs differently, and what not to copy. Define visual intent in terms of composition, pacing, feedback and focus, not just colors.
- Sketch one full-screen composition; decide the dominant content (arena, character, map, objective) and one main action. Separate distinct player decisions into scenes where sensible.

## Common failure: UI looks like a web app
Reject and redesign if the screen defaults to a website shell (navbar/sidebar, page heading plus repeated cards, utility toolbar, equal-weight information panels, generic rounded dashboard widgets or large form), especially if a small menu overlays an otherwise empty page. Replacing blue with neon or adding a screenshot as background is not sufficient. A game-specific inventory grid or strategy dashboard can be valid; justify it by task and reference.

## Console interaction standard
- Directional focus is visible; keyboard/gamepad confirm, cancel and back are consistent. Avoid hover-only actions. Focus should follow the meaningful selection and survive screen transitions; keep disabled choices explanatory.
- Use a consistent on-screen control legend (A/B, Enter/Esc, actual device button meaning). Pointer remains supported on PC/web. Touch and accessibility alternatives should not turn the primary console composition into a website layout.
- Make the focus state, scene transitions and result feedback noticeable with sound/animation only when useful; respect reduced motion and sound settings. Pause and modal states prevent gameplay input leakage.
- Gameplay HUD should leave the world visible, surface critical information and the next action, with stable position and readable contrast. Test normal, critical, ready, error and completed states as relevant.

## Required visual rejection pass
Capture actual rendered title, menu, setup and relevant gameplay/result states. Compare the actual build to the chosen reference's structure, not its IP or pixels. Record for each:
- GAME-LIKE / WEB-APP-LIKE / NOT REVIEWED (human judgment, not a universal numerical score)
- concrete visual reason (e.g. "generic card grid with equal hierarchy" / "large selected character, clear roster and confirm")
- evidence path and next change
- state/input test status

If a screen reads as a dashboard or website and this isn't a documented genre-specific choice, revise it before handing it over. Separate real state behavior, visible UI and human playability. Don't claim physical controller or real-user usability testing if unobserved.

## Worked contrast
[BASELINE OPEN](../examples/tennis-ui/README.md): a web game that originally looked too much like a web app. V2 uses full-bleed title/menu art, one selected athlete with a roster strip, separate opponent/court steps, a compact broadcast score and unframed pause overlay. It still uses Three.js and ordinary browser technology. Art alone is not the fix: focus/confirm/back and actual scoring states must match.

## Genre gate
Read [genre-specific.md](genre-specific.md) before designing. A console-like screen that could be exchanged with another genre's screen after hiding art and labels still needs genre-specific justification. See the [FPS remake](../examples/fps-ui/REFERENCE.md).
