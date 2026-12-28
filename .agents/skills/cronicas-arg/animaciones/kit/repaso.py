"""El repaso técnico de un máster, y con --literal la revisión entera de una réplica literal. Solo mide y saca hojas: no
cambia nada.

    python repaso.py <proyecto>/renders/<nombre>.mp4 [--largo]
    python repaso.py <máster> --literal <original.mp4> [--fin 52.3] [--sin-hojas]
    python repaso.py <máster> --minimo                 → renders/minimo.png: el valor más oscuro de cada píxel en todo el
                                                         vídeo (un rótulo fijo que sigue ahí se ve entero)
    python repaso.py --avisos <proyecto>               → solo la búsqueda de rótulos de aviso en planos/

mezcla.py lo lanza solo al acabar el máster. Escribe `renders/repaso.txt` (una línea por punto: «bien» o «AVISO»),
`renders/repaso.json`, `renders/tira.jpg` (11 fotogramas repartidos), `renders/seguidos.jpg` (8 fotogramas seguidos de cada
plano, una fila por plano: lo que se mueve mal entre un fotograma y el siguiente) y, si algún plano de montaje.json lleva
`"contador": true`, `renders/contadores.jpg` (6 fotogramas seguidos de cada uno, con su segundo).

| Punto | Bien si |
|---|---|
| Formato | 1080x1920 a 30 fps, de 55 a 59,5 s (sin tope con --largo o --literal) |
| Fotogramas | los mismos que renders/render.mp4 (o los del original, en literal) |
| Volumen | -14 ±0,5 LUFS y pico real ≤ -1 dBTP, medido en el máster ya codificado |
| Arranque | la voz suena desde el primer fotograma |
| Congelados | nada quieto más de 1,5 s que el plan no pida (`"quieto": true` en su plano), tampoco solo la mitad de arriba |
| Parpadeos | ningún fotograma que se parezca más al de dos atrás que al anterior, ni uno distinto de sus dos vecinos iguales |
| Rótulos de aviso | ni «Ilustración», «Recreación», «Diagrama», «no a escala»… en las plantillas y specs de planos/ |
| Cortes sin efecto | los que dejó mezcla.py en renders/mezcla.json |

Con --literal, además (las hojas, en renders/revision-literal/): los fotogramas exactos del original a 30 fps (o los de
`--fin`, si se quitó su llamada final), el silencio del principio contra el del original, los tramos quietos (estricto:
n 0,003 y 0,5 s) que el original no tiene, cada corte de `literal/planos.json` (o `referencia/planos.json`) en fotogramas,
con una tira numerada de 10 fotogramas (original arriba, réplica abajo) por cada corte que falla, el arranque de cada
frase de `voz/alineado.json` y una hoja pareada con el centro de cada plano.
"""
from __future__ import annotations

import json
import math
import re
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

KIT = Path(__file__).resolve().parent
sys.path.insert(0, str(KIT))
FPS = 30

# raíces sin tilde de los rótulos de aviso y de las notas sobre cómo está hecha la imagen (nunca van en un vídeo)
RAICES = ("ilustraci", "ilustrativ", "recreaci", "reconstrucci", "diagrama", "simulaci", "imagen de archivo", "exagerad",
          "ampliad", "no a escala", "sin escala", "camara lenta", "en la realidad", "dibujad")


# ------------------------------------------------------------------------------------------------ rótulos de aviso

def _plano(s: str) -> str:
    """El texto en minúsculas y sin tildes, con la misma longitud (cada letra, su letra base)."""
    return "".join(unicodedata.normalize("NFD", c)[0] for c in s).lower()


def avisos_en_textos(textos: list[str]) -> list[tuple[str, str]]:
    """(raíz, trozo) de cada rótulo de aviso que aparece en esos textos."""
    out = []
    for s in textos:
        p = _plano(s)
        for r in RAICES:
            i = p.find(r)
            if i >= 0:
                if len(s) > 60:                             # un trozo de palabras enteras alrededor
                    a = s.rfind(" ", 0, max(0, i - 20)) + 1
                    b = s.find(" ", i + len(r) + 20)
                    s = s[a:b if b > 0 else None]
                out.append((r, " ".join(s.split())))
                break
    return out


