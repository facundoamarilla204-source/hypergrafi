"""El sonido de la referencia, medido: la música en las pausas de la voz, la voz, los efectos y sus bandas, y los `db` que
pondrían el short igual.

    python medir_sonido.py <proyecto>                 mide referencia/video.mp4 con referencia/transcripcion.json y
                                                      referencia/planos.json; escribe referencia/sonido-medido.json y
                                                      referencia/espectro.png
    python medir_sonido.py <audio-o-vídeo> [--palabras transcripcion.json|palabras.json] [--cortes planos.json]
                           [--png espectro.png] [--json salida.json]

Lo que da (niveles en dBFS de 100 ms, comparables entre sí, no LUFS):
  voz_db, cama_db          la mediana con voz y la de las pausas de la voz (la música, sola); su diferencia es lo que va la
                           música bajo la voz. La skill la pone 11 dB por debajo: la del 4 iba 16-18 dB.
  silencios                pausas casi mudas (< −50 dB): si el original las tiene, en sonido.json van en «silencios»; si no
                           tiene ninguna y la voz deja pausas mudas, «tono_sala»
  bandas                   la mediana de cada banda con voz y en las pausas (0-100 Hz, los golpes; 100-300; 300-3400, la voz;
                           3400-8000, los brillos y las eses)
  efectos                  los golpes y brillos que se salen del fondo (una subida de nivel de subgraves o de banda ancha,
                           no de la voz ni de sus eses): cuántos por minuto, cuántos caen a ±0,15 s de un corte, y su nivel
                           frente a la voz. Es una estimación: un efecto tonal pegado a la voz se escapa
  propuesta                `musica.db` y el `db` medio de los efectos para mezcla.py (la voz a −16 LUFS, la música a −27 y
                           cada efecto a −23 en su momento más fuerte con `db: 0`)

Los efectos de debajo de 100 Hz o casi inaudibles no se igualan bien por sonoridad: para ellos manda la banda de 0-100 Hz
(el short 9 acabó con `db` de +10, −26 y −23). Es una medida para empezar, no para copiar a ciegas: se escucha.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 16000
TRAMO = 0.1                       # niveles cada 100 ms
HOP = 160                         # las bandas, cada 10 ms
NFFT = 1024
BANDAS = {"0-100": (0, 100), "100-300": (100, 300), "300-3400": (300, 3400), "3400-8000": (3400, 8000)}
SIN_VENTANA: dict = {"creationflags": 0x08000000} if os.name == "nt" else {}
VOZ_LUFS, MUSICA_LUFS, EFECTO_M = -16.0, -27.0, -23.0          # los de mezcla.py


def _corre(cmd: list) -> subprocess.CompletedProcess:
    if cmd[0] == "ffmpeg":
        cmd = ["ffmpeg", "-nostdin", *cmd[1:]]
    return subprocess.run([str(c) for c in cmd], capture_output=True, stdin=subprocess.DEVNULL, **SIN_VENTANA)


def audio(src: Path) -> np.ndarray:
    r = _corre(["ffmpeg", "-v", "error", "-i", src, "-map", "0:a:0", "-ac", 1, "-ar", SR, "-f", "f32le", "-"])
    if r.returncode or not r.stdout:
        sys.exit(f"no se puede leer el audio de {src}")
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def palabras_de(ruta: Path | None) -> list[tuple[float, float]]:
    """(ini, fin) de cada palabra, de transcripcion.json ({words: [{text, start, end}]}) o de palabras.json
    ([{i, texto, ini, fin}])."""
    if not ruta or not Path(ruta).is_file():
        return []
    j = json.loads(Path(ruta).read_text(encoding="utf-8"))
    if isinstance(j, dict):
        return [(float(w["start"]), float(w["end"])) for w in j.get("words", []) if str(w.get("text", "")).strip()]
    return [(float(w["ini"]), float(w["fin"])) for w in j]


def cortes_de(ruta: Path | None) -> list[float]:
    if not ruta or not Path(ruta).is_file():
        return []
    j = json.loads(Path(ruta).read_text(encoding="utf-8"))
    return [float(p["desde"]) for p in j if float(p.get("desde", 0)) > 0]


def mascaras(n: int, paso: float, pal: list[tuple[float, float]], dur: float) -> tuple[np.ndarray, np.ndarray]:
    """(con voz, pausa) para n tramos de `paso` s: la pausa es un hueco de 0,25 s o más entre palabras, sin 0,08 s a cada lado."""
    t = (np.arange(n) + 0.5) * paso
    voz = np.zeros(n, bool)
    for a, b in pal:
        voz |= (t >= a - 0.05) & (t <= b + 0.05)
    pausa = np.zeros(n, bool)
    bordes = [(0.0, pal[0][0])] if pal else [(0.0, dur)]
    bordes += [(b, c) for (_, b), (c, _) in zip(pal, pal[1:])]
    bordes += [(pal[-1][1], dur)] if pal else []
    for a, b in bordes:
        if b - a >= 0.25:
            pausa |= (t >= a + 0.08) & (t <= b - 0.08)
    return voz & ~pausa, pausa


def niveles(x: np.ndarray) -> tuple[np.ndarray, dict[str, np.ndarray]]:
    """dBFS de cada tramo de 100 ms, en total y por banda."""
    m = int(SR * TRAMO)
    n = len(x) // m
    tr = x[:n * m].reshape(n, m)
    total = 10 * np.log10((tr ** 2).mean(axis=1) + 1e-12)
    esp = np.abs(np.fft.rfft(tr * np.hanning(m), axis=1)) ** 2
    f = np.fft.rfftfreq(m, 1 / SR)
    norm = (np.hanning(m) ** 2).sum() * m / 2
    por = {k: 10 * np.log10(esp[:, (f >= a) & (f < b)].sum(axis=1) / norm + 1e-12) for k, (a, b) in BANDAS.items()}
    return total, por


def bandas_10ms(x: np.ndarray) -> dict[str, np.ndarray]:
    """Cada 10 ms: la energía total y el reparto en subgraves (< 90 Hz), voz alta (1500-3400) y agudos (4500-8000)."""
    x = np.concatenate([np.zeros(NFFT // 2), x, np.zeros(NFFT // 2)])
    n = max(0, (len(x) - NFFT) // HOP)
    f = np.fft.rfftfreq(NFFT, 1 / SR)
    sel = {"sub": f < 90, "media": (f >= 1500) & (f < 3400), "alta": f >= 4500}
    out = {k: np.zeros(n) for k in ("total", *sel)}
    ventana = np.hanning(NFFT)
    for a in range(0, n, 2048):
        b = min(n, a + 2048)
        idx = np.arange(NFFT)[None, :] + HOP * np.arange(a, b)[:, None]
        p = np.abs(np.fft.rfft(x[idx] * ventana, axis=1)) ** 2
        out["total"][a:b] = p.sum(axis=1)
        for k, s in sel.items():
            out[k][a:b] = p[:, s].sum(axis=1)
    return out


def golpes(b: dict[str, np.ndarray], separacion: float = 0.25) -> list[float]:
    """Los golpes y brillos: el nivel sube 6 dB o más sobre los 100 ms de antes, está por encima de la mediana, y la subida
    es de subgraves (un golpe) o de banda ancha (agudos sin que manden sobre la voz alta: un ruido, no una «s»). La voz
    que empieza no cuenta: sube en su banda. A 0,25 s o más unos de otros."""
    tot = b["total"] + 1e-12
    L = 10 * np.log10(tot)
    if len(L) < 13:
        return []
    med = float(np.median(L))
    sub, alta, media = b["sub"] / tot, b["alta"] / tot, b["alta"] / (b["media"] + 1e-12)
    dist = int(separacion * SR / HOP)
    picos: list[int] = []
    for i in range(12, len(L)):
        if L[i] - L[i - 12:i - 2].min() < 6 or L[i] < med:
            continue
        if not (sub[i] >= 0.2 or (alta[i] >= 0.2 and media[i] < 4)):
            continue
        if picos and i - picos[-1] < dist:
            continue
        picos.append(i)
    return [round(i * HOP / SR, 2) for i in picos]


def _med(v: np.ndarray) -> float | None:
    return round(float(np.median(v)), 1) if len(v) else None


def medir(x: np.ndarray, pal: list[tuple[float, float]], cortes: list[float]) -> dict:
    dur = len(x) / SR
    total, por = niveles(x)
    voz, pausa = mascaras(len(total), TRAMO, pal, dur)
    voz_db, cama_db = _med(total[voz]), _med(total[pausa])
    silencio = pausa & (total < -50)
    tramos_mudos = int(np.sum(np.diff(np.concatenate([[0], silencio.astype(int)])) == 1))
    gs = golpes(bandas_10ms(x))
    # el nivel de cada golpe: el tramo de 400 ms que lo sigue, frente a la voz
    nivel_g = []
    for g in gs:
        i0, i1 = int(g / TRAMO), int((g + 0.4) / TRAMO) + 1
        if i0 < len(total):
            nivel_g.append(float(total[i0:i1].max()))
    en_cortes = sum(1 for c in cortes if any(abs(g - c) <= 0.15 for g in gs))
    r = {
        "duracion": round(dur, 2),
        "voz_db": voz_db, "cama_db": cama_db,
        "musica_bajo_voz_db": round(voz_db - cama_db, 1) if voz_db is not None and cama_db is not None else None,
        "pausas_s": round(float(pausa.sum()) * TRAMO, 1),
        "silencios": {"tramos": tramos_mudos, "segundos": round(float(silencio.sum()) * TRAMO, 1)},
        "bandas": {k: {"voz": _med(v[voz]), "pausas": _med(v[pausa])} for k, v in por.items()},
        "efectos": {"tiempos": gs, "por_minuto": round(len(gs) * 60 / dur, 1) if dur else 0,
                    "en_cortes": en_cortes, "cortes": len(cortes),
                    "sobre_voz_db": round(float(np.median(nivel_g)) - voz_db, 1) if nivel_g and voz_db is not None else None},
    }
    # lo que pondría mezcla.py igual: la música a 11 dB bajo la voz con db 0, los efectos a 7 dB bajo la voz con db 0
    prop = {}
    if r["musica_bajo_voz_db"] is not None and r["pausas_s"] >= 1:
        prop["musica_db"] = round((VOZ_LUFS - MUSICA_LUFS) - r["musica_bajo_voz_db"], 1)
    if r["efectos"]["sobre_voz_db"] is not None:
        prop["efectos_db"] = round(r["efectos"]["sobre_voz_db"] - (EFECTO_M - VOZ_LUFS), 1)
    if tramos_mudos:
        prop["silencios"] = "el original tiene pausas mudas: cállalas con «silencios» en sonido.json"
    elif pal:
        prop["tono_sala"] = "sin pausas mudas en el original: si la voz deja huecos en silencio, «tono_sala»"
    r["propuesta"] = prop
    return r


def espectro(src: Path, salida: Path) -> None:
    """El espectrograma del audio entero (una imagen, no vídeo)."""
    _corre(["ffmpeg", "-v", "error", "-y", "-i", src, "-vn", "-lavfi",
            "showspectrumpic=s=1200x400:legend=1:scale=log:stop=8000", "-frames:v", 1, salida])


def resumen(r: dict) -> str:
    c = lambda v: "—" if v is None else str(v).replace(".", ",")
    e = r["efectos"]
    lineas = [f"voz {c(r['voz_db'])} dB · música en las pausas {c(r['cama_db'])} dB · la música va {c(r['musica_bajo_voz_db'])} dB "
              f"bajo la voz ({c(r['pausas_s'])} s de pausas medidas)",
              f"silencios mudos: {r['silencios']['tramos']} ({c(r['silencios']['segundos'])} s)",
              "bandas (voz / pausas): " + " · ".join(f"{k} Hz {c(v['voz'])}/{c(v['pausas'])}" for k, v in r["bandas"].items()),
              f"efectos: {len(e['tiempos'])} ({c(e['por_minuto'])} por minuto), {e['en_cortes']} de {e['cortes']} cortes con "
              f"uno a ±0,15 s, {c(e['sobre_voz_db'])} dB frente a la voz"]
    p = r["propuesta"]
    if p:
        lineas.append("propuesta para sonido.json: " + " · ".join(
            f"{k} {c(v)}" if isinstance(v, (int, float)) else v for k, v in p.items()))
    return "\n".join(lineas)


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
        return
    op = lambda k: Path(a[a.index(k) + 1]) if k in a else None
    fuente = Path(a[0]).resolve()
    if fuente.is_dir():
        ref = fuente / "referencia"
        src, pal_r, cortes_r = ref / "video.mp4", ref / "transcripcion.json", ref / "planos.json"
        png, salida = ref / "espectro.png", ref / "sonido-medido.json"
    else:
        src, pal_r, cortes_r, png, salida = fuente, op("--palabras"), op("--cortes"), op("--png"), op("--json")
    if not src.is_file():
        sys.exit(f"no está {src}")
    r = medir(audio(src), palabras_de(pal_r), cortes_de(cortes_r))
    if png:
        espectro(src, png)
    if salida:
        salida.write_text(json.dumps(r, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(resumen(r))
    if salida:
        print(f"→ {salida}" + (f" · {png}" if png else ""))


if __name__ == "__main__":
    main()
