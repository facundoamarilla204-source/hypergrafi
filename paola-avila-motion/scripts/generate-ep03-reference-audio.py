#!/usr/bin/env python3
"""
Genera la pista de locución sincronizada de referencia (español latinoamericano natural)
y los efectos de sonido dedicados para Paola Avila Propiedades — Video 03,
cuando ELEVENLABS_API_KEY no está configurada en el entorno local.

Produce:
  - public/audio/ep03-voz.mp3 (48 kHz, estéreo, normalizado a -16 LUFS, ~49–53 s)
  - public/audio/ep03-timestamps.json (marcas de tiempo exactas por fragmento y escena)
  - public/audio/ep03-sfx/*.wav (house-build, paper-slide, coin-clink, card-pop, transition-whoosh, brand-chime)
"""

import array
import json
import math
import os
import shutil
import struct
import subprocess
import tempfile
import wave

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
WORKSPACE_ROOT = os.path.abspath(os.path.join(PROJECT_ROOT, ".."))
SAMPLE_RATE = 48000

FRAGMENTS = [
    {
        "id": "s01_f01",
        "sceneId": "01-gancho",
        "text": "¿Estás pensando en comprar una casa o un departamento?",
        "ttsText": "¿Estás pensando en comprar una casa, o un departamento?",
        "highlights": ["comprar", "casa", "departamento?"],
        "pauseAfterSec": 0.14,
    },
    {
        "id": "s01_f02",
        "sceneId": "01-gancho",
        "text": "¡Hay algo que tenés que saber antes de dar el paso!",
        "ttsText": "¡Hay algo que tenés que saber antes de dar el paso!",
        "highlights": ["tenés", "saber", "paso!"],
        "pauseAfterSec": 0.28,
    },
    {
        "id": "s02_f01",
        "sceneId": "02-precio-no-es-todo",
        "text": "El precio publicado no es lo único que vas a tener que pagar.",
        "ttsText": "El precio publicado no es lo único que vas a tener que pagar.",
        "highlights": ["precio", "publicado", "único", "pagar."],
        "pauseAfterSec": 0.16,
    },
    {
        "id": "s02_f02",
        "sceneId": "02-precio-no-es-todo",
        "text": "También existen gastos propios de la operación.",
        "ttsText": "También existen gastos propios de la operación.",
        "highlights": ["gastos", "propios", "operación."],
        "pauseAfterSec": 0.28,
    },
    {
        "id": "s03_f01",
        "sceneId": "03-escrituracion",
        "text": "Por ejemplo, los gastos de escrituración,",
        "ttsText": "Por ejemplo, los gastos de escrituración,",
        "highlights": ["gastos", "escrituración,"],
        "pauseAfterSec": 0.10,
    },
    {
        "id": "s03_f02",
        "sceneId": "03-escrituracion",
        "text": "que incluyen honorarios del escribano,",
        "ttsText": "que incluyen honorarios del escribano,",
        "highlights": ["honorarios", "escribano,"],
        "pauseAfterSec": 0.14,
    },
    {
        "id": "s03_f03",
        "sceneId": "03-escrituracion",
        "text": "certificados, tasas",
        "ttsText": "certificados, tasas,",
        "highlights": ["certificados,", "tasas"],
        "pauseAfterSec": 0.12,
    },
    {
        "id": "s03_f04",
        "sceneId": "03-escrituracion",
        "text": "y los impuestos que correspondan.",
        "ttsText": "y los impuestos que correspondan.",
        "highlights": ["impuestos"],
        "pauseAfterSec": 0.28,
    },
    {
        "id": "s04_f01",
        "sceneId": "04-honorarios",
        "text": "Además, pueden existir honorarios inmobiliarios,",
        "ttsText": "Además, pueden existir honorarios inmobiliarios,",
        "highlights": ["honorarios", "inmobiliarios,"],
        "pauseAfterSec": 0.10,
    },
    {
        "id": "s04_f02",
        "sceneId": "04-honorarios",
        "text": "según las condiciones de la operación.",
        "ttsText": "según las condiciones de la operación.",
        "highlights": ["condiciones", "operación."],
        "pauseAfterSec": 0.28,
    },
    {
        "id": "s05_f01",
        "sceneId": "05-quien-paga",
        "text": "Y atención: no todos estos gastos los paga siempre la misma parte.",
        "ttsText": "Y atención: no todos estos gastos los paga siempre la misma parte.",
        "highlights": ["atención:", "no", "todos", "misma", "parte."],
        "pauseAfterSec": 0.16,
    },
    {
        "id": "s05_f02",
        "sceneId": "05-quien-paga",
        "text": "Depende del tipo de operación, la normativa y los acuerdos correspondientes.",
        "ttsText": "Depende del tipo de operación, la normativa y los acuerdos correspondientes.",
        "highlights": ["operación,", "normativa", "acuerdos"],
        "pauseAfterSec": 0.28,
    },
    {
        "id": "s06_f01",
        "sceneId": "06-planificar",
        "text": "Por eso, antes de comprar, pedí un detalle de los gastos",
        "ttsText": "Por eso, antes de comprar, pedí un detalle de los gastos,",
        "highlights": ["comprar,", "detalle", "gastos"],
        "pauseAfterSec": 0.12,
    },
    {
        "id": "s06_f02",
        "sceneId": "06-planificar",
        "text": "y calculá cuánto dinero vas a necesitar en total.",
        "ttsText": "y calculá cuánto dinero vas a necesitar en total.",
        "highlights": ["calculá", "total."],
        "pauseAfterSec": 0.28,
    },
    {
        "id": "s07_f01",
        "sceneId": "07-pregunta",
        "text": "¿Estás buscando tu primera propiedad y no sabés por dónde empezar?",
        "ttsText": "¿Estás buscando tu primera propiedad, y no sabés por dónde empezar?",
        "highlights": ["primera", "propiedad", "empezar?"],
        "pauseAfterSec": 0.30,
    },
    {
        "id": "s08_f01",
        "sceneId": "08-cierre",
        "text": "En Paola Avila Propiedades podemos orientarte para que tomes una decisión informada y sin sorpresas.",
        "ttsText": "En Paola Ávila Propiedades podemos orientarte, para que tomes una decisión informada y sin sorpresas.",
        "highlights": ["Paola", "Avila", "Propiedades", "informada", "sorpresas."],
        "pauseAfterSec": 0.18,
    },
    {
        "id": "s08_f02",
        "sceneId": "08-cierre",
        "text": "¡Dejanos tu consulta o escribinos por privado!",
        "ttsText": "¡Dejanos tu consulta, o escribinos por privado!",
        "highlights": ["consulta", "escribinos", "privado!"],
        "pauseAfterSec": 0.45,
    },
]


