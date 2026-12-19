"""Music bed, sound design and final mix for the long-form lesson."""

from __future__ import annotations

import math
import subprocess
import wave
from pathlib import Path

import numpy as np

SR = 48000
MUSIC_LOOP = 24.0


def _midi(note: int) -> float:
    return 440.0 * (2.0 ** ((note - 69) / 12.0))


def _pluck(note: int, dur: float = 0.9) -> np.ndarray:
    f = _midi(note)
    n = int(SR * dur)
    t = np.arange(n) / SR
    env = np.exp(-t * 4.2) * np.clip(t / 0.005, 0, 1)
    sig = np.sin(2 * np.pi * f * t) + 0.32 * np.sin(4 * np.pi * f * t) + 0.09 * np.sin(6 * np.pi * f * t)
    return (sig * env).astype(np.float32)


def _bass(note: int, dur: float = 1.1) -> np.ndarray:
    f = _midi(note)
    n = int(SR * dur)
    t = np.arange(n) / SR
    env = np.exp(-t * 2.2) * np.clip(t / 0.015, 0, 1)
    return (np.sin(2 * np.pi * f * t) * env).astype(np.float32)


def _pad(notes, dur: float = 3.0) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n) / SR
    env = np.clip(t / 0.5, 0, 1) * np.exp(-np.maximum(0, t - dur + 0.6) * 2.5)
    out = np.zeros(n, dtype=np.float32)
    for note in notes:
        f = _midi(note)
        out += (np.sin(2 * np.pi * f * t) + 0.18 * np.sin(4 * np.pi * f * t)).astype(np.float32)
    return out * env / max(1, len(notes))


def _hat(rng, dur: float = 0.05) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    noise = noise - np.convolve(noise, np.ones(4) / 4, mode="same")
    return (noise * np.exp(-t * 90) * 0.35).astype(np.float32)


def _add(out: np.ndarray, sig: np.ndarray, t0: float, gain: float = 1.0, pan: float = 0.0) -> None:
    if sig.size == 0:
        return
    i0 = int(round(t0 * SR))
    if i0 >= len(out):
        return
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    i1 = min(len(out), i0 + len(sig))
    if i1 <= i0:
        return
    seg = np.asarray(sig[: i1 - i0], dtype=np.float32) * gain
    left = seg * (1.0 - 0.42 * max(0.0, pan))
    right = seg * (1.0 + 0.42 * min(0.0, pan))
    out[i0:i1, 0] += left
    out[i0:i1, 1] += right


MUSIC_VARIANTS = [  # (transpose, bpm, progression) - one per daily theme
    (0, 80, 0), (2, 86, 1), (-3, 78, 2), (5, 76, 0), (-2, 82, 2),
    (3, 74, 1), (-5, 84, 0), (1, 78, 2), (-4, 80, 1), (4, 82, 0),
]
PROGRESSIONS = [
    [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 53, 59]],   # I vi IV V
    [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]],   # I V vi IV
    [[41, 48, 53, 57], [43, 50, 55, 59], [48, 55, 60, 64], [45, 52, 57, 60]],   # IV V I vi
]


def synth_music(duration: float, variant: int = 0) -> np.ndarray:
    n = int(duration * SR)
    out = np.zeros((n, 2), dtype=np.float32)
    shift, bpm, prog = MUSIC_VARIANTS[variant % len(MUSIC_VARIANTS)]
    bpm = float(bpm)
    beat = 60.0 / bpm
    bar = beat * 4
    eighth = beat / 2
    progression = [[note + shift for note in chord] for chord in PROGRESSIONS[prog]]
    pattern = [0, 2, 1, 3, 2, 1, 0, 2]
    rng = np.random.default_rng(17)
    bars = int(math.ceil(duration / bar))

    for b in range(bars):
        chord = progression[b % 4]
        base = b * bar
        _add(out, _pad([chord[0], chord[1], chord[2]], bar * 0.96), base, 0.055)
        for k, idx in enumerate(pattern):
            t0 = base + k * eighth
            note = chord[idx] + (12 if k in (2, 5) else 0)
            _add(out, _pluck(note, 1.0), t0, 0.075, pan=(-0.32 if k % 2 == 0 else 0.32))
        for k in (0, 2):
            _add(out, _bass(chord[0] - 12, 1.2), base + k * beat, 0.22)
        for k in (1, 3):
            _add(out, _hat(rng), base + k * beat + eighth, 0.055, pan=0.22)

    return out


