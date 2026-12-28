"""Qué hay y qué falta en este ordenador para hacer animaciones (sin enseñar ninguna clave).

    python estado.py

Lo que hace falta siempre: ffmpeg, Node 18+, Python 3.10+, el kit instalado (setup). Para la voz, la clave de Cartesia. Para
replicar, yt-dlp (y faster-whisper si quieres la transcripción en local). Para los planos de Blender de Render 3D, Blender.
"""
from __future__ import annotations

import importlib.util
import os
import shutil
import subprocess
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent
sys.path.insert(0, str(KIT))
from claves import clave  # noqa: E402


def version(cmd: list[str]) -> str | None:
    exe = shutil.which(cmd[0])
    if not exe:
        return None
    try:
        r = subprocess.run([exe, *cmd[1:]], capture_output=True, text=True, timeout=20)
        return (r.stdout or r.stderr).strip().splitlines()[0][:70] if (r.stdout or r.stderr).strip() else "sí"
    except Exception:
        return "sí"


def blender() -> str | None:
    if shutil.which("blender"):
        return version(["blender", "--version"])
    for base in (os.environ.get("ProgramFiles", r"C:\Program Files") + r"\Blender Foundation", "/Applications/Blender.app"):
        if Path(base).exists():
            return f"en {base} (no está en el PATH)"
    return None


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    filas = [
        ("ffmpeg", version(["ffmpeg", "-version"]), True),
        ("node", version(["node", "--version"]), True),
        ("python", sys.version.split()[0] if sys.version_info >= (3, 10) else None, True),
        ("kit: three + playwright", "sí" if (KIT / "node_modules" / "three").is_dir() and (KIT / "node_modules" / "playwright").is_dir() else None, True),
        ("kit: gsap", "sí" if (KIT / "vendor" / "gsap.min.js").is_file() else None, True),
        ("numpy (sonido)", "sí" if importlib.util.find_spec("numpy") else None, True),
        ("CARTESIA_API_KEY (voz)", "puesta" if clave("CARTESIA_API_KEY", obligatoria=False) else None, True),
        ("yt-dlp (replicar)", version(["yt-dlp", "--version"]) or ("módulo" if importlib.util.find_spec("yt_dlp") else None), True),
        ("faster-whisper (transcribir en local)", "sí" if importlib.util.find_spec("faster_whisper") else None, False),
        ("blender (Render 3D, opcional)", blender(), False),
    ]
    falta = False
    for nombre, v, necesaria in filas:
        marca = "✓" if v else ("✗" if necesaria else "·")
        falta |= necesaria and not v
        print(f" {marca} {nombre:40} {v or ('FALTA' if necesaria else 'opcional, no está')}")
    if clave("VAST_API_KEY", obligatoria=False):        # nube (opcional): una línea, solo si la persona puso su clave
        try:
            import nube
            print(f" · {'renders en vast.ai (opcional)':40} {nube.linea_estado()}")
        except Exception as e:
            print(f" · {'renders en vast.ai (opcional)':40} no se pudo leer ({e})")
    print()
    try:
        import seguro                                   # el guardián de los renders: modo, máquina y cuelgues
        seguro.informe()
    except Exception as e:
        print(f"guardián de renders: no se pudo leer ({e})")
    if falta:
        setup = "setup.ps1" if os.name == "nt" else "setup.sh"
        print(f"\nFalta algo: vuelve a lanzar el bloque «Preparar» de la skill de estilo, o el setup del kit ({KIT / setup})."
              f"\nSi falta la clave de Cartesia, la pega la persona en una ventana aparte, nunca en el chat:"
              f"\n    python \"{KIT / 'claves.py'}\" pedir CARTESIA_API_KEY")


if __name__ == "__main__":
    main()
