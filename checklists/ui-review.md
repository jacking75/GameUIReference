# UI/UX review checklist

Run the mandatory [console-first gate](console-first.md) first. Mark each applicable item PASS / FAIL / NOT TESTED / NOT APPLICABLE and record artifact or observation.

- [ ] Main player decision and primary action recognizable; secondary content does not obscure them.
- [ ] Layout and visual style coherent with target art direction; no copying proprietary source assets.
- [ ] All visible data agrees with runtime state; empty/locked/unavailable/loading/error/success cases explicitly handled as applicable.
- [ ] Positive and negative controls: correct action advances; invalid action doesn't. Completion only on actual objective success.
- [ ] Keyboard, mouse and controller (as applicable): focus visible, order logical, no traps, back/cancel meaningful, input hints accurate, no input leaking to gameplay under modal.
- [ ] Resolution/aspect/DPI, localization/long lines and font scaling checked; text legible and contrast indicators distinguishable without relying on color alone.
- [ ] Disable state provides a reason; irreversible actions have suitable confirmation.
- [ ] Actual game UI, including overlay/DOM, visible in captures when claimed; screenshot does not substitute for dynamic input test.
- [ ] Record game revision, test fixture/state, renderer and input method; separate simulated input from actual human observation.
- [ ] Human understands the next step without coaching (only mark PASS if observed).
- [ ] Source citations and licenses checked; nothing imported without rights.