def _music_loop(variant: int = 0) -> np.ndarray:
    bpm = MUSIC_VARIANTS[variant % len(MUSIC_VARIANTS)][1]
    loop_s = (60.0 / bpm) * 4 * 8  # eight whole bars so the loop seam lands on a bar line
    loop_n = int(loop_s * SR)
    fade_n = int(0.4 * SR)
    music = synth_music(loop_s + 0.4, variant)
    loop = music[:loop_n].copy()
    head = music[:fade_n]
    tail = music[loop_n:loop_n + fade_n]
    w = np.linspace(0.0, 1.0, fade_n, dtype=np.float32)[:, None]
    loop[:fade_n] = head * w + tail * (1.0 - w)
    return loop


def _soft(t: np.ndarray, attack: float = 0.004) -> np.ndarray:
    """Click-free attack (raised cosine)."""
    a = np.clip(t / attack, 0, 1)
    return 0.5 - 0.5 * np.cos(np.pi * a)


def _lowpass(sig: np.ndarray, cutoff: float) -> np.ndarray:
    """One-pole low-pass, run twice for a gentle 12 dB/oct roll-off."""
    k = math.exp(-2 * math.pi * cutoff / SR)
    out = np.asarray(sig, dtype=np.float64)
    for _ in range(2):
        y = np.empty_like(out)
        acc = 0.0
        for i, v in enumerate(out):
            acc = (1 - k) * v + k * acc
            y[i] = acc
        out = y
    return out.astype(np.float32)


def _mallet(freq: float, dur: float, decay: float, bright: float = 0.25) -> np.ndarray:
    """Warm marimba/kalimba tone: fundamental + a quickly fading upper partial."""
    n = int(SR * dur)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * freq * t) * np.exp(-t * decay)
    oct_ = 0.18 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * decay * 2.2)
    tine = bright * np.sin(2 * np.pi * freq * 3.98 * t) * np.exp(-t * decay * 6)
    return ((body + oct_ + tine) * _soft(t, 0.003)).astype(np.float32)


def _arp(notes, step: float, dur: float, decay: float, gain: float, bright: float = 0.2) -> np.ndarray:
    n = int(SR * (dur + step * len(notes)))
    out = np.zeros(n, dtype=np.float32)
    for i, note in enumerate(notes):
        tone = _mallet(_midi(note), dur, decay, bright) * gain * (0.85 ** i)
        s0 = int(i * step * SR)
        out[s0:s0 + len(tone)] += tone[: n - s0]
    return out


def _sfx_pop() -> np.ndarray:
    """Soft bubble 'bloop' (was a bright 1 kHz chirp)."""
    dur = 0.16
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = 330 + 260 * np.exp(-t * 28)
    phase = 2 * np.pi * np.cumsum(f) / SR
    sig = np.sin(phase) * np.exp(-t * 26) * _soft(t, 0.004)
    return (sig * 0.9).astype(np.float32)


def _sfx_ding() -> np.ndarray:
    """Two-note kalimba 'plink-plonk' (G4 -> D5), warm and short."""
    return _lowpass(_arp([67, 74], 0.085, 0.7, 7.5, 0.55, bright=0.12), 3200)


def _sfx_chime() -> np.ndarray:
    """Marimba arpeggio for chapter cards."""
    return _lowpass(_arp([60, 64, 67, 72], 0.09, 0.9, 5.0, 0.5, bright=0.15), 3500)


def _sfx_success() -> np.ndarray:
    """Happy marimba run for the finish."""
    return _lowpass(_arp([60, 64, 67, 72, 76, 79], 0.075, 1.1, 4.0, 0.42, bright=0.15), 3800)


def _sfx_sparkle() -> np.ndarray:
    """Soft music-box twinkle (was random 1.7-3.3 kHz pings)."""
    return _lowpass(_arp([84, 79, 88, 83, 91], 0.11, 0.5, 9.0, 0.16, bright=0.05), 4000)


def _sfx_whoosh() -> np.ndarray:
    """Airy swish: band-limited noise around 300-1500 Hz (was 8-12 kHz hiss)."""
    dur = 0.42
    n = int(SR * dur)
    rng = np.random.default_rng(11)
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    band = np.exp(-0.5 * (np.log(np.maximum(f, 1) / 650) / 0.55) ** 2)
    sig = np.fft.irfft(spec * band, n)
    sig /= np.max(np.abs(sig)) + 1e-9
    t = np.arange(n) / SR
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 3
    sig = (sig * env * 0.55).astype(np.float32)
    pan = np.linspace(-0.5, 0.5, n)
    return np.stack([sig * (1 - 0.4 * np.maximum(pan, 0)), sig * (1 + 0.4 * np.minimum(pan, 0))], axis=1)


