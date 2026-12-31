"""
Generador de las 5 capas de audio sincronizadas para BLACK ANIMATION TEST (10.0s @ 30fps).
CERO voces humanas, CERO narración, CERO vocalizaciones.

Capas generadas en public/audio/black-animation-test/:
  01-music.wav        — Banda sonora instrumental cómica dinámica (cambia con cada escena y se interrumpe en Escena 4)
  02-movement.wav     — Pasos sincronizados, frenada, whoosh de brazo, whoosh de salida, boing de rebote, resbalón
  03-interaction.wav  — Sonido de descubrimiento, tono electrónico ascendente, click, parpadeo, recarga del orbe
  04-impacts.wav      — Electric zap, impacto grave, caída al suelo, slapstick fall, explosión caricaturesca + rumble
  05-ambient.wav      — Ambiente sutil de laboratorio + vibración energética del orbe rojo
"""
from __future__ import annotations

import math
import os
import wave
from pathlib import Path
import numpy as np

SR = 44100
DUR = 10.0
N = int(SR * DUR)
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio" / "black-animation-test"


def save_wav(path: Path, data: np.ndarray) -> None:
    peak = float(np.max(np.abs(data))) if data.size else 0.0
    if peak > 0.96:
        data = data * (0.96 / peak)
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
    src_start = max(0, -i0)
    dst_start = max(0, i0)
    length = min(len(sig) - src_start, len(buf) - dst_start)
    if length > 0:
        buf[dst_start : dst_start + length] += sig[src_start : src_start + length] * gain


def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def pizzicato(freq: float, dur: float = 0.24) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 14.0) * (1.0 - np.exp(-t * 320.0))
    sig = (
        0.65 * np.sin(2 * np.pi * freq * t)
        + 0.25 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 18.0)
        + 0.10 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-t * 28.0)
    )
    return sig * env


def upright_bass(freq: float, dur: float = 0.34) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 7.5) * (1.0 - np.exp(-t * 180.0))
    sig = (
        0.75 * np.sin(2 * np.pi * freq * t)
        + 0.25 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 11.0)
    )
    return sig * env


def glock(freq: float, dur: float = 0.45) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 8.0) * (1.0 - np.exp(-t * 500.0))
    sig = (
        0.75 * np.sin(2 * np.pi * freq * t)
        + 0.25 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 16.0)
    )
    return sig * env


def woodblock(freq: float = 920.0, dur: float = 0.065) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 65.0)
    return (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 1.48 * t)) * env


def brass_stab(freqs: list[float], dur: float = 0.32) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.minimum(1.0, t / 0.015) * np.exp(-t * 5.2)
    out = np.zeros_like(t)
    for f in freqs:
        out += 0.5 * np.sin(2 * np.pi * f * t)
        out += 0.25 * np.sin(2 * np.pi * f * 2 * t)
        out += 0.15 * np.sin(2 * np.pi * f * 3 * t)
    return (out / max(1, len(freqs))) * env


def noise_band(dur: float, seed: int = 1, lp_passes: int = 3) -> np.ndarray:
    rng = np.random.default_rng(seed)
    x = rng.normal(0.0, 1.0, int(SR * dur))
    for _ in range(lp_passes):
        x = np.convolve(x, np.ones(7) / 7.0, mode="same")
    return x


