"""La etiqueta de un vídeo terminado: qué es, cuál es y, si es una comparativa, qué palabra se comenta.

    contenido_<id>.mp4                  un vídeo de contenido (skills anim-*)
    comparativa_<id>_<PALABRA>.mp4      una comparativa (anim-comparativa); PALABRA es la que se comenta al final

- <id>: minúsculas, cifras y guiones, de 2 a 48 caracteres (`kilo-patron-paris`). Nunca guion bajo: separa las partes.
  En una comparativa, <id> es el del vídeo de contenido del que sale, así se ven juntos.
- <PALABRA>: MAYÚSCULAS y cifras, de 2 a 24, sin tildes, eñes ni espacios (`PLATINO`, `CHIP`).
- Al lado va el texto para publicar, con el mismo nombre y `.txt`: la primera línea es el título; después, una línea en
  blanco y la descripción con sus hashtags.
- La etiqueta va también dentro del MP4 (metadato `comment`), así se reconoce aunque alguien cambie el nombre del fichero.

La misma copia de este fichero va en el kit de las skills anim-*, en anim-comparativa y en publicar-zernio: si cambia,
cambia en las tres.

    python etiqueta.py leer <vídeo>...          el JSON de cada vídeo ({"tipo", "id", "palabra", "etiqueta", "texto"})
    python etiqueta.py nombre contenido <id>    la etiqueta (o: nombre comparativa <id> <PALABRA>)
    python etiqueta.py id "<texto libre>"       un id válido sacado de un texto («El kilo patrón» → el-kilo-patron)
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

ID = r"[a-z0-9]+(?:-[a-z0-9]+)*"
PALABRA = r"[A-Z0-9]{2,24}"
_CONTENIDO = re.compile(rf"^contenido_({ID})$")
_COMPARATIVA = re.compile(rf"^comparativa_({ID})_([A-Za-z0-9]{{2,24}})$")     # la palabra se acepta en minúsculas
_COPIA = re.compile(r"(?: ?\(\d+\)| - copia| - copy| copia)$", re.I)       # «(1)» de una descarga repetida


def es_id(texto: str) -> bool:
    return bool(re.fullmatch(ID, texto or "")) and 2 <= len(texto) <= 48


def es_palabra(texto: str) -> bool:
    return bool(re.fullmatch(PALABRA, texto or ""))


def a_id(texto: str) -> str:
    """Un id válido a partir de cualquier texto: sin tildes, en minúsculas, con guiones."""
    plano = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode().lower()
    plano = re.sub(r"[^a-z0-9]+", "-", plano).strip("-")
    plano = plano[:48].rstrip("-")
    return plano if len(plano) >= 2 else ""


def a_palabra(texto: str) -> str:
    """PALABRA en mayúsculas y sin tildes («platino» → PLATINO, «Ñu» → NU)."""
    plano = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode().upper()
    return re.sub(r"[^A-Z0-9]", "", plano)[:24]


def nombre(tipo: str, id_: str, palabra: str | None = None) -> str:
    if not es_id(id_):
        raise ValueError(f"id no válido: {id_!r} (minúsculas, cifras y guiones, de 2 a 48; prueba con {a_id(id_)!r})")
    if tipo == "contenido":
        return f"contenido_{id_}"
    if tipo == "comparativa":
        if not es_palabra(palabra or ""):
            raise ValueError(f"palabra no válida: {palabra!r} (MAYÚSCULAS y cifras, sin tildes ni eñes; prueba con "
                             f"{a_palabra(palabra or '')!r})")
        return f"comparativa_{id_}_{palabra}"
    raise ValueError(f"tipo no válido: {tipo!r} (contenido o comparativa)")


def leer_nombre(texto: str) -> dict | None:
    """La etiqueta de un nombre de fichero o de un texto, o None si no la lleva."""
    base = _COPIA.sub("", Path(texto).stem if "." in Path(texto).name else texto).strip()
    m = _CONTENIDO.match(base)
    if m:
        return {"tipo": "contenido", "id": m.group(1), "palabra": None, "etiqueta": base}
    m = _COMPARATIVA.match(base)
    if m:
        palabra = m.group(2).upper()
        return {"tipo": "comparativa", "id": m.group(1), "palabra": palabra, "etiqueta": f"comparativa_{m.group(1)}_{palabra}"}
    return None


def leer_metadato(video: Path) -> dict | None:
    """La etiqueta escrita dentro del MP4 (metadato comment o title), si hay ffprobe."""
    ffprobe = shutil.which("ffprobe")
    if not ffprobe or not video.is_file():
        return None
    try:
        r = subprocess.run([ffprobe, "-v", "error", "-show_entries", "format_tags=comment,title", "-of", "json", str(video)],
                           capture_output=True, text=True, timeout=30, stdin=subprocess.DEVNULL)
        tags = (json.loads(r.stdout or "{}").get("format") or {}).get("tags") or {}
    except (OSError, ValueError, subprocess.SubprocessError):
        return None
    for valor in (tags.get("comment"), tags.get("title")):
        if valor:
            hallada = leer_nombre(valor.strip())
            if hallada:
                return hallada
    return None


def leer(video: str | Path) -> dict:
    ruta = Path(video)
    por_nombre = leer_nombre(ruta.name)
    hallada = por_nombre or leer_metadato(ruta)
    datos: dict[str, str | None] = dict(hallada) if hallada else {"tipo": None, "id": None, "palabra": None, "etiqueta": None}
    datos["fichero"] = str(ruta)
    texto = ruta.with_suffix(".txt")
    if not texto.is_file() and hallada:
        texto = ruta.with_name(f"{hallada['etiqueta']}.txt")          # «contenido_x (1).mp4» junto a «contenido_x.txt»
    datos["texto"] = str(texto) if texto.is_file() else None
    if hallada and not por_nombre:
        datos["aviso"] = "la etiqueta sale del metadato del vídeo, no del nombre del fichero"
    return datos


def main() -> None:
    args = sys.argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(__doc__)
        return
    orden, resto = args[0], args[1:]
    if orden == "leer" and resto:
        print(json.dumps([leer(v) for v in resto], ensure_ascii=False, indent=1))
    elif orden == "nombre" and len(resto) in (2, 3):
        try:
            print(nombre(*resto))
        except ValueError as e:
            sys.exit(str(e))
    elif orden == "id" and resto:
        print(a_id(" ".join(resto)))
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):          # en Windows la consola no es UTF-8: «→» la tiraría
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    main()
