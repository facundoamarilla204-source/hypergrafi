"""La voz de una réplica literal, frase a frase en los tiempos del original (modo literal de replicar.md).

    python alinear_voz.py --plantilla <P>         escribe <P>/literal/frases.json con las frases del original y sus tiempos
    python alinear_voz.py --afinar <P> [--aplicar] mide cuándo se OYE empezar cada frase en el original y propone sus «t»;
                                                  con --aplicar las escribe (y rehace los «hasta»)
    python alinear_voz.py --comprobar <P>         sin voz todavía: ¿cabe cada «texto» en su hueco? (por sílabas)
    python alinear_voz.py <P> [--estirar-max 1.15] [--frenar 0.9] [--forzar]
                                                  coloca la toma de voz.py frase a frase donde empieza la suya en el original
    python alinear_voz.py --cola <P>              calla voz/voz.wav desde 0,04 s después de la última palabra

<P>/literal/frases.json:
    {"duracion": 97.6,                       lo que dura el original
     "escribe": {"Sháler": "Schaller", "efe pe uve": "FPV"},    se dice → se escribe (en los subtítulos); también por frase
     "frases": [{"t": 0.0, "hasta": 3.1,      dónde empieza esa frase en el original y hasta dónde llega su hueco (donde
                 "max": 3.6,                  acaba de hablar el original +0,35 s); «max», donde empieza la siguiente: si
                                              una frase no cabe, se puede alargar «hasta» como mucho a «max» (se pierde
                                              la pausa del original)
                 "dice": 2.75,                lo que habla el original en esa frase (para --frenar)
                 "original": "…",             lo que dice el original (solo para trabajar: no se publica)
                 "texto": "…"}, …]}           lo que dice la réplica: el guion de la persona, frase a frase

Cómo:
- `--plantilla` corta la transcripción del original en frases por su puntuación; si no trae puntos, la saca del texto
  entero y, si tampoco, corta en las pausas de más de 0,45 s. Una frase del original más corta que cualquier voz (menos de
  0,9 s, «¿Y tú?») va unida a la siguiente.
- La transcripción pega la respiración a la primera palabra: tras una pausa, su «t» llega 0,2-0,8 s antes de que se oiga la
  voz. `--afinar` lo mide en el audio del original (la banda de la voz, 300-3400 Hz, menos el suelo de cada frecuencia, que
  quita la música estacionaria), enseña la diferencia, dibuja en `literal/arranques/` el espectrograma de las dudosas y, con
  --aplicar, mueve las «t» y rehace los «hasta».
- `guion.txt` son los «texto» de frases.json, uno por línea (--comprobar lo escribe).
- La toma se saca con `voz.py <P> --idioma es-ES --voz diego --pps 0 --duracion-max 0`: ritmo natural, pausas a 0,18 s y
  sin el tope de 59,5 s. voz.py se acuerda del 0.
- Después, esto la corta por frases (casando las palabras de palabras.json con las de cada «texto») y pone el arranque de
  cada frase en su `t`. Si una frase dura más que su hueco, la acelera con atempo, que conserva el tono, hasta --estirar-max
  (1,15 no se nota). Si ni así cabe, no escribe nada y sale con 3 diciendo cuántas palabras sobran en cada frase. Con
  --forzar, la acelera hasta x1,3 y, si aún no cabe, pisa el hueco siguiente (avisa). Con --frenar 0.9, una frase que va
  más deprisa que el original se frena hasta x0,9 para no dejar detrás una pausa más larga que la suya.
- Lo que se dice de una manera y se escribe de otra («efe pe uve» → «FPV») va en «escribe»: se aplica a palabras.json en
  cada alineado, y no se pierde al volver a alinear.

Escribe en <P>/voz/:
- `voz-toma.wav` y `palabras-toma.json`: copia de la toma. Se hace la primera vez y cada vez que voz.py deja una toma nueva.
- `voz.wav` y `palabras.json`: la voz ya en los tiempos del original. Las leen corto.py (subtítulos) y mezcla.py.
- `alineado.json`: por frase, su hueco, lo que dura, el factor y lo que sobra; y `frases` [{t, palabras: [a, b]}], que lee
  la revisión literal (repaso.py --literal) para comprobar cada arranque.
"""
from __future__ import annotations

import array
import difflib
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

ATEMPO_FORZADO = 1.3
HUECO_MIN = 0.02            # lo que se deja libre antes del arranque de la frase siguiente
FRASE_MIN = 0.9             # una frase del original más corta que esto no la dice ninguna voz: va con la siguiente
PAUSA_CORTE = 0.45          # sin puntuación, una frase acaba en una pausa así
SIN_VENTANA: dict = {"creationflags": 0x08000000} if os.name == "nt" else {}