def build_music() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # ESCENA 1 (0.0 - 2.0s): Caminata cómica pizzicato + contrabajo + woodblock
    step = 0.25
    melody1 = [72, 76, 79, 76, 74, 77, 81, 79]  # C5 E5 G5 E5 D5 F5 A5 G5
    bass1 = [48, 55, 48, 55, 50, 55, 48, 55]
    for i in range(8):
        t = i * step
        if t < 1.72:
            add_at(buf, pizzicato(midi_to_hz(melody1[i]), 0.22), t, 0.34)
            add_at(buf, upright_bass(midi_to_hz(bass1[i]), 0.28), t, 0.38)
            if i % 2 == 1:
                add_at(buf, woodblock(980.0), t, 0.14)

    # ESCENA 2 (2.0 - 4.0s): Suspenso cómico en puntas de pie (cromático)
    susp_notes = [60, 61, 62, 63, 64, 65, 66, 67]
    for i, m in enumerate(susp_notes):
        t = 2.05 + i * 0.23
        add_at(buf, pizzicato(midi_to_hz(m), 0.18), t, 0.26 + i * 0.015)
        if i % 2 == 0:
            add_at(buf, upright_bass(midi_to_hz(m - 12), 0.26), t, 0.30)
        if i >= 4:
            add_at(buf, glock(midi_to_hz(m + 24), 0.30), t + 0.10, 0.16)

    # ESCENA 3 (4.0 - 5.9s): Golpe cómico + caída descendente frenética
    add_at(buf, brass_stab([midi_to_hz(55), midi_to_hz(62), midi_to_hz(67), midi_to_hz(70)], 0.35), 4.04, 0.45)
    tumble = [79, 77, 75, 72, 70, 67, 65, 62, 60]
    for i, m in enumerate(tumble):
        add_at(buf, pizzicato(midi_to_hz(m), 0.16), 4.25 + i * 0.11, 0.26)
    add_at(buf, upright_bass(midi_to_hz(43), 0.45), 4.88, 0.42)

    # ESCENA 4 (6.0 - 8.0s): LA MÚSICA SE INTERRUMPE BREVEMENTE (silencio cómico 6.0 - 7.15s)
    # Solo dos toques pícaros cuando intenta levantarse y resbala
    add_at(buf, pizzicato(midi_to_hz(67), 0.18), 7.15, 0.25)
    add_at(buf, pizzicato(midi_to_hz(72), 0.18), 7.30, 0.28)
    add_at(buf, upright_bass(midi_to_hz(41), 0.36), 7.58, 0.40)

    # ESCENA 5 (8.0 - 10.0s): Subida de tensión -> explosión -> remate musical seco final
    t_rise = np.linspace(0, 0.48, int(SR * 0.48), endpoint=False)
    f_rise = 220.0 * (2.0 ** (t_rise * 2.2))
    rise_sig = np.sin(2 * np.pi * np.cumsum(f_rise) / SR) * np.linspace(0.05, 0.42, len(t_rise))
    add_at(buf, rise_sig, 8.00, 0.38)

    # Acorde cómico de sorpresa tras la explosión + stinger final seco
    add_at(buf, brass_stab([midi_to_hz(48), midi_to_hz(55), midi_to_hz(60), midi_to_hz(64)], 0.50), 8.54, 0.44)
    add_at(buf, pizzicato(midi_to_hz(72), 0.14), 9.48, 0.36)
    add_at(buf, brass_stab([midi_to_hz(48), midi_to_hz(60), midi_to_hz(64), midi_to_hz(67), midi_to_hz(72)], 0.24), 9.64, 0.58)
    add_at(buf, glock(midi_to_hz(84), 0.28), 9.64, 0.28)

    return buf


