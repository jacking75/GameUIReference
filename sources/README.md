# Sources: retrieval and provenance

The [source registry](../catalog/sources.json) records access modes and original URLs. Use the exact source page for observations; catalogue entries are gateways. Record a date when you actually inspect a page.

| Evidence | Meaning | Does not prove |
|---|---|---|
| shipped_reference | A screenshot or recording of a real game's UI, if actually verified | Interaction behavior from a still, suitability for a new game |
| generated_style_reference | AI-produced concept or mock gameplay | A released game's actual interaction |
| stock_asset_reference | Licensed/stock style sample | Usability, rights to redistribute without license |
| own_runtime_evidence | Your implementation's inspected state, trace or capture | Human usability unless actually tested |
| guideline | Design or accessibility guidance | A tested pass |

OpenGame: [API docs and catalogue](https://github.com/opengamehq/game-ui-database); public GET search uses type, genre, style, platform, era, perspective, query and limit. Use `--live` to use this one provider. Inspect provider filter errors rather than broadening silently. Original screen concepts and videos are generated; [media license](https://github.com/opengamehq/game-ui-database/blob/main/LICENSE.md) differs from code MIT. Follow its notice and third-party rights rules.

Interface In Game: [terms](https://interfaceingame.com/terms-and-conditions/) prohibit automated scraping. Use the manually selected category links; if no exact link is confirmed, browse the gallery and select the element or genre. Game UI Database: manually browse if permitted; direct automated access was unavailable when this repository was prepared. No headless bypass, collector or asserted API. Magnific: inspect the individual stock license; [terms](https://www.magnific.com/legal/terms-of-use). Keep external source images out of this repository; use only licensed materials for the game. A reference link does not grant a reuse license. Never upload private game assets to a provider without authorization.

Useful extra behavioral reference: [Xbox Accessibility Guideline 112 – UI navigation](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/112). Use as guidance, not as conformance proof.
