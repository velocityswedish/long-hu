"""Chromium frame capture -> 1080p H.264, stills and interactive preview."""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright
from PIL import Image

import config


def _scene_uri() -> str:
    return (config.SCENE_DIR / "index.html").resolve().as_uri()


def _open_page(browser, timeline: dict, width: int = config.VIDEO_WIDTH, height: int = config.VIDEO_HEIGHT):
    page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
    script = "window.__TIMELINE__ = " + json.dumps(timeline, ensure_ascii=False) + ";"
    page.add_init_script(script)
    page.goto(_scene_uri(), wait_until="load")
    page.wait_for_function("window.sceneReady === true", timeout=90000)
    page.evaluate("() => document.fonts.ready")
    return page


def _launch(pw):
    return pw.chromium.launch(args=["--force-color-profile=srgb", "--font-render-hinting=none", "--disable-lcd-text"])


def render_workers() -> int:
    """Parallel browser workers: VELO_WORKERS, else one per CPU core (max 6)."""
    env = os.getenv("VELO_WORKERS", "").strip()
    if env.isdigit() and int(env) > 0:
        return int(env)
    return max(1, min(6, os.cpu_count() or 2))


def render_video(timeline: dict, mix_path: Path, out_mp4: Path, work_dir: Path, fps: int = None) -> dict:
    fps = fps or config.FPS
    duration = float(timeline["duration"])
    total = max(1, int(round(duration * fps)))
    work_dir.mkdir(parents=True, exist_ok=True)
    silent = work_dir / "silent.mp4"
    thumb_png = work_dir / "thumb.png"
    thumb_jpg = out_mp4.parent / "cover.jpg"
    tl_path = work_dir / "timeline.json"
    tl_path.write_text(json.dumps(timeline, ensure_ascii=False), encoding="utf-8")

    workers = min(render_workers(), max(1, total // 60))
    print(f"[video] Rendering {total} frames at {fps}fps ({duration:.1f}s, 1920x1080) with {workers} parallel workers")

    with sync_playwright() as pw:
        browser = _launch(pw)
        page = _open_page(browser, timeline)
        page.evaluate("t => window.seek(t)", timeline.get("thumb_t", 0))
        page.screenshot(path=str(thumb_png), type="png")
        browser.close()

    bounds = [round(total * k / workers) for k in range(workers + 1)]
    segments = [work_dir / f"part{k:02d}.mp4" for k in range(workers)]
    t_start = time.time()
    procs = [
        subprocess.Popen([sys.executable, "-m", "engine.render_chunk", str(tl_path), str(bounds[k]), str(bounds[k + 1]), str(fps), str(segments[k])],
                         cwd=str(config.BASE_DIR))
        for k in range(workers)
    ]
    try:
        codes = [pr.wait() for pr in procs]
    finally:
        for pr in procs:
            if pr.poll() is None:
                pr.kill()
    if any(codes):
        raise RuntimeError(f"frame rendering failed (worker exit codes {codes})")
    elapsed = time.time() - t_start
    print(f"[video] Frames done in {elapsed / 60:.1f} min ({total / max(elapsed, 0.01):.1f} fps overall)")

    try:
        listing = work_dir / "parts.txt"
        listing.write_text("".join(f"file '{seg.resolve().as_posix()}'\n" for seg in segments), encoding="utf-8")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", str(silent)], check=True)

        print("[video] Muxing audio...")
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", str(silent), "-i", str(mix_path),
                "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                "-shortest", "-movflags", "+faststart", str(out_mp4),
            ],
            check=True,
        )

        Image.open(thumb_png).convert("RGB").save(thumb_jpg, "JPEG", quality=94)
        size_mb = out_mp4.stat().st_size / (1024 * 1024)
        print(f"[video] Done: {out_mp4.name} ({size_mb:.1f} MB)")
        return {"video": str(out_mp4), "cover": str(thumb_jpg), "frames": total}
    finally:
        for f in [silent, thumb_png, *segments, *[seg.with_suffix(".log") for seg in segments]]:
            if f.exists():
                f.unlink()


def capture_stills(timeline: dict, times: list, out_dir: Path, prefix: str = "still") -> list:
    out_dir.mkdir(parents=True, exist_ok=True)
    saved = []
    with sync_playwright() as pw:
        browser = _launch(pw)
        page = _open_page(browser, timeline)
        for i, t in enumerate(times):
            page.evaluate("t => window.seek(t)", float(t))
            path = out_dir / f"{prefix}_{i:02d}_{float(t):06.2f}.png"
            page.screenshot(path=str(path), type="png")
            saved.append(path)
        browser.close()
    return saved


def write_preview(timeline: dict, mix_path: Path) -> Path:
    html = (config.SCENE_DIR / "index.html").read_text(encoding="utf-8")
    rel_audio = Path(os.path.relpath(mix_path.resolve(), config.SCENE_DIR.resolve())).as_posix()
    inject = (
        "<script>window.__TIMELINE__ = "
        + json.dumps(timeline, ensure_ascii=False)
        + "; window.__AUDIO_SRC__ = "
        + json.dumps(rel_audio)
        + ";</script>\n<script src=\"scene.js\"></script>"
    )
    html = html.replace('<script src="scene.js"></script>', inject)
    preview = config.SCENE_DIR / "preview.html"
    preview.write_text(html, encoding="utf-8")
    return preview