def build_movement() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Footsteps sincronizados con la caminata en Escena 1
    for i, t_step in enumerate([0.18, 0.52, 0.86, 1.20, 1.52]):
        t = np.linspace(0, 0.07, int(SR * 0.07), endpoint=False)
        f0 = 135.0 if i % 2 == 0 else 155.0
        thud = np.sin(2 * np.pi * np.linspace(f0, 55.0, len(t)) * t) * np.exp(-t * 48.0)
        tap = noise_band(0.07, seed=10 + i, lp_passes=2) * np.exp(-t * 70.0) * 0.35
        add_at(buf, thud + tap, t_step, 0.48)

    # Frenada caricaturesca (skid) al ver el orbe en 1.66s
    t_skid = np.linspace(0, 0.22, int(SR * 0.22), endpoint=False)
    skid_f = np.linspace(1450.0, 720.0, len(t_skid))
    skid = (
        np.sin(2 * np.pi * np.cumsum(skid_f) / SR) * 0.35
        + noise_band(0.22, seed=21, lp_passes=1) * 0.25
    ) * np.sin(np.pi * t_skid / 0.22)
    add_at(buf, skid, 1.66, 0.38)

    # Whoosh suave del brazo estirándose (Escena 2, 3.05s)
    t_w1 = np.linspace(0, 0.32, int(SR * 0.32), endpoint=False)
    w1 = noise_band(0.32, seed=31, lp_passes=4) * np.sin(np.pi * t_w1 / 0.32) ** 1.5
    add_at(buf, w1, 3.05, 0.42)

    # Whoosh rápido al salir despedido (Escena 3, 4.16s)
    t_w2 = np.linspace(0, 0.50, int(SR * 0.50), endpoint=False)
    w2_f = np.linspace(780.0, 210.0, len(t_w2))
    w2 = (
        noise_band(0.50, seed=32, lp_passes=2) * 0.65
        + np.sin(2 * np.pi * np.cumsum(w2_f) / SR) * 0.25
    ) * np.sin(np.pi * t_w2 / 0.50)
    add_at(buf, w2, 4.16, 0.68)

    # Boing caricaturesco al rebotar en el suelo (4.92s)
    t_b = np.linspace(0, 0.55, int(SR * 0.55), endpoint=False)
    b_f = 155.0 + 185.0 * np.exp(-t_b * 5.0) * np.sin(2 * np.pi * 11.0 * t_b) + 95.0 * (1.0 - np.exp(-t_b * 4.0))
    boing = np.sin(2 * np.pi * np.cumsum(np.maximum(60.0, b_f)) / SR) * np.exp(-t_b * 5.0)
    add_at(buf, boing, 4.92, 0.58)

    # Resbalón cómico (slip zip, Escena 4, 7.34s)
    t_sl = np.linspace(0, 0.24, int(SR * 0.24), endpoint=False)
    sl_f = np.linspace(380.0, 1650.0, len(t_sl))
    slip = np.sin(2 * np.pi * np.cumsum(sl_f) / SR) * np.sin(np.pi * t_sl / 0.24)
    add_at(buf, slip, 7.34, 0.48)

    # Whoosh rápido del Zoom Out final (8.55s)
    t_wz = np.linspace(0, 0.45, int(SR * 0.45), endpoint=False)
    wz = noise_band(0.45, seed=39, lp_passes=3) * np.sin(np.pi * t_wz / 0.45)
    add_at(buf, wz, 8.55, 0.45)

    return buf


def build_interaction() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Descubrimiento del objeto rojo (1.70s): doble ding cristalino
    add_at(buf, glock(midi_to_hz(79), 0.30), 1.70, 0.42)
    add_at(buf, glock(midi_to_hz(84), 0.40), 1.80, 0.46)

    # Sonido electrónico ascendente mientras se acerca y estira el brazo (2.25 - 3.98s)
    dur_e = 1.72
    t_e = np.linspace(0, dur_e, int(SR * dur_e), endpoint=False)
    f_e = 260.0 * (2.0 ** (t_e * 1.15)) + 14.0 * np.sin(2 * np.pi * 12.0 * t_e)
    env_e = np.minimum(1.0, t_e / 0.25) * np.linspace(0.2, 1.0, len(t_e))
    elec = (
        0.65 * np.sin(2 * np.pi * np.cumsum(f_e) / SR)
        + 0.25 * np.sin(2 * np.pi * np.cumsum(f_e * 1.5) / SR)
    ) * env_e
    add_at(buf, elec, 2.25, 0.34)

    # Click táctil exacto al presionar el orbe (4.00s)
    t_c = np.linspace(0, 0.035, int(SR * 0.035), endpoint=False)
    click = (
        np.sin(2 * np.pi * 2400.0 * t_c) * np.exp(-t_c * 140.0)
        + np.sin(2 * np.pi * 920.0 * t_c) * np.exp(-t_c * 90.0)
    )
    add_at(buf, click, 4.00, 0.72)

    # Doble parpadeo cómico en Escena 4 (6.20s y 6.38s)
    for t_bl in [6.20, 6.38]:
        t_p = np.linspace(0, 0.06, int(SR * 0.06), endpoint=False)
        f_p = np.linspace(680.0, 1180.0, len(t_p))
        pop = np.sin(2 * np.pi * np.cumsum(f_p) / SR) * np.exp(-t_p * 55.0)
        add_at(buf, pop, t_bl, 0.36)

    # Recarga ominosa del orbe rojo al inicio de Escena 5 (8.00 - 8.48s)
    t_r = np.linspace(0, 0.48, int(SR * 0.48), endpoint=False)
    f_r = 180.0 * (2.0 ** (t_r * 3.1))
    rec = (
        0.7 * np.sin(2 * np.pi * np.cumsum(f_r) / SR)
        + 0.3 * np.sign(np.sin(2 * np.pi * np.cumsum(f_r * 0.5) / SR)) * 0.25
    ) * np.linspace(0.1, 1.0, len(t_r))
    add_at(buf, rec, 8.00, 0.44)

    return buf


