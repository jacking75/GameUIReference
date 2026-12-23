# Agent entry point

Read [SKILL.md](SKILL.md) when designing or evaluating game UI. For changes to this repository, run `python3 tools/ui_ref.py validate` and `python3 -m unittest discover -s tests -v`. Keep CLI standard-library-only, deterministic offline and JSON-first. No credentials, bulk media, scraping or runtime data from private games. Explicitly distinguish discovery link from observed evidence. Do not add non-public project details to this public repository. Do not claim UX or engine compatibility without evidence.