def _literales(codigo: str) -> list[str]:
    """Los textos que se pueden pintar en una plantilla: cadenas entre comillas y el texto entre etiquetas, sin los
    comentarios (en los comentarios del código pueden salir las raíces sin que nada se pinte)."""
    c = re.sub(r"<!--.*?-->", " ", codigo, flags=re.S)
    c = re.sub(r"/\*.*?\*/", " ", c, flags=re.S)
    c = re.sub(r"(^|[\s;{}()>,])//[^\n]*", r"\1", c, flags=re.M)
    out = [m.group(2) for m in re.finditer(r"(['\"`])((?:\\.|(?!\1).)*)\1", c)]
    sin_codigo = re.sub(r"<(script|style)\b[^>]*>.*?</\1>", " ", c, flags=re.S | re.I)   # el código solo por sus cadenas
    out += [t for t in re.findall(r">([^<>]+)<", sin_codigo) if t.strip()]
    return out


def avisos_en_html(html: str) -> list[tuple[str, str]]:
    return avisos_en_textos(_literales(html))


def avisos_en_proyecto(proyecto: Path) -> list[str]:
    """B21/L9: busca rótulos de aviso en las plantillas, scripts y specs de planos/ (sin las copias de .work)."""
    out = []
    base = proyecto / "planos"
    if not base.is_dir():
        return out
    for f in sorted(base.rglob("*")):
        if not f.is_file() or ".work" in f.parts or f.suffix.lower() not in (".html", ".js", ".mjs", ".json"):
            continue
        try:
            texto = f.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError):
            continue
        if f.suffix.lower() == ".json":
            try:
                textos = list(_cadenas(json.loads(texto)))
            except ValueError:
                textos = _literales(texto)
        else:
            textos = _literales(texto)
        for raiz, trozo in avisos_en_textos(textos):
            out.append(f"{f.relative_to(proyecto).as_posix()}: «{trozo}» ({raiz})")
    return out


def _cadenas(x):
    if isinstance(x, str):
        yield x
    elif isinstance(x, dict):
        for v in x.values():
            yield from _cadenas(v)
    elif isinstance(x, list):
        for v in x:
            yield from _cadenas(v)


# ------------------------------------------------------------------------------------------------ medidas

def _corre(cmd: list, texto: bool = True) -> subprocess.CompletedProcess:
    cmd = [str(c) for c in cmd]
    if cmd[0] == "ffmpeg":
        cmd.insert(1, "-nostdin")
    return subprocess.run(cmd, capture_output=True, text=texto, encoding="utf-8" if texto else None,
                          errors="replace" if texto else None, stdin=subprocess.DEVNULL)


def formato(v: Path) -> dict:
    r = _corre(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries",
                "stream=width,height,r_frame_rate,nb_read_packets:format=duration", "-of", "json", v])
    j = json.loads(r.stdout or "{}")
    st = (j.get("streams") or [{}])[0]
    num, _, den = (st.get("r_frame_rate") or "0/1").partition("/")
    return {"ancho": st.get("width"), "alto": st.get("height"), "fps": round(float(num) / float(den or 1), 3),
            "fotogramas": int(st.get("nb_read_packets") or 0), "duracion": float((j.get("format") or {}).get("duration") or 0)}


def objetivo_literal(orig: Path) -> int:
    """Los fotogramas que tiene el original pasado a 30 fps."""
    f = formato(orig)
    return round(f["fotogramas"] * FPS / (f["fps"] or FPS))


def sonido(v: Path) -> dict:
    r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-i", v, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-"])
    txt = r.stderr[r.stderr.rfind("Summary:"):]
    lufs = re.search(r"I:\s+(-?[\d.]+) LUFS", txt)
    pico = re.search(r"True peak:\s+Peak:\s+(-?[\d.]+|-inf) dBFS", txt)
    return {"lufs": float(lufs.group(1)) if lufs else None,
            "pico_dbtp": float(pico.group(1)) if pico and pico.group(1) != "-inf" else None}


