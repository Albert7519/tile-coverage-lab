"""Assemble the offline case study. All dependencies are local and embedded."""

import json
import sys
from html import escape
from pathlib import Path

root = Path(__file__).resolve().parent


def read(path):
    return (root / path).read_text(encoding="utf8").strip()


def render():
    spec = json.loads(read("project.json"))
    data = json.loads(read(spec["data"])) if spec.get("data") else {}
    js = "\n".join(read(p) for p in spec["scripts"])
    if "</script" in js.lower():
        raise ValueError("Unexpected script delimiter")
    title = escape(spec["title"])
    heading = escape(spec["heading"])
    deck = escape(spec["deck"])
    tag = escape(spec["tag"])
    credit = escape(spec["credit"])
    payload = json.dumps(data, ensure_ascii=False, allow_nan=False).replace(
        "<", r"\u003c"
    )
    page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>{title} | Aibo Ge</title>
<style>html{{color-scheme:dark;background:#0d100f;color:white}}body{{margin:0;padding:clamp(16px,5vw,64px)}}</style>
</head><body>
<!-- start case -->
<style>{read("demo/lab.css")}
{read("demo/style.css")}</style>
<article class="lab" aria-labelledby="case-title">
<header><p class="over">{tag}</p><h1 id="case-title">{heading}</h1><p class="lead">{deck}</p></header>
<noscript>Please enable JavaScript for the interactive experiment. The study notes below are static.</noscript>
{read("demo/body.html")}
<p class="credit">{credit}</p>
</article>
<script>
(() => {{
"use strict";
const DATA = {payload};
const $ = id => document.getElementById(id);
const write = (id, value) => {{ $(id).textContent = value; }};
const fmt = (x, n=2) => x.toFixed(n).replace('-', '−');
const pressed = (group, key) => {{
  for (const b of $(group).querySelectorAll('button'))
    b.setAttribute('aria-pressed', String(b.value === String(key)));
}};
{js}
}})();
</script>
<!-- end case -->
</body></html>
"""
    return page


if __name__ == "__main__":
    target = root / "index.html"
    if "--check" in sys.argv:
        if target.read_text(encoding="utf8") != render():
            sys.exit("Rebuild index.html with python bundle.py")
    else:
        target.write_text(render(), encoding="utf8")
