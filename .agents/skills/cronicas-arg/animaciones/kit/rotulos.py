"""Rótulos de cifra (píldoras) sobre los clips: cápsula oscura con borde fino, un punto y uno o dos valores («12.500 m |
41.000 ft», el segundo en amarillo). Van arriba, del 13 al 18 % del alto, dentro de la zona segura y nunca debajo del
subtítulo: entre la franja (62-78 %) y el final de la zona segura (78,1 %) no cabe nada. El del gancho, desde el fotograma 0
y sin entrada, para que se lea antes de que hable la voz.

    python rotulos.py <proyecto> --muestra     solo las imágenes, en planos/rotulos/NN.png, para mirarlas
    python rotulos.py <proyecto>               además las quema en cada clip (NN-nombre.mp4 → NN-nombre-r.mp4) y apunta
                                               montaje.json a los clips con rótulo

En montaje.json, en el plano que lo lleva (o en plan.json, que planos.py lo pasa):
    "rotulo": {"texto": "12.500 m", "valor": "41.000 ft", "desde": 0, "hasta": 2.06, "y": 0.13}
`desde` y `hasta`, en segundos desde el fotograma 0 del clip; `valor` y `y` (la parte de arriba, en tanto por uno del
alto), opcionales. Un plano rotulado guarda su clip de antes en «clip_sin_rotulo», y se vuelve a quemar solo si cambian el
clip o la píldora (planos/rotulos/huellas.json). Después de planos.py, que reescribe montaje.json, se lanza otra vez.
Quemar es codificar vídeo: pasa por el guardián, como un render.

El texto lo dibuja ffmpeg (Nunito Black, fonts/NunitoBlack.ttf, OFL) en máscaras en gris; la cápsula y la mezcla, numpy.
"""
from __future__ import annotations

import hashlib
import json
import struct
import subprocess
import sys
import zlib
from pathlib import Path

import numpy as np

KIT = Path(__file__).resolve().parent
sys.path.insert(0, str(KIT))
FUENTE = KIT / "fonts" / "NunitoBlack.ttf"
BLANCO = (1.0, 1.0, 1.0)
AMARILLO = (1.0, 0.80, 0.20)
GRIS = (0.55, 0.6, 0.7)
H = 1920
Y_ROTULO = 0.13                         # arriba: del 13 al 18 % del alto (250-346 px)
ZONA = (220, 1500)


def _corre(cmd: list, **kw) -> subprocess.CompletedProcess:
    return subprocess.run(["ffmpeg", "-nostdin", *[str(c) for c in cmd]], capture_output=True, stdin=subprocess.DEVNULL, **kw)


def mascara(texto: str, tam: int) -> np.ndarray:
    """Texto blanco sobre negro en gris de 8 bits (alto fijo, ancho recortado a lo que ocupa)."""
    w, h = int(tam * (len(texto) * 0.9 + 2)), int(tam * 1.5)
    t = texto.replace("\\", "\\\\").replace(":", "\\:").replace("'", "’").replace("%", "\\%")
    fuente = FUENTE.as_posix().replace(":", "\\:")
    filtro = f"drawtext=fontfile='{fuente}':text='{t}':fontsize={tam}:fontcolor=white:x={tam // 2}:y=(h-{tam})/2"
    r = _corre(["-v", "error", "-f", "lavfi", "-i", f"color=c=black:s={w}x{h}", "-vf", filtro,
                "-frames:v", "1", "-pix_fmt", "gray", "-f", "rawvideo", "-"])
    if r.returncode:
        sys.exit(r.stderr.decode(errors="replace")[-800:])
    a = np.frombuffer(r.stdout, np.uint8).reshape(h, w)
    cols = np.where(a.max(0) > 8)[0]
    return a[:, cols[0]:cols[-1] + 1] if len(cols) else a[:, :1]


def capsula(w: int, h: int, r: float) -> np.ndarray:
    """Alfa de un rectángulo de esquinas redondas (suavizado)."""
    y, x = np.mgrid[0:h, 0:w] + 0.5
    dx = np.maximum(np.maximum(r - x, x - (w - r)), 0)
    dy = np.maximum(np.maximum(r - y, y - (h - r)), 0)
    return np.clip(r - np.hypot(dx, dy) + 0.5, 0, 1)


