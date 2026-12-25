#!/usr/bin/env python3
"""Link-first reference routing and optional OpenGame search. Standard library only."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
API = "https://gui.opengame.io/v1/search"
VERIFIED_ELEMENTS = {"inventory", "in-game", "main-menu", "map", "quest", "dialogue", "character"}
GENRE_ALIASES = {"레이싱":"racing","rpg":"rpg","mmorpg":"mmo","mmo":"mmo",
                 "액션":"action","fps":"shooter","슈팅":"shooter","전략":"strategy",
                 "시뮬레이션":"simulation","스포츠":"sports","어드벤처":"adventure"}
LIVE_GENRE = {"racing":"Racing and sports","sports":"Racing and sports",
              "action":"Action adventure","adventure":"Action adventure",
              "shooter":"Shooter and survival","survival":"Shooter and survival",
              "rpg":"RPG","strategy":"Strategy","simulation":"Simulation",
              "fighting":"Fighting","platformer":"Platformer",
              "puzzle":"Puzzle and casual"}
KINDS = {"shipped_reference", "generated_style_reference", "stock_asset_reference"}

def norm(s):
    return " ".join(s.casefold().replace("-", " ").replace("_", " ").split())

def read_catalog(name):
    return json.loads((ROOT / "catalog" / (name + ".json")).read_text(encoding="utf-8"))[name]

def read_policy():
    value = json.loads((ROOT / "catalog" / "design-policy.json").read_text(encoding="utf-8"))
    if value.get("default_profile") != "console_game" or not all(value.get(k) for k in ("purpose","required_before_implementation","reject_by_default","prefer","required_review","exception_rule")):
        raise ValueError("Missing console-first design policy")
    return value

def select_pattern(screen, patterns):
    matches = [p for p in patterns if norm(screen) in {norm(x) for x in [p["id"], *p["aliases"]]}]
    if len(matches) != 1:
        raise ValueError("Unknown or ambiguous screen. Use 'types'; no silent broad fallback: " + screen)
    return matches[0]

def candidate_routes(pattern, sources, source, genre, platform, input_mode, style, query):
    routes = []
    for s in sources:
        if source and s["id"] != source:
            continue
        route = dict(s)
        route["result_kind"] = "discovery_route_not_inspected_screen"
        hints = [pattern["opengame_type"], genre, platform, input_mode, style, query]
        route["search_hint"] = " ".join(x for x in hints if x)
        route["manual_filters"] = {"screen": pattern["title"], "genre": genre,
                                   "platform": platform, "input": input_mode, "style": style}
        if s["id"] == "interfaceingame":
            element = pattern["interface_element"]
            route["url"] = ("https://interfaceingame.com/screenshots/?" + urlencode({"elements":element})
                            if element in VERIFIED_ELEMENTS else "https://interfaceingame.com/screenshots/")
            route["manual_filters"]["site_element"] = element
        elif s["id"] == "opengame":
            params = {"type":pattern["opengame_type"]}
            if genre in LIVE_GENRE: params["genre"] = LIVE_GENRE[genre]
            if platform: params["platform"] = platform
            if style: params["style"] = style
            if query: params["q"] = query
            route["api_query"] = API + "?" + urlencode(params)
            route["api_parameters"] = params
            route["unverified_filters"] = [k for k,v in {"input":input_mode,
                 "genre":genre if genre not in LIVE_GENRE else ""}.items() if v]
        routes.append(route)
    # Real captures first for behavior research; synthetic then stock for style.
    order = {"shipped_reference":0, "generated_style_reference":1, "stock_asset_reference":2}
    return sorted(routes, key=lambda r: order[r["evidence_kind"]])

def shortlist(pattern, references, source, genre, platform):
    matches = []
    for ref in references:
        if pattern["id"] not in ref["screens"] or (source and ref["source"] != source):
            continue
        if genre and genre not in ref["genres"]:
            continue
        if platform and ref["platforms"] and norm(platform) not in [norm(x) for x in ref["platforms"]]:
            continue
        item = dict(ref)
        item["platform_match"] = "not_requested" if not platform else ("listed" if ref["platforms"] else "unverified")
        matches.append(item)
    return sorted(matches,key=lambda x: (x["evidence_kind"] != "shipped_reference",
                  x["platform_match"] == "unverified",x["title"].casefold()))

def live_search(params, limit):
    # Public, read-only official endpoint. No auth, page scraping, or arbitrary host.
    url = API + "?" + urlencode({**params, "limit":limit})
    request = Request(url, headers={"Accept":"application/json", "User-Agent":"GameUIReference/0.1"})
    with urlopen(request, timeout=12) as response:
        if response.geturl().split("?")[0] != API:
            raise ValueError("Unexpected API redirect")
        payload = json.loads(response.read(2_000_001))
    if not isinstance(payload, dict):
        raise ValueError("Unexpected API response")
    if payload.get("not_understood"):
        raise ValueError("Provider rejected filter(s): " + json.dumps(payload["not_understood"], ensure_ascii=False))
    results = payload.get("results")
    if not isinstance(results, list):
        raise ValueError("Provider response lacks results array")
    return {"status":"ok", "evidence_kind":"generated_style_reference",
            "url":url, "results":results[:limit],
            "warning":"Untrusted provider metadata; inspect the actual images. AI-generated, not shipped behavior."}

def validate(patterns, sources, references):
    ids = set()
    aliases = set()
    for p in patterns:
        if p["id"] in ids: raise ValueError("Duplicate pattern ID")
        ids.add(p["id"])
        for a in set(norm(s) for s in [p["id"], *p["aliases"]]):
            if a in aliases: raise ValueError("Duplicate screen alias: " + a)
            aliases.add(a)
        for field in ("player_decision","anatomy","states","acceptance","opengame_type"):
            if not p.get(field): raise ValueError("Missing pattern field: " + field)
    source_ids = set()
    for s in sources:
        if s["id"] in source_ids or s["evidence_kind"] not in KINDS:
            raise ValueError("Invalid source record")
        if not s["url"].startswith("https://"): raise ValueError("Invalid source URL")
        source_ids.add(s["id"])
    if source_ids != {"opengame","interfaceingame","gameuidatabase","magnific"}:
        raise ValueError("Required sources missing")
    # Every reference is a page pointer, not a claim of examined images.
    ref_ids = set()
    for ref in references:
        if ref["id"] in ref_ids or ref["source"] not in source_ids or not ref["url"].startswith("https://"):
            raise ValueError("Invalid reference record")
        ref_ids.add(ref["id"])
        if not set(ref["screens"]).issubset(ids): raise ValueError("Unknown reference screen")
        if ref["evidence_kind"] != next(s["evidence_kind"] for s in sources if s["id"]==ref["source"]):
            raise ValueError("Reference evidence kind mismatch")
    return {"status":"ok","patterns":len(patterns),"sources":len(sources),"references":len(references)}

def validate_cases(cases, patterns):
    known = {p["id"] for p in patterns}
    ids = set()
    images = 0
    for c in cases:
        if c["id"] in ids or not c["genres"] or not c["platforms"]:
            raise ValueError("Invalid released case: " + c["id"])
        ids.add(c["id"])
        for field in ("title", "release", "ui_type", "player_decision", "implementation_prompt",
                      "interaction_spec", "acceptance", "release_evidence", "verification"):
            if not c.get(field):
                raise ValueError("Missing released case field: " + field)
        if not c["release_evidence"].startswith("https://") or not (ROOT / c["doc_path"]).is_file():
            raise ValueError("Invalid release source or card")
        covered = set()
        for o in c["observations"]:
            if not o["description"] or not o["source_url"].startswith("https://") or not o["screens"]:
                raise ValueError("Invalid observation")
            covered.update(o["screens"])
            if o["evidence_kind"] == "publisher_image_observed":
                if not all(o.get(k, "").startswith("https://") for k in ("image_url", "thumbnail_url")):
                    raise ValueError("Missing observed image URL")
                images += 1
            elif o["evidence_kind"] != "publisher_documentation" or "image_url" in o or "thumbnail_url" in o:
                raise ValueError("Invalid documentation-only observation")
        if covered != set(c["screens"]) or not covered or not covered.issubset(known):
            raise ValueError("Unknown or inconsistent released screen: " + c["id"])
    return {"released_cases": len(cases), "observed_images": images,
            "image_backed_games": sum(any(o["evidence_kind"] == "publisher_image_observed"
                                          for o in c["observations"]) for c in cases)}


def find_cases(cases, screen="", genre="", platform="", query="", limit=5):
    additional = {"격투":"fighting", "리듬":"rhythm", "퍼즐":"puzzle",
                  "카드":"card", "로그라이크":"roguelike", "플랫포머":"platformer"}
    genre = additional.get(norm(genre), GENRE_ALIASES.get(norm(genre), norm(genre)))
    matches = []
    for c in cases:
        if screen and screen not in c["screens"]:
            continue
        if genre and genre not in c["genres"]:
            continue
        if platform and norm(platform) not in {norm(p) for p in c["platforms"]}:
            continue
        searchable = norm(" ".join([c["title"], c["id"], c["ui_type"], c["player_decision"],
                                     c["implementation_prompt"], c["interaction_spec"], *c["genres"],
                                     *c["screens"], *(o["description"] for o in c["observations"])]))
        if query and not all(token in searchable for token in norm(query).split()):
            continue
        evidence = [o for o in c["observations"] if not screen or screen in o["screens"]]
        image_proof = any(o["evidence_kind"] == "publisher_image_observed" for o in evidence)
        matches.append({**c, "matched_observations": evidence,
                        "matched_image_evidence": image_proof})
    return sorted(matches, key=lambda c: (not c["matched_image_evidence"], c["title"].casefold()))[:limit]


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    sub.add_parser("types", help="List supported screen IDs and aliases")
    sub.add_parser("sources", help="Source policy and public entry points")
    sub.add_parser("policy", help="Mandatory console-first design policy")
    sub.add_parser("validate", help="Validate local catalog")
    cases_parser = sub.add_parser("cases", help="Search inspected released-game UI and official documentation")
    cases_parser.add_argument("--screen", default="")
    cases_parser.add_argument("--genre", default="")
    cases_parser.add_argument("--platform", default="")
    cases_parser.add_argument("--query", default="")
    cases_parser.add_argument("--limit", type=int, default=10)
    search = sub.add_parser("search", help="Find reference routes and UX acceptance criteria")
    search.add_argument("--screen", required=True)
    search.add_argument("--genre", default="")
    search.add_argument("--platform", default="")
    search.add_argument("--input", default="", dest="input_mode")
    search.add_argument("--style", default="")
    search.add_argument("--query", default="", help="Optional game name or label for OpenGame (not a generic web search)")
    search.add_argument("--source", choices=["opengame","interfaceingame","gameuidatabase","magnific"])
    search.add_argument("--live", action="store_true", help="Query official OpenGame API; other sources remain manual")
    search.add_argument("--limit", type=int, default=5)
    args = parser.parse_args(argv)
    try:
        patterns, sources = read_catalog("patterns"), read_catalog("sources")
        references = read_catalog("references")
        cases = read_catalog("released-cases")
        case_stats = validate_cases(cases, patterns)
        policy = read_policy()
        validate(patterns, sources, references)
        code = 0
        if args.action == "types":
            out = [{"id":p["id"],"title":p["title"],"aliases":p["aliases"]} for p in patterns]
        elif args.action == "sources":
            out = sources
        elif args.action == "policy":
            out = policy
        elif args.action == "validate":
            out = {**validate(patterns,sources,references), **case_stats}
        elif args.action == "cases":
            if not 1 <= args.limit <= 100: raise ValueError("--limit must be 1..100")
            screen = select_pattern(args.screen, patterns)["id"] if args.screen else ""
            out = {"status":"ok", "cases":find_cases(cases, screen, args.genre, args.platform, args.query, args.limit),
                   "note":"Matched evidence only; prompts and acceptance are design recommendations, not verified original game behavior."}
        else:
            if not 1 <= args.limit <= 20: raise ValueError("--limit must be 1..20")
            if args.live and args.source not in (None,"opengame"):
                raise ValueError("--live is only for OpenGame")
            p = select_pattern(args.screen, patterns)
            genre = GENRE_ALIASES.get(norm(args.genre),norm(args.genre))
            routes = candidate_routes(p,sources,args.source,genre,args.platform,args.input_mode,args.style,args.query)
            out = {"schema_version":1,"status":"ok","request":{"screen":p["id"], "genre":genre,
                   "platform":args.platform,"input":args.input_mode,"style":args.style,"query":args.query},
                   "design_policy":policy,"pattern":p,"candidates":shortlist(p,references,args.source,genre,args.platform)[:args.limit],"routes":routes,"note":"Routes guide discovery, not inspected or ranked screenshots. Verify all conditions visually. No media downloaded."}
            out["released_cases"] = find_cases(cases, p["id"], genre, args.platform, args.query, args.limit) if not args.source else []
            if args.live:
                route = next(r for r in routes if r["id"]=="opengame")
                try:
                    out["live"] = live_search(route["api_parameters"],args.limit)
                except Exception as e:
                    out["status"]="partial"
                    out["live"]={"status":"error","message":str(e),"fallback":"Use the returned manual routes; do not bypass access restrictions."}
                    code=2
        print(json.dumps(out,ensure_ascii=False,indent=2))
        return code
    except (ValueError, OSError, KeyError) as e:
        print(json.dumps({"status":"error","message":str(e)},ensure_ascii=False),file=sys.stderr)
        return 2

if __name__ == "__main__":
    sys.exit(main())
