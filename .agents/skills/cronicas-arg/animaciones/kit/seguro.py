#!/usr/bin/env python3
"""El guardián de los renders: que hacer un short no pueda tumbar el ordenador, sea cual sea.

Un render 3D o de navegador pone la tarjeta gráfica al cien por cien durante minutos. En un PC con un driver flojo eso
acaba en un pantallazo azul (en Windows, casi siempre 0x133 DPC_WATCHDOG_VIOLATION o 0x116). Este módulo lo evita así:

- **Un render cada vez.** Un cerrojo en `~/.animaciones-ia/render.lock`: si ya hay uno, el siguiente espera su turno.
- **Se acuerda de los cuelgues.** Si el último render no soltó el cerrojo y el ordenador se ha reiniciado desde entonces,
  fue un cuelgue: lo apunta y pasa solo a modo seguro.
- **Prioridad baja** para el render y todo lo que lance (el ordenador sigue respondiendo).
- **Hilos, trabajadores y tarjeta gráfica según el modo y la máquina**, y pausas para que la gráfica respire.
- **Límite de tiempo**: un render que se queda colgado se mata entero (con sus Chrome), en vez de quedarse comiendo memoria.

Los modos:
    prudente  (el de siempre) un render cada vez, la mitad de los hilos, de 1 a 3 trabajadores, gráfica con pausas
    seguro    un trabajador, un cuarto de los hilos, sin tarjeta gráfica (Chrome en software, Blender en CPU), más pausas.
              Más lento, pero no depende del driver de la gráfica. Se activa solo tras un cuelgue.
    rapido    todo lo que dé la máquina, sin pausas. Solo en un PC que no se ha colgado nunca.

Órdenes:
    python seguro.py                          el modo, la máquina, lo que usará cada render y los últimos cuelgues
    python seguro.py modo prudente|seguro|rapido
    python seguro.py liberar                  quita el cerrojo de un render que ya no existe
    python seguro.py correr [--hf] [--nombre X] [--limite S] -- <orden ...>
                                              lanza una orden con turno, prioridad baja, límite de tiempo y las variables
                                              ANIM_* (con --hf, además, los trabajadores y la gráfica de HyperFrames)

Desde Python (solo biblioteca estándar: también vale dentro de Blender):
    import seguro
    with seguro.turno('render 03-burla'):
        seguro.correr([...], limite=900)
    seguro.perfil()  ->  {'modo', 'hilos', 'trabajadores', 'gpu', 'respiro_cada', 'respiro_s', ...}

Variables que respeta (y que exporta a lo que lanza): ANIM_MODO, ANIM_HILOS, ANIM_TRABAJADORES, ANIM_GPU (0/1),
ANIM_RESPIRO ("cada,segundos"). ANIM_TURNO la pone el propio cerrojo para que lo que lance no espere a su padre.
"""
from __future__ import annotations

import contextlib
import ctypes
import datetime as _dt
import json
import os
import shutil
import signal
import subprocess
import sys
import time
from pathlib import Path

DIR = Path.home() / ".animaciones-ia"
CERROJO = DIR / "render.lock"
ESTADO = DIR / "seguro.json"
MODOS = ("prudente", "seguro", "rapido")
ES_WIN = os.name == "nt"

_dentro = 0                 # cuántos turnos anidados tiene este proceso
for _s in (sys.stdout, sys.stderr):                   # tildes bien en la consola de Windows
    try:
        _s.reconfigure(encoding="utf-8", errors="replace")     # type: ignore[union-attr]
    except Exception:
        pass
_prioridad_bajada = False


# ---------------------------------------------------------------- la máquina

def _arranque() -> float | None:
    """Cuándo arrancó el ordenador (segundos epoch), para saber si se ha reiniciado."""
    try:
        if ES_WIN:
            k = ctypes.windll.kernel32
            k.GetTickCount64.restype = ctypes.c_ulonglong
            return time.time() - k.GetTickCount64() / 1000
        if Path("/proc/uptime").exists():
            return time.time() - float(Path("/proc/uptime").read_text().split()[0])
        r = subprocess.run(["sysctl", "-n", "kern.boottime"], capture_output=True, text=True, timeout=5)
        return float(r.stdout.split("sec =")[1].split(",")[0])
    except Exception:
        return None