def write_synth_wav(filepath, samples, sample_rate=SAMPLE_RATE):
    with wave.open(filepath, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.95, min(0.95, s))
            val = int(clamped * 32767)
            frames.extend(struct.pack("<hh", val, val))
        wf.writeframes(bytes(frames))


def build_sfx():
    sfx_dir = os.path.join(PROJECT_ROOT, "public", "audio", "ep03-sfx")
    os.makedirs(sfx_dir, exist_ok=True)

    studio_sfx = os.path.join(WORKSPACE_ROOT, "Playcomun-Studio", "assets", "sfx")
    copies = {
        "paper-rustle.wav": "paper-slide.wav",
        "pop.wav": "card-pop.wav",
        "whoosh.wav": "transition-whoosh.wav",
        "chime.wav": "brand-chime.wav",
    }
    for src_name, dst_name in copies.items():
        src_path = os.path.join(studio_sfx, src_name)
        dst_path = os.path.join(sfx_dir, dst_name)
        if os.path.exists(src_path):
            shutil.copyfile(src_path, dst_path)

    dur_build = 0.14
    build_samples = []
    for i in range(int(SAMPLE_RATE * dur_build)):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 34.0)
        freq = 320.0 + 190.0 * math.exp(-t * 55.0)
        val = (
            0.52 * math.sin(2 * math.pi * freq * t)
            + 0.24 * math.sin(2 * math.pi * (freq * 1.5) * t)
        ) * env
        build_samples.append(val * 0.65)
    write_synth_wav(os.path.join(sfx_dir, "house-build.wav"), build_samples)

    dur_coin = 0.22
    coin_samples = []
    for i in range(int(SAMPLE_RATE * dur_coin)):
        t = i / SAMPLE_RATE
        env1 = math.exp(-t * 22.0)
        env2 = math.exp(-max(0.0, t - 0.035) * 26.0) if t >= 0.035 else 0.0
        tone1 = math.sin(2 * math.pi * 1760.0 * t) + 0.35 * math.sin(
            2 * math.pi * 2637.0 * t
        )
        tone2 = math.sin(2 * math.pi * 2093.0 * t) + 0.3 * math.sin(
            2 * math.pi * 3136.0 * t
        )
        val = (0.35 * tone1 * env1 + 0.32 * tone2 * env2) * 0.55
        coin_samples.append(val)
    write_synth_wav(os.path.join(sfx_dir, "coin-clink.wav"), coin_samples)
    print(f"SFX preparados en {sfx_dir}")


