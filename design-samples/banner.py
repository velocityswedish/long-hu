"""Channel banner (2560x1440) for this language, safe on phone, desktop and TV.

    python design-samples/banner.py                 # world picked from the language
    python design-samples/banner.py --theme aurora  # force a world
    python design-samples/banner.py --all-themes    # one banner per world, to choose from

Writes design-samples/out/banner/banner_<theme>.jpg (upload this) and preview_<theme>.jpg, which shows
what YouTube displays: the whole picture on TV, the yellow strip on desktop, the red box on phones.
"""

from __future__ import annotations

import argparse
import json
import sys
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJ = HERE.parent
sys.path.insert(0, str(PROJ))
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

import config  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

OUT = HERE / "out" / "banner"
SAFE = (507, 508, 2053, 931)          # YouTube: visible on all devices (1546x423, centred)
DESKTOP = (0, 508, 2560, 931)         # desktop shows the full-width middle strip


def default_theme() -> str:
    """Each language gets its own world, stable from run to run."""
    return config.THEMES[zlib.crc32(config.LANGUAGE["name"].encode()) % len(config.THEMES)]


def data() -> dict:
    lang = config.LANGUAGE
    return {"language": lang["name"], "nativeName": lang.get("native_name", lang["name"]), "flag": lang.get("flag", ""),
            "greeting": lang.get("greeting", ""), "handle": config.HANDLE, "rtl": bool(lang.get("rtl"))}


def preview(banner: Path, dest: Path):
    """Three views side by side: TV (whole), desktop strip, phone safe box."""
    im = Image.open(banner).convert("RGB")
    tv = im.resize((1280, 720))
    d = ImageDraw.Draw(tv)
    d.rectangle([v // 2 for v in DESKTOP], outline="#FFD23F", width=4)
    d.rectangle([v // 2 for v in SAFE], outline="#FF3B5C", width=4)
    desk = im.crop(DESKTOP).resize((1280, 212))
    phone = im.crop(SAFE).resize((773, 212))
    sheet = Image.new("RGB", (1280, 720 + 212 + 212 + 60), "#15132B")
    sheet.paste(tv, (0, 0))
    sheet.paste(desk, (0, 740))
    sheet.paste(phone, ((1280 - 773) // 2, 972))
    dd = ImageDraw.Draw(sheet)
    dd.text((10, 722), "DESKTOP (full-width strip)", fill="#FFD23F")
    dd.text((10, 954), "PHONE (safe box, also on every other device)", fill="#FF3B5C")
    sheet.save(dest, quality=88)


def render(themes: list[str]) -> list[Path]:
    OUT.mkdir(parents=True, exist_ok=True)
    page = (config.SCENE_DIR / "banner.html").resolve().as_uri()
    out = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        pg = browser.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=2)
        pg.add_init_script(f"window.__BANNER__ = {json.dumps(data(), ensure_ascii=False)};")
        pg.goto(page)
        pg.wait_for_function("window.bannerBoot === true", timeout=60000)
        for theme in themes:
            pg.evaluate(f"window.renderBanner({json.dumps(theme)}, false)")
            pg.wait_for_function("window.bannerReady === true", timeout=60000)
            png = OUT / f"banner_{theme}.png"
            pg.screenshot(path=str(png))
            jpg = OUT / f"banner_{theme}.jpg"
            Image.open(png).convert("RGB").save(jpg, quality=92)   # YouTube limit is 6 MB
            png.unlink()
            preview(jpg, OUT / f"preview_{theme}.jpg")
            scale, fits = pg.evaluate("[window.bannerScale, window.bannerFits]")
            print(f"{config.LANGUAGE['name']} · {theme}: {jpg.name} ({jpg.stat().st_size // 1024} KB, text scale {scale:.2f})"
                  f"{'' if fits else '  ✗ TEXT OUTSIDE THE SAFE BOX'}")
            out.append(jpg)
        browser.close()
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--theme", default="")
    ap.add_argument("--all-themes", action="store_true")
    args = ap.parse_args()
    themes = config.THEMES if args.all_themes else [args.theme or default_theme()]
    render(themes)


if __name__ == "__main__":
    main()
