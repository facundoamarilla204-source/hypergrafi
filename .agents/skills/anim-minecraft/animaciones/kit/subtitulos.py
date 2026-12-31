"""Los subtítulos de un short, desde `voz/palabras.json` (la marca de cada palabra que da voz.py).

    python subtitulos.py ass <proyecto> [--y 0.70] [--tam 96] [--mayusculas]   → <proyecto>/subtitulos.ass (una palabra cada vez)
    python subtitulos.py impacto <proyecto> <carpeta del motor de impacto>      → CAPTIONS y DURATION en src/shots.js, audio/vo.wav
    python subtitulos.py cartoon <proyecto> <carpeta de la escena cartoon>      → palabras.json en la escena (el motor la lee de ahí)
    python subtitulos.py tiempos <proyecto> [0,12,37]                           → el segundo en que empieza cada palabra (todas sin lista)
    python subtitulos.py franja <proyecto>                                      → la franja de los subtítulos, en píxeles

La franja es donde estén los subtítulos: con `montaje.json` → `"subtitulos": {"y": 0.70, "tam": 96}` (lo de siempre) va de
y 1190 a 1498 (62-78 % del alto); si `y` o `tam` cambian, la franja va con ellos. Todas las comprobaciones del kit (ensayo,
encuadre, hojas, repaso) la leen de aquí, con `franja(proyecto)`.

El formato: una palabra cada vez, blanca, con contorno negro, a ~70 % del alto (dentro de la zona segura de Instagram:
x 100-980, y 220-1500), con un pequeño «pop» al entrar. Las cifras se dejan como se dicen (la voz las dice en letra), salvo que
el estilo pida número. La fuente es Nunito Black (OFL), la de los shorts de dibujos; va en kit/fonts y ffmpeg la quema con
`subtitles=...:fontsdir=...` (lo hace corto.py).
"""
from __future__ import annotations

import json
import re
import shutil
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent
W, H = 1080, 1920
PEQUENAS = {"a", "al", "de", "del", "el", "la", "las", "los", "lo", "un", "una", "y", "o", "en", "con", "por", "para", "que",
            "se", "su", "sus", "es", "no", "le", "les", "mi", "tu", "ni", "e", "u",
            "the", "an", "at", "to", "of", "in", "on", "and", "or", "but", "for", "with", "by", "it", "is", "as", "so"}


def palabras(proyecto: Path) -> list[dict]:
    p = proyecto / "voz" / "palabras.json"
    if not p.is_file():
        sys.exit(f"no hay {p}: antes, voz.py")
    return json.loads(p.read_text(encoding="utf-8"))


def _t(s: float) -> str:
    cs = int(round(s * 100))
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


def ass(proyecto: Path, y: float = 0.70, tam: int = 96, mayus: bool = False) -> Path:
    pal = palabras(proyecto)
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Palabra,Nunito Black,{tam},&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,7,3,5,100,100,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lineas = []
    for k, p in enumerate(pal):
        texto = p["texto"].strip()
        texto = re.sub(r"[,;:]+$", "", texto)               # la coma no se ve; el punto y las interrogaciones, sí
        if mayus:
            texto = texto.upper()
        fin = pal[k + 1]["ini"] if k + 1 < len(pal) else p["fin"] + 0.35
        fin = max(fin, p["ini"] + 0.12)
        pop = r"{\fscx82\fscy82\t(0,90,\fscx100\fscy100)}"
        lineas.append(f"Dialogue: 0,{_t(p['ini'])},{_t(fin)},Palabra,,0,0,0,,{{\\pos({W // 2},{int(H * y)})}}{pop}{texto}")
    salida = proyecto / "subtitulos.ass"
    salida.write_text(cab + "\n".join(lineas) + "\n", encoding="utf-8")
    return salida


def franja(proyecto: Path | None = None) -> tuple[int, int] | None:
    """(y0, y1) en píxeles de 1080x1920 de la franja que ocupan los subtítulos, o None si el montaje los quita
    (`"subtitulos": false`). Sin proyecto o sin montaje.json, la de siempre: 1190-1498."""
    sub = {"y": 0.70, "tam": 96}
    m = Path(proyecto) / "montaje.json" if proyecto else None
    if m and m.is_file():
        try:
            sub = json.loads(m.read_text(encoding="utf-8")).get("subtitulos", sub)
        except ValueError:
            pass
    if not sub:
        return None
    y, k = float(sub.get("y", 0.70)), float(sub.get("tam", 96)) / 96
    medio = 0.08 * H * k                                      # 154 px a cada lado con 96 px de letra
    return int(round(H * y - medio)), int(round(H * y + medio))