def silencio_inicial(v: Path) -> float:
    r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-t", "2", "-i", v, "-af", "silencedetect=n=-40dB:d=0.1", "-f", "null",
                "-"])
    m = re.search(r"silence_start: (-?[\d.]+)", r.stderr)
    if not m or float(m.group(1)) > 0.05:
        return 0.0
    f = re.search(r"silence_end: ([\d.]+)", r.stderr)
    return float(f.group(1)) if f else 2.0


def quietos(v: Path, n: float = 0.0008, d: float = 1.5, arriba: bool = False) -> list[tuple[float, float]]:
    """Tramos congelados (freezedetect). Con arriba=True, solo la mitad de arriba (un lienzo que deja de repintarse)."""
    vf = ("crop=iw:ih/2:0:0," if arriba else "") + f"scale=270:-2,freezedetect=n={n}:d={d}"
    r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-i", v, "-vf", vf, "-an", "-f", "null", "-"])
    ini = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", r.stderr)]
    fin = [float(x) for x in re.findall(r"freeze_end: ([\d.]+)", r.stderr)]
    fin += [9999.0] * (len(ini) - len(fin))
    return list(zip(ini, fin))


def _solapa(a: tuple[float, float], lista: list[tuple[float, float]], frac: float = 0.5) -> bool:
    return any(min(a[1], b[1]) - max(a[0], b[0]) > frac * (a[1] - a[0]) for b in lista)


def _grises(v: Path, ancho: int = 64):
    """Los fotogramas del vídeo a 30 fps, en gris y pequeños, como una matriz de numpy (n, alto, ancho)."""
    import numpy as np
    alto = round(ancho * 16 / 9)
    r = _corre(["ffmpeg", "-v", "error", "-i", v, "-vf", f"fps={FPS},scale={ancho}:{alto}", "-pix_fmt", "gray", "-f", "rawvideo",
                "-"], texto=False)
    a = np.frombuffer(r.stdout, np.uint8)
    n = len(a) // (ancho * alto)
    return a[: n * ancho * alto].reshape(n, alto, ancho).astype(np.float32)


def parpadeos(v: Path) -> list[int]:
    """L7: fotogramas que se parecen más al de dos atrás que al anterior, o muy distintos de sus dos vecinos con los
    vecinos casi iguales (un temblor, una capa que aparece y desaparece, un fotograma suelto mal pintado)."""
    try:
        import numpy as np
    except ImportError:
        return []
    g = _grises(v)
    if len(g) < 3:
        return []
    d1 = np.abs(g[1:] - g[:-1]).mean(axis=(1, 2))           # d1[i-1] = |f_i - f_(i-1)|
    d2 = np.abs(g[2:] - g[:-2]).mean(axis=(1, 2))           # d2[i-2] = |f_i - f_(i-2)|
    out = []
    for i in range(2, len(g) - 1):
        antes, dos, despues = d1[i - 1], d2[i - 2], d1[i]
        vecinos = abs(g[i + 1] - g[i - 1]).mean()
        if antes > 3 and dos < 0.5 * antes:                 # vuelve a como estaba hace dos: el raro es el de en medio
            out.append(i - 1)
        elif antes > 6 and despues > 6 and vecinos < 0.25 * min(antes, despues):
            out.append(i)
    return sorted(set(out))


def puntuaciones(v: Path) -> list[tuple[float, float]]:
    """(segundo, cuánto cambia la imagen respecto al fotograma anterior) de cada fotograma, a 30 fps."""
    r = _corre(["ffmpeg", "-v", "error", "-i", v, "-vf",
                f"fps={FPS},scale=180:320,select='gte(scene,0)',metadata=print:key=lavfi.scene_score:file=-",
                "-an", "-f", "null", "-"])
    out, t = [], None
    for linea in r.stdout.splitlines():
        m = re.search(r"pts_time:([\d.]+)", linea)
        if m:
            t = float(m.group(1))
        m = re.search(r"lavfi\.scene_score=([\d.]+)", linea)
        if m and t is not None:
            out.append((t, float(m.group(1))))
    return out


