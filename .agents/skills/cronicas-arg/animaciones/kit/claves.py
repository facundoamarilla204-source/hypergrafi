"""Las claves del kit (Cartesia y, si las usas, Groq u OpenAI para transcribir): de dónde salen, sin enseñarlas nunca.

    python claves.py                         qué claves hay (sin su valor)
    python claves.py guardar CARTESIA_API_KEY   la pide por teclado, oculta, y la guarda en ~/.animaciones-ia/claves.env
    python claves.py pedir CARTESIA_API_KEY     abre una ventana aparte con `guardar` y espera (hasta 5 min) a que esté

Por este orden: la variable de entorno; `.env` en la carpeta del proyecto (o la de trabajo); y `~/.animaciones-ia/claves.env`.
Una clave nunca se escribe en el chat, en un guion, en un log ni en git: la escribe la persona en su terminal.
"""
from __future__ import annotations

import getpass
import os
import re
import shlex
import shutil
import subprocess
import sys
import time
from pathlib import Path

CASA = Path.home() / ".animaciones-ia"
GLOBAL = CASA / "claves.env"
CONOCIDAS = ("CARTESIA_API_KEY", "GROQ_API_KEY", "OPENAI_API_KEY", "VAST_API_KEY")
OPCIONALES = {"VAST_API_KEY": "cloud.vast.ai -> Keys -> API Keys"}   # nube (opcional): renders en una máquina alquilada


class FaltaClave(RuntimeError):
    pass


def _ficheros(proyecto: Path | None = None) -> list[Path]:
    fs = []
    if proyecto:
        fs.append(Path(proyecto) / ".env")
    fs += [Path.cwd() / ".env", GLOBAL]
    return fs


def _de_fichero(nombre: str, proyecto: Path | None) -> str | None:
    for f in _ficheros(proyecto):
        if not f.is_file():
            continue
        for linea in f.read_text(encoding="utf-8-sig").splitlines():
            m = re.match(r"^\s*(?:export\s+)?([A-Z_0-9]+)\s*=\s*(.*)$", linea)
            if m and m.group(1) == nombre and m.group(2).strip():
                return m.group(2).strip().strip("\"'")
    return None


def clave(nombre: str, obligatoria: bool = True, proyecto: Path | None = None) -> str | None:
    v = (os.environ.get(nombre) or "").strip() or _de_fichero(nombre, proyecto)
    if not v and obligatoria:
        raise FaltaClave(
            f"falta {nombre}. Guárdala tú en tu terminal (no la pegues en el chat):\n"
            f"    python \"{Path(__file__).resolve()}\" guardar {nombre}")
    return v or None


def guardar(nombre: str) -> None:
    valor = getpass.getpass(f"Pega tu {nombre} (no se verá) y pulsa Intro: ").strip()
    if not valor:
        sys.exit("no se ha guardado nada")
    CASA.mkdir(parents=True, exist_ok=True)
    lineas = []
    if GLOBAL.is_file():
        lineas = [l for l in GLOBAL.read_text(encoding="utf-8").splitlines() if not l.startswith(f"{nombre}=")]
    lineas.append(f"{nombre}={valor}")
    GLOBAL.write_text("\n".join(lineas) + "\n", encoding="utf-8")
    try:
        os.chmod(GLOBAL, 0o600)
    except OSError:
        pass
    print(f"{nombre} guardada en {GLOBAL}")


def pedir(nombre: str, espera: int = 300) -> None:
    """Abre una ventana aparte donde la persona pega la clave (así no pasa por el chat) y espera a que esté guardada."""
    if _de_fichero(nombre, None):
        print(f"{nombre}: ya está guardada")
        return
    orden = [sys.executable, str(Path(__file__).resolve()), "guardar", nombre, "--ventana"]
    if os.name == "nt":
        subprocess.Popen(orden, creationflags=subprocess.CREATE_NEW_CONSOLE)
    elif sys.platform == "darwin":
        linea = " ".join(shlex.quote(p) for p in orden).replace("\\", "\\\\").replace('"', '\\"')
        subprocess.run(["osascript", "-e", f'tell application "Terminal" to do script "{linea}"',
                        "-e", 'tell application "Terminal" to activate'], check=False)
    else:
        for t in (["x-terminal-emulator", "-e"], ["gnome-terminal", "--"], ["konsole", "-e"], ["xterm", "-e"]):
            if shutil.which(t[0]):
                subprocess.Popen(t + orden)
                break
        else:
            print("no encuentro cómo abrir una terminal: que la persona abra una y lance\n  " + " ".join(orden[:-1]))
            return
    print(f"se ha abierto una ventana para pegar {nombre} (no se ve al escribir). Esperando a que la guarde...")
    for _ in range(espera):
        time.sleep(1)
        if _de_fichero(nombre, None):
            print(f"{nombre}: guardada")
            return
    print(f"{nombre}: todavía no está. Cuando la pegue en esa ventana, vuelve a lanzar esto.")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) >= 3 and sys.argv[1] == "guardar":
        ventana = "--ventana" in sys.argv
        if ventana:
            print("Animaciones con IA: tu clave se guarda solo en este ordenador y no sale de aquí.")
            print(f"Sácala en {OPCIONALES.get(sys.argv[2], 'play.cartesia.ai -> API Keys')}.\n")   # nube (opcional)
        try:
            guardar(sys.argv[2])
        finally:
            if ventana:
                input("\nListo. Pulsa Intro para cerrar esta ventana.")
    elif len(sys.argv) >= 3 and sys.argv[1] == "pedir":
        pedir(sys.argv[2])
    else:
        for n in CONOCIDAS:
            print(f"{n:18} {'puesta' if clave(n, obligatoria=False) else 'no está (opcional)' if n in OPCIONALES else 'falta'}")  # nube (opcional)