def _motor(pal: list[dict]) -> list[dict]:
    """El formato del motor de impacto (anim-render-3d): [{w, s, e, line}], con `line` = número de frase."""
    out, linea = [], 0
    for p in pal:
        out.append({"w": p["texto"], "s": round(p["ini"], 3), "e": round(p["fin"], 3), "line": linea})
        if re.search(r"[.?!…]$", p["texto"]):
            linea += 1
    return out


def _trozos(w: list[dict], maxw: int = 3, maxc: int = 18) -> list[list[dict]]:
    out, cur = [], []
    for i, x in enumerate(w):
        cur.append(x)
        texto = " ".join(y["w"] for y in cur)
        para = re.search(r"[.,?!;:]$", x["w"])
        colgada = x["w"].lower() in PEQUENAS and i + 1 < len(w) and len(cur) < maxw + 1
        if para or ((len(cur) >= maxw or len(texto) >= maxc) and not colgada):
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def impacto(proyecto: Path, destino: Path) -> None:
    w = _motor(palabras(proyecto))
    grupos = _trozos(w)
    filas = []
    for i, g in enumerate(grupos):
        texto = re.sub(r"[.,;:]+$", "", " ".join(x["w"] for x in g)).replace("'", "\\'")
        fin = f", {g[-1]['e'] + .3:.2f}" if i == len(grupos) - 1 else ""
        filas.append(f"  [{g[0]['s']:.2f}, '{texto}'{fin}],")
    bloque = "export const CAPTIONS = [\n" + "\n".join(filas) + "\n];"
    shots = destino / "src" / "shots.js"
    s = shots.read_text(encoding="utf-8")
    s = re.sub(r"export const CAPTIONS = \[.*?\n\];", lambda _: bloque, s, count=1, flags=re.S)
    s = re.sub(r"export const DURATION = [0-9.]+;", f"export const DURATION = {w[-1]['e'] + .5:.2f};", s, count=1)
    shots.write_text(s, encoding="utf-8")
    (destino / "audio").mkdir(exist_ok=True)
    shutil.copy(proyecto / "voz" / "voz.wav", destino / "audio" / "vo.wav")
    (destino / "audio" / "vo.words.json").write_text(json.dumps(w, ensure_ascii=False), encoding="utf-8")
    print(f"impacto: {len(grupos)} subtítulos y DURATION {w[-1]['e'] + .5:.2f} en {shots}")


def cartoon(proyecto: Path, escena: Path) -> None:
    shutil.copy(proyecto / "voz" / "palabras.json", escena / "palabras.json")
    print(f"cartoon: palabras.json copiado a {escena}")


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if len(a) < 2:
        sys.exit(__doc__)
    modo, proyecto = a[0], Path(a[1]).resolve()
    if modo == "ass":
        y = float(a[a.index("--y") + 1]) if "--y" in a else 0.70
        tam = int(a[a.index("--tam") + 1]) if "--tam" in a else 96
        print("escrito", ass(proyecto, y, tam, "--mayusculas" in a))
    elif modo == "tiempos":
        pal = palabras(proyecto)
        indices = [int(x) for x in a[2].split(",")] if len(a) > 2 else range(len(pal))
        for i in indices:
            w = pal[i]
            print(f"{i:4d}  {w['ini']:7.3f}  {w['fin']:7.3f}  {w['texto']}")
        print(f"fin de la voz {pal[-1]['fin']:.3f} s · el vídeo, hasta {pal[-1]['fin'] + 0.35:.2f} s")
    elif modo == "franja":
        f = franja(proyecto)
        print(f"franja de los subtítulos: y {f[0]}-{f[1]} ({f[0] / H * 100:.0f}-{f[1] / H * 100:.0f} % del alto)" if f
              else "sin subtítulos quemados: no hay franja")
    elif modo in ("impacto", "cartoon") and len(a) >= 3:
        {"impacto": impacto, "cartoon": cartoon}[modo](proyecto, Path(a[2]).resolve())
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