def pildora(t1: str, t2: str | None, alto: int = 96, mascaras=None) -> np.ndarray:
    """La píldora en RGBA (0-1). `mascaras` (para probar sin ffmpeg): una función texto, tamaño → máscara."""
    mk = mascaras or mascara
    tam = int(alto * 0.46)
    partes = [(mk(t1, tam), BLANCO)]
    if t2:
        partes += [(mk("|", tam), GRIS), (mk(t2, tam), AMARILLO)]
    hueco, punto = int(alto * 0.22), int(alto * 0.16)
    ancho = int(alto * 0.5) + punto + hueco + sum(m.shape[1] for m, _ in partes) + hueco * (len(partes) - 1) + int(alto * 0.5)
    rgba = np.zeros((alto, ancho, 4), np.float32)
    a_ext = capsula(ancho, alto, alto / 2)
    borde = np.zeros_like(a_ext)
    borde[2:-2, 2:-2] = capsula(ancho - 4, alto - 4, alto / 2 - 2)
    rgba[..., :3] = np.array((0.035, 0.05, 0.10))
    rgba[..., 3] = a_ext * 0.86
    anillo = np.clip(a_ext - borde, 0, 1)
    rgba[..., :3] = rgba[..., :3] * (1 - anillo[..., None]) + np.array((0.45, 0.55, 0.75)) * anillo[..., None]
    rgba[..., 3] = np.maximum(rgba[..., 3], anillo * 0.9)
    cy, cx = alto / 2, alto * 0.5 + punto / 2
    y, x = np.mgrid[0:alto, 0:ancho] + 0.5
    dp = np.clip(punto / 2 - np.hypot(x - cx, y - cy) + 0.5, 0, 1)
    rgba[..., :3] = rgba[..., :3] * (1 - dp[..., None]) + np.array(BLANCO) * dp[..., None]
    x0 = int(alto * 0.5) + punto + hueco
    for m, col in partes:
        mh, mw = m.shape
        y0 = (alto - mh) // 2
        a = m.astype(np.float32) / 255.0
        sl = rgba[y0:y0 + mh, x0:x0 + mw]
        sl[..., :3] = sl[..., :3] * (1 - a[..., None]) + np.array(col) * a[..., None]
        x0 += mw + hueco
    return rgba


def guarda_png(ruta: Path, rgba: np.ndarray) -> None:
    h, w, _ = rgba.shape
    datos = (np.clip(rgba, 0, 1) * 255 + 0.5).astype(np.uint8)
    crudo = b"".join(b"\x00" + datos[i].tobytes() for i in range(h))

    def trozo(tipo: bytes, cuerpo: bytes) -> bytes:
        return struct.pack(">I", len(cuerpo)) + tipo + cuerpo + struct.pack(">I", zlib.crc32(tipo + cuerpo) & 0xffffffff)

    ruta.parent.mkdir(parents=True, exist_ok=True)
    ruta.write_bytes(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
                     + trozo(b"IDAT", zlib.compress(crudo, 9)) + trozo(b"IEND", b""))


def comprueba(r: dict, franja: tuple[int, int] | None, alto: int = 96) -> list[str]:
    """Dónde cae la píldora: dentro de la zona segura, fuera de la franja y, mejor, del 13 al 18 % del alto."""
    y0 = float(r.get("y", Y_ROTULO)) * H
    y1 = y0 + alto
    avisos = []
    if y0 < ZONA[0] or y1 > ZONA[1]:
        avisos.append(f"sale de la zona segura (y {y0:.0f}-{y1:.0f}; va de {ZONA[0]} a {ZONA[1]})")
    if franja and y1 > franja[0] and y0 < franja[1]:
        avisos.append(f"pisa la franja de los subtítulos (y {franja[0]}-{franja[1]})")
    elif franja and y0 >= franja[1]:
        avisos.append("va debajo del subtítulo: ahí la tapa la interfaz")
    if not avisos and not 0.115 <= y0 / H <= 0.18:
        avisos.append(f"está al {100 * y0 / H:.0f} % del alto: los rótulos de cifra van del 13 al 18 %")
    return avisos


