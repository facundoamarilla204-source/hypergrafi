"""Transcripción con el tiempo de cada palabra, con el motor que haya en el ordenador (de la fábrica de reels de Adrián Sáenz).

    python transcribir.py audio_o_video.mp4 [--idioma es] [--pista "NombreDeTuApp, Stripe"] [--salida t.json]

Escribe {"motor", "language", "text", "words": [{"text", "start", "end"}]} (por defecto,
`<fichero>.transcripcion.json`). Lo usa `referencia.py` (qué se dice en el vídeo y
cuándo) para replicar un vídeo de referencia.

El motor, en este orden, y el primero que conteste gana:
  1. TRANSCRIPCION_URL: un servidor propio compatible con OpenAI
     (`.../v1/audio/transcriptions`), p. ej. faster-whisper-server en este mismo PC.
  2. faster-whisper instalado en este Python (`pip install faster-whisper`): local, gratis y
     sin subir el audio a ninguna parte. WHISPER_MODELO (por defecto large-v3-turbo con gráfica
     NVIDIA y `small` sin ella). Lo instala `setup --transcripcion`.
  3. GROQ_API_KEY: Groq, whisper-large-v3-turbo. Muy barato y rápido; el audio sale del PC.
  4. OPENAI_API_KEY: OpenAI, whisper-1. El audio sale del PC.

Por qué se manda un mp3 mono a 16 kHz y no el vídeo: pesa ~0,5 MB por minuto, así que entra
holgado en el tope de 25 MB de las APIs y Whisper no gana nada con más calidad.

`--pista` son los nombres propios que Whisper escribe mal (el de tu producto, el primero): se
le pasan como contexto y los acierta mucho más. En una referencia, también las cifras y los nombres
que se leen en pantalla o en la descripción del post.

Las cifras que Whisper parte en dos («3» «,5» o «3» «,» «5») vuelven a ser una palabra («3,5»): si no,
los tiempos de las palabras siguientes se corren una.
"""
import argparse
import json
import mimetypes
import os
import re
import subprocess
import sys
import tempfile
import urllib.request
import uuid
from pathlib import Path


def a_mp3(origen, destino):
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(origen), "-vn", "-ac", "1", "-ar", "16000", "-b:a", "64k",
         str(destino)],
        check=True, stdin=subprocess.DEVNULL,
    )


def unir_cifras(palabras):
    """Une las cifras partidas: «3» + «,5», «3» + «,» + «5» y «3,» + «5» pegadas (sin hueco) son «3,5»; lo mismo con punto
    («12» «.500» → «12.500»). Una enumeración («3, 5 y 7») tiene hueco entre palabras y no se toca."""
    out = []
    for w in palabras:
        t = w["text"].strip()
        if out:
            p = out[-1]
            pt = p["text"]
            pegada = float(w["start"]) - float(p["end"]) <= 0.02
            if (re.fullmatch(r"\d+", pt) and re.fullmatch(r"[.,]\d+\W*", t)) or \
               (re.fullmatch(r"\d+[.,]", pt) and re.fullmatch(r"\d+\W*", t) and pegada):
                p["text"], p["end"] = pt + t, w["end"]
                continue
            if re.fullmatch(r"[.,]", t) and re.fullmatch(r"\d+", pt) and pegada:
                p["text"], p["end"] = pt + t, w["end"]          # «3» «,»: espera a la cifra de después
                continue
        out.append({**w, "text": t})
    return out


