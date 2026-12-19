"""Copy the shared engine + scene from this project into every sibling Velocity language project.

    python design-samples/sync_languages.py            # copy into all siblings
    python design-samples/sync_languages.py German Hindi   # only projects whose folder name contains these

Per-language files are never touched: config.py (only the theme rotation block and praise words are added),
scene/fonts/, scene/fonts.css, content, output/. Idempotent.
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent
ROOT = SRC.parent

SHARED = [
    "build.py", "engine/tts.py", "engine/content.py", "engine/audio.py", "engine/timeline.py", "engine/thumbnails.py", "engine/renderer.py", "engine/render_chunk.py",
    "scene/index.html", "scene/banner.html", "design-samples/banner.py", "scene/style.css", "scene/scene.js", "scene/icons.js", "scene/thumb.html",
    "scene/mascots.js", "scene/mascots2.js", "scene/worlds.js", "scene/worlds2.js", "scene/worlds3.js",
    "design-samples/make_samples.py", "design-samples/e2e_test.py", "design-samples/audit.py", "design-samples/README.md",
    "design-samples/sync_languages.py",
]
SHARED_DIRS = ["scene/flags"]
REMOVE = ["scene/scene.css", "thumbnail"]

THEME_BLOCK = '''# ---------------------------------------------------------------- daily look
# Twenty illustrated worlds (scene/worlds*.js), one per day in this order. VELO_THEME=<name> forces one.
THEMES = [
    "meadow", "fiesta", "beach", "snow", "sunset", "ocean", "garden", "space", "autumn", "clay",
    "sakura", "jungle", "candy", "aurora", "balloons", "lanterns", "lavender", "rain", "castle", "city",
]


def theme_for(day=None):
    """(index, name) of the theme for a date; rotates through THEMES day by day."""
    from datetime import date as _date
    forced = os.getenv("VELO_THEME", "").strip().lower()
    if forced in THEMES:
        return THEMES.index(forced), forced
    d = day or _date.today()
    i = d.toordinal() % len(THEMES)
    return i, THEMES[i]


'''

# Short praise bubbles the native-speaking mascot says after each phrase (text only, never spoken).
PRAISE = {
    "es": ["¡Muy bien!", "¡Genial!", "¡Perfecto!", "¡Bravo!", "¡Excelente!", "¡Eso es!"],
    "fr": ["Très bien !", "Super !", "Parfait !", "Bravo !", "Excellent !", "C'est ça !"],
    "de": ["Sehr gut!", "Super!", "Perfekt!", "Bravo!", "Ausgezeichnet!", "Genau!"],
    "it": ["Molto bene!", "Fantastico!", "Perfetto!", "Bravo!", "Eccellente!", "Esatto!"],
    "pt": ["Muito bem!", "Ótimo!", "Perfeito!", "Boa!", "Excelente!", "Isso mesmo!"],
    "ru": ["Очень хорошо!", "Отлично!", "Прекрасно!", "Молодец!", "Здорово!", "Верно!"],
    "uk": ["Дуже добре!", "Чудово!", "Відмінно!", "Молодець!", "Супер!", "Правильно!"],
    "pl": ["Bardzo dobrze!", "Świetnie!", "Doskonale!", "Brawo!", "Super!", "Właśnie tak!"],
    "cs": ["Velmi dobře!", "Skvělé!", "Výborně!", "Bravo!", "Perfektní!", "Přesně tak!"],
    "ro": ["Foarte bine!", "Super!", "Perfect!", "Bravo!", "Excelent!", "Exact!"],
    "sv": ["Mycket bra!", "Toppen!", "Perfekt!", "Bravo!", "Utmärkt!", "Precis!"],
    "da": ["Meget godt!", "Super!", "Perfekt!", "Flot!", "Fremragende!", "Præcis!"],
    "nb": ["Veldig bra!", "Supert!", "Perfekt!", "Bra jobba!", "Utmerket!", "Akkurat!"],
    "fi": ["Hyvin tehty!", "Mahtavaa!", "Täydellistä!", "Hienoa!", "Erinomaista!", "Juuri niin!"],
    "hu": ["Nagyon jó!", "Szuper!", "Tökéletes!", "Bravó!", "Kiváló!", "Pontosan!"],
    "el": ["Πολύ καλά!", "Τέλεια!", "Μπράβο!", "Εξαιρετικά!", "Υπέροχα!", "Ακριβώς!"],
    "tr": ["Çok iyi!", "Harika!", "Mükemmel!", "Bravo!", "Süper!", "Aynen öyle!"],
    "id": ["Bagus sekali!", "Hebat!", "Sempurna!", "Mantap!", "Luar biasa!", "Betul!"],
    "fil": ["Magaling!", "Ang galing!", "Perpekto!", "Mahusay!", "Tama!", "Galing mo!"],
    "sw": ["Vizuri sana!", "Hongera!", "Safi!", "Bora kabisa!", "Hodari!", "Sawa kabisa!"],
    "vi": ["Rất tốt!", "Tuyệt vời!", "Hoàn hảo!", "Giỏi lắm!", "Xuất sắc!", "Đúng rồi!"],
    "ja": ["すごい！", "いいね！", "完璧！", "上手！", "その通り！", "よくできました！"],
    "zh": ["很好！", "太棒了！", "完美！", "真厉害！", "好极了！", "对了！"],
    "ko": ["아주 좋아요!", "잘했어요!", "완벽해요!", "최고예요!", "훌륭해요!", "맞아요!"],
    "ar": ["ممتاز!", "رائع!", "أحسنت!", "عظيم!", "مذهل!", "بالضبط!"],
    "he": ["מצוין!", "כל הכבוד!", "מושלם!", "יופי!", "נהדר!", "בדיוק!"],
    "fa": ["عالی!", "آفرین!", "بی\u200cنظیر!", "خیلی خوب!", "محشر!", "دقیقاً!"],
    "hi": ["बहुत बढ़िया!", "शाबाश!", "एकदम सही!", "कमाल है!", "शानदार!", "बिल्कुल सही!"],
    "bn": ["খুব ভালো!", "দারুণ!", "চমৎকার!", "অসাধারণ!", "শাবাশ!", "একদম ঠিক!"],
    "te": ["చాలా బాగుంది!", "అద్భుతం!", "శభాష్!", "భలే!", "సూపర్!", "సరిగ్గా!"],
    "th": ["เก่งมาก!", "ดีมาก!", "เยี่ยม!", "สุดยอด!", "ถูกต้อง!", "ยอดเยี่ยม!"],
    "ka": ["ძალიან კარგი!", "ყოჩაღ!", "შესანიშნავია!", "მშვენიერია!", "ბრავო!", "ზუსტად!"],
}


def projects(filters):
    out = []
    for d in sorted(ROOT.iterdir()):
        if d == SRC or not d.is_dir() or not d.name.lower().startswith("velocity "):
            continue
        if not (d / "config.py").exists() or not (d / "scene").exists():
            continue
        if filters and not any(f.lower() in d.name.lower() for f in filters):
            continue
        out.append(d)
    return out


def patch_config(dst: Path):
    p = dst / "config.py"
    s = p.read_text(encoding="utf-8")
    if "def theme_for(" not in s:
        marker = "# ---------------------------------------------------------------- timing (seconds)"
        if marker not in s:
            raise SystemExit(f"{dst.name}: config.py has no timing marker")
        s = s.replace(marker, THEME_BLOCK + marker, 1)
    code = re.search(r"LANGUAGE = \{'code': '([a-z]+)'", s).group(1)
    if "'praise':" not in s and code in PRAISE:
        s = re.sub(r"( 'encouragement': '[^\n]*',\n)", lambda m: m.group(1) + f" 'praise': {PRAISE[code]!r},\n", s, count=1)
    p.write_text(s, encoding="utf-8")
    return code


def ensure_gitignore(dst: Path):
    p = dst / ".gitignore"
    s = p.read_text(encoding="utf-8") if p.exists() else ""
    if "design-samples/out/" not in s:
        p.write_text(s.rstrip("\n") + "\ndesign-samples/out/\n", encoding="utf-8")


def sync(dst: Path):
    for rel in SHARED:
        (dst / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(SRC / rel, dst / rel)
    for rel in SHARED_DIRS:
        shutil.copytree(SRC / rel, dst / rel, dirs_exist_ok=True)
    for rel in REMOVE:
        target = dst / rel
        if target.exists():
            tracked = subprocess.run(["git", "ls-files", "--error-unmatch", rel], cwd=dst, capture_output=True).returncode == 0
            if tracked:
                subprocess.run(["git", "rm", "-r", "-q", "--cached", rel], cwd=dst, check=True)
            shutil.rmtree(target) if target.is_dir() else target.unlink()
    if not (dst / "scene" / "fonts.css").exists():
        (dst / "scene" / "fonts.css").write_text("/* Latin script uses the bundled Nunito and Noto faces. */\n", encoding="utf-8")
    ensure_gitignore(dst)
    return patch_config(dst)


def main():
    if sys.platform == "win32":
        sys.stdout.reconfigure(encoding="utf-8")
    targets = projects(sys.argv[1:])
    ensure_gitignore(SRC)
    for d in targets:
        code = sync(d)
        print(f"synced {d.name} ({code}){'' if code in PRAISE else '  [no praise list]'}")
    print(f"{len(targets)} project(s)")


if __name__ == "__main__":
    main()
