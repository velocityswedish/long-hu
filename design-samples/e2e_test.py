"""End-to-end check of the production path on a short lesson: python design-samples/e2e_test.py <theme> [<theme>...]"""
import os, sys, json
from pathlib import Path
HERE = Path(__file__).resolve().parent; PROJ = HERE.parent
sys.path.insert(0, str(PROJ)); sys.path.insert(0, str(HERE))
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")
from engine import audio, renderer, thumbnails, timeline, tts
from make_samples import sample_chapters

chapters = sample_chapters(2, 2)
flat = [p for ch in chapters for p in ch["phrases"]]
clips = tts.synthesize_all(flat, HERE / "out" / "audio")
for p, c in zip(flat, clips):
    p["clip"] = c
voiceover = tts.synthesize_voiceover(HERE / "out" / "audio")
for theme in sys.argv[1:]:
    os.environ["VELO_THEME"] = theme
    d = HERE / "out" / f"e2e_{theme}"; d.mkdir(parents=True, exist_ok=True)
    tl = timeline.build_timeline(chapters, voiceover)
    assert tl["theme"] == theme, tl["theme"]
    mix = d / "mix.wav"
    audio.build_mix(clips, tl, mix)
    info = renderer.render_video(tl, mix, d / "video.mp4", d / "work")
    th = thumbnails.render_thumbnails(chapters, tl, d)
    print(theme, "->", info["video"], "| thumb:", th["layout"])
