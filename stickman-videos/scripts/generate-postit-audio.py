"""
Generador de las 5 capas de audio sincronizadas para BLACKLOOP: "El post-it que se rebeló" (58.0s @ 30fps).
CERO voces, CERO diálogos, CERO narración, CERO gritos.

Capas generadas en public/audio/el-postit-que-se-rebelo/:
  01-music.wav        — Música instrumental cómica dinámica con silencios estratégicos y sting final
  02-movement.wav     — Pasos, boings elásticos, whooshes, resbalón, carrera en círculos
  03-interaction.wav  — Peel (despegue pegajoso), snips de tijera, cinta adhesiva, parpadeos, pop en frente
  04-impacts.wav      — Clatter de teclado/monitor/tijeras/vaso, thuds y golpes físicos
  05-ambient.wav      — Ambiente suave de estudio limpio
"""
from __future__ import annotations

import wave
from pathlib import Path
import numpy as np

SR = 44100
DUR = 58.0
N = int(SR * DUR)
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio" / "el-postit-que-se-rebelo"


def save_wav(path: Path, data: np.ndarray) -> None:
    peak = float(np.max(np.abs(data))) if data.size else 0.0
    if peak > 0.95:
        data = data * (0.95 / peak)
    pcm = np.clip(data * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def add_at(buf: np.ndarray, sig: np.ndarray, t_sec: float, gain: float = 1.0) -> None:
    i0 = int(round(t_sec * SR))
    if i0 >= len(buf) or i0 + len(sig) <= 0:
        return
    s0 = max(0, -i0)
    d0 = max(0, i0)
    ln = min(len(sig) - s0, len(buf) - d0)
    if ln > 0:
        buf[d0 : d0 + ln] += sig[s0 : s0 + ln] * gain


def midi_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def pizz(freq: float, dur: float = 0.22) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 14.5) * (1.0 - np.exp(-t * 320.0))
    return (
        0.65 * np.sin(2 * np.pi * freq * t)
        + 0.25 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 18.0)
        + 0.10 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t * 28.0)
    ) * env


def marimba(freq: float, dur: float = 0.28) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 11.0) * (1.0 - np.exp(-t * 400.0))
    return (0.78 * np.sin(2 * np.pi * freq * t) + 0.22 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 34.0)) * env


def bass_pluck(freq: float, dur: float = 0.34) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 7.2) * (1.0 - np.exp(-t * 180.0))
    return (0.78 * np.sin(2 * np.pi * freq * t) + 0.22 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 12.0)) * env


def brass_chord(midis: list[float], dur: float = 0.32) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.minimum(1.0, t / 0.014) * np.exp(-t * 5.2)
    out = np.zeros_like(t)
    for m in midis:
        f = midi_hz(m)
        out += 0.50 * np.sin(2 * np.pi * f * t) + 0.26 * np.sin(2 * np.pi * f * 2 * t) + 0.14 * np.sin(2 * np.pi * f * 3 * t)
    return (out / max(1, len(midis))) * env


def woodblock(freq: float = 960.0) -> np.ndarray:
    t = np.linspace(0, 0.06, int(SR * 0.06), endpoint=False)
    return (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 1.48 * t)) * np.exp(-t * 68.0)


def filtered_noise(dur: float, seed: int = 1, passes: int = 3) -> np.ndarray:
    rng = np.random.default_rng(seed)
    x = rng.normal(0.0, 1.0, int(SR * dur))
    for _ in range(passes):
        x = np.convolve(x, np.ones(7) / 7.0, mode="same")
    return x


def sfx_boing(dur: float = 0.52, base_f: float = 145.0) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = base_f + 170.0 * np.exp(-t * 5.0) * np.sin(2 * np.pi * 11.5 * t) + 85.0 * (1.0 - np.exp(-t * 4.5))
    return np.sin(2 * np.pi * np.cumsum(np.maximum(60.0, f)) / SR) * np.exp(-t * 4.8)


def sfx_whoosh(dur: float = 0.32, seed: int = 10, f_hi: float = 700.0, f_lo: float = 220.0) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.sin(np.pi * t / dur) ** 1.4
    n = filtered_noise(dur, seed=seed, passes=3) * 0.65
    sw = np.sin(2 * np.pi * np.cumsum(np.linspace(f_hi, f_lo, len(t))) / SR) * 0.25
    return (n + sw) * env


