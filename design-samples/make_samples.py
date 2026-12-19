"""Render the redesign samples: a short real-voice lesson in every theme + stills + contact sheet.

    python design-samples/make_samples.py            # all themes, video + stills
    python design-samples/make_samples.py --stills   # stills only (no TTS, fast)
    python design-samples/make_samples.py --themes meadow

Uses the project's own TTS, timeline and audio mix. Does not touch scene/ or output/.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJ = HERE.parent
sys.path.insert(0, str(PROJ))

import config  # noqa: E402
from engine import audio, catalog, timeline, tts  # noqa: E402
from PIL import Image  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

SCENE = PROJ / "scene"
OUT = HERE / "out"
THEMES = config.THEMES


def sample_chapters(n_chapters=2, per=2):
    """Real phrases from the last published lesson (output/latest_video.json)."""
    latest = json.loads((PROJ / "output" / "latest_video.json").read_text(encoding="utf-8"))
    body = latest["description"].split("PHRASE LIST", 1)[1]
    chapters, cur = [], None
    for line in body.splitlines():
        line = line.strip()
        m = re.match(r"^([A-Z][A-Z &]+) · (.+)$", line)
        if m:
            key = next((k for k in config.CATEGORIES if k.upper() == m.group(1)), m.group(1).title())
            st = catalog.style(key)
            cur = {"english": key, "native": m.group(2), **st, "phrases": []}
            chapters.append(cur)
            continue
        m = re.match(r"^• (.+?) - (.+?)\s+\[(.+)\]$", line)
        if m and cur is not None:
            cur["phrases"].append({"english": m.group(1), "native": m.group(2), "transliteration": m.group(3)})
    picked = [dict(ch, phrases=ch["phrases"][:per]) for ch in chapters if len(ch["phrases"]) >= per][:n_chapters]
    return picked


def fake_clip(p):
    def words(s, k):
        out, t = [], 0.0
        for w in s.split():
            d = 0.12 + 0.055 * len(w) * k
            out.append({"start": t, "end": t + d})
            t += d + 0.04
        return out, t + 1.0
    ew, ed = words(p["english"], 1.0)
    vw, vd = words(p["native"], 1.15)
    return {"en_words": ew, "en_duration": ed, "vi_words": vw, "vi_duration": vd}


def open_page(browser, tl, theme):
    page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
    page.on("pageerror", lambda e: print("  [page error]", e))
    page.add_init_script("window.__TIMELINE__ = " + json.dumps(tl, ensure_ascii=False) + ";")
    page.goto((SCENE / "index.html").resolve().as_uri() + f"?theme={theme}", wait_until="load")
    page.wait_for_function("window.sceneReady === true", timeout=90000)
    return page


def still_times(tl):
    p0, p1 = tl["phrases"][0], tl["phrases"][1]
    return {
        "1_intro": 4.6,
        "2_chapter": tl["chapters"][0]["intro_start"] + 2.6,
        "3_english": p0["en_start"] + 0.8,
        "4_spanish": p1["vi_start"] + 0.45,
        "5_your_turn": p1["vi_repeat_start"] + 0.5,
        "6_outro": tl["outro"]["start"] + 3.2,
    }


def render_stills(tl, theme, dest):
    dest.mkdir(parents=True, exist_ok=True)
    paths = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--force-color-profile=srgb", "--font-render-hinting=none"])
        page = open_page(b, tl, theme)
        for name, t in still_times(tl).items():
            page.evaluate("t => window.seek(t)", t)
            path = dest / f"{theme}_{name}.png"
            page.screenshot(path=str(path))
            paths.append(path)
        b.close()
    return paths


def render_video(tl, theme, mix, dest, fps=30):
    total = int(round(tl["duration"] * fps))
    silent = dest.with_suffix(".silent.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(fps), "-i", "-",
           "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", str(silent)]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--force-color-profile=srgb", "--font-render-hinting=none", "--disable-lcd-text"])
        page = open_page(b, tl, theme)
        for i in range(total):
            page.evaluate("t => window.seek(t)", i / fps)
            proc.stdin.write(page.screenshot(type="jpeg", quality=92))
            if i % 300 == 0:
                print(f"  [{theme}] frame {i}/{total}  {(i + 1) / max(0.01, time.time() - t0):.1f} fps")
        b.close()
    proc.stdin.close()
    proc.wait()
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-i", str(mix), "-map", "0:v:0", "-map", "1:a:0",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(dest)], check=True)
    silent.unlink(missing_ok=True)
    print(f"  [{theme}] {dest.name} done in {(time.time() - t0) / 60:.1f} min")


def contact_sheet(paths, dest, cols=3):
    thumbs = [Image.open(p).convert("RGB").resize((640, 360), Image.LANCZOS) for p in paths]
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * 640 + (cols + 1) * 16, rows * 360 + (rows + 1) * 16), (24, 22, 40))
    for i, im in enumerate(thumbs):
        sheet.paste(im, (16 + (i % cols) * 656, 16 + (i // cols) * 376))
    sheet.save(dest, quality=92)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--stills", action="store_true", help="stills only, fake word timings, no TTS")
    ap.add_argument("--themes", default=",".join(THEMES))
    ap.add_argument("--fps", type=int, default=30)
    args = ap.parse_args()
    themes = [t for t in args.themes.split(",") if t]
    OUT.mkdir(parents=True, exist_ok=True)

    chapters = sample_chapters(3, 4) if args.stills else sample_chapters()
    flat = [p for ch in chapters for p in ch["phrases"]]
    if args.stills:
        for p in flat:
            p["clip"] = fake_clip(p)
        mix = None
    else:
        clips = tts.synthesize_all(flat, OUT / "audio")
        for p, c in zip(flat, clips):
            p["clip"] = c
    voiceover = None if args.stills else tts.synthesize_voiceover(OUT / "audio")
    tl = timeline.build_timeline(chapters, voiceover)
    (OUT / "timeline.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"timeline {tl['duration']:.1f}s, {len(tl['phrases'])} phrases")
    if not args.stills:
        mix = OUT / "mix.wav"
        audio.build_mix([p["clip"] for p in flat], tl, mix)

    for theme in themes:
        stills = render_stills(tl, theme, OUT / "stills")
        contact_sheet(stills, OUT / f"sheet_{theme}.jpg")
        print(f"  [{theme}] stills + sheet_{theme}.jpg")
        if mix:
            render_video(tl, theme, mix, OUT / f"sample_{theme}.mp4", fps=args.fps)
    print("done ->", OUT)


if __name__ == "__main__":
    main()