_SFX_CACHE: dict = {}


def make_sfx(kind: str) -> np.ndarray:
    if kind in _SFX_CACHE:
        return _SFX_CACHE[kind]
    sig = {
        "pop": _sfx_pop,
        "ding": _sfx_ding,
        "chime": _sfx_chime,
        "success": _sfx_success,
        "sparkle": _sfx_sparkle,
        "whoosh": _sfx_whoosh,
    }.get(kind, _sfx_pop)()
    _SFX_CACHE[kind] = sig
    return sig


def _decode(path: Path) -> np.ndarray:
    result = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
        capture_output=True,
    )
    if result.returncode != 0 or not result.stdout:
        return np.zeros((int(0.1 * SR), 2), dtype=np.float32)
    data = np.frombuffer(result.stdout, dtype="<f4")
    if data.size % 2:
        data = data[:-1]
    data = data.reshape(-1, 2).astype(np.float32)
    fade = min(len(data) // 4, int(0.008 * SR))
    if fade > 1:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)[:, None]
        data[:fade] *= ramp
        data[-fade:] *= ramp[::-1]
    return data


def _place(out: np.ndarray, sig: np.ndarray, t0: float, gain: float = 1.0) -> None:
    if sig.ndim == 1:
        _add(out, sig, t0, gain)
        return
    i0 = int(round(t0 * SR))
    if i0 >= len(out):
        return
    i1 = min(len(out), i0 + len(sig))
    if i1 <= i0:
        return
    out[i0:i1] += sig[: i1 - i0] * gain


def _write_wav(path: Path, audio: np.ndarray) -> None:
    pcm = (np.clip(audio, -1.0, 1.0) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as handle:
        handle.setnchannels(2)
        handle.setsampwidth(2)
        handle.setframerate(SR)
        handle.writeframes(pcm.tobytes())


def build_mix(clips: list, timeline: dict, out_path: Path) -> dict:
    duration = float(timeline["duration"])
    n = int((duration + 0.2) * SR)
    master = np.zeros((n, 2), dtype=np.float32)

    for clip, item in zip(clips, timeline["phrases"]):
        en = _decode(clip["en_path"])
        native = _decode(clip["vi_path"])
        _place(master, en, item["en_start"], 1.0)
        _place(master, native, item["vi_start"], 1.0)
        _place(master, native, item["vi_repeat_start"], 0.92)
    for vo in (timeline.get("voice") or {}).values():
        _place(master, _decode(vo["path"]), vo["start"], 1.0)

    peak = float(np.max(np.abs(master))) or 1.0
    master *= 0.9 / peak

    block = 1024
    blocks = max(1, n // block + 1)
    env = np.zeros(blocks, dtype=np.float32)
    absmax = np.max(np.abs(master), axis=1)
    for i in range(blocks):
        seg = absmax[i * block:(i + 1) * block]
        env[i] = float(seg.max()) if seg.size else 0.0
    win = max(1, int(0.22 * SR / block))
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(env, kernel, mode="same")
    env /= float(env.max()) + 1e-9
    duck = (1.0 - 0.72 * np.clip(env * 1.4, 0, 1)).astype(np.float32)
    duck = np.interp(
        np.arange(n, dtype=np.float32),
        (np.arange(blocks, dtype=np.float32) * block),
        duck,
    ).astype(np.float32)

    music = _music_loop(int(timeline.get("theme_index", 0)))
    loop_n = len(music)
    for start in range(0, n, loop_n):
        stop = min(n, start + loop_n)
        master[start:stop] += music[: stop - start] * duck[start:stop, None] * 0.34

    for event in timeline.get("sfx", []):
        _place(master, make_sfx(event["kind"]), event["t"], event.get("gain", 0.4))

    fade_in = int(0.4 * SR)
    master[:fade_in] *= np.linspace(0, 1, fade_in, dtype=np.float32)[:, None]
    fade_out = int(1.6 * SR)
    master[-fade_out:] *= np.linspace(1, 0, fade_out, dtype=np.float32)[:, None]

    peak = float(np.max(np.abs(master)))
    if peak > 0.95:
        master *= 0.95 / peak
    master = np.tanh(master * 1.05) / np.tanh(1.05)

    _write_wav(out_path, master)
    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"[audio] Mix: {out_path.name} ({duration:.1f}s, {size_mb:.1f} MB)")
    return {"duration": duration, "path": str(out_path), "peak": round(peak, 3)}