def sfx_peel(dur: float = 0.42, seed: int = 50) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    rng = np.random.default_rng(seed)
    # Textura de cinta/post-it despegándose: micro-cracks + barrido agudo
    cracks = rng.normal(0.0, 1.0, len(t)) * (np.abs(np.sin(2 * np.pi * 29.0 * t)) > 0.55)
    sweep = np.sin(2 * np.pi * np.cumsum(np.linspace(520.0, 1420.0, len(t))) / SR) * 0.28
    env = np.sin(np.pi * t / dur) ** 0.9
    return (cracks * 0.45 + sweep) * env


def sfx_snip(seed: int = 60) -> np.ndarray:
    t = np.linspace(0, 0.11, int(SR * 0.11), endpoint=False)
    metal = (
        np.sin(2 * np.pi * 2650.0 * t) * 0.45
        + np.sin(2 * np.pi * 4120.0 * t) * 0.30
        + filtered_noise(0.11, seed=seed, passes=1) * 0.40
    )
    return metal * np.exp(-t * 36.0)


def sfx_thud(dur: float = 0.24, f0: float = 130.0) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = f0 * np.exp(-t * 16.0) + 38.0
    return (
        np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11.0)
        + filtered_noise(dur, seed=int(f0), passes=2) * np.exp(-t * 25.0) * 0.42
    )


def sfx_clatter(dur: float = 0.48, seed: int = 70) -> np.ndarray:
    buf = np.zeros(int(SR * dur), dtype=np.float64)
    rng = np.random.default_rng(seed)
    for k in range(7):
        t0 = k * 0.055 + float(rng.uniform(0.0, 0.02))
        f = float(rng.uniform(420.0, 1450.0))
        d = 0.06
        tt = np.linspace(0, d, int(SR * d), endpoint=False)
        hit = (np.sin(2 * np.pi * f * tt) + 0.5 * filtered_noise(d, seed=seed + k, passes=1)) * np.exp(-tt * 48.0)
        add_at(buf, hit, t0, 0.55 * (1.0 - k * 0.1))
    return buf