def build_impacts() -> np.ndarray:
    buf = np.zeros(N, dtype=np.float64)

    # Electric Zap agudo + crujido (4.03s)
    t_z = np.linspace(0, 0.28, int(SR * 0.28), endpoint=False)
    rng = np.random.default_rng(77)
    zap_mod = np.sin(2 * np.pi * (900.0 + 600.0 * np.sin(2 * np.pi * 55.0 * t_z)) * t_z)
    crackle = rng.normal(0.0, 1.0, len(t_z)) * (np.abs(np.sin(2 * np.pi * 38.0 * t_z)) > 0.6)
    zap = (0.55 * zap_mod + 0.45 * crackle) * np.exp(-t_z * 11.0)
    add_at(buf, zap, 4.03, 0.72)

    # Impacto grave (sub-bass punch, 4.05s)
    t_i = np.linspace(0, 0.45, int(SR * 0.45), endpoint=False)
    f_i = 150.0 * np.exp(-t_i * 14.0) + 38.0
    imp = (
        np.sin(2 * np.pi * np.cumsum(f_i) / SR) * np.exp(-t_i * 6.5)
        + noise_band(0.45, seed=81, lp_passes=2) * np.exp(-t_i * 16.0) * 0.55
    )
    add_at(buf, imp, 4.05, 0.85)

    # Aterrizaje al suelo (4.84s)
    t_l = np.linspace(0, 0.20, int(SR * 0.20), endpoint=False)
    f_l = 120.0 * np.exp(-t_l * 18.0) + 45.0
    land = np.sin(2 * np.pi * np.cumsum(f_l) / SR) * np.exp(-t_l * 14.0)
    add_at(buf, land, 4.84, 0.68)

    # Slapstick Impact al volver a caer en Escena 4 (7.58s)
    t_s = np.linspace(0, 0.28, int(SR * 0.28), endpoint=False)
    f_s = 175.0 * np.exp(-t_s * 16.0) + 48.0
    slap = (
        np.sin(2 * np.pi * np.cumsum(f_s) / SR) * np.exp(-t_s * 11.0)
        + noise_band(0.28, seed=88, lp_passes=1) * np.exp(-t_s * 24.0) * 0.65
    )
    add_at(buf, slap, 7.58, 0.78)

    # Explosión caricaturesca + Rumble profundo (Escena 5, 8.50 - 9.85s)
    t_ex = np.linspace(0, 1.35, int(SR * 1.35), endpoint=False)
    f_ex = 140.0 * np.exp(-t_ex * 7.5) + 32.0
    boom = np.sin(2 * np.pi * np.cumsum(f_ex) / SR) * np.exp(-t_ex * 2.8)
    rumble = noise_band(1.35, seed=99, lp_passes=5) * np.exp(-t_ex * 1.8) * 1.4
    burst = noise_band(1.35, seed=101, lp_passes=1) * np.exp(-t_ex * 9.0) * 0.75
    add_at(buf, boom * 0.9 + rumble * 0.75 + burst * 0.6, 8.50, 0.92)

    return buf


def build_ambient() -> np.ndarray:
    t = np.linspace(0, DUR, N, endpoint=False)
    # Zumbido suave de laboratorio + pulso leve del orbe rojo
    lab_hum = 0.22 * np.sin(2 * np.pi * 62.0 * t) + 0.12 * np.sin(2 * np.pi * 124.0 * t)
    orb_shimmer = (
        0.10 * np.sin(2 * np.pi * 310.0 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 2.5 * t))
    )
    air = noise_band(DUR, seed=202, lp_passes=6) * 0.18
    # En Escena 4 bajamos un poco el ambiente para enfatizar el silencio cómico
    env = np.ones_like(t)
    mask_s4 = (t >= 6.0) & (t <= 7.8)
    env[mask_s4] = 0.35
    # Fade out limpio en el corte final
    fade_out = np.clip((DUR - t) / 0.12, 0.0, 1.0)
    return (lab_hum + orb_shimmer + air) * env * fade_out * 0.26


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
    print(f"Generadas {len(stems)} capas de audio en {OUT_DIR}")


if __name__ == "__main__":
    main()