def quema(clip: Path, png: Path, salida: Path, t0: float, t1: float, y_rel: float) -> None:
    import seguro
    sube = 0.22
    if t0 <= 0:                         # desde el primer fotograma (el gancho): ya puesta, sin entrada
        filtro = (f"[1:v]format=rgba,fade=t=out:st={max(0.0, t1 - 0.2)}:d=0.2:alpha=1[p];"
                  f"[0:v][p]overlay=x=(W-w)/2:y='H*{y_rel}':enable='lte(t,{t1})':shortest=1[v]")
    else:
        filtro = (f"[1:v]format=rgba,fade=t=in:st={t0}:d={sube}:alpha=1,fade=t=out:st={max(t0 + sube, t1 - 0.2)}:d=0.2:alpha=1[p];"
                  f"[0:v][p]overlay=x=(W-w)/2:y='H*{y_rel}+40*max(0\\,1-(t-{t0})/{sube})':enable='between(t,{t0},{t1})':shortest=1[v]")
    with seguro.turno(f"rótulo {clip.name}", clip.parent):
        r = seguro.correr(["ffmpeg", "-nostdin", "-v", "error", "-y", "-threads", str(seguro.perfil()["hilos"]), "-i", str(clip),
                           "-loop", "1", "-i", str(png), "-filter_complex", filtro, "-map", "[v]", "-c:v", "libx264", "-crf", "14",
                           "-preset", "medium", "-pix_fmt", "yuv420p", "-shortest", str(salida)], capturar=True)
    if r.returncode:
        sys.exit(f"no se pudo quemar el rótulo en {clip.name}:\n{(r.stderr or '')[-1200:]}")


def _huella(*partes) -> str:
    h = hashlib.sha1()
    for p in partes:
        h.update(p.read_bytes() if isinstance(p, Path) else str(p).encode())
    return h.hexdigest()[:16]


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
        return
    P = Path(a[0]).resolve()
    muestra = "--muestra" in a
    mj = P / "montaje.json"
    if not mj.is_file():
        sys.exit(f"no hay {mj}")
    montaje = json.loads(mj.read_text(encoding="utf-8"))
    try:
        import subtitulos
        franja = subtitulos.franja(P)
    except Exception:
        franja = (1190, 1498)
    hechos, cambia = 0, False
    hf = P / "planos" / "rotulos" / "huellas.json"           # el clip y la píldora con que se quemó cada uno
    huellas = json.loads(hf.read_text(encoding="utf-8")) if hf.is_file() else {}
    for k, p in enumerate(montaje.get("planos", [])):
        r = p.get("rotulo")
        if not r:
            continue
        nn = f"{k + 1:02d}"
        for x in comprueba(r, franja):
            print(f"  ⚠ {nn}: la píldora {x}")
        png = P / "planos" / "rotulos" / f"{nn}.png"
        guarda_png(png, pildora(str(r["texto"]), r.get("valor")))
        hechos += 1
        if muestra or p.get("imagen"):
            print(f"{nn}: planos/rotulos/{nn}.png" + (" (plano de imagen: el rótulo va en la imagen)" if p.get("imagen") else ""))
            continue
        base = P / (p.get("clip_sin_rotulo") or p["clip"])
        if not base.is_file():
            print(f"{nn}: sin clip todavía ({base.name})")
            continue
        salida = base.with_name(base.stem + "-r.mp4")
        huella = _huella(base, png, r.get("desde", 0), r.get("hasta"), r.get("y", Y_ROTULO))
        if not (salida.is_file() and huellas.get(salida.name) == huella):
            hasta = float(r.get("hasta") if r.get("hasta") is not None else 999)
            quema(base, png, salida, float(r.get("desde") or 0), hasta, float(r.get("y", Y_ROTULO)))
            huellas[salida.name] = huella
            hf.write_text(json.dumps(huellas, indent=1) + "\n", encoding="utf-8")
            print(f"{nn}: {salida.name}")
        if p.get("clip") != salida.relative_to(P).as_posix():
            p["clip_sin_rotulo"] = base.relative_to(P).as_posix()
            p["clip"] = salida.relative_to(P).as_posix()
            cambia = True
    if cambia:
        mj.write_text(json.dumps(montaje, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("montaje.json apunta a los clips con rótulo (el de antes, en «clip_sin_rotulo»)")
    if not hechos:
        print("ningún plano de montaje.json lleva «rotulo»")


if __name__ == "__main__":
    main()