def sfx_pop(f0: float = 420.0, f1: float = 1280.0, dur: float = 0.085) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = np.linspace(f0, f1, len(t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38.0)


def build_music() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Acto 1 (0 - 6s): Groove cómico curioso (pizzicato + marimba + bajo)
    m1 = [72, 76, 79, 76, 74, 77, 81, 79, 76, 72, 74, 79]
    b1 = [48, 55, 48, 55, 50, 55, 48, 55, 52, 55, 50, 55]
    for i in range(20):
        t = i * 0.28
        if t < 4.10 or (t >= 4.75 and t < 5.95):
            add_at(buf, pizz(midi_hz(m1[i % len(m1)]), 0.20), t, 0.30)
            add_at(buf, bass_pluck(midi_hz(b1[i % len(b1)]), 0.26), t, 0.34)
            if i % 2 == 1:
                add_at(buf, woodblock(960.0), t, 0.12)

    # Acto 2 (6 - 16s): Esfuerzo cómico rítmico que sube de intensidad
    m2 = [67, 70, 72, 74, 75, 74, 72, 70]
    b2 = [48, 48, 53, 53, 55, 55, 50, 55]
    for i in range(38):
        t = 6.10 + i * 0.26
        if t < 15.8:
            add_at(buf, marimba(midi_hz(m2[i % len(m2)]), 0.22), t, 0.28)
            add_at(buf, bass_pluck(midi_hz(b2[i % len(b2)]), 0.26), t, 0.34)
            if i % 4 == 2:
                add_at(buf, woodblock(1120.0), t, 0.14)

    # Acto 3 (16 - 28s): Tensión ascendente mientras se levantan teclado y monitor -> silencio breve tras el golpe
    for i in range(34):
        t = 16.0 + i * 0.26
        if t < 25.0:
            prog = (t - 16.0) / 9.0
            note = 60 + int(prog * 14) + (i % 3)
            add_at(buf, pizz(midi_hz(note), 0.18), t, 0.26 + prog * 0.12)
            add_at(buf, bass_pluck(midi_hz(45 + int(prog * 7)), 0.25), t, 0.36)
    # Golpe orquestal en el crash de 25.35s y pausa cómica hasta 27.6s
    add_at(buf, brass_chord([48, 54, 60, 66], 0.40), 25.35, 0.46)

    # Acto 4 (28 - 40s): Sigilo cómico con las tijeras -> resbalón y remate
    m4 = [64, 65, 67, 65, 64, 62, 64, 67]
    for i in range(34):
        t = 28.1 + i * 0.28
        if t < 36.8:
            add_at(buf, pizz(midi_hz(m4[i % len(m4)]), 0.18), t, 0.27)
            if i % 2 == 0:
                add_at(buf, bass_pluck(midi_hz(52 if i % 4 == 0 else 47), 0.24), t, 0.30)
    add_at(buf, brass_chord([55, 62, 67, 71], 0.28), 37.80, 0.38)

    # Acto 5 (40 - 50s): Persecución frenética en círculos (tempo rápido!)
    chase = [72, 75, 79, 75, 74, 77, 80, 77, 72, 74, 75, 79]
    for i in range(56):
        t = 40.15 + i * 0.17
        if t < 49.45:
            add_at(buf, marimba(midi_hz(chase[i % len(chase)]), 0.14), t, 0.32)
            if i % 2 == 0:
                add_at(buf, bass_pluck(midi_hz(48 if i % 4 == 0 else 55), 0.18), t, 0.36)
            if i % 2 == 1:
                add_at(buf, woodblock(1250.0), t, 0.14)

    # Acto 6 (50 - 58s): SILENCIO ESTRATÉGICO (50.0 - 56.9s) -> STING CÓMICO FINAL (57.0 - 57.9s)
    add_at(buf, pizz(midi_hz(72), 0.14), 56.90, 0.38)
    add_at(buf, brass_chord([48, 60, 64, 67, 72], 0.36), 57.10, 0.62)
    add_at(buf, marimba(midi_hz(84), 0.32), 57.10, 0.34)

    return buf


def build_movement() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Pasos Acto 1 (acercándose al post-it)
    for idx, ts in enumerate([0.35, 0.72, 1.08, 1.45]):
        add_at(buf, sfx_thud(0.06, 150.0 if idx % 2 == 0 else 170.0), ts, 0.36)

    # Boing elástico cuando el post-it lo lanza atrás (Acto 1, 4.10s y rebote 4.55s)
    add_at(buf, sfx_boing(0.50, 145.0), 4.10, 0.68)
    add_at(buf, sfx_whoosh(0.28, seed=11), 4.05, 0.50)

    # Esfuerzo / pasos afirmando pies Acto 2 & 3
    for ts in [6.4, 6.8, 7.2, 16.3, 16.7]:
        add_at(buf, sfx_thud(0.07, 140.0), ts, 0.34)

    # Whoosh al soltarse el monitor/teclado (25.20s)
    add_at(buf, sfx_whoosh(0.35, seed=15, f_hi=820.0, f_lo=190.0), 25.18, 0.65)
    add_at(buf, sfx_boing(0.45, 130.0), 25.75, 0.48)

    # Pasos sigilosos hacia las tijeras y vuelta (Acto 4)
    for ts in [29.0, 29.4, 29.8, 32.5, 32.9, 33.3]:
        add_at(buf, sfx_thud(0.06, 160.0), ts, 0.32)

    # Resbalón cómico en 36.85s + vuelo del post-it
    t_sl = np.linspace(0, 0.28, int(SR * 0.28), endpoint=False)
    slip = np.sin(2 * np.pi * np.cumsum(np.linspace(360.0, 1680.0, len(t_sl))) / SR) * np.sin(np.pi * t_sl / 0.28)
    add_at(buf, slip, 36.85, 0.52)
    add_at(buf, sfx_whoosh(0.26, seed=22, f_hi=900.0, f_lo=320.0), 37.45, 0.55)

    # Carrera frenética en círculos (Acto 5: 40.3 - 49.0s)
    t_run = 40.3
    k = 0
    while t_run < 49.0:
        add_at(buf, sfx_thud(0.05, 165.0 + (k % 2) * 22.0), t_run, 0.34)
        if k % 5 == 0:
            add_at(buf, sfx_whoosh(0.24, seed=30 + k, f_hi=760.0, f_lo=260.0), t_run, 0.44)
        t_run += 0.165
        k += 1

    # Whoosh final del post-it volando a la frente (54.78s)
    add_at(buf, sfx_whoosh(0.22, seed=44, f_hi=980.0, f_lo=400.0), 54.78, 0.48)

    return buf


def build_interaction() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Acto 1: Peel elástico al intentar despegarlo (2.15s y 3.20s)
    add_at(buf, sfx_peel(0.45, seed=51), 2.15, 0.58)
    add_at(buf, sfx_peel(0.55, seed=52), 3.15, 0.65)

    # Acto 2: Peel tenso mientras arrastra el mouse (8.1s, 11.2s, 13.8s)
    add_at(buf, sfx_peel(0.55, seed=53), 8.10, 0.56)
    add_at(buf, sfx_peel(0.60, seed=54), 11.20, 0.52)
    # Chirrido del mouse arrastrándose sobre el escritorio
    add_at(buf, sfx_peel(0.85, seed=55), 12.60, 0.35)

    # Acto 3: Tensión elástica del cable/post-it chirriando (18.5s, 21.5s, 23.8s)
    for idx, ts in enumerate([18.5, 21.5, 23.8]):
        t_cr = np.linspace(0, 0.45, int(SR * 0.45), endpoint=False)
        f_cr = np.linspace(260.0 + idx * 90.0, 520.0 + idx * 120.0, len(t_cr))
        creak = np.sin(2 * np.pi * np.cumsum(f_cr) / SR) * np.sin(np.pi * t_cr / 0.45) * 0.32
        add_at(buf, creak, ts, 0.55)

    # Acto 4: Snip de tijeras (35.15s y 36.15s) + Pop al pegarse en la rodilla (37.78s)
    add_at(buf, sfx_snip(seed=61), 35.15, 0.78)
    add_at(buf, sfx_snip(seed=62), 36.15, 0.85)
    add_at(buf, sfx_pop(380.0, 1150.0, 0.09), 37.78, 0.74)

    # Acto 5: Cinta adhesiva desenrollándose (43.0s y 44.6s)
    add_at(buf, sfx_peel(0.75, seed=65), 43.00, 0.70)
    add_at(buf, sfx_peel(0.65, seed=66), 44.60, 0.62)

    # Acto 6: Doble parpadeo en silencio (51.25s, 51.55s) -> Peel lento solo (53.60s) -> POP en la frente (55.02s)!
    add_at(buf, sfx_pop(660.0, 1120.0, 0.055), 51.25, 0.34)
    add_at(buf, sfx_pop(660.0, 1120.0, 0.055), 51.55, 0.34)
    add_at(buf, sfx_peel(0.85, seed=69), 53.60, 0.72)
    add_at(buf, sfx_pop(340.0, 1380.0, 0.11), 55.02, 0.90)

    return buf


def build_impacts() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Acto 1: Caída de espaldas al rebotar (4.42s)
    add_at(buf, sfx_thud(0.22, 125.0), 4.42, 0.68)

    # Acto 2: Golpecito del mouse contra el teclado (14.8s)
    add_at(buf, sfx_clatter(0.22, seed=71), 14.80, 0.45)

    # Acto 3: CRASH de teclado + monitor cayendo al escritorio (25.32s) + caída de BLACK (25.60s)
    add_at(buf, sfx_thud(0.38, 110.0), 25.32, 0.92)
    add_at(buf, sfx_clatter(0.62, seed=73), 25.35, 0.85)
    add_at(buf, sfx_thud(0.24, 135.0), 25.68, 0.62)

    # Acto 4: Tijeras cayendo (37.15s) + caída de BLACK tras resbalar (37.30s)
    add_at(buf, sfx_clatter(0.34, seed=75), 37.15, 0.66)
    add_at(buf, sfx_thud(0.25, 130.0), 37.30, 0.74)

    # Acto 5: Golpe y rebote del vaso vacío (45.80s, 46.50s, 47.40s) + frenada/caída enredado (49.35s)
    add_at(buf, sfx_clatter(0.35, seed=78), 45.80, 0.68)
    add_at(buf, sfx_clatter(0.28, seed=79), 46.60, 0.52)
    add_at(buf, sfx_thud(0.28, 120.0), 49.35, 0.80)
    add_at(buf, sfx_clatter(0.36, seed=80), 49.40, 0.55)

    return buf


def build_ambient() -> np.ndarray:
    t = np.linspace(0, DUR, N, endpoint=False)
    # Aire muy limpio y sutil de estudio (baja en la pausa silenciosa 50 - 55s)
    air = filtered_noise(DUR, seed=91, passes=6) * 0.14
    hum = 0.05 * np.sin(2 * np.pi * 60.0 * t)
    env = np.ones_like(t)
    mask_pause = (t >= 50.0) & (t <= 55.0)
    env[mask_pause] = 0.22
    fade_out = np.clip((DUR - t) / 0.20, 0.0, 1.0)
    return (air + hum) * env * fade_out * 0.22


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    stems = {
        "01-music.wav": build_music(),
        "02-movement.wav": build_movement(),
        "03-interaction.wav": build_interaction(),
        "04-impacts.wav": build_impacts(),
        "05-ambient.wav": build_ambient(),
    }
    for name, data in stems.items():
        save_wav(OUT_DIR / name, data)
    print(f"Generadas {len(stems)} capas de audio (58s) en {OUT_DIR}")


if __name__ == "__main__":
    main()