# Cuánto tarda diego (Cartesia, --pps 0, pausas a 0,18 s) en decir una frase: ajustado con unas 210 frases de los 9
# shorts, error medio 0,19 s (unas 6,6 sílabas/s). Contar palabras (3,35/s) marcaba «no cabe» en frases que cabían.
COEF = {"silabas": 0.1355, "sinalefas": -0.0774, "comas": 0.3199, "cifras": 0.0961, "base": 0.108}
FUERTES = set("aeoáéíóú")
VOC = set("aeiouáéíóúü")
CIFRAS = set("""uno una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete
dieciocho diecinueve veinte veintiuno veintiún veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho
veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento doscientos trescientos cuatrocientos
quinientos seiscientos setecientos ochocientos novecientos mil millón millones coma""".split())


def _norm(s: str) -> str:
    return re.sub(r"\W", "", s.lower())


def _sha(p: Path) -> str:
    return hashlib.sha1(p.read_bytes()).hexdigest() if p.is_file() else ""


def _corre(cmd: list, **kw) -> subprocess.CompletedProcess:
    if cmd and cmd[0] == "ffmpeg":
        cmd = ["ffmpeg", "-nostdin", *cmd[1:]]
    return subprocess.run([str(c) for c in cmd], capture_output=True, stdin=subprocess.DEVNULL, **SIN_VENTANA, **kw)


# --------------------------------------------------------------------------------------------- cuánto dura una frase

def _limpia(p: str) -> str:
    return re.sub(r"[^a-záéíóúüñ]", "", p.lower())


def silabas(pal: str) -> int:
    w = _limpia(pal)
    if not w:
        return 0
    w = re.sub(r"y$", "i", w)
    if w == "i":
        return 1
    n, i = 0, 0
    while i < len(w):
        if w[i] in VOC:
            j = i
            while j < len(w) and w[j] in VOC:
                j += 1
            g = w[i:j]
            n += 1 + sum(1 for a, b in zip(g, g[1:]) if a in FUERTES and b in FUERTES)
            i = j
        else:
            i += 1
    return max(1, n)


def rasgos(pals: list[str]) -> tuple[int, int, int, int]:
    lim = [_limpia(p) for p in pals]
    s = sum(silabas(p) for p in pals)
    sl = sum(1 for a, b in zip(lim, lim[1:]) if a and b and (a[-1] in VOC or a == "y")
             and (b[0] in VOC or (b[0] == "h" and len(b) > 1 and b[1] in VOC)))
    comas = sum(1 for p in pals[:-1] if re.search(r"[,:;]$", p.strip()))
    nn = sum(1 for p in lim if p in CIFRAS)
    return s, sl, comas, nn


def estima(texto: str) -> float:
    """Lo que tarda diego en decir `texto`, en segundos (sin la pausa de después)."""
    pals = texto.split()
    if not pals:
        return 0.0
    s, sl, c, nn = rasgos(pals)
    return max(0.2, COEF["silabas"] * s + COEF["sinalefas"] * sl + COEF["comas"] * c + COEF["cifras"] * nn + COEF["base"])


# --------------------------------------------------------------------------------------------- wav

def _lee_wav(p: Path) -> tuple[array.array, int]:
    with wave.open(str(p), "rb") as w:
        if w.getnchannels() != 1 or w.getsampwidth() != 2:
            sys.exit(f"{p}: se esperaba mono de 16 bits (lo que escribe voz.py)")
        return array.array("h", w.readframes(w.getnframes())), w.getframerate()


def _escribe_wav(p: Path, m: array.array, sr: int) -> None:
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(m.tobytes())


def _atempo(m: array.array, sr: int, f: float) -> array.array:
    if abs(f - 1) < 1e-3:
        return m
    with tempfile.TemporaryDirectory() as tmp:
        a, b = Path(tmp) / "a.wav", Path(tmp) / "b.wav"
        _escribe_wav(a, m, sr)
        r = _corre(["ffmpeg", "-v", "error", "-y", "-i", a, "-af", f"atempo={f:.4f}", "-ar", sr, "-ac", 1, "-c:a", "pcm_s16le", b],
                   text=True)
        if r.returncode:
            sys.exit(f"ffmpeg atempo: {r.stderr[-300:]}")
        return _lee_wav(b)[0]


