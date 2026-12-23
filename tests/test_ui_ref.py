import contextlib
import io
import json
import sys
import unittest
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import ui_ref

class TestReference(unittest.TestCase):
    def run_cli(self,*args):
        with contextlib.redirect_stdout(io.StringIO()) as out, contextlib.redirect_stderr(io.StringIO()) as err:
            code=ui_ref.main(args)
        return code, json.loads(out.getvalue() or err.getvalue())
    def test_validation(self):
        c,r=self.run_cli("validate"); self.assertEqual(c,0); self.assertEqual(r["patterns"],16);self.assertEqual(r["sources"],4)
    def test_korean_hud(self):
        c,r=self.run_cli("search","--screen","계기판","--genre","레이싱","--platform","PC","--input","gamepad")
        self.assertEqual(c,0); self.assertEqual(r["pattern"]["id"],"hud")
        self.assertEqual(r["routes"][0]["evidence_kind"],"shipped_reference")
        api=next(x for x in r["routes"] if x["id"]=="opengame")
        self.assertEqual(api["api_parameters"]["genre"],"Racing and sports")
        self.assertIn("input",api["unverified_filters"])
    def test_reference_candidates(self):
        c,r=self.run_cli("search","--screen","hud","--genre","racing","--platform","pc")
        self.assertEqual(c,0)
        self.assertEqual([x["id"] for x in r["candidates"]],["f1-2019","trackmania-turbo","undercover-at-redline-hud"])
        self.assertEqual(r["candidates"][-1]["evidence_kind"],"generated_style_reference")
        c,r=self.run_cli("search","--screen","hud","--genre","nonexistent")
        self.assertEqual(r["candidates"],[])
    def test_console_policy(self):
        c,r=self.run_cli("policy"); self.assertEqual(c,0); self.assertEqual(r["default_profile"],"console_game")
        c,r=self.run_cli("search","--screen","hud"); self.assertEqual(r["design_policy"]["default_profile"],"console_game")
    def test_unknown(self):
        c,r=self.run_cli("search","--screen","nonexistent"); self.assertEqual(c,2); self.assertEqual(r["status"],"error")
    def test_source(self):
        c,r=self.run_cli("search","--screen","인벤토리","--source","interfaceingame")
        self.assertEqual(len(r["routes"]),1); self.assertIn("elements=inventory",r["routes"][0]["url"])
    def test_live_only_official(self):
        c,r=self.run_cli("search","--screen","hud","--source","magnific","--live");self.assertEqual(c,2)
    def test_live_success_mock(self):
        with patch.object(ui_ref,"live_search",return_value={"status":"ok","results":[{"id":"synthetic-fixture"}],"evidence_kind":"generated_style_reference"}) as mock:
            c,r=self.run_cli("search","--screen","hud","--live")
        self.assertEqual(c,0);self.assertEqual(r["live"]["evidence_kind"],"generated_style_reference");mock.assert_called_once()
    def test_live_failure_preserves_routes(self):
        with patch.object(ui_ref,"live_search",side_effect=OSError("offline")):
            c,r=self.run_cli("search","--screen","hud","--live")
        self.assertEqual(c,2);self.assertEqual(r["status"],"partial");self.assertEqual(len(r["routes"]),4)
    def test_invalid_limit(self):
        c,r=self.run_cli("search","--screen","hud","--limit","99");self.assertEqual(c,2)
    def test_unknown_provider_filter_not_success(self):
        response=type("Response",(),{"geturl":lambda self:ui_ref.API,"read":lambda self,n:b'{"not_understood":["genre"],"results":[]}',"__enter__":lambda self:self,"__exit__":lambda self,*a:False})()
        with patch.object(ui_ref,"urlopen",return_value=response):
            with self.assertRaisesRegex(ValueError,"rejected filter"):ui_ref.live_search({"genre":"bad"},5)

if __name__=="__main__":unittest.main()