def minimo(v: Path, salida: Path) -> Path:
    """L7: el valor más oscuro de cada píxel en todos los fotogramas. Un rótulo fijo que debía haberse ido se ve entero."""
    import numpy as np
    w, h = 270, 480
    p = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-i", str(v), "-vf", f"scale={w}:{h}", "-pix_fmt", "rgb24",
                          "-f", "rawvideo", "-"], stdout=subprocess.PIPE, stdin=subprocess.DEVNULL)
    acc = None
    tam = w * h * 3
    while True:
        b = p.stdout.read(tam)
        if len(b) < tam:
            break
        f = np.frombuffer(b, np.uint8)
        acc = f.copy() if acc is None else np.minimum(acc, f)
    p.wait()
    if acc is None:
        sys.exit(f"no pude leer {v}")
    q = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-i",
                        "-", str(salida)], input=acc.tobytes(), capture_output=True)
    if q.returncode:
        sys.exit(q.stderr.decode(errors="replace")[-600:])
    return salida


# ------------------------------------------------------------------------------------------------ el repaso

def _planos_del_montaje(proyecto: Path) -> list[dict]:
    """Cada plano de montaje.json con su primer fotograma `a`, el último `b` (sin incluir) y sus campos."""
    m = proyecto / "montaje.json"
    if not m.is_file():
        return []
    import corto
    plan = json.loads(m.read_text(encoding="utf-8"))
    pal_ruta = proyecto / "voz" / "palabras.json"
    pal = json.loads(pal_ruta.read_text(encoding="utf-8")) if pal_ruta.is_file() else []
    planos = plan.get("planos") or []
    if not planos:
        return []
    inicios = corto.inicios_de(planos, pal)
    fin = (int(plan["fotogramas"]) / FPS if plan.get("fotogramas")
           else float(plan.get("duracion") or ((pal[-1]["fin"] + corto.COLA) if pal else inicios[-1] + 3)))
    F = corto.cortes(inicios, fin, plan.get("cortes") == "suma")
    return [dict(p, a=F[k], b=F[k + 1], n=k + 1) for k, p in enumerate(planos)]


class Repaso:
    def __init__(self):
        self.lineas: list[str] = []
        self.avisos: list[str] = []
        self.datos: dict = {}

    def bien(self, punto: str, texto: str) -> None:
        self.lineas.append(f"bien  · {punto}: {texto}")

    def aviso(self, punto: str, texto: str) -> None:
        self.lineas.append(f"AVISO · {punto}: {texto}")
        self.avisos.append(f"{punto}: {texto}")