def _duracion_video(p: Path) -> float:
    """Lo que dura la imagen del vídeo, en fotogramas enteros de la réplica (30 fps): sus fotogramas × 30 / sus fps."""
    r = _corre(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames,r_frame_rate",
                "-show_entries", "format=duration", "-of", "json", p], text=True)
    j = json.loads(r.stdout or "{}")
    st = (j.get("streams") or [{}])[0]
    num, _, den = (st.get("r_frame_rate") or "0/1").partition("/")
    fps = float(num) / float(den or 1) if float(den or 1) else 0
    nb = int(st.get("nb_frames") or 0)
    if nb and fps:
        return round(round(nb * 30 / fps) / 30, 4)
    return round(round(float((j.get("format") or {}).get("duration") or 0) * 30) / 30, 4)


# --------------------------------------------------------------------------------------------- frases.json

def _lee_frases(P: Path) -> dict:
    f = P / "literal" / "frases.json"
    if not f.is_file():
        sys.exit(f"no hay {f}: empieza con  python alinear_voz.py --plantilla {P}")
    j = json.loads(f.read_text(encoding="utf-8"))
    j = j if isinstance(j, dict) else {"frases": j}
    for k, fr in enumerate(j["frases"]):
        if "t" not in fr:
            sys.exit(f"la frase {k + 1} no tiene «t»")
    return j


def _frases(P: Path) -> tuple[list[dict], float | None]:
    j = _lee_frases(P)
    return j["frases"], (float(j["duracion"]) if j.get("duracion") else None)


def _huecos(frases: list[dict], dur: float | None) -> list[tuple[float, float]]:
    out = []
    for k, fr in enumerate(frases):
        t = float(fr["t"])
        fin = fr.get("hasta")
        if fin is None:
            fin = float(frases[k + 1]["t"]) if k + 1 < len(frases) else (dur if dur else t + 30)
        if k + 1 < len(frases):
            fin = min(float(fin), float(frases[k + 1]["t"]))
        out.append((t, float(fin)))
    return out


def plantilla(P: Path) -> None:
    ref = P / "referencia"
    tr = json.loads((ref / "transcripcion.json").read_text(encoding="utf-8"))
    pal = [w for w in tr["words"] if w["text"].strip()]
    if not pal:
        sys.exit("la transcripción no tiene palabras: vuelve a pasar referencia.py (o escribe frases.json a mano)")
    dur = _duracion_video(ref / "video.mp4") if (ref / "video.mp4").is_file() else None
    punto = re.compile(r"[.?!…]['\"»”)]*$")
    for w in pal:
        w["_ver"] = w["text"].strip()
    if not any(punto.search(w["_ver"]) for w in pal) and tr.get("text"):
        # algunos motores dan las palabras sin puntuación: se saca del texto entero, casando palabra a palabra
        toks = re.findall(r"\S+", tr["text"])
        sm = difflib.SequenceMatcher(None, [_norm(t) for t in toks], [_norm(w["_ver"]) for w in pal], autojunk=False)
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op in ("equal", "replace"):
                for d in range(min(i2 - i1, j2 - j1)):
                    pal[j1 + d]["_ver"] = toks[i1 + d]
    con_puntos = any(punto.search(w["_ver"]) for w in pal)
    frases, actual = [], []
    for k, w in enumerate(pal):
        actual.append(w)
        sig = pal[k + 1] if k + 1 < len(pal) else None
        acaba = punto.search(w["_ver"]) if con_puntos else (sig is None or float(sig["start"]) - float(w["end"]) > PAUSA_CORTE)
        if acaba:
            frases.append(actual)
            actual = []
    if actual:
        frases.append(actual)
    # una frase que ninguna voz dice en su hueco va con la siguiente
    unidas = 0
    k = 0
    while k < len(frases) - 1:
        hueco = float(frases[k + 1][0]["start"]) - float(frases[k][0]["start"])
        if hueco < FRASE_MIN:
            frases[k] = frases[k] + frases.pop(k + 1)
            unidas += 1
        else:
            k += 1
    salida = []
    for k, fr in enumerate(frases):
        t = round(float(fr[0]["start"]), 2)
        siguiente = round(float(frases[k + 1][0]["start"]), 2) if k + 1 < len(frases) else round(dur or float(fr[-1]["end"]) + 0.5, 2)
        # el hueco acaba donde acaba de hablar el original (+0,35 s): sus pausas se quedan, que suelen ser un golpe de imagen
        hasta = round(min(siguiente, float(fr[-1]["end"]) + 0.35), 2)
        salida.append({"t": t, "hasta": hasta, "max": siguiente, "dice": round(float(fr[-1]["end"]) - float(fr[0]["start"]), 2),
                       "original": " ".join(w["_ver"] for w in fr), "texto": ""})
    d = P / "literal"
    d.mkdir(exist_ok=True)
    f = d / "frases.json"
    if f.exists():
        f = d / "frases-plantilla.json"
    f.write_text(json.dumps({"duracion": dur, "escribe": {}, "frases": salida}, ensure_ascii=False, indent=1) + "\n",
                 encoding="utf-8")
    print(f"{f}: {len(salida)} frases del original ({len(pal)} palabras, {dur} s"
          + (f"; {unidas} demasiado cortas, unidas a la siguiente" if unidas else "")
          + ("" if con_puntos else "; sin puntuación: cortadas en las pausas") + "). "
          "Pon en cada «texto» la frase del guion de la persona que va ahí, comprueba los arranques con --afinar y que cabe "
          "con --comprobar.")


