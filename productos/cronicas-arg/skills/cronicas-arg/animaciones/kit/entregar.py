"""Entrega un short terminado con su etiqueta, listo para programarlo con publicar-zernio.

    python entregar.py <proyecto> [--id <id>] [--video <mp4>]

Copia el máster (`<proyecto>/renders/<nombre>.mp4`, o el de `--video`) a `<proyecto>/entrega/contenido_<id>.mp4` con la
etiqueta también dentro del MP4 (metadato `comment`, sin volver a codificar: `-c copy`), y el texto para publicar
(`<proyecto>/publicar.txt`) a `contenido_<id>.txt`. El id, por defecto, es el nombre de la carpeta del proyecto.

`publicar.txt` lo escribe Claude antes de entregar: la primera línea es el título; después, una línea en blanco y la
descripción, que acaba con 3-6 hashtags. Sin cuentas ni canales ajenos, sin «sígueme» y sin cifras que el vídeo no diga.
"""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent
sys.path.insert(0, str(KIT))
import etiqueta  # noqa: E402


def _arg(nombre: str) -> str | None:
    return sys.argv[sys.argv.index(nombre) + 1] if nombre in sys.argv and sys.argv.index(nombre) + 1 < len(sys.argv) else None


def copiar_con_etiqueta(origen: Path, destino: Path, marca: str) -> bool:
    """Copia el vídeo con la etiqueta en sus metadatos, sin recodificar. Sin ffmpeg, copia tal cual (False)."""
    destino.parent.mkdir(parents=True, exist_ok=True)
    temporal = destino.with_name(destino.stem + ".parcial.mp4")
    if shutil.which("ffmpeg"):
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(origen), "-map", "0", "-c", "copy",
                            "-metadata", f"comment={marca}", "-metadata", f"title={marca}",
                            "-movflags", "+faststart", str(temporal)],
                           capture_output=True, text=True, stdin=subprocess.DEVNULL)
        if r.returncode == 0 and temporal.is_file():
            temporal.replace(destino)
            return True
        temporal.unlink(missing_ok=True)
    shutil.copy2(origen, destino)
    return False


def archivos_finales(*rutas: Path) -> None:
    """Lo último que se dice al terminar: los archivos que salen, con su ruta completa."""
    print("\nArchivos finales (díselos a la persona con esta ruta, uno por línea):")
    for r in rutas:
        if r and Path(r).exists():
            print(f"  {Path(r).resolve()}")


def leer_texto(ruta: Path) -> str:
    texto = ruta.read_text(encoding="utf-8").strip() if ruta.is_file() else ""
    lineas = texto.splitlines()
    if not lineas or not lineas[0].strip() or len(lineas) < 3:
        sys.exit(f"falta {ruta}: escribe ahí el título (primera línea), una línea en blanco y la descripción con sus hashtags")
    return texto + "\n"


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
        sys.exit(__doc__)
    proyecto = Path(sys.argv[1]).resolve()
    otro = _arg("--video")
    video = Path(otro).resolve() if otro else proyecto / "renders" / f"{proyecto.name}.mp4"
    if not video.is_file():
        sys.exit(f"no está el máster {video}: termina el paso 7 (corto.py o mezcla.py) antes de entregar")
    id_ = _arg("--id") or etiqueta.a_id(proyecto.name)
    try:
        marca = etiqueta.nombre("contenido", id_)
    except ValueError as e:
        sys.exit(str(e))
    texto = leer_texto(proyecto / "publicar.txt")
    entrega = proyecto / "entrega"
    for viejo in entrega.glob("contenido_*.*"):                # una sola etiqueta por proyecto
        if viejo.stem != marca:
            viejo.unlink()
    destino = entrega / f"{marca}.mp4"
    con_metadato = copiar_con_etiqueta(video, destino, marca)
    (entrega / f"{marca}.txt").write_text(texto, encoding="utf-8")
    print(json.dumps({"etiqueta": marca, "video": str(destino), "texto": str(entrega / f"{marca}.txt"),
                      "metadato": con_metadato}, ensure_ascii=False, indent=1))
    if not con_metadato:
        print("  ⚠ sin ffmpeg: la etiqueta va solo en el nombre del fichero")
    archivos_finales(destino, entrega / f"{marca}.txt", video)


if __name__ == "__main__":
    main()