def repasar(master: Path, largo: bool = False, original: Path | None = None, fin: float | None = None,
            hojas: bool = True) -> Repaso:
    import anim
    proyecto = master.parent.parent if master.parent.name == "renders" else master.parent
    renders = master.parent
    R = Repaso()
    f = formato(master)
    R.datos["formato"] = f
    if (f["ancho"], f["alto"], f["fps"]) == (1080, 1920, 30.0):
        R.bien("formato", f"1080x1920 a 30 fps, {f['duracion']:.2f} s")
    else:
        R.aviso("formato", f"{f['ancho']}x{f['alto']} a {f['fps']} fps")
    if not (largo or original) and not 55 <= f["duracion"] <= 59.5:
        R.aviso("duración", f"{f['duracion']:.2f} s (de 55 a 59,5)")
    # los fotogramas: los del render (o los del original, en literal)
    if original:
        meta = round(fin * FPS) if fin is not None else objetivo_literal(original)
        quien = f"el fin sin llamada ({fin:g} s)" if fin is not None else "el original a 30 fps"
    else:
        render = renders / "render.mp4"
        meta = formato(render)["fotogramas"] if render.is_file() and render != master else None
        quien = "render.mp4"
    if meta is None:
        R.bien("fotogramas", f"{f['fotogramas']} (no hay render.mp4 con que comparar)")
    elif f["fotogramas"] == meta:
        R.bien("fotogramas", f"{f['fotogramas']}, los mismos que {quien}")
    else:
        R.aviso("fotogramas", f"{f['fotogramas']} y {quien} tiene {meta} ({f['fotogramas'] - meta:+d})")
    s = sonido(master)
    R.datos["sonido"] = s
    if s["lufs"] is not None and abs(s["lufs"] + 14) <= 0.5:
        R.bien("volumen", f"{s['lufs']} LUFS")
    else:
        R.aviso("volumen", f"{s['lufs']} LUFS (-14 ±0,5)")
    if s["pico_dbtp"] is not None and s["pico_dbtp"] <= -1.0:
        R.bien("pico real", f"{s['pico_dbtp']} dBTP")
    else:
        R.aviso("pico real", f"{s['pico_dbtp']} dBTP (≤ -1): vuelve a pasar mezcla.py, que lo corrige")
    sil = silencio_inicial(master)
    if original:
        sil_o = silencio_inicial(original)
        R.datos["silencio_inicial"] = {"replica": sil, "original": sil_o}
        (R.aviso if sil > sil_o + 0.3 else R.bien)("arranque", f"la réplica calla {sil:.2f} s al principio y el original {sil_o:.2f} s")
    else:
        (R.bien if sil <= 0.07 else R.aviso)("arranque", "la voz suena desde el primer fotograma" if sil <= 0.07
                                             else f"{sil:.2f} s de silencio al principio")
    # congelados: los que el plan no pide (en literal, los que el original no tiene)
    planos = _planos_del_montaje(proyecto)
    pedidos = [(p["a"] / FPS, p["b"] / FPS) for p in planos if p.get("quieto")]
    if original:
        q_r, q_o = quietos(master, 0.003, 0.5), quietos(original, 0.003, 0.5)
        propios = [x for x in q_r if not _solapa(x, q_o)]
        R.datos["quietos"] = {"replica": q_r, "original": q_o}
    else:
        propios = [x for x in quietos(master) if not _solapa(x, pedidos)]
    arriba = [x for x in quietos(master, arriba=True) if not _solapa(x, pedidos) and not _solapa(x, propios)]
    for x in propios:
        R.aviso("congelado", f"{x[0]:.2f}-{min(x[1], f['duracion']):.2f} s quieto" + (" (el original se mueve)" if original else ""))
    for x in arriba:
        R.aviso("congelado arriba", f"{x[0]:.2f}-{min(x[1], f['duracion']):.2f} s la mitad de arriba no se mueve")
    if not propios and not arriba:
        R.bien("congelados", "nada quieto más de lo que pide el plan")
    pp = parpadeos(master)
    R.datos["parpadeos"] = pp
    if pp:
        R.aviso("parpadeos", f"{len(pp)} fotogramas sospechosos: " + ", ".join(f"{i} ({i / FPS:.2f} s)" for i in pp[:10])
                + (" …" if len(pp) > 10 else "") + " (míralos en una hoja-tiempos)")
    else:
        R.bien("parpadeos", "ninguno")
    # rótulos de aviso en planos/
    av = avisos_en_proyecto(proyecto)
    for x in av:
        R.aviso("rótulo de aviso", x + " (mira si se pinta: si sí, fuera)")
    if not av:
        R.bien("rótulos de aviso", "ninguno en planos/")
    # cortes sin efecto (los mide mezcla.py)
    try:
        mz = json.loads((renders / "mezcla.json").read_text(encoding="utf-8"))
        for x in mz.get("cortes_sin_efecto") or []:
            R.aviso("efectos", x)
    except (OSError, ValueError):
        pass
    if hojas:
        dur = f["duracion"]
        franja = anim.franja_de(proyecto)
        anim.sheet(master, renders / "tira.jpg", 11, franja=franja)
        R.bien("tira", "renders/tira.jpg (11 fotogramas repartidos)")
        if planos:
            seguidos = [p["a"] + max(0, (p["b"] - p["a"]) // 2 - 4) + i for p in planos for i in range(8)]
            anim.hoja(master, [x / FPS for x in seguidos], renders / "seguidos.jpg", 120, 8, rotulos=True)
            R.bien("seguidos", "renders/seguidos.jpg (8 fotogramas seguidos del centro de cada plano)")
            cont = [p for p in planos if p.get("contador")]
            if cont:
                fot = [p["a"] + max(0, (p["b"] - p["a"]) // 2 - 3) + i for p in cont for i in range(6)]
                anim.hoja(master, [x / FPS for x in fot], renders / "contadores.jpg", 180, 6, rotulos=True)
                R.bien("contadores", f"renders/contadores.jpg ({len(cont)} planos, 6 fotogramas seguidos de cada uno): "
                                     "mira que cuenten sin saltos ni valores raros")
        R.datos["duracion"] = dur
    if original:
        literal(R, master, original, proyecto, fin, hojas)
    return R


def literal(R: Repaso, master: Path, original: Path, proyecto: Path, fin: float | None, hojas: bool) -> None:
    """L11: lo que añade la revisión de una réplica literal."""
    import anim
    out = master.parent / "revision-literal"
    out.mkdir(exist_ok=True)
    pl = proyecto / "literal" / "planos.json"
    if not pl.is_file():
        pl = proyecto / "referencia" / "planos.json"
        R.aviso("planos", "no hay literal/planos.json: uso los planos del detector (referencia/planos.json)")
    planos = []
    if pl.is_file():
        j = json.loads(pl.read_text(encoding="utf-8"))
        planos = j.get("planos", j) if isinstance(j, dict) else j
    if fin is not None:
        planos = [dict(p, hasta=min(float(p["hasta"]), fin)) for p in planos if float(p["desde"]) < fin - 0.05]
    # cada corte del original, en la réplica (fotograma a fotograma, con la puntuación de cambio de escena)
    po, pr = puntuaciones(original), puntuaciones(master)

    def pico(serie, c):
        cerca = [(s, t) for t, s in serie if abs(t - c) <= 0.5]
        return max(cerca) if cerca else (0.0, c)

    filas = []
    for k, p in enumerate(planos[1:], start=2):
        c = float(p["desde"])
        so, to = pico(po, c)
        ref = to if so >= 0.12 else c
        sr, tr = pico(pr, ref)
        d = None if sr < 0.12 else round((tr - ref) * FPS)
        filas.append({"n": k, "original": round(ref, 3), "replica": round(tr, 3), "desvio": d, "cambio_o": round(so, 3),
                      "cambio_r": round(sr, 3)})
    malos = [x for x in filas if x["desvio"] is None or abs(x["desvio"]) > 1]
    R.datos["cortes"] = filas
    for x in malos:
        R.aviso("corte", f"{x['n']} ({x['original']:.2f} s): " + ("la réplica no corta aquí (o funde; mira su tira)"
                                                                  if x["desvio"] is None else f"{x['desvio']:+d} fotogramas"))
    if filas and not malos:
        R.bien("cortes", f"los {len(filas)} cortes a ±1 fotograma del original")
    # la voz: el arranque de cada frase contra su t
    al, pj = proyecto / "voz" / "alineado.json", proyecto / "voz" / "palabras.json"
    if al.is_file() and pj.is_file():
        fr = json.loads(al.read_text(encoding="utf-8"))
        pal = json.loads(pj.read_text(encoding="utf-8"))
        peor, k = 0.0, 0
        for r in fr.get("frases") or []:
            if k < len(pal):
                peor = max(peor, abs(float(pal[k]["ini"]) - float(r["t"])))
            k += r["palabras"][1] - r["palabras"][0] + 1
        (R.bien if peor <= 0.15 else R.aviso)("voz", f"la frase más desviada arranca a {peor:.2f} s de su sitio (±0,15)")
    else:
        R.aviso("voz", "no hay voz/alineado.json: ¿se alineó la voz con alinear_voz.py?")
    if not hojas:
        return
    with tempfile.TemporaryDirectory() as tmp:
        # una tira numerada de 10 fotogramas por corte que falla: original arriba, réplica abajo
        for x in malos:
            c = round(x["original"] * FPS)
            ts = [(c - 5 + i) / FPS for i in range(10)]
            a, b = Path(tmp) / "o.png", Path(tmp) / "r.png"
            anim.hoja(original, ts, a, 150, 10, rotulos=True)
            anim.hoja(master, ts, b, 150, 10, rotulos=True)
            anim._ffmpeg("-i", a, "-i", b, "-filter_complex", "[0:v][1:v]vstack=inputs=2[v]",
                         "-map", "[v]", "-frames:v", "1", "-q:v", "3", out / f"corte-{x['n']:02d}.jpg")
        # la hoja pareada: el centro de cada plano, en filas de 8 (original arriba, réplica abajo)
        centros = [(float(p["desde"]) + float(p["hasta"])) / 2 for p in planos]
        filas_img = []
        for g in range(0, len(centros), 8):
            ts = centros[g:g + 8]
            a, b = Path(tmp) / f"o{g}.png", Path(tmp) / f"r{g}.png"
            anim.hoja(original, ts, a, 150, 8, rotulos=True)
            anim.hoja(master, ts, b, 150, 8, rotulos=True)
            filas_img += [a, b]
        if filas_img:
            ent = [x for f in filas_img for x in ("-i", f)]
            ancho = max(anim._size(f)[0] for f in filas_img)       # la última fila puede tener menos planos: se rellena
            n = len(filas_img)
            fc = ";".join(f"[{i}:v]pad={ancho}:ih:0:0:black[p{i}]" for i in range(n))
            fc += ";" + "".join(f"[p{i}]" for i in range(n)) + (f"vstack=inputs={n}[v]" if n > 1 else "null[v]")
            anim._ffmpeg(*ent, "-filter_complex", fc, "-map", "[v]", "-frames:v", "1", "-q:v", "3", out / "pareada-planos.jpg")
    R.bien("hojas", f"en {out.relative_to(proyecto).as_posix()}: pareada-planos.jpg" +
           (f" y {len(malos)} tiras de cortes (corte-NN.jpg)" if malos else ""))


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        sys.exit(__doc__)
    if a[0] == "--avisos":
        if len(a) < 2:
            sys.exit(__doc__)
        av = avisos_en_proyecto(Path(a[1]).resolve())
        print("\n".join(f"AVISO · rótulo de aviso: {x}" for x in av) or "bien  · ningún rótulo de aviso en planos/")
        return
    master = Path(a[0]).resolve()
    if not master.is_file():
        sys.exit(f"no está {master}")
    if "--minimo" in a:
        print("escrito", minimo(master, master.parent / "minimo.png"))
        return
    original = Path(a[a.index("--literal") + 1]).resolve() if "--literal" in a else None
    if original and not original.is_file():
        sys.exit(f"no está el original {original}")
    fin = float(a[a.index("--fin") + 1].replace(",", ".")) if "--fin" in a else None
    R = repasar(master, "--largo" in a, original, fin, "--sin-hojas" not in a)
    renders = master.parent
    nombre = "revision-literal/revision" if original else "repaso"
    (renders / f"{nombre}.txt").write_text("\n".join(R.lineas) + "\n", encoding="utf-8")
    (renders / f"{nombre}.json").write_text(json.dumps({"master": str(master), "avisos": R.avisos, **R.datos},
                                                       ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"repaso de {master.name}: {len(R.avisos)} avisos · renders/{nombre}.txt")
    for x in R.lineas:
        print("  " + x)


if __name__ == "__main__":
    main()