# --------------------------------------------------------------------------------------------- --afinar

SR, HOP, NFFT = 16000, 160, 512           # 10 ms de paso, ventana de 32 ms
FUERTE, SUAVE, QUIETO, PAUSA = -20.0, -24.0, -28.0, 0.08


def _audio(src: Path):
    import numpy as np
    r = _corre(["ffmpeg", "-v", "error", "-i", src, "-map", "0:a:0", "-ac", 1, "-ar", SR, "-f", "f32le", "-"])
    if r.returncode:
        sys.exit(f"no se puede leer el audio de {src}")
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def stft(x):
    import numpy as np
    x = np.concatenate([np.zeros(NFFT // 2), x, np.zeros(NFFT // 2)])
    n = max(0, (len(x) - NFFT) // HOP)
    out = np.empty((n, NFFT // 2 + 1))
    ventana = np.hanning(NFFT)
    for a in range(0, n, 4096):                                      # por trozos: un reel de 90 s no llena la memoria
        b = min(n, a + 4096)
        idx = np.arange(NFFT)[None, :] + HOP * np.arange(a, b)[:, None]
        out[a:b] = np.abs(np.fft.rfft(x[idx] * ventana, axis=1))
    return out


BANDA = slice(int(300 / (SR / NFFT)), int(3400 / (SR / NFFT)) + 1)


def envolvente(mag, suelo=None):
    """El nivel de la banda de la voz cada 10 ms, en dB; con `suelo` (el espectro de lo que suena debajo: la mediana de los
    fotogramas más bajos), lo estacionario se resta y las pausas bajan 25-30 dB aunque haya música."""
    import numpy as np
    pw = mag[:, BANDA] ** 2
    if suelo is not None:
        pw = np.maximum(pw - 2.0 * suelo[BANDA] ** 2, 0)
    return 10 * np.log10(pw.sum(axis=1) / NFFT + 1e-12)


def suelo_de(mag):
    """El espectro de fondo: la mediana del 20 % de fotogramas más bajos de la banda de la voz."""
    import numpy as np
    e = (mag[:, BANDA] ** 2).sum(axis=1)
    bajos = mag[e <= np.percentile(e, 20)]
    return np.median(bajos, axis=0) if len(bajos) else None


def arranque(lev, t: float, atras: float = 0.6, delante: float = 0.9):
    """(suave, fuerte) en s del arranque más cercano a t: la primera consonante y la primera vocal, con una pausa delante.
    None si no hay pausa clara. Umbrales relativos a la mediana de la voz de cada audio."""
    import numpy as np
    alto = lev[lev > np.percentile(lev, 40)]
    if not len(alto):
        return None
    med = float(np.median(alto))
    fu, su, qu = med + FUERTE, med + SUAVE, med + QUIETO
    q = int(PAUSA * SR / HOP)
    i0, i1 = max(q + 1, int((t - atras) * SR / HOP)), min(len(lev) - 1, int((t + delante) * SR / HOP))
    cands = []
    for i in range(i0, i1):
        if lev[i] >= fu and lev[i - 1] < fu:
            for j in range(i, max(q, i - int(0.25 * SR / HOP)), -1):
                if (lev[j - q:j] < qu).all():
                    k = next(k for k in range(j, i + 1) if lev[k] >= su)
                    cands.append((k * HOP / SR, i * HOP / SR))
                    break
    return min(cands, key=lambda c: abs(c[0] - t)) if cands else None


def _espectrograma(video: Path, a: float, b: float, marcas: list[tuple[float, str]], salida: Path) -> None:
    """0,6 s antes y 1,2 s después de la «t»: el espectrograma de ffmpeg con una raya por marca (roja, la «t» de ahora;
    verde, el arranque medido). Una imagen, no vídeo."""
    ancho = 900
    rayas = ",".join(f"drawbox=x={max(0, int((t - a) / (b - a) * ancho) - 1)}:y=0:w=3:h=ih:color={c}@0.9:t=fill"
                     for t, c in marcas if t is not None and a <= t <= b)
    filtro = f"showspectrumpic=s={ancho}x240:legend=0:scale=log:stop=6000" + (f",{rayas}" if rayas else "")
    salida.parent.mkdir(parents=True, exist_ok=True)
    _corre(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(0.0, a):.3f}", "-t", f"{b - a:.3f}", "-i", video, "-vn",
            "-lavfi", filtro, "-frames:v", 1, salida])


def afinar(P: Path, aplicar: bool) -> int:
    j = _lee_frases(P)
    frases = j["frases"]
    video = P / "referencia" / "video.mp4"
    if not video.is_file():
        sys.exit(f"no está {video}")
    mag = stft(_audio(video))
    lev = envolvente(mag, suelo_de(mag))
    dudosas, cambios = [], 0
    print(f"{'n':>3} {'t':>7} {'se oye':>7} {'Δ':>6}  original")
    for k, fr in enumerate(frases):
        t = float(fr["t"])
        a = arranque(lev, t)
        oye = a[0] if a else None
        d = (oye - t) if oye is not None else None
        marca = "" if d is not None and abs(d) <= 0.15 else ("  ← sin pausa clara: míralo" if d is None else "  ←")
        print(f"{k + 1:>3} {t:7.2f} {('%7.2f' % oye) if oye is not None else '     — '} "
              f"{('%+6.2f' % d) if d is not None else '    — '}  {fr.get('original', '')[:50]}{marca}")
        if d is None or abs(d) > 0.15:
            dudosas.append(k)
            _espectrograma(video, t - 0.6, t + 1.2, [(t, "red"), (oye, "lime")],
                           P / "literal" / "arranques" / f"frase-{k + 1:02d}.png")
        if aplicar and d is not None and abs(d) > 0.05:
            fr.setdefault("t_transcripcion", t)
            fr["t"] = round(oye, 2)
            cambios += 1
    if dudosas:
        print(f"{len(dudosas)} frases a más de 0,15 s o sin pausa clara: sus espectrogramas, en literal/arranques/ (roja, la "
              "«t» de ahora; verde, donde se oye). La respiración parece voz en la envolvente y en el espectrograma es ruido "
              "sin armónicos; un golpe o un «ding» engañan; con consonante delante (s, f, b) la energía llega 0,05-0,1 s "
              "después, y eso no es un desvío.")
    if aplicar and cambios:
        # mover una «t» le quita hueco a la anterior: su «max» es la «t» nueva, y su «hasta» no pasa de ahí
        for k, fr in enumerate(frases):
            if k + 1 < len(frases):
                fr["max"] = frases[k + 1]["t"]
                if fr.get("hasta") is not None:
                    fr["hasta"] = round(min(float(fr["hasta"]), float(fr["max"])), 2)
            if fr.get("hasta") is not None and float(fr["hasta"]) <= float(fr["t"]) + 0.2:
                fr["hasta"] = round(min(float(fr.get("max") or fr["t"] + 1), float(fr["t"]) + float(fr.get("dice") or 1) + 0.35), 2)
        (P / "literal" / "frases.json").write_text(json.dumps(j, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"✓ {cambios} «t» movidas en literal/frases.json (la de la transcripción queda en «t_transcripcion»)")
    elif not aplicar:
        print("(nada escrito: con --aplicar se mueven las «t» a donde se oye la voz)")
    return 0


# --------------------------------------------------------------------------------------------- --comprobar

def comprobar(P: Path) -> int:
    frases, dur = _frases(P)
    malas = 0
    print(f"{'n':>3} {'t':>7} {'hueco':>6} {'sílab':>5} {'dura~':>6} {'x':>5}  texto")
    for k, (fr, (t, fin)) in enumerate(zip(frases, _huecos(frases, dur))):
        texto = fr.get("texto", "")
        est = estima(texto)
        hueco = fin - t - HUECO_MIN
        x = est / hueco if hueco > 0 else 9
        cabe_max = est / (float(fr["max"]) - t - HUECO_MIN) if fr.get("max") and float(fr["max"]) - t > HUECO_MIN else x
        marca = "" if x <= 1.0 else (" ~ acelera" if x <= 1.15 else
                                     (" ~ cabe alargando «hasta» hasta «max»" if cabe_max <= 1.15 else " ✗ NO CABE"))
        malas += x > 1.15 and cabe_max > 1.15
        print(f"{k + 1:>3} {t:7.2f} {hueco:6.2f} {rasgos(texto.split())[0]:5d} {est:6.2f} {x:5.2f}  {texto[:66]}{marca}")
    print(f"{len(frases)} frases; {malas} no caben ni acelerando x1,15 (estimado por sílabas al ritmo de diego, ±0,2 s)")
    guion = P / "guion.txt"
    lineas = [fr.get("texto", "").strip() for fr in frases]
    if all(lineas):
        if not guion.exists() or guion.read_text(encoding="utf-8").splitlines() != lineas:
            guion.write_text("\n".join(lineas) + "\n", encoding="utf-8")
            print(f"guion.txt escrito ({len(lineas)} líneas)")
    else:
        print(f"faltan {sum(1 for x in lineas if not x)} «texto» por rellenar")
    return malas


# --------------------------------------------------------------------------------------------- el alineado

def _casa(frases: list[dict], pal: list[dict]) -> list[tuple[int, int]]:
    """Para cada frase, el índice de su primera y su última palabra en palabras.json."""
    toks, de = [], []
    for k, fr in enumerate(frases):
        for tk in fr.get("texto", "").split():
            if _norm(tk):
                toks.append(_norm(tk))
                de.append(k)
    pn = [_norm(p["texto"]) for p in pal]
    mapa: dict[int, int] = {}
    if len(toks) == len(pn):
        mapa = {i: i for i in range(len(toks))}
    else:
        sm = difflib.SequenceMatcher(None, toks, pn, autojunk=False)
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op in ("equal", "replace"):
                for d in range(i2 - i1):
                    j = j1 + (round(d * (j2 - j1) / (i2 - i1)) if op == "replace" else d)
                    if j < j2:
                        mapa[i1 + d] = j
    rangos = []
    for k in range(len(frases)):
        js = [mapa[i] for i, kk in enumerate(de) if kk == k and i in mapa]
        if not js:
            sys.exit(f"la frase {k + 1} no casa con ninguna palabra de la toma: ¿guion.txt y frases.json dicen lo mismo?")
        rangos.append((min(js), max(js)))
    for k in range(1, len(rangos)):           # sin solapes: cada frase empieza después de la anterior
        a, b = rangos[k]
        a = max(a, rangos[k - 1][1] + 1)
        rangos[k] = (min(a, b), b)
    return rangos


def escribe_como(palabras: list[dict], mapa: dict[str, str], rangos: list[tuple[int, int]] | None = None) -> tuple[list[dict], int]:
    """«se dice → se escribe»: cada secuencia de palabras que suena como una clave se cambia por su valor (una sola palabra,
    del principio de la primera al final de la última; la puntuación de la última se queda). Devuelve (palabras, cambios)."""
    if not mapa:
        return palabras, 0
    claves = sorted(((tuple(_norm(x) for x in k.split() if _norm(x)), v) for k, v in mapa.items()), key=lambda kv: -len(kv[0]))
    out, i, n = [], 0, 0
    while i < len(palabras):
        for toks, v in claves:
            m = len(toks)
            if m and tuple(_norm(p["texto"]) for p in palabras[i:i + m]) == toks:
                cola = re.search(r"[^\w]*$", palabras[i + m - 1]["texto"]).group(0)
                out.append({**palabras[i], "texto": v + cola, "fin": palabras[i + m - 1]["fin"]})
                i += m
                n += 1
                break
        else:
            out.append(dict(palabras[i]))
            i += 1
    for k, p in enumerate(out):
        p["i"] = k
    return out, n


def alinea(P: Path, estirar_max: float, forzar: bool, frenar: float = 1.0) -> int:
    j = _lee_frases(P)
    frases, dur = j["frases"], (float(j["duracion"]) if j.get("duracion") else None)
    dv = P / "voz"
    voz, palj = dv / "voz.wav", dv / "palabras.json"
    toma, tomaj, inf = dv / "voz-toma.wav", dv / "palabras-toma.json", dv / "alineado.json"
    ficha = json.loads((dv / "voz.json").read_text(encoding="utf-8")) if (dv / "voz.json").is_file() else {}
    if ficha and ficha.get("pps_objetivo") not in (0, 0.0, None):
        print(f"⚠ la toma está apretada a {ficha['pps_objetivo']} palabras/s: en literal se saca con  voz.py {P} --pps 0 "
              "--duracion-max 0  (ritmo natural)")
    previo = json.loads(inf.read_text(encoding="utf-8")) if inf.is_file() else {}
    if voz.is_file() and _sha(voz) != previo.get("sha_salida"):
        shutil.copy2(voz, toma)               # voz.py dejó una toma nueva (o es la primera vez)
        shutil.copy2(palj, tomaj)
    if not toma.is_file():
        sys.exit(f"no hay toma: antes,  voz.py {P} --idioma es-ES --voz diego --pps 0 --duracion-max 0")
    m, sr = _lee_wav(toma)
    pal = json.loads(tomaj.read_text(encoding="utf-8"))
    rangos = _casa(frases, pal)
    huecos = _huecos(frases, dur)
    filas, malas, trozos = [], 0, []
    for k, ((i0, i1), (t, fin)) in enumerate(zip(rangos, huecos)):
        a, b = pal[i0]["ini"], pal[i1]["fin"]
        # los márgenes, hasta la mitad de la pausa con la palabra de al lado EN LA TOMA (aunque sea de una frase quitada:
        # así no se cuela el principio de la llamada final que ya no va)
        antes_fin = pal[i0 - 1]["fin"] if i0 > 0 else 0.0
        despues_ini = pal[i1 + 1]["ini"] if i1 + 1 < len(pal) else len(m) / sr
        pre = max(0.0, min(0.06, (a - antes_fin) / 2 if i0 > 0 else a))
        post = max(0.0, min(0.12, (despues_ini - b) / 2 if i1 + 1 < len(pal) else len(m) / sr - b))
        habla = b - a
        hueco = fin - t - HUECO_MIN
        f = max(1.0, (habla + post) / hueco) if hueco > 0 else 9.0
        if f == 1.0 and frenar < 1.0 and fr_dice(frases[k], hueco) > habla:
            f = max(frenar, habla / fr_dice(frases[k], hueco))      # más deprisa que el original: se frena un poco
        cabe = f <= estirar_max + 1e-6
        sobra = max(0.0, (habla + post) / estirar_max - hueco)
        quitar = math.ceil(sobra * (i1 - i0 + 1) / max(habla, 0.1)) if not cabe else 0
        if not cabe:
            malas += 1
            f = min(f, ATEMPO_FORZADO) if forzar else f
        filas.append({"n": k + 1, "t": round(t, 3), "hueco": round(hueco, 3), "habla": round(habla, 3), "factor": round(f, 3),
                      "cabe": cabe, "sobra_s": round(sobra, 3), "quitar_palabras": quitar, "palabras": [i0, i1],
                      "texto": frases[k].get("texto", "")[:90]})
        trozos.append((k, i0, i1, a, b, pre, post, t, f))
    print(f"{'n':>3} {'t':>7} {'hueco':>6} {'habla':>6} {'x':>5}  texto")
    for r in filas:
        aviso = "" if r["cabe"] else f"  ✗ sobra {r['sobra_s']:.2f} s (unas {r['quitar_palabras']} palabras)"
        print(f"{r['n']:>3} {r['t']:7.2f} {r['hueco']:6.2f} {r['habla']:6.2f} {r['factor']:5.2f}  {r['texto'][:60]}{aviso}")
    if malas and not forzar:
        print(f"✗ {malas} frases no caben en su hueco ni acelerando x{estirar_max}: acórtalas en frases.json (un «Así que» de "
              "menos, un sinónimo más corto, y apúntalo en literal/cambios-guion.md), o alarga su «hasta» hasta «max», vuelve "
              "a --comprobar y saca otra toma (cuenta como locución). No se ha escrito nada.")
        return 3
    total = dur or (huecos[-1][1] + 0.35)
    salida = array.array("i", bytes(4 * int(total * sr + sr)))
    nuevas = [dict(p) for p in pal]
    pisadas = 0
    for k, i0, i1, a, b, pre, post, t, f in trozos:
        s0, s1 = int(max(0.0, a - pre) * sr), int(min(len(m) / sr, b + post) * sr)
        trozo = _atempo(m[s0:s1], sr, f)
        rampa = min(int(sr * 0.004), len(trozo) // 2)
        for r in range(rampa):
            trozo[r] = int(trozo[r] * r / rampa)
            trozo[-1 - r] = int(trozo[-1 - r] * r / rampa)
        inicio = t - (a - s0 / sr) / f
        d0 = int(round(inicio * sr))
        if d0 < 0:
            trozo, d0 = trozo[-d0:], 0
        fin_trozo = d0 + len(trozo)
        if k + 1 < len(trozos) and fin_trozo / sr > trozos[k + 1][7] - (trozos[k + 1][5] / trozos[k + 1][8]):
            pisadas += 1
        if fin_trozo > len(salida):
            salida.extend(array.array("i", bytes(4 * (fin_trozo - len(salida)))))
        for jj, v in enumerate(trozo):
            salida[d0 + jj] += v
        for i in range(i0, i1 + 1):
            nuevas[i]["ini"] = round(t + (pal[i]["ini"] - a) / f, 3)
            nuevas[i]["fin"] = round(t + (pal[i]["fin"] - a) / f, 3)
    n_total = int(round(total * sr))
    del salida[n_total:]
    m16 = array.array("h", (max(-32768, min(32767, v)) for v in salida))
    _escribe_wav(voz, m16, sr)
    # palabras.json, con lo que se dice de una manera y se escribe de otra
    final, por_frase, cambios = [], [], 0
    for k, i0, i1, *_ in trozos:
        trozo_pal = [{"texto": nuevas[i]["texto"], "ini": nuevas[i]["ini"], "fin": max(nuevas[i]["fin"], nuevas[i]["ini"])}
                     for i in range(i0, i1 + 1)]
        mapa = {**(j.get("escribe") or {}), **(frases[k].get("escribe") or {})}
        trozo_pal, n = escribe_como(trozo_pal, mapa)
        cambios += n
        por_frase.append({"t": round(trozos[k][7], 3), "palabras": [len(final), len(final) + len(trozo_pal) - 1]})
        final.extend(trozo_pal)
    for n, p in enumerate(final):
        p["i"] = n
    final = [{"i": p["i"], "texto": p["texto"], "ini": p["ini"], "fin": p["fin"]} for p in final]
    palj.write_text(json.dumps(final, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    informe = {"duracion": round(total, 3), "frases": por_frase, "filas": filas, "no_caben": malas, "pisadas": pisadas,
               "estirar_max": estirar_max, "frenar": frenar, "sha_salida": _sha(voz)}
    inf.write_text(json.dumps(informe, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"✓ voz alineada: {len(frases)} frases, {len(final)} palabras, {total:.2f} s"
          + (f" · {cambios} escritas como se escriben" if cambios else "")
          + (f" · ⚠ {pisadas} frases pisan el hueco siguiente" if pisadas else "")
          + (f" · ⚠ {malas} aceleradas por encima de x{estirar_max}" if malas else ""))
    return 0


def fr_dice(fr: dict, hueco: float) -> float:
    """Lo que habla el original en esa frase: «dice» o, si no está, el hueco menos los 0,35 s de después."""
    return float(fr["dice"]) if fr.get("dice") else max(0.1, hueco - 0.35)


def cola(P: Path, margen: float = 0.04, rampa: float = 0.004) -> int:
    """Calla voz/voz.wav desde `margen` después de la última palabra (con una rampa), y apunta la huella nueva en
    alineado.json: si no, el siguiente alineado tomaría esta voz por una toma nueva."""
    import numpy as np
    dv = P / "voz"
    W = json.loads((dv / "palabras.json").read_text(encoding="utf-8"))
    ultima = W[-1]
    corte = ultima["fin"] + margen
    ruta = dv / "voz.wav"
    m, sr = _lee_wav(ruta)
    x = np.frombuffer(m.tobytes(), dtype=np.int16).astype(np.float64)
    t = np.arange(len(x)) / sr
    tras = x[t >= corte]
    antes_db = 20 * np.log10(np.abs(tras).max() / 32768 + 1e-12) if len(tras) else -999
    x = np.round(x * np.clip((corte - t) / rampa, 0, 1))
    _escribe_wav(ruta, array.array("h", x.astype(np.int16).tobytes()), sr)
    inf = dv / "alineado.json"
    A = json.loads(inf.read_text(encoding="utf-8")) if inf.is_file() else {}
    A["sha_salida"] = _sha(ruta)
    A["cola"] = {"ultima": ultima["texto"], "fin": ultima["fin"], "callada_desde": round(corte, 3)}
    inf.write_text(json.dumps(A, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"voz/voz.wav: callada desde {corte:.3f} s ({str(margen).replace('.', ',')} s después de «{ultima['texto']}»); lo más fuerte de después "
          f"era {antes_db:.1f} dB")
    return 0


def main() -> None:
    getattr(sys.stdout, "reconfigure", lambda **_: None)(encoding="utf-8")
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
        return
    if a[0] in ("--plantilla", "--comprobar", "--afinar", "--cola") and len(a) < 2:
        sys.exit(f"falta la carpeta del proyecto:  python alinear_voz.py {a[0]} <proyecto>")
    if a[0] == "--plantilla":
        plantilla(Path(a[1]).resolve())
        return
    if a[0] == "--comprobar":
        sys.exit(3 if comprobar(Path(a[1]).resolve()) else 0)
    if a[0] == "--afinar":
        sys.exit(afinar(Path(a[1]).resolve(), "--aplicar" in a))
    if a[0] == "--cola":
        sys.exit(cola(Path(a[1]).resolve()))
    P = Path(a[0]).resolve()
    em = float(a[a.index("--estirar-max") + 1]) if "--estirar-max" in a else 1.15
    fr = float(a[a.index("--frenar") + 1]) if "--frenar" in a else 1.0
    sys.exit(alinea(P, em, "--forzar" in a, min(1.0, max(0.8, fr))))


if __name__ == "__main__":
    main()
