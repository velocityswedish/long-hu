"""Layout + glyph audit for this language project. No TTS or network needed.

    python design-samples/audit.py [--theme NAME] [--shots]

Uses the phrases of the last real lesson (output/latest_video.json) with synthetic word timings, then:
  * seeks every phrase / chapter card / intro / outro and reports any text that overflows its box or the frame;
  * renders the 5 thumbnail layouts and checks them the same way;
  * checks every character shown against the bundled fonts (missing glyphs = tofu boxes).
Exit code 1 if anything is wrong.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJ = HERE.parent
sys.path.insert(0, str(PROJ))
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

from playwright.sync_api import sync_playwright  # noqa: E402

import config  # noqa: E402
from engine import catalog, thumbnails, timeline, tts  # noqa: E402

OUT = HERE / "out" / "audit"

CHECK_JS = r"""
(area) => {
  const bad = [];
  const W = area === 'thumb' ? 1280 : 1920, H = area === 'thumb' ? 720 : 1080;
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    let n = el; while (n && n !== document.body) { const c = getComputedStyle(n); if (c.display === 'none' || parseFloat(c.opacity) < 0.02) return false; n = n.parentElement; } return true; };
  const name = (el) => (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '');
  const txt = (el) => (el.textContent || '').trim().slice(0, 60);
  const sel = area === 'thumb'
    ? '#layer .flagpill, #layer .big, #layer .mid, #layer .pill, #layer .bubble, #layer .say-card, #layer .nat, #layer .en, #layer .fcard, #layer .chip, #layer .banner, #layer .sticker'
    : '.scene.active .en-text, .scene.active .nat-text, .scene.active .tile, .scene.active .say, .scene.active .say-text, .scene.active .turn, .scene.active .chapter-title, .scene.active .chapter-native, .scene.active .prow, .scene.active .prow-t, .scene.active .chip, .scene.active .intro-tag, .scene.active .logo, .scene.active .ribbon, .scene.active .outro-title, .scene.active .outro-sub, .scene.active .cta, .scene.active .ostat, #bubble, #bubble2, .counter, .brand';
  for (const el of document.querySelectorAll(sel)) {
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0) continue;
    if (r.left < -2 || r.top < -2 || r.right > W + 2 || r.bottom > H + 2) bad.push(`${name(el)} leaves frame [${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}] "${txt(el)}"`);
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') bad.push(`${name(el)} clipped horizontally "${txt(el)}"`);
  }
  if (area !== 'thumb') {
    const card = document.getElementById('chapterCard');
    if (vis(card) && card.scrollHeight > card.clientHeight + 1) bad.push(`#chapterCard content taller than card (${card.scrollHeight}>${card.clientHeight})`);
    const nat = document.getElementById('natCard');
    if (vis(nat)) { const cr = nat.getBoundingClientRect(); for (const t of nat.querySelectorAll('.tile')) { const r = t.getBoundingClientRect(); if (r.right > cr.right + 1 || r.left < cr.left - 1 || r.bottom > cr.bottom + 1) bad.push(`tile outside Spanish card "${txt(t)}"`); } }
    const say = document.getElementById('say');
    if (vis(say)) { const sr = say.getBoundingClientRect(); const tr = document.getElementById('sayText').getBoundingClientRect(); if (tr.right > sr.right + 1 || tr.bottom > sr.bottom + 1) bad.push('say-it-like text outside its pill'); }
    const stack = document.getElementById('stack');
    if (vis(stack) && stack.scrollHeight > stack.clientHeight + 4) bad.push(`phrase stack taller than its area (${stack.scrollHeight}>${stack.clientHeight})`);
  }
  return bad;
}
"""


def lesson_chapters():
    latest = json.loads((PROJ / "output" / "latest_video.json").read_text(encoding="utf-8"))
    body = latest["description"].split("PHRASE LIST", 1)[1]
    chapters, cur = [], None
    for line in body.splitlines():
        line = line.strip()
        m = re.match(r"^([A-Z][A-Z &]+) · (.+)$", line)
        if m:
            key = next((k for k in config.CATEGORIES if k.upper() == m.group(1)), m.group(1).title())
            cur = {"english": key, "native": m.group(2), **catalog.style(key), "phrases": []}
            chapters.append(cur)
            continue
        m = re.match(r"^• (.+?) - (.+?)(?:\s+\[(.*)\])?$", line)
        if m and cur is not None:
            cur["phrases"].append({"english": m.group(1), "native": m.group(2), "transliteration": m.group(3) or ""})
    return [c for c in chapters if c["phrases"]]


def fake_clip(p):
    char = bool(config.LANGUAGE.get("char_tiles"))

    def words(units, per):
        out, t = [], 0.0
        for u in units:
            d = 0.1 + per * max(1, len(u))
            out.append({"start": t, "end": t + d})
            t += d + 0.03
        return out, t + 0.8

    ew, ed = words(p["english"].split(), 0.05)
    units = tts._clusters(p["native"]) if char else p["native"].split()
    vw, vd = words(units, 0.12 if char else 0.06)
    return {"en_words": ew, "en_duration": ed, "vi_words": vw, "vi_duration": vd}


def font_coverage(strings):
    try:
        from fontTools.ttLib import TTFont
    except ImportError:
        return ["fontTools not installed: pip install fonttools (glyph check skipped)"]
    fonts_dir = config.SCENE_DIR / "fonts"
    cmap = set()
    for f in fonts_dir.glob("*.ttf"):
        try:
            cmap |= set(TTFont(str(f), lazy=True).getBestCmap().keys())
        except Exception:  # noqa: BLE001
            pass
    missing = {}
    for s in strings:
        for ch in s:
            if ch.isspace() or ord(ch) < 32 or ch in "\u200c\u200d\u200e\u200f\ufe0f":
                continue
            if ord(ch) not in cmap:
                missing.setdefault(ch, s[:40])
    return [f"no bundled glyph for {ch!r} (U+{ord(ch):04X}) in \"{ex}\"" for ch, ex in missing.items()]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--theme", default="")
    ap.add_argument("--themes", default="", help="comma list; default = today's theme only")
    ap.add_argument("--shots", action="store_true", help="save a screenshot of every checked frame")
    args = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)

    chapters = lesson_chapters()
    flat = [p for ch in chapters for p in ch["phrases"]]
    for p in flat:
        p["clip"] = fake_clip(p)
    tl = timeline.build_timeline(chapters)
    themes = [t for t in (args.themes or args.theme or tl["theme"]).split(",") if t]
    lang = config.LANGUAGE
    problems = []

    strings = [config.BRAND, config.HANDLE, lang["native_label"], lang.get("greeting", ""), lang.get("encouragement", ""), *lang.get("praise", []), lang["native_name"]]
    for ch in chapters:
        strings += [ch["english"], ch["native"]]
        for p in ch["phrases"]:
            strings += [p["english"], p["native"], p["transliteration"]]
    problems += [f"[glyph] {m}" for m in font_coverage(strings)]

    data = thumbnails.build_data(chapters, tl, 20261219)
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--force-color-profile=srgb", "--font-render-hinting=none"])
        for theme in themes:
            page = b.new_page(viewport={"width": 1920, "height": 1080})
            errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            page.add_init_script("window.__TIMELINE__ = " + json.dumps(tl, ensure_ascii=False) + f"; window.__THEME__ = {json.dumps(theme)};")
            page.goto((config.SCENE_DIR / "index.html").resolve().as_uri(), wait_until="load")
            page.wait_for_function("window.sceneReady === true", timeout=90000)
            checks = [("intro", 6.2)]
            for ch in tl["chapters"]:
                checks.append((f"chapter{ch['index'] + 1}", ch["intro_start"] + 2.8))
            for p in tl["phrases"]:
                checks.append((f"phrase{p['index'] + 1}-native", p["vi_start"] + 0.5))
                checks.append((f"phrase{p['index'] + 1}-turn", p["vi_repeat_start"] + 0.5))
                checks.append((f"phrase{p['index'] + 1}-praise", p["vi_repeat_end"] + 0.4))
            checks += [("outro", tl["outro"]["start"] + 3.0), ("outro-late", tl["outro"]["end"] - 1.5)]
            for label, t in checks:
                page.evaluate("t => window.seek(t)", t)
                for m in page.evaluate(CHECK_JS, "video"):
                    problems.append(f"[{theme} {label}] {m}")
                if args.shots:
                    page.screenshot(path=str(OUT / f"{lang['code']}_{theme}_{label}.png"))
            problems += [f"[{theme}] page error: {e}" for e in errs]
            page.close()

            tp = b.new_page(viewport={"width": 1280, "height": 720})
            terr = []
            tp.on("pageerror", lambda e: terr.append(str(e)))
            tp.add_init_script("window.__THUMB__ = " + json.dumps(data, ensure_ascii=False) + ";")
            tp.goto((config.SCENE_DIR / "thumb.html").resolve().as_uri(), wait_until="load")
            tp.wait_for_function("window.thumbBoot === true", timeout=60000)
            for v in range(thumbnails.VARIANT_COUNT):
                tp.evaluate("([v, t]) => window.renderThumb(v, t)", [v, theme])
                tp.wait_for_function("window.thumbReady === true", timeout=60000)
                for m in tp.evaluate(CHECK_JS, "thumb"):
                    problems.append(f"[{theme} thumb{v + 1}] {m}")
                tp.screenshot(path=str(OUT / f"{lang['code']}_{theme}_thumb{v + 1}.jpg"), type="jpeg", quality=88)
            problems += [f"[{theme} thumb] page error: {e}" for e in terr]
            tp.close()
        b.close()

    print(f"{lang['name']}: {len(flat)} phrases, {len(chapters)} chapters, themes {','.join(themes)}")
    for m in problems:
        print("  ✗", m)
    print("  ✓ all text fits, all glyphs bundled" if not problems else f"  {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