def read_and_trim_mono_wav(wav_path, threshold=260):
    with wave.open(wav_path, "rb") as wf:
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)

    if sampwidth != 2 or n_frames == 0:
        raise RuntimeError(f"WAV vacío o inválido ({wav_path}, frames={n_frames}).")

    samples = array.array("h")
    samples.frombytes(raw)
    if n_channels == 2:
        mono = samples[0::2]
    else:
        mono = samples

    start_idx = 0
    end_idx = len(mono) - 1
    while start_idx < len(mono) and abs(mono[start_idx]) < threshold:
        start_idx += 1
    while end_idx > start_idx and abs(mono[end_idx]) < threshold:
        end_idx -= 1

    pad = int(0.015 * framerate)
    start_idx = max(0, start_idx - pad)
    end_idx = min(len(mono), end_idx + pad)
    trimmed = list(mono[start_idx:end_idx])

    # Micro fade-in / fade-out (10 ms) para evitar clicks
    fade_len = min(int(0.010 * framerate), len(trimmed) // 4)
    for k in range(fade_len):
        gain = k / float(max(1, fade_len))
        trimmed[k] = int(trimmed[k] * gain)
        trimmed[-1 - k] = int(trimmed[-1 - k] * gain)

    return trimmed, framerate


def probe_duration(path):
    res = subprocess.run(
        [
            "npx",
            "remotion",
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        cwd=PROJECT_ROOT,
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def build_voiceover(rate_wpm=168):
    tmp_dir = tempfile.mkdtemp(prefix="paola-ep03-vo-")
    master_mono = [0] * int(0.22 * SAMPLE_RATE)
    cursor = 0.22
    timed_fragments = []

    for item in FRAGMENTS:
        raw_wav = os.path.join(tmp_dir, f"{item['id']}.wav")
        subprocess.run(
            [
                "say",
                "-v",
                "Paulina",
                "-r",
                str(rate_wpm),
                "--file-format=WAVE",
                f"--data-format=LEI16@{SAMPLE_RATE}",
                "-o",
                raw_wav,
                item["ttsText"],
            ],
            check=True,
        )

        trimmed, sr = read_and_trim_mono_wav(raw_wav)
        dur = len(trimmed) / float(sr)
        start_sec = round(cursor, 3)
        end_sec = round(cursor + dur, 3)

        timed_fragments.append(
            {
                "id": item["id"],
                "sceneId": item["sceneId"],
                "text": item["text"],
                "highlights": item["highlights"],
                "startSec": start_sec,
                "endSec": end_sec,
                "durationSec": round(dur, 3),
                "pauseAfterSec": item["pauseAfterSec"],
            }
        )

        master_mono.extend(trimmed)
        pause_samples = int(item["pauseAfterSec"] * SAMPLE_RATE)
        master_mono.extend([0] * pause_samples)
        cursor += dur + item["pauseAfterSec"]

    # Guardar WAV estéreo maestro
    master_wav = os.path.join(tmp_dir, "master.wav")
    with wave.open(master_wav, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        stereo_bytes = bytearray(len(master_mono) * 4)
        offset = 0
        for s in master_mono:
            struct.pack_into("<hh", stereo_bytes, offset, s, s)
            offset += 4
        wf.writeframes(stereo_bytes)

    out_mp3 = os.path.join(PROJECT_ROOT, "public", "audio", "ep03-voz.mp3")
    subprocess.run(
        [
            "npx",
            "remotion",
            "ffmpeg",
            "-y",
            "-i",
            master_wav,
            "-af",
            "loudnorm=I=-16:TP=-1.5:LRA=11",
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            "2",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            out_mp3,
        ],
        cwd=PROJECT_ROOT,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )

    total_dur = round(probe_duration(out_mp3), 3)

    scene_order = [
        "01-gancho",
        "02-precio-no-es-todo",
        "03-escrituracion",
        "04-honorarios",
        "05-quien-paga",
        "06-planificar",
        "07-pregunta",
        "08-cierre",
    ]
    scenes = []
    scene_cursor = 0.0
    for idx, sid in enumerate(scene_order):
        frags = [f for f in timed_fragments if f["sceneId"] == sid]
        if idx < len(scene_order) - 1:
            next_frags = [
                f for f in timed_fragments if f["sceneId"] == scene_order[idx + 1]
            ]
            last_end = frags[-1]["endSec"]
            next_start = next_frags[0]["startSec"]
            scene_end = round((last_end + next_start) / 2.0, 3)
        else:
            scene_end = round(total_dur + 0.65, 3)

        dur_sec = round(scene_end - scene_cursor, 3)
        scenes.append(
            {
                "sceneId": sid,
                "startSec": round(scene_cursor, 3),
                "endSec": scene_end,
                "durationSec": dur_sec,
            }
        )
        scene_cursor = scene_end

    manifest = {
        "provider": "reference-tts-paulina-es",
        "note": "Reemplazable en un comando ejecutando scripts/generate-ep03-elevenlabs.mjs con ELEVENLABS_API_KEY.",
        "audioDurationSec": total_dur,
        "videoDurationSec": round(scene_cursor, 3),
        "scenes": scenes,
        "fragments": timed_fragments,
    }

    manifest_path = os.path.join(
        PROJECT_ROOT, "public", "audio", "ep03-timestamps.json"
    )
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    shutil.rmtree(tmp_dir, ignore_errors=True)
    return total_dur, round(scene_cursor, 3), scenes, timed_fragments


if __name__ == "__main__":
    build_sfx()
    audio_dur, video_dur, scenes, frags = build_voiceover(rate_wpm=216)
    print(f"Audio generado: {audio_dur}s | Duracion total video: {video_dur}s")
    for s in scenes:
        print(
            f"  {s['sceneId']}: {s['startSec']}s -> {s['endSec']}s ({s['durationSec']}s)"
        )