def _multipart(campos, fichero):
    limite = uuid.uuid4().hex
    partes = []
    for k, v in campos:
        partes.append(f"--{limite}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode())
    tipo = mimetypes.guess_type(str(fichero))[0] or "audio/mpeg"
    partes.append(
        f"--{limite}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{Path(fichero).name}\"\r\n"
        f"Content-Type: {tipo}\r\n\r\n".encode()
    )
    partes.append(Path(fichero).read_bytes())
    partes.append(f"\r\n--{limite}--\r\n".encode())
    return b"".join(partes), f"multipart/form-data; boundary={limite}"


def _api_openai(url, clave, modelo, mp3, idioma, pista):
    campos = [("model", modelo), ("response_format", "verbose_json"),
              ("timestamp_granularities[]", "word"), ("timestamp_granularities[]", "segment")]
    if idioma:
        campos.append(("language", idioma))
    if pista:
        campos.append(("prompt", pista))
    cuerpo, tipo = _multipart(campos, mp3)
    cab = {"Content-Type": tipo}
    if clave:
        cab["Authorization"] = f"Bearer {clave}"
    with urllib.request.urlopen(urllib.request.Request(url, data=cuerpo, headers=cab, method="POST"), timeout=600) as r:
        d = json.load(r)
    palabras = [{"text": w.get("word", "").strip(), "start": round(w["start"], 3), "end": round(w["end"], 3)}
                for w in d.get("words") or []]
    if not palabras:
        # Algún servidor devuelve las palabras dentro de cada segmento.
        for s in d.get("segments") or []:
            for w in s.get("words") or []:
                palabras.append({"text": w.get("word", "").strip(), "start": round(w["start"], 3), "end": round(w["end"], 3)})
    return {"language": d.get("language"), "text": (d.get("text") or "").strip(), "words": palabras}


def _faster_whisper(mp3, idioma, pista):
    from faster_whisper import WhisperModel  # noqa: importado solo si hace falta
    try:
        m = WhisperModel(os.environ.get("WHISPER_MODELO", "large-v3-turbo"), device="cuda", compute_type="float16")
    except Exception:
        m = WhisperModel(os.environ.get("WHISPER_MODELO", "small"), device="cpu", compute_type="int8")
    segs, info = m.transcribe(str(mp3), language=idioma, initial_prompt=pista, word_timestamps=True, vad_filter=False)
    palabras, texto = [], []
    for s in segs:
        texto.append(s.text.strip())
        for w in s.words or []:
            palabras.append({"text": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
    return {"language": info.language, "text": " ".join(texto), "words": palabras}


def transcribir(origen, idioma=None, pista=None):
    """Devuelve el dict de la transcripción (con las cifras partidas ya unidas), o lanza RuntimeError con lo que se intentó."""
    t = _transcribir(origen, idioma, pista)
    t["words"] = unir_cifras(t.get("words") or [])
    return t


def _transcribir(origen, idioma=None, pista=None):
    intentos = []
    with tempfile.TemporaryDirectory() as tmp:
        mp3 = Path(tmp) / "audio.mp3"
        a_mp3(origen, mp3)
        url = os.environ.get("TRANSCRIPCION_URL", "").strip()
        if url:
            try:
                return {"motor": "servidor propio", **_api_openai(url, os.environ.get("TRANSCRIPCION_CLAVE"), os.environ.get("TRANSCRIPCION_MODELO", "whisper-large-v3-turbo"), mp3, idioma, pista)}
            except Exception as e:
                intentos.append(f"servidor propio: {e}")
        try:
            return {"motor": "faster-whisper local", **_faster_whisper(mp3, idioma, pista)}
        except ImportError:
            intentos.append("faster-whisper: no instalado")
        except Exception as e:
            intentos.append(f"faster-whisper: {e}")
        if os.environ.get("GROQ_API_KEY"):
            try:
                return {"motor": "groq", **_api_openai("https://api.groq.com/openai/v1/audio/transcriptions", os.environ["GROQ_API_KEY"], "whisper-large-v3-turbo", mp3, idioma, pista)}
            except Exception as e:
                intentos.append(f"groq: {e}")
        if os.environ.get("OPENAI_API_KEY"):
            try:
                return {"motor": "openai", **_api_openai("https://api.openai.com/v1/audio/transcriptions", os.environ["OPENAI_API_KEY"], "whisper-1", mp3, idioma, pista)}
            except Exception as e:
                intentos.append(f"openai: {e}")
    raise RuntimeError("sin motor de transcripción. Intentado: " + " | ".join(intentos or ["nada configurado"]))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("origen")
    ap.add_argument("--idioma")
    ap.add_argument("--pista", help="nombres propios separados por comas")
    ap.add_argument("--salida")
    a = ap.parse_args()
    origen = Path(a.origen)
    salida = Path(a.salida) if a.salida else origen.with_suffix(".transcripcion.json")
    try:
        t = transcribir(origen, a.idioma, a.pista)
    except RuntimeError as e:
        sys.exit(str(e))
    salida.write_text(json.dumps(t, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{salida} · {t['motor']} · {t.get('language')} · {len(t['words'])} palabras")


if __name__ == "__main__":
    main()