def memoria_gb() -> tuple[float, float]:
    """(total, disponible) en GB; si no se sabe, una estimación prudente."""
    try:
        if ES_WIN:
            class MEM(ctypes.Structure):
                _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                            ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                            ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                            ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
                            ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]
            m = MEM()
            m.dwLength = ctypes.sizeof(MEM)
            ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
            return m.ullTotalPhys / 2**30, m.ullAvailPhys / 2**30
        if Path("/proc/meminfo").exists():
            d = {l.split(":")[0]: int(l.split()[1]) for l in Path("/proc/meminfo").read_text().splitlines() if ":" in l}
            return d["MemTotal"] / 2**20, d.get("MemAvailable", d["MemTotal"] // 2) / 2**20
        r = subprocess.run(["sysctl", "-n", "hw.memsize"], capture_output=True, text=True, timeout=5)
        total = int(r.stdout.strip()) / 2**30
        return total, total / 2
    except Exception:
        return 8.0, 4.0


def _vivo(pid: int) -> bool:
    if pid <= 0:
        return False
    if ES_WIN:
        k = ctypes.windll.kernel32
        h = k.OpenProcess(0x1000, False, pid)          # PROCESS_QUERY_LIMITED_INFORMATION
        if not h:
            return False
        codigo = ctypes.c_ulong()
        ok = k.GetExitCodeProcess(h, ctypes.byref(codigo))
        k.CloseHandle(h)
        return bool(ok) and codigo.value == 259         # STILL_ACTIVE
    try:
        os.kill(pid, 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


# ---------------------------------------------------------------- el modo y el perfil

def _leer_estado() -> dict:
    try:
        return json.loads(ESTADO.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _guardar_estado(e: dict) -> None:
    DIR.mkdir(parents=True, exist_ok=True)
    tmp = ESTADO.with_suffix(".tmp")
    tmp.write_text(json.dumps(e, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, ESTADO)


def modo_actual() -> str:
    m = (os.environ.get("ANIM_MODO") or _leer_estado().get("modo") or "prudente").strip().lower()
    return m if m in MODOS else "prudente"


def poner_modo(modo: str, por: str = "a mano") -> None:
    if modo not in MODOS:
        sys.exit(f"modo desconocido: {modo} (son {', '.join(MODOS)})")
    e = _leer_estado()
    e.update(modo=modo, por=por, desde=_dt.datetime.now().isoformat(timespec="seconds"))
    _guardar_estado(e)


def perfil() -> dict:
    """Lo que puede usar un render ahora mismo. Las variables ANIM_* mandan sobre el modo."""
    modo = modo_actual()
    nucleos = os.cpu_count() or 4
    total, libre = memoria_gb()
    if modo == "rapido":
        hilos, trab, gpu, cada, pausa = nucleos, 0, True, 0, 0.0          # 0 trabajadores = 'auto'
    elif modo == "seguro":
        hilos, trab, gpu, cada, pausa = max(1, nucleos // 4), 1, False, 5, 3.0
    else:
        hilos = max(2, nucleos // 2)
        trab = max(1, min(3, nucleos // 8, int(libre // 2)))
        gpu, cada, pausa = True, 20, 2.0
    if total <= 8.5:                                                       # PCs de 8 GB: un Chrome cada vez
        trab = 1
    env = os.environ
    if env.get("ANIM_HILOS", "").isdigit():
        hilos = max(1, int(env["ANIM_HILOS"]))
    if env.get("ANIM_TRABAJADORES", "").isdigit():
        trab = int(env["ANIM_TRABAJADORES"])
    if env.get("ANIM_GPU") in ("0", "1"):
        gpu = env["ANIM_GPU"] == "1"
    if "," in env.get("ANIM_RESPIRO", ""):
        a, b = env["ANIM_RESPIRO"].split(",", 1)
        cada, pausa = int(float(a)), float(b)
    return {"modo": modo, "nucleos": nucleos, "ram_total_gb": round(total, 1), "ram_libre_gb": round(libre, 1),
            "hilos": hilos, "trabajadores": trab, "gpu": gpu, "respiro_cada": cada, "respiro_s": pausa}


def variables(p: dict | None = None) -> dict:
    """Las variables ANIM_* que heredan los procesos que se lanzan (Node, Blender, ffmpeg...)."""
    p = p or perfil()
    return {"ANIM_MODO": p["modo"], "ANIM_HILOS": str(p["hilos"]), "ANIM_TRABAJADORES": str(p["trabajadores"]),
            "ANIM_GPU": "1" if p["gpu"] else "0", "ANIM_RESPIRO": f'{p["respiro_cada"]},{p["respiro_s"]:g}'}


def argumentos_hyperframes(orden: str, args: list[str], p: dict | None = None) -> list[str]:
    """Los trabajadores, la gráfica y (en snapshot) sin descripción por IA para `hyperframes render|snapshot`, si la orden no los trae ya."""
    p = p or perfil()
    extra = []
    tiene = lambda pre: any(a == pre or a.startswith(pre + "=") for a in args)
    if orden == "render" and p["trabajadores"] and not tiene("--workers") and not tiene("-w"):
        extra += ["--workers", str(p["trabajadores"])]
    if not p["gpu"] and not tiene("--browser-gpu") and not tiene("--no-browser-gpu"):
        extra += ["--no-browser-gpu"]
    if orden == "snapshot" and not tiene("--describe"):
        extra += ["--describe=false"]           # si hay GEMINI_API_KEY, snapshot mandaría las fotos a Gemini: nunca sin pedirlo
    return extra


def respirar(i: int, p: dict | None = None) -> None:
    """Pausa cada `respiro_cada` fotogramas (o planos) para que la gráfica baje de temperatura y de carga."""
    p = p or perfil()
    if p["respiro_cada"] and i and i % p["respiro_cada"] == 0:
        time.sleep(p["respiro_s"])


# ---------------------------------------------------------------- prioridad y procesos

def bajar_prioridad() -> None:
    """Este proceso y todo lo que lance, por debajo de lo normal (salvo en modo rápido)."""
    global _prioridad_bajada
    if _prioridad_bajada or modo_actual() == "rapido":
        return
    _prioridad_bajada = True
    try:
        if ES_WIN:
            k = ctypes.windll.kernel32
            k.SetPriorityClass(k.GetCurrentProcess(), 0x4000)      # BELOW_NORMAL_PRIORITY_CLASS (lo heredan los hijos)
        else:
            os.nice(10)                                       # type: ignore[attr-defined]
    except Exception:
        pass


def _matar_arbol(proc: subprocess.Popen) -> None:
    try:
        if ES_WIN:
            subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], capture_output=True, timeout=30)
        else:
            os.killpg(proc.pid, signal.SIGKILL)                # type: ignore[attr-defined]
    except Exception:
        proc.kill()


def correr(cmd: list, limite: float | None = None, capturar: bool = False, **kw) -> subprocess.CompletedProcess:
    """Como subprocess.run, con prioridad baja, las variables ANIM_* y, si pasa de `limite` segundos, mata el árbol."""
    bajar_prioridad()
    cmd = [str(c) for c in cmd]
    if ES_WIN and not Path(cmd[0]).suffix:
        cmd[0] = shutil.which(cmd[0]) or cmd[0]                 # npx -> npx.cmd
    env = {**os.environ, **variables(), **kw.pop("env", {})}
    kw.setdefault("stdin", subprocess.DEVNULL)       # ni lo que lanza ni sus ffmpeg se comen la entrada de un bucle (K16)
    if capturar:
        kw.setdefault("stdout", subprocess.PIPE)
        kw.setdefault("stderr", subprocess.PIPE)
        kw.setdefault("text", True)
        kw.setdefault("errors", "replace")
    if not ES_WIN:
        kw.setdefault("start_new_session", True)
    proc = subprocess.Popen(cmd, env=env, **kw)
    try:
        out, err = proc.communicate(timeout=limite)
    except subprocess.TimeoutExpired:
        _matar_arbol(proc)
        out, err = proc.communicate()
        print(f"[seguro] {Path(cmd[0]).name} pasó de {limite:.0f} s y lo he parado (con todo lo que había lanzado)",
              file=sys.stderr, flush=True)
        return subprocess.CompletedProcess(cmd, 124, out, err)
    except KeyboardInterrupt:
        _matar_arbol(proc)
        raise
    return subprocess.CompletedProcess(cmd, proc.returncode, out, err)


# ---------------------------------------------------------------- el cerrojo

def _leer_cerrojo() -> dict | None:
    try:
        return json.loads(CERROJO.read_text(encoding="utf-8"))
    except Exception:
        return None


def _apuntar_cuelgue(info: dict) -> None:
    ahora = _arranque()
    reinicio = bool(info.get("arranque") and ahora and abs(ahora - info["arranque"]) > 120)
    e = _leer_estado()
    e.setdefault("cuelgues", []).append({
        "fecha": info.get("inicio"), "orden": info.get("orden"), "proyecto": info.get("proyecto"),
        "modo": info.get("modo"), "reinicio": reinicio})
    e["cuelgues"] = e["cuelgues"][-20:]
    _guardar_estado(e)
    if reinicio:
        print(f"\n[seguro] OJO: el último render ({info.get('orden')}, empezado {info.get('inicio')}) no terminó: el "
              f"ordenador se reinició mientras renderizaba. Eso es un cuelgue del sistema (casi siempre el driver de la "
              f"tarjeta gráfica bajo carga).", file=sys.stderr)
        if modo_actual() != "seguro" and not os.environ.get("ANIM_MODO"):
            poner_modo("seguro", por=f"cuelgue durante «{info.get('orden')}»")
            print("[seguro] Paso a modo seguro: un trabajador, sin tarjeta gráfica, con pausas. Más lento, pero no "
                  "depende del driver. Lo que ya estaba hecho no se repite. Para volver al modo normal, cuando el driver "
                  "esté al día:  python seguro.py modo prudente\n", file=sys.stderr, flush=True)
    else:
        print(f"[seguro] el render anterior ({info.get('orden')}) se cerró sin terminar; sigo.", file=sys.stderr)


@contextlib.contextmanager
def turno(nombre: str, proyecto: str | Path | None = None, espera_max: float | None = None):
    """Un render cada vez en todo el ordenador. Anidable, y lo que lance dentro no espera a su padre."""
    global _dentro
    bajar_prioridad()
    padre = os.environ.get("ANIM_TURNO", "")
    info = _leer_cerrojo()
    if _dentro or (padre and info and str(info.get("pid")) == padre and _vivo(int(padre))):
        _dentro += 1
        try:
            yield
        finally:
            _dentro -= 1
        return
    DIR.mkdir(parents=True, exist_ok=True)
    t0, avisado, ilegible = time.time(), False, 0
    while True:
        try:
            fd = os.open(CERROJO, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        except FileExistsError:
            info = _leer_cerrojo()
            if info is None:                                    # a medio escribir o roto
                ilegible += 1
                if ilegible > 6:
                    CERROJO.unlink(missing_ok=True)
                time.sleep(0.5)
                continue
            if _vivo(int(info.get("pid", 0))):
                if not avisado:
                    print(f"[seguro] esperando turno: ya hay un render en marcha ({info.get('orden')}, pid "
                          f"{info.get('pid')}). Un render cada vez.", file=sys.stderr, flush=True)
                    avisado = True
                if espera_max is not None and time.time() - t0 > espera_max:
                    raise TimeoutError(f"sigue ocupado por {info.get('orden')}")
                time.sleep(3)
                continue
            _apuntar_cuelgue(info)
            CERROJO.unlink(missing_ok=True)
            continue
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump({"pid": os.getpid(), "orden": nombre, "proyecto": str(proyecto or Path.cwd()),
                       "modo": modo_actual(), "inicio": _dt.datetime.now().isoformat(timespec="seconds"),
                       "arranque": _arranque()}, f, ensure_ascii=False)
        break
    _dentro += 1
    previo = os.environ.get("ANIM_TURNO")
    os.environ["ANIM_TURNO"] = str(os.getpid())
    try:
        yield
    finally:
        _dentro -= 1
        if previo is None:
            os.environ.pop("ANIM_TURNO", None)
        else:
            os.environ["ANIM_TURNO"] = previo
        info = _leer_cerrojo()
        if info and info.get("pid") == os.getpid():
            CERROJO.unlink(missing_ok=True)


# ---------------------------------------------------------------- informe y línea de órdenes

def cuelgues_windows(dias: int = 30) -> list[str]:
    """Pantallazos azules recientes según el registro de Windows (solo lectura)."""
    if not ES_WIN:
        return []
    try:
        r = subprocess.run(["wevtutil", "qe", "System", "/q:*[System[(EventID=1001) and Provider"
                            "[@Name='Microsoft-Windows-WER-SystemErrorReporting']]]", "/c:10", "/rd:true", "/f:text"],
                           capture_output=True, text=True, errors="replace", timeout=20)
    except Exception:
        return []
    salida, fecha = [], None
    limite = _dt.datetime.now() - _dt.timedelta(days=dias)
    for linea in r.stdout.splitlines():
        l = linea.strip()
        if l.startswith("Date:"):
            try:
                fecha = _dt.datetime.fromisoformat(l.split("Date:", 1)[1].strip()[:19])
            except ValueError:
                fecha = None
        elif "0x" in l and fecha and fecha >= limite and ("bugcheck" in l.lower() or "comprobación" in l.lower()):
            codigo = l[l.index("0x"):].split()[0].rstrip(",(")
            salida.append(f"{fecha:%d-%m-%Y %H:%M}  {codigo}")
    return salida


def informe() -> None:
    p = perfil()
    e = _leer_estado()
    print(f"modo: {p['modo']}" + (f"  (desde {e.get('desde')}, {e.get('por')})" if e.get("modo") == p["modo"] and
                                   e.get("por") else "") + ("  [por ANIM_MODO]" if os.environ.get("ANIM_MODO") else ""))
    print(f"máquina: {p['nucleos']} hilos de CPU, {p['ram_total_gb']} GB de RAM ({p['ram_libre_gb']} libres)")
    print(f"cada render: {p['hilos']} hilos, {p['trabajadores'] or 'auto'} trabajador(es) de Chrome, "
          f"tarjeta gráfica {'sí' if p['gpu'] else 'no (software)'}, "
          + (f"pausa de {p['respiro_s']:g} s cada {p['respiro_cada']} fotogramas" if p["respiro_cada"] else "sin pausas"))
    info = _leer_cerrojo()
    if info:
        estado = "en marcha" if _vivo(int(info.get("pid", 0))) else "colgado (se limpiará al lanzar el siguiente)"
        print(f"render {estado}: {info.get('orden')} (pid {info.get('pid')}, desde {info.get('inicio')})")
    for c in e.get("cuelgues", [])[-5:]:
        print(f"render que no terminó: {c.get('fecha')}  {c.get('orden')}  " +
              ("(el ordenador se reinició: cuelgue)" if c.get("reinicio") else "(se cerró o se paró; el ordenador siguió)"))
    azules = cuelgues_windows()
    if azules:
        print(f"Windows: {len(azules)} pantallazo(s) azul(es) en 30 días: " + "; ".join(azules[:4]))
        print("  -> actualiza el driver de la tarjeta gráfica y el del chipset; mientras, usa el modo seguro.")


def main(a: list[str]) -> None:
    if not a:
        informe()
    elif a[0] in ("-h", "--help"):
        print(__doc__)
    elif a[0] == "modo" and len(a) == 2:
        poner_modo(a[1])
        informe()
    elif a[0] == "liberar":
        info = _leer_cerrojo()
        if info and _vivo(int(info.get("pid", 0))):
            sys.exit(f"el render {info.get('orden')} (pid {info.get('pid')}) sigue vivo: páralo antes")
        CERROJO.unlink(missing_ok=True)
        print("cerrojo libre")
    elif a[0] == "correr" and "--" in a:
        opciones, cmd = a[1:a.index("--")], a[a.index("--") + 1:]
        nombre = opciones[opciones.index("--nombre") + 1] if "--nombre" in opciones else Path(cmd[0]).name
        limite = float(opciones[opciones.index("--limite") + 1]) if "--limite" in opciones else None
        if "--hf" in opciones:
            for orden in ("render", "snapshot"):
                if orden in cmd:
                    i = cmd.index(orden)
                    cmd = cmd[:i + 1] + argumentos_hyperframes(orden, cmd) + cmd[i + 1:]
                    break
        with turno(nombre):
            r = correr(cmd, limite=limite)
        sys.exit(r.returncode)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
