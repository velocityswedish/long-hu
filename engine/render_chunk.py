"""Render one contiguous range of frames to an H.264 segment.

Run by engine.renderer in parallel:  python -m engine.render_chunk <timeline.json> <first> <last> <fps> <out.mp4>
(frames first..last-1). Every segment uses identical encoder settings so they can be joined without re-encoding.
"""

from __future__ import annotations

import json
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import config  # noqa: E402

ENCODE = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-threads", "2"]


def encoder_cmd(fps: int, out: Path) -> list:
    return ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-vcodec", "mjpeg",
            "-framerate", str(fps), "-i", "-", *ENCODE, str(out)]


def main() -> int:
    tl_path, first, last, fps, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), Path(sys.argv[5])
    timeline = json.loads(Path(tl_path).read_text(encoding="utf-8"))
    label = out.stem
    log = open(out.with_suffix(".log"), "wb")
    proc = subprocess.Popen(encoder_cmd(fps, out), stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=log)
    t0 = time.time()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--force-color-profile=srgb", "--font-render-hinting=none", "--disable-lcd-text"])
        page = browser.new_page(viewport={"width": config.VIDEO_WIDTH, "height": config.VIDEO_HEIGHT}, device_scale_factor=1)
        page.add_init_script("window.__TIMELINE__ = " + json.dumps(timeline, ensure_ascii=False) + ";")
        page.goto((config.SCENE_DIR / "index.html").resolve().as_uri(), wait_until="load")
        page.wait_for_function("window.sceneReady === true", timeout=90000)
        page.evaluate("() => document.fonts.ready")
        total = last - first
        for n, i in enumerate(range(first, last)):
            page.evaluate("t => window.seek(t)", i / fps)
            proc.stdin.write(page.screenshot(type="jpeg", quality=90))
            if n % 600 == 0 or n == total - 1:
                rate = (n + 1) / max(0.01, time.time() - t0)
                print(f"  [{label}] {n + 1}/{total}  {rate:4.1f} fps  eta {(total - n - 1) / max(rate, 0.01):4.0f}s", flush=True)
        browser.close()
    proc.stdin.close()
    code = proc.wait()
    log.close()
    if code != 0:
        print(out.with_suffix(".log").read_text(errors="ignore")[-2000:])
    return code


if __name__ == "__main__":
    sys.exit(main())
