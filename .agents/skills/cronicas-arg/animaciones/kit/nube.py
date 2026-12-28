#!/usr/bin/env python3
"""Renders fuera de tu ordenador (opcional): una máquina con tarjeta gráfica alquilada por segundos en vast.ai, con la
cuenta y el saldo de la persona. Solo si ella lo pide (ANIM_RENDER=nube) y ha puesto su clave
(claves.py pedir VAST_API_KEY). Si no hay clave, saldo u ofertas, o se llega al tope del día, lo dice en una línea y el
render sigue en este ordenador, con el guardián (seguro.py).

    python nube.py estado                     lo encendido, el saldo, lo gastado hoy y el tope
    python nube.py limpiar [--todas]          apaga y borra las máquinas de este equipo que no estén trabajando (al acabar
                                              la sesión; --todas: también esas)
    python nube.py gasto [--dias 7] [--real]  lo gastado por día y por vídeo (estimado); --real: las facturas de vast.ai
    python nube.py tope [<dólares>]           el tope de gasto del día (3 $ si la persona no dice otro)
    python nube.py ofertas                    las máquinas que se alquilarían ahora (no alquila nada)
    python nube.py lote <trabajos.json> [--nombre X] [--par N]
        Carpetas de HyperFrames ya preparadas, todas en una orden: [{"work": "<carpeta con index.html>", "out": "<vídeo.mp4>",
        "fps": 30, "calidad": "high"}, ...]. Es el contrato de ANIM_RENDER_LOTE (anim-comparativa):
            ANIM_RENDER_LOTE='"<python del kit>" "<kit>/nube.py" lote'
    python nube.py montaje <proyecto> [--previa] [--sin-mezcla]
        corto.py en una máquina con todos sus hilos → renders/render.mp4 (o previa.mp4); la mezcla (solo audio, el vídeo se
        copia) sigue aquí, como en corto.py
    python nube.py blender [--blend x.blend] [--serie 4.2] [--min 45] [--] <escena.py> <salida> [args de la escena...]
        Un script de escena de Blender (que acaba en rodaje.foto/rodar) en una máquina con Blender y tarjeta. Viaja la
        carpeta de la escena entera (sus recursos al lado). No hace falta tener Blender en este ordenador.
    python nube.py blender --lote lote.txt [--maquinas 3] [--min 45]
        Varias escenas a la vez en varias máquinas: una línea por plano, «<escena.py> <salida> [args...]».

Con ANIM_RENDER=nube lo usan solos los enganches del kit: anim.render() (cada build.py; con varios specs en la misma
orden, `build.py planos/*.json`, van todos juntos), corto.py (el montaje) y rodaje.py (Blender). Las fotos sueltas
(--snap), la voz, el sonido y la mezcla siguen aquí.

Cómo va (en kit/nube/LEEME.md, con lo que cuesta): cada orden repasa lo que haya quedado de antes, toma una máquina guardada
(la de la orden anterior, caliente) o alquila una (las de cerca primero, la más rápida antes que la más barata), sube un tar
con la receta y el trabajo (nunca una clave), la corre, baja lo hecho y deja cada vídeo donde lo dejaría el render local.
La máquina se guarda 10 minutos para la orden siguiente con un vigía aquí (un proceso suelto, sin ventana) y otro allí,
que la destruye ella sola si se queda sin latido. Al final de cada orden: lo que costó, lo de hoy y lo de este vídeo.

Variables: ANIM_NUBE_SIN_LOCAL=1 (si la nube falla, error en vez de pintar aquí), ANIM_NUBE_TOPE (manda sobre el tope
guardado), ANIM_NUBE_REGION (europa, america o todas), ANIM_NUBE_CASA (dónde guarda su estado; por defecto
~/.animaciones-ia/nube).
"""
from __future__ import annotations

import base64
import ctypes
import gzip
import hashlib
import io
import json
import os
import platform
import re
import shlex
import shutil
import subprocess
import sys
import tarfile
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path, PurePosixPath

KIT = Path(__file__).resolve().parent
RECETAS = KIT / "nube"
SKILLS = KIT.parent.parent                      # la copia de trabajo: animaciones/ y cada anim-<estilo>/ al lado
sys.path.insert(0, str(KIT))
from claves import clave  # noqa: E402

API = "https://console.vast.ai/api"
IMAGEN = "nvidia/cuda:12.6.3-base-ubuntu24.04"
CASA = Path(os.environ.get("ANIM_NUBE_CASA") or Path.home() / ".animaciones-ia" / "nube")
POLYHAVEN = Path.home() / ".animaciones-ia" / "polyhaven"
# Cada equipo marca sus máquinas: `limpiar` y el repaso no tocan nunca las de otro equipo ni las de otros usos de la cuenta.
EQUIPO = hashlib.sha1(f"{platform.node()}|{Path.home()}".encode()).hexdigest()[:6]
ETIQUETA = f"animaciones-ia-{EQUIPO}"
LLAVE = CASA / "llave"                          # y llave.pub: la llave SSH de este equipo, solo para estas máquinas
LIBRO = CASA / "gasto.jsonl"                    # cada máquina al alquilarla, y cada orden con lo que costó
GUARDADAS = CASA / "guardadas.json"             # las que esperan la orden siguiente, con su vigía
EN_USO = CASA / "en-uso.json"                   # [{iid, pid, trabajo, desde}]: las que una orden tiene cogidas ahora
SIN_DUENO = CASA / "sin-dueno.json"             # {iid: {visto, ya}}: de este equipo en vast.ai y sin fichero que las conozca
MALAS = CASA / "malas.json"                     # {máquina o anfitrión: hasta cuándo}: las que no arrancaron
AJUSTES = CASA / "ajustes.json"                 # el tope del día y la marca de la llave dada de alta
PAUSA = CASA / "pausa.json"                     # sin saldo u ofertas: unos minutos en local sin volver a preguntar
CONOCIDOS = CASA / "known_hosts"
ORDENES = CASA / "ordenes"                      # una carpeta por orden con sus registros (se quedan las 40 últimas)
TURNO = CASA / "turno.json"                     # {pid, trabajo, desde}: la orden que está usando la nube ahora

TOPE_DEFECTO = 3.0
# El libro cuenta la tarjeta (precio por hora × segundos); vast.ai cobra además disco, bajada y subida, y la factura sale
# un 60-70 % más cara (medido: ×1,69 de media en 74 órdenes de render). Lo que se enseña y el tope van con esto.
REAL_SOBRE_LIBRO = 1.6
GUARDAR_S = int(os.environ.get("ANIM_NUBE_GUARDAR_S") or 600)     # lo que una máquina espera a la orden siguiente
SOLA_S = int(os.environ.get("ANIM_NUBE_SOLA_S") or GUARDAR_S + 600)  # sin latido tanto tiempo, se destruye ella sola
ARRANQUE_S = 90                                 # contestan en 38 s de mediana; una de cada seis no arranca nunca
GRACIA_S = 600                                  # una de este equipo que nadie conoce: se destruye pasado esto
ALQUILER_S = 120                                # (`limpiar` deja la de menos: puede ser un alquiler en curso)
CADUCA_S = 120                                  # una guardada que pasa GUARDAR_S y esto: su vigía murió
PERFIL = {"hilos": 8, "ram": 16000, "dph": 0.60, "disco": 24, "gpu_ram": 7500}
HILOS_UTILES = 24
SALDO_MIN = 0.20
EUROPA = {"AT", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GB", "GR", "HR", "HU", "IE", "IS", "IT",
          "LT", "LU", "LV", "MT", "NL", "NO", "PL", "PT", "RO", "RS", "SE", "SI", "SK", "UK"}
AMERICA = {"US", "CA", "MX", "GT", "SV", "HN", "NI", "CR", "PA", "CU", "DO", "PR", "CO", "VE", "EC", "PE", "BO", "CL", "AR",
           "UY", "PY", "BR"}
VIDEO_EXT = (".mp4", ".mov", ".mkv", ".webm")
MAX_ESCENA = 3e9                                # lo que puede pesar la carpeta de una escena de Blender (sin vídeos)

ES_WIN = os.name == "nt"
# Ninguna ventana en Windows: todo lo que se lanza, con CREATE_NO_WINDOW. Los procesos sueltos (el vigía), además con
# NEW_PROCESS_GROUP, y NUNCA con DETACHED_PROCESS: con él, el python.exe de un venv (un lanzador) arranca el python de
# verdad en una consola nueva y visible: una ventana por vigía.
SIN_VENTANA: dict = {"creationflags": 0x08000000} if ES_WIN else {}
SUELTO: dict = {"creationflags": 0x00000200 | 0x08000000} if ES_WIN else {"start_new_session": True}


class Fallo(Exception):
    """Algo que se dice tal cual. `pausa`: segundos en local sin volver a probar la nube."""
    pausa = 0


class SinClave(Fallo):
    pass


class SinSsh(Fallo):
    pausa = 3600


class SinSaldo(Fallo):
    pausa = 900


class SinOfertas(Fallo):
    pausa = 300


class NoContesta(Fallo):
    pausa = 300


class Tope(Fallo):
    pass


class Otra(Exception):
    """Esta máquina no sirve: se destruye y se prueba con otra oferta."""


def di(texto: str) -> None:
    print(f"[nube] {texto}", flush=True)


def dinero(x: float) -> str:
    return f"{x:.2f}".replace(".", ",") + " $"


def _hoy() -> str:
    return date.today().isoformat()


def _sello() -> str:
    return f"{time.strftime('%Y%m%d-%H%M%S')}-{os.getpid()}"


def _limpio(texto: str, n: int = 40) -> str:
    return re.sub(r"[^A-Za-z0-9_.-]+", "-", texto).strip("-")[:n] or "x"


# --------------------------------------------------------------------------------------------------- estado en disco

def _lee(f: Path, defecto):
    try:
        return json.loads(f.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return defecto


def _escribe(f: Path, d) -> None:
    f.parent.mkdir(parents=True, exist_ok=True)
    tmp = f.with_name(f".{f.name}.{os.getpid()}.{threading.get_ident()}.tmp")
    tmp.write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, f)


class _Cerrojo:
    """Uno para todo el estado: varias órdenes a la vez, o una orden y un vigía. Un hilo cada vez dentro del proceso."""
    _hilos = threading.RLock()

    def __enter__(self):
        self._hilos.acquire()
        CASA.mkdir(parents=True, exist_ok=True)
        self.f = CASA / "cerrojo"
        t0 = time.time()
        while True:
            try:
                self.fd = os.open(self.f, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                return self
            # (en Windows, el que se está borrando en ese momento da PermissionError: también está cogido)
            except (FileExistsError, PermissionError):
                try:
                    if time.time() - self.f.stat().st_mtime > 30:       # uno que se quedó de un proceso muerto
                        self.f.unlink(missing_ok=True)
                except OSError:
                    pass
                if time.time() - t0 > 40:
                    self._hilos.release()
                    raise Fallo("no pude tomar el cerrojo del estado de la nube") from None
                time.sleep(0.2)

    def __exit__(self, *a):
        try:
            os.close(self.fd)
            self.f.unlink(missing_ok=True)
        finally:
            self._hilos.release()


def _vivo(pid: int) -> bool:
    if pid <= 0:
        return False
    if ES_WIN:                                  # sin lanzar nada (tasklist sería un proceso más, y os.kill mata)
        k = ctypes.windll.kernel32
        h = k.OpenProcess(0x1000, False, pid)   # PROCESS_QUERY_LIMITED_INFORMATION
        if not h:
            return False
        codigo = ctypes.c_ulong()
        ok = k.GetExitCodeProcess(h, ctypes.byref(codigo))
        k.CloseHandle(h)
        return bool(ok) and codigo.value == 259     # STILL_ACTIVE
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return False
    except PermissionError:
        return True
    try:                                        # un zombi no es un proceso vivo
        with open(f"/proc/{pid}/stat") as f:
            return f.read().split(") ", 1)[1][:1] != "Z"
    except (OSError, IndexError):
        return True


class _Turno:
    """Una orden de la nube cada vez en este equipo, como el guardián con los renders de aquí: dos build.py lanzados a la
    vez no alquilan dos máquinas (ni se saltan el tope entre los dos); el segundo espera y usa la guardada. Los hilos de un
    mismo proceso (blender --lote --maquinas 3) no se esperan entre sí."""
    _n = 0
    _hilos = threading.Lock()

    def __init__(self, trabajo: str):
        self.trabajo = trabajo

    def __enter__(self):
        dicho = False
        while True:
            with _Cerrojo():
                t = _lee(TURNO, None)
                if not isinstance(t, dict) or t.get("pid") == os.getpid() or not _vivo(int(t.get("pid") or 0)):
                    with self._hilos:
                        _Turno._n += 1
                    if not isinstance(t, dict) or t.get("pid") != os.getpid():
                        _escribe(TURNO, {"pid": os.getpid(), "trabajo": self.trabajo, "desde": time.time()})
                    return self
            if not dicho:
                di(f"espero: la nube está con «{t.get('trabajo')}» (desde hace "
                   f"{round((time.time() - float(t.get('desde') or time.time())) / 60)} min); después, esta en la misma máquina")
                dicho = True
            time.sleep(3)

    def __exit__(self, *a):
        with self._hilos:
            _Turno._n -= 1
            ultimo = _Turno._n == 0
        if ultimo:
            with _Cerrojo():
                t = _lee(TURNO, None)
                if isinstance(t, dict) and t.get("pid") == os.getpid():
                    TURNO.unlink(missing_ok=True)


def _ajustes() -> dict:
    d = _lee(AJUSTES, {})
    return d if isinstance(d, dict) else {}


def _pon_ajuste(k: str, v) -> None:
    with _Cerrojo():
        d = _ajustes()
        d[k] = v
        _escribe(AJUSTES, d)


def tope() -> float:
    for v in (os.environ.get("ANIM_NUBE_TOPE"), _ajustes().get("tope_dia")):
        try:
            if v not in (None, "") and float(str(v).replace(",", ".")) > 0:
                return float(str(v).replace(",", "."))
        except ValueError:
            pass
    return TOPE_DEFECTO


def _pausa() -> dict | None:
    p = _lee(PAUSA, None)
    return p if isinstance(p, dict) and float(p.get("hasta") or 0) > time.time() else None


def _pon_pausa(e: Fallo) -> None:
    if e.pausa:
        try:
            _escribe(PAUSA, {"hasta": time.time() + e.pausa, "motivo": str(e)[:200]})
        except OSError:
            pass


def _quita_pausa() -> None:
    PAUSA.unlink(missing_ok=True)


# --------------------------------------------------------------------------------------------------- la API de vast.ai

def _api(metodo: str, ruta: str, cuerpo: dict | None = None, timeout: int = 40) -> dict:
    k = clave("VAST_API_KEY", obligatoria=False)
    if not k:
        raise SinClave("no hay clave de vast.ai (opcional: claves.py pedir VAST_API_KEY)")
    datos = json.dumps(cuerpo).encode() if cuerpo is not None else None
    txt = b""
    for intento in range(4):
        req = urllib.request.Request(API + ruta, method=metodo, data=datos, headers={
            "Authorization": "Bearer " + k, "Content-Type": "application/json", "Accept": "application/json",
            "User-Agent": "animaciones-ia/1"})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                txt = r.read()
            break
        except urllib.error.HTTPError as e:
            # vast.ai deja más o menos una petición por segundo, y un 429 no ha hecho nada: se espera y se repite
            if e.code == 429 and intento < 3:
                time.sleep(1.5 * (intento + 1))
                continue
            cuerpo_e = e.read()[:300].decode("utf-8", "replace")
            if e.code in (401, 403):
                f = Fallo(f"vast.ai no acepta la clave ({e.code}): revísala con claves.py pedir VAST_API_KEY")
                f.pausa = 600
                raise f from None
            raise Fallo(f"vast.ai {metodo} {ruta.split('?')[0]}: {e.code} {cuerpo_e}") from None
        except (urllib.error.URLError, TimeoutError, OSError) as e:
            raise NoContesta(f"vast.ai no contesta ({metodo} {ruta.split('?')[0]}: {e})") from None
    try:
        d = json.loads(txt or b"{}")
    except ValueError:
        raise Fallo(f"vast.ai contestó algo que no es JSON a {metodo} {ruta.split('?')[0]}") from None
    return d if isinstance(d, dict) else {"lista": d}


def saldo() -> float | None:
    u = _api("GET", "/v0/users/current/", timeout=25)
    try:
        return float(u.get("credit") or 0) - float(u.get("balance") or 0)
    except (TypeError, ValueError):
        return None


def _exe(nombre: str) -> str | None:
    """El ssh y el ssh-keygen del sistema (en Windows, los de Windows, que vienen con 10 y 11)."""
    if ES_WIN:
        p = Path(os.environ.get("SystemRoot") or r"C:\Windows") / "System32" / "OpenSSH" / f"{nombre}.exe"
        if p.is_file():
            return str(p)
    return shutil.which(nombre)


def llave() -> str:
    """La llave SSH de este equipo: se crea la primera vez (ssh-keygen, sin contraseña, solo para estas máquinas) y se da de
    alta en la cuenta de vast.ai, que la pone en cada máquina nueva. Devuelve la parte pública."""
    pub = LLAVE.with_name("llave.pub")
    if not LLAVE.is_file() or not pub.is_file():
        kg = _exe("ssh-keygen")
        if not kg:
            raise SinSsh("falta ssh-keygen (viene con Windows 10/11, macOS y Linux)")
        CASA.mkdir(parents=True, exist_ok=True)
        for f in (LLAVE, pub):
            f.unlink(missing_ok=True)
        r = subprocess.run([kg, "-q", "-t", "ed25519", "-N", "", "-C", ETIQUETA, "-f", str(LLAVE)], stdin=subprocess.DEVNULL,
                           capture_output=True, text=True, errors="replace", **SIN_VENTANA)
        if r.returncode or not pub.is_file():
            raise SinSsh(f"ssh-keygen no pudo crear la llave: {(r.stderr or r.stdout).strip()[-200:]}")
        di(f"llave SSH de este equipo creada en {LLAVE}")
    texto = pub.read_text(encoding="utf-8").strip()
    marca = hashlib.sha256(f"{texto}|{clave('VAST_API_KEY', obligatoria=False) or ''}".encode()).hexdigest()[:16]
    if _ajustes().get("llave_alta") != marca:
        d = _api("GET", "/v0/ssh/")
        if texto.split()[1] not in json.dumps(d):
            time.sleep(1.2)
            _api("POST", "/v0/ssh/", {"ssh_key": texto})
            di("llave SSH dada de alta en tu cuenta de vast.ai (la pone en cada máquina nueva)")
        _pon_ajuste("llave_alta", marca)
    return texto


def _listo() -> None:
    """Lo que se mira antes de empaquetar nada, sin red: la clave, el ssh y el tope del día."""
    if not clave("VAST_API_KEY", obligatoria=False):
        raise SinClave("no hay clave de vast.ai (opcional: claves.py pedir VAST_API_KEY)")
    if not _exe("ssh"):
        raise SinSsh("falta el cliente ssh (viene con Windows 10/11, macOS y Linux)")
    if gastado_hoy() >= tope():
        raise Tope(f"hoy ya van {dinero(gastado_hoy())} y el tope del día es {dinero(tope())} (nube.py tope <dólares> lo cambia)")


def _preparado() -> str:
    _listo()
    if "tope_dia" not in _ajustes() and not os.environ.get("ANIM_NUBE_TOPE"):
        _pon_ajuste("tope_dia", TOPE_DEFECTO)
        di(f"tope de gasto del día: {dinero(TOPE_DEFECTO)} (lo decide la persona: nube.py tope <dólares>)")
    return llave()


# --------------------------------------------------------------------------------------------------- el libro de gasto

def _apunta(fila: dict) -> None:
    LIBRO.parent.mkdir(parents=True, exist_ok=True)
    fila = {"ts": round(time.time()), "dia": _hoy(), **fila}
    with _Cerrojo():
        with LIBRO.open("a", encoding="utf-8") as f:
            f.write(json.dumps(fila, ensure_ascii=False) + "\n")


def libro(dias: int = 1) -> list[dict]:
    if not LIBRO.exists():
        return []
    desde = (date.today() - timedelta(days=dias - 1)).isoformat()
    filas = []
    for linea in LIBRO.read_text(encoding="utf-8", errors="replace").splitlines():
        try:
            f = json.loads(linea)
        except ValueError:
            continue
        if isinstance(f, dict) and str(f.get("dia", "")) >= desde:
            filas.append(f)
    return filas


def gastado_hoy() -> float:
    """Lo de hoy (día de este ordenador), estimado como la factura: el libro × REAL_SOBRE_LIBRO."""
    hoy = _hoy()
    return sum(float(f.get("coste") or 0) for f in libro(1) if f.get("dia") == hoy) * REAL_SOBRE_LIBRO


def gastado_video(video: str | None, dias: int = 30) -> float | None:
    if not video:
        return None
    return sum(float(f.get("coste") or 0) for f in libro(dias) if f.get("video") == video) * REAL_SOBRE_LIBRO


def linea_gasto(coste_libro: float, video: str | None = None) -> str:
    """`0,02 $ · hoy 0,31 $` (y lo de este vídeo, si se sabe), estimado como la factura."""
    v = gastado_video(video)
    return (f"{dinero(coste_libro * REAL_SOBRE_LIBRO)} · hoy {dinero(gastado_hoy())}"
            + (f" · este vídeo {dinero(v)}" if v is not None else "") + f" (tope {dinero(tope())})")


def _video_de(out: Path) -> str:
    """El vídeo de un fichero de salida: la carpeta del proyecto (P/planos/x.mp4 → P; P/renders/x.mp4 → P)."""
    p = Path(out).resolve().parent
    return (p.parent if p.name in ("planos", "renders") or p.name.startswith("planos-") else p).name


# --------------------------------------------------------------------------------------------------- ofertas y máquinas

def _cerca() -> set[str]:
    r = (os.environ.get("ANIM_NUBE_REGION") or "").strip().lower()
    if r.startswith("eur"):
        return EUROPA
    if r.startswith("ame"):
        return AMERICA
    if r:
        return set()
    try:
        h = datetime.now().astimezone().utcoffset().total_seconds() / 3600       # type: ignore[union-attr]
    except Exception:
        return set()
    return EUROPA if -1.5 <= h <= 4 else AMERICA if -11 <= h <= -2 else set()


def _malas() -> dict:
    d = _lee(MALAS, {})
    return {k: v for k, v in (d.items() if isinstance(d, dict) else []) if float(v) > time.time()}


def _apunta_mala(oferta: dict, horas: float, anfitrion: bool = True) -> None:
    with _Cerrojo():
        d = _malas()
        d[str(oferta.get("machine_id"))] = time.time() + horas * 3600
        if anfitrion and oferta.get("host_id") not in (None, ""):
            d[f"anfitrion:{oferta['host_id']}"] = time.time() + horas * 3600
        _escribe(MALAS, d)


def elige(lista: list[dict], n: int = 10) -> list[dict]:
    """De lo que devuelve la búsqueda, las que sirven y en qué orden: las de cerca primero; entre ellas, las que ya hicieron
    bien una orden; después las de más hilos (hasta 24) y, al final, las más baratas. Son minutos y céntimos."""
    p, malas, cerca = PERFIL, _malas(), _cerca()
    buenas = {str((f.get("maquina") or {}).get("machine_id")) for f in libro(14) if f.get("estado") == "hecho"}
    sirven = [o for o in lista
              if str(o.get("machine_id")) not in malas and f"anfitrion:{o.get('host_id')}" not in malas
              and float(o.get("cpu_cores_effective") or 0) >= p["hilos"] and float(o.get("gpu_ram") or 0) >= p["gpu_ram"]
              and float(o.get("dph_total") or 99) <= p["dph"]]

    def de_cerca(o: dict) -> bool:
        return str(o.get("geolocation") or "").rsplit(",", 1)[-1].strip().upper() in cerca
    sirven.sort(key=lambda o: (not de_cerca(o), str(o.get("machine_id")) not in buenas,
                               -min(float(o.get("cpu_cores_effective") or 0), HILOS_UTILES), float(o.get("dph_total") or 99)))
    return sirven[:n]


def ofertas(n: int = 10) -> list[dict]:
    p = PERFIL
    q = {"rentable": {"eq": True}, "verified": {"eq": True}, "num_gpus": {"eq": 1}, "reliability": {"gte": 0.98},
         "dph_total": {"lte": p["dph"]}, "inet_down": {"gte": 100}, "direct_port_count": {"gte": 1},
         "disk_space": {"gte": p["disco"]}, "cuda_max_good": {"gte": 12.6}, "cpu_ram": {"gte": p["ram"]},
         "type": "ondemand", "limit": 400, "order": [["dph_total", "asc"]]}
    return elige(_api("POST", "/v0/bundles/", q).get("offers") or [], n)


def _instancia(iid: int) -> dict:
    d = _api("GET", f"/v0/instances/{iid}/")
    m = d.get("instances", d)
    if isinstance(m, list):
        m = m[0] if m else {}
    return m or {}


def _instancias() -> list[dict]:
    """Todas las máquinas de la cuenta (la lista va por páginas)."""
    vistas: list[dict] = []
    q = {"select_filters": json.dumps({}), "order_by": json.dumps([{"col": "id", "dir": "asc"}]), "limit": 25}
    for _ in range(40):
        d = _api("GET", "/v1/instances/?" + urllib.parse.urlencode(q), timeout=30)
        vistas += [m for m in d.get("instances") or [] if isinstance(m, dict)]
        token = d.get("next_token")
        if not token or token == q.get("after_token"):
            return vistas
        q["after_token"] = token
    raise Fallo("vast.ai no deja de dar páginas de máquinas")


def _mia(etiqueta: object) -> bool:
    """Si una máquina es de este equipo. Las demás de la cuenta (otro ordenador, otros usos) no se tocan nunca."""
    return str(etiqueta or "").startswith(ETIQUETA + "-")


def _onstart() -> str:
    """Lo que la máquina corre al arrancar: su vigía, que la destruye si se queda sin latido (aunque este ordenador se
    apague antes de la primera orden). Va comprimido: el campo de vast.ai es corto."""
    s = (RECETAS / "vigia.sh").read_bytes().replace(b"\r\n", b"\n")
    b = base64.b64encode(gzip.compress(s, 9)).decode()
    return (f"echo {b} | base64 -d | gunzip > /root/anim-vigia.sh; "
            f"setsid nohup bash /root/anim-vigia.sh {SOLA_S} >> /root/anim-vigia.log 2>&1 < /dev/null &")


def crear(oferta: dict, etiqueta: str, pub: str) -> int:
    cuerpo = {"image": IMAGEN, "disk": PERFIL["disco"], "runtype": "ssh_direct", "label": etiqueta,
              "env": {"NVIDIA_DRIVER_CAPABILITIES": "all"}, "cancel_unavail": True}
    if os.environ.get("ANIM_NUBE_ONSTART", "1") != "0":
        cuerpo["onstart"] = _onstart()
    try:
        d = _api("PUT", f"/v0/asks/{oferta['id']}/", cuerpo)
    except Fallo as e:
        raise Otra(f"la oferta {oferta['id']} no se pudo alquilar: {str(e)[:200]}") from None
    if not d.get("success") or not d.get("new_contract"):
        raise Otra(f"la oferta {oferta['id']} no se pudo alquilar: {str(d)[:200]}")
    iid = int(d["new_contract"])
    try:                    # y la llave en esta máquina también, por si la de la cuenta no llegó a tiempo
        _api("POST", f"/v0/instances/{iid}/ssh/", {"ssh_key": pub})
    except Fallo:
        pass
    return iid


def _ya_no_esta(iid: int) -> bool | None:
    """Si vast.ai ya no tiene esa máquina (True), si la tiene (False) o si no lo sé (None)."""
    try:
        m = _instancia(iid)
    except Fallo as e:
        return True if re.search(r": 404\b|no_such_instance", str(e)) else None
    return not (isinstance(m, dict) and m.get("id") is not None)


def destruir(iid: int) -> bool:
    """La destruye y lo comprueba releyéndola: True solo cuando vast.ai ya no la tiene."""
    por, leida = "", None
    for _ in range(3):
        try:
            d = _api("DELETE", f"/v0/instances/{iid}/")
            por = f"vast.ai dijo que no: {str(d.get('msg') or d.get('error') or d)[:150]}" if d.get("success") is False else ""
        except Fallo as e:
            por = str(e)
        for espera in (0, 2, 4):
            time.sleep(espera)
            leida = _ya_no_esta(iid)
            if leida:
                return True
        por = por or "vast.ai dijo que la destruía y sigue ahí"
    di(f"⚠ no pude comprobar que la máquina {iid} esté destruida ({por[:160]}); la recoge el repaso de la orden siguiente, "
       f"su vigía o `nube.py limpiar`")
    return False


# --------------------------------------------------------------------------------------------------- ssh y el paquete

def _ssh(destino: list) -> list[str]:
    CASA.mkdir(parents=True, exist_ok=True)
    return [_exe("ssh") or "ssh", "-i", str(LLAVE), "-p", str(destino[1]), "-o", "StrictHostKeyChecking=no",
            "-o", f'UserKnownHostsFile="{CONOCIDOS.as_posix()}"', "-o", "LogLevel=ERROR", "-o", "ServerAliveInterval=30",
            "-o", "ServerAliveCountMax=6", "-o", "ConnectTimeout=20", "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes",
            f"root@{destino[0]}"]


def esperar(iid: int, limite: int = ARRANQUE_S) -> list:
    t0 = time.time()
    while time.time() - t0 < limite:
        m = _instancia(iid)
        estado = m.get("actual_status")
        if estado in ("exited", "unknown", "offline"):
            raise Otra(f"la máquina {iid} quedó en «{estado}»: {m.get('status_msg') or ''}"[:300])
        destino = None
        if estado == "running":
            puertos = (m.get("ports") or {}).get("22/tcp") or []
            if m.get("public_ipaddr") and puertos:
                destino = [str(m["public_ipaddr"]).strip(), int(puertos[0]["HostPort"])]
            elif m.get("ssh_host") and m.get("ssh_port"):
                destino = [str(m["ssh_host"]), int(m["ssh_port"])]
        if destino:
            try:
                r = subprocess.run(_ssh(destino) + ["true"], stdin=subprocess.DEVNULL, capture_output=True, timeout=60,
                                   **SIN_VENTANA)
                if r.returncode == 0:
                    return destino
            except subprocess.TimeoutExpired:
                pass
        time.sleep(8)
    raise Otra(f"la máquina {iid} no contestó en {limite} s")


def subir(destino: list, paquete: Path) -> None:
    p = subprocess.Popen(_ssh(destino) + ["rm -rf /trabajo && mkdir -p /trabajo && tar -xf - -C /trabajo"],
                         stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, **SIN_VENTANA)
    try:
        with paquete.open("rb") as f:
            while trozo := f.read(1 << 20):
                p.stdin.write(trozo)            # type: ignore[union-attr]
    except OSError:
        pass
    finally:
        try:
            p.stdin.close()                     # type: ignore[union-attr]
        except OSError:
            pass
    if p.wait(timeout=900) != 0:
        raise Fallo("no se pudo subir el trabajo a la máquina")


def _extrae(t: tarfile.TarFile, destino: Path) -> int:
    """Lo que vuelve de la máquina, a `destino`: solo ficheros y carpetas, nunca fuera de ella (la máquina es de un
    desconocido: ni rutas absolutas, ni «..», ni enlaces). Sin depender del `filter` de tarfile (Python 3.10 sin parches)."""
    base = destino.resolve()
    n = 0
    for m in t:
        pp = PurePosixPath(m.name)
        partes = [x for x in pp.parts if x not in (".", "")]
        if pp.is_absolute() or not partes or any(x == ".." or ":" in x or "\\" in x for x in partes):
            continue
        dest = base.joinpath(*partes)
        if m.isdir():
            dest.mkdir(parents=True, exist_ok=True)
        elif m.isfile():
            dest.parent.mkdir(parents=True, exist_ok=True)
            origen = t.extractfile(m)
            if origen is None:
                continue
            with open(dest, "wb") as o:
                shutil.copyfileobj(origen, o, 1 << 20)
            n += 1
    return n


def bajar(destino: list, salida: Path) -> None:
    salida.mkdir(parents=True, exist_ok=True)
    p = subprocess.Popen(_ssh(destino) + ["tar -cf - -C /trabajo/salida ."], stdin=subprocess.DEVNULL,
                         stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, **SIN_VENTANA)
    try:
        with tarfile.open(fileobj=p.stdout, mode="r|") as t:
            _extrae(t, salida)
        # lo que tar manda tras el final del archivo se lee hasta el final: si no, en Windows la tubería se llena, el ssh
        # no acaba nunca y la orden se queda colgada con la máquina alquilada
        while p.stdout.read(1 << 16):           # type: ignore[union-attr]
            pass
    finally:
        try:
            rc = p.wait(timeout=120)
        except subprocess.TimeoutExpired:
            p.kill()
            rc = -1
    if rc != 0:
        raise Fallo("no se pudo traer /trabajo/salida")


def _mete_lf(t: tarfile.TarFile, origen: Path, nombre: str) -> None:
    """Un guion con finales de línea de Linux y permiso de ejecución: escrito en Windows, con CRLF no corre."""
    datos = origen.read_bytes().replace(b"\r\n", b"\n")
    info = tarfile.TarInfo(nombre)
    info.size, info.mode, info.mtime = len(datos), 0o755, int(time.time())
    t.addfile(info, io.BytesIO(datos))


def _mete_texto(t: tarfile.TarFile, texto: str, nombre: str) -> None:
    datos = texto.encode("utf-8")
    info = tarfile.TarInfo(nombre)
    info.size, info.mode, info.mtime = len(datos), 0o644, int(time.time())
    t.addfile(info, io.BytesIO(datos))


def _mete_fichero(t: tarfile.TarFile, origen: Path, nombre: str) -> None:
    """Un fichero grande (un clip), sin cargarlo entero en memoria."""
    st = origen.stat()
    info = tarfile.TarInfo(nombre)
    info.size, info.mode, info.mtime = st.st_size, 0o644, int(st.st_mtime)
    with open(origen, "rb") as fh:
        t.addfile(info, fh)


class Empaquetador:
    """Mete carpetas en el tar y, si un fichero ya viajó (mismo contenido), lo mete como enlace duro: las fuentes, GSAP y
    three.js de veinte clips viajan una vez."""

    def __init__(self, t: tarfile.TarFile):
        self.t, self.vistos = t, {}

    def carpeta(self, origen: Path, prefijo: str, fuera=lambda r: False) -> int:
        n = 0
        for f in sorted(origen.rglob("*")):
            rel = f.relative_to(origen)
            if fuera(rel) or not f.is_file():
                continue
            nombre = f"{prefijo}/{rel.as_posix()}"
            datos = f.read_bytes()
            h = hashlib.sha1(datos).hexdigest()
            info = tarfile.TarInfo(nombre)
            if h in self.vistos:
                info.type, info.linkname, info.mtime = tarfile.LNKTYPE, self.vistos[h], int(time.time())
                self.t.addfile(info)
            else:
                self.vistos[h] = nombre
                info.size, info.mode, info.mtime = len(datos), 0o644, int(f.stat().st_mtime)
                self.t.addfile(info, io.BytesIO(datos))
            n += 1
        return n


def _comunes(t: tarfile.TarFile) -> None:
    for f in ("entrada.sh", "vigia.sh"):
        _mete_lf(t, RECETAS / f, f"comun/{f}")


# --------------------------------------------------------------------------------------------------- guardadas y vigía

def _uso(iid: int, trabajo: str | None, desde: float | None = None) -> None:
    """(Dentro de un _Cerrojo.) Que este proceso tiene cogida la máquina; con trabajo None, que la suelta."""
    resto = [x for x in _lee(EN_USO, []) if x.get("iid") != iid]
    _escribe(EN_USO, resto + ([{"iid": iid, "pid": os.getpid(), "trabajo": trabajo, "desde": desde or time.time()}]
                              if trabajo else []))


def _toma(trabajo: str) -> dict | None:
    """La última guardada que sigue en su tiempo pasa de guardadas.json a en-uso.json (de este proceso) de una vez. Desde
    ahí es de quien la toma: o la usa (y al acabar la guarda o la destruye) o la destruye él (_suelta)."""
    with _Cerrojo():
        lista = _lee(GUARDADAS, [])
        vivas = [g for g in lista if time.time() - float(g.get("libre") or 0) < GUARDAR_S - 20]
        if not vivas:
            return None
        g = vivas[-1]
        _escribe(GUARDADAS, [x for x in lista if x.get("iid") != g["iid"]])
        _uso(g["iid"], trabajo)
        return g


def _guarda(g: dict) -> None:
    """La deja guardada GUARDAR_S con su vigía (un proceso suelto, sin ventana) que la destruye si nadie la toma. El vigía
    se lanza antes de apuntarla: si no se puede lanzar, no queda una guardada sin vigía."""
    g["libre"] = time.time()
    orden = [sys.executable, str(Path(__file__).resolve()), "vigia", str(g["iid"]), repr(g["libre"])]
    # (en la carpeta de esta orden: si la clave está en el .env del proyecto, el vigía la encuentra igual)
    opciones = {"stdin": subprocess.DEVNULL, "stdout": subprocess.DEVNULL, "stderr": subprocess.DEVNULL, "close_fds": True,
                "cwd": os.getcwd()}
    try:                    # en Windows, fuera del grupo de procesos de quien lanzó la orden, si lo deja (BREAKAWAY_FROM_JOB)
        subprocess.Popen(orden, **opciones, **({"creationflags": SUELTO["creationflags"] | 0x01000000} if ES_WIN else SUELTO))
    except OSError:
        if not ES_WIN:
            raise
        subprocess.Popen(orden, **opciones, **SUELTO)
    with _Cerrojo():
        _escribe(GUARDADAS, [x for x in _lee(GUARDADAS, []) if x.get("iid") != g["iid"]] + [g])


def _al_repaso(iid: int) -> None:
    """(Dentro de un _Cerrojo.) Una que se quiso destruir y vast.ai no lo confirmó: el repaso siguiente la destruye ya."""
    d = _sin_dueno()
    d[str(iid)] = {"visto": time.time(), "ya": True}
    _escribe(SIN_DUENO, d)


def _sin_dueno() -> dict:
    d = _lee(SIN_DUENO, {})
    return {str(k): v for k, v in d.items() if str(k).isdigit() and isinstance(v, dict)} if isinstance(d, dict) else {}


def _suelta(g: dict, motivo: str) -> None:
    """Una guardada que esta orden tomó y no va a usar: se destruye ya, y lo que esperó va al libro."""
    iid = int(g["iid"])
    destruida = destruir(iid)
    with _Cerrojo():
        _uso(iid, None)
        if not destruida:
            _al_repaso(iid)
    s = round(time.time() - float(g["libre"]))
    _apunta({"trabajo": g.get("trabajo"), "video": g.get("video"), "maquina": g.get("maquina"), "instancia": iid,
             "estado": f"guardada, {motivo}", "segundos": s, "coste": round(float(g.get("dph") or 0) * s / 3600, 4)})


def vigia(iid: int, libre: float) -> None:
    time.sleep(GUARDAR_S + 3)
    with _Cerrojo():
        lista = _lee(GUARDADAS, [])
        g = next((x for x in lista if x.get("iid") == iid and abs(float(x.get("libre") or 0) - libre) < 0.01), None)
        if g is None:
            return                              # alguien la tomó (y es suya), o la guardó otra vez con otro vigía
        _escribe(GUARDADAS, [x for x in lista if x.get("iid") != iid])
    destruida = destruir(iid)
    if not destruida:
        with _Cerrojo():
            _al_repaso(iid)
    s = round(time.time() - libre)
    _apunta({"trabajo": g.get("trabajo"), "video": g.get("video"), "maquina": g.get("maquina"), "instancia": iid,
             "estado": "guardada, sin otra orden", "segundos": s, "coste": round(float(g.get("dph") or 0) * s / 3600, 4)})


def _conocidas() -> set[int]:
    """(Dentro de un _Cerrojo.) Las que tienen dueño ahora: cogidas por un proceso vivo o guardadas."""
    s = {int(x["iid"]) for x in _lee(EN_USO, []) if _vivo(int(x.get("pid") or 0))}
    return s | {int(g["iid"]) for g in _lee(GUARDADAS, [])}


def _ficha(m: dict | None) -> dict | None:
    return {k: m.get(k) for k in ("machine_id", "host_id", "gpu_name", "cpu_name", "geolocation", "dph_total")} if m else None


def _dph(iid: int, m: dict | None) -> float:
    try:
        if m and m.get("dph_total") is not None:
            return float(m["dph_total"])
    except (TypeError, ValueError):
        pass
    for f in reversed(libro(7)):
        if f.get("instancia") == iid and (f.get("maquina") or {}).get("dph_total") is not None:
            return float(f["maquina"]["dph_total"])
    return 0.0


def _barrer(modo: str) -> int:
    """Destruye lo que sobra de este equipo. `modo`:
      · «repaso» (al empezar cada orden): solo lo que se quedó sin dueño: la guardada que pasó su tiempo (su vigía murió),
        la cogida por un proceso que ya no vive, y la que vast.ai tiene con la etiqueta de este equipo sin que ningún
        fichero la conozca durante GRACIA_S.
      · «limpiar» (al acabar la sesión): además, todas las guardadas y lo que no conoce nadie sin esperar la gracia (menos lo
        de menos de ALQUILER_S, que puede ser un alquiler en curso de otra orden).
      · «todas» (`limpiar --todas`): todo lo de este equipo, también lo que está trabajando.
    Lo de otro equipo u otro uso de la cuenta, nunca (_mia). Devuelve cuántas destruyó."""
    ahora = time.time()
    vivas: dict[int, dict] | None
    try:                    # la lista antes que los ficheros: lo que se alquile después de leerla no está en ella
        vivas = {int(m["id"]): m for m in _instancias() if m.get("id") is not None and _mia(m.get("label"))}
    except Fallo as e:
        vivas = None
        if isinstance(e, SinClave):
            raise
        di(f"⚠ no veo las máquinas de la cuenta: {e}"[:300])
    fuera: dict[int, dict] = {}
    nadie: list[int] = []
    se_quedan: dict[int, str] = {}
    with _Cerrojo():
        guardadas = _lee(GUARDADAS, [])
        caducadas = [g for g in guardadas if modo != "repaso" or ahora - float(g.get("libre") or 0) > GUARDAR_S + CADUCA_S]
        _escribe(GUARDADAS, [g for g in guardadas if g not in caducadas])
        cogidas, muertas = [], []
        for x in _lee(EN_USO, []):
            (cogidas if modo != "todas" and _vivo(int(x.get("pid") or 0)) else muertas).append(x)
        _escribe(EN_USO, cogidas)
        conocidas = {int(x["iid"]) for x in cogidas} | {int(g["iid"]) for g in guardadas if g not in caducadas}
        se_quedan = {int(x["iid"]): str(x.get("trabajo")) for x in cogidas}
        for g in caducadas:
            s = round(ahora - float(g.get("libre") or ahora))
            fuera[int(g["iid"])] = {"trabajo": g.get("trabajo"), "video": g.get("video"), "maquina": g.get("maquina"),
                                    "segundos": s, "coste": round(float(g.get("dph") or 0) * s / 3600, 4),
                                    "estado": "guardada, " + ("su vigía no la destruyó" if modo == "repaso" else "al limpiar")}
        for x in muertas:
            iid = int(x["iid"])
            if iid not in conocidas and iid not in fuera:
                fuera[iid] = {"trabajo": x.get("trabajo"), "desde": float(x.get("desde") or ahora),
                              "estado": "en uso, con --todas" if modo == "todas" else "cogida por un proceso que ya no vive"}
        sd = _sin_dueno()
        if vivas is not None:
            for k in list(sd):
                if int(k) not in vivas or int(k) in conocidas or int(k) in fuera:
                    del sd[k]
            for iid, m in vivas.items():
                if iid in conocidas or iid in fuera:
                    continue
                e = sd.setdefault(str(iid), {"visto": ahora})
                try:
                    edad = ahora - float(m["start_date"])
                except (KeyError, TypeError, ValueError):
                    edad = float("inf")
                sin_s = ahora - float(e.get("visto") or ahora)
                if (modo == "todas" or e.get("ya") or (modo == "repaso" and sin_s >= GRACIA_S)
                        or (modo == "limpiar" and max(edad, sin_s) >= ALQUILER_S)):
                    nadie.append(iid)
        else:
            nadie = [int(k) for k, e in sd.items() if e.get("ya") and int(k) not in conocidas and int(k) not in fuera]
        _escribe(SIN_DUENO, sd)
    if modo == "limpiar":
        for iid, quien in se_quedan.items():
            if vivas is None or iid in vivas:
                di(f"la máquina {iid} está trabajando ({quien}): se queda")
    n = 0
    for iid, f in fuera.items():
        m = (vivas or {}).get(iid)
        if vivas is not None and m is None and _ya_no_esta(iid):
            continue
        if "desde" in f:
            s = round(time.time() - f.pop("desde"))
            f.update(segundos=s, coste=round(_dph(iid, m) * s / 3600, 4), maquina=_ficha(m))
        destruida = destruir(iid)
        if not destruida:
            with _Cerrojo():
                _al_repaso(iid)
        _apunta({"instancia": iid, **f})
        n += destruida
        di(f"{'destruida' if destruida else '⚠ sin destruir'} la máquina {iid}: {f['estado']}")
    for iid in nadie:
        m = (vivas or {}).get(iid) or {}
        with _Cerrojo():    # otra vez, justo antes: que no la haya apuntado nadie mientras tanto
            if iid in _conocidas():
                sd = _sin_dueno()
                sd.pop(str(iid), None)
                _escribe(SIN_DUENO, sd)
                continue
            visto = float((_sin_dueno().get(str(iid)) or {}).get("visto") or ahora)
        destruida = destruir(iid)
        with _Cerrojo():
            sd = _sin_dueno()
            if destruida:
                sd.pop(str(iid), None)
            else:
                sd[str(iid)] = {"visto": visto, "ya": True}
            _escribe(SIN_DUENO, sd)
        if not destruida:
            continue
        n += 1
        s = round(time.time() - visto)
        etiqueta = str(m.get("label") or "")
        _apunta({"trabajo": etiqueta[len(ETIQUETA) + 1:] or None, "maquina": _ficha(m), "instancia": iid,
                 "estado": "sin dueño, destruida " + ("en el repaso" if modo == "repaso" else "al limpiar"), "segundos": s,
                 "coste": round(_dph(iid, m) * s / 3600, 4)})
        di(f"destruida la máquina {iid} ({etiqueta or 'sin etiqueta'}), que seguía encendida sin dueño")
    return n


def limpiar(todas: bool = False) -> int:
    return _barrer("todas" if todas else "limpiar")


# --------------------------------------------------------------------------------------------------- la orden

def _comprueba_tope(dph: float, max_min: float) -> None:
    gastado = gastado_hoy()
    peor = dph * max_min / 60 * REAL_SOBRE_LIBRO
    if gastado + peor > tope():
        raise Tope(f"el tope del día ({dinero(tope())}) no deja: hoy van {dinero(gastado)} y esta orden podría costar "
                   f"hasta {dinero(peor)} (nube.py tope <dólares> lo cambia)")


def _comprueba_saldo() -> None:
    try:
        s = saldo()
    except NoContesta:
        raise
    except Fallo as e:
        if e.pausa:                             # (la clave no vale)
            raise
        return                                  # sin saber el saldo no se para nada: vast.ai dirá que no si no hay
    if s is not None and s < SALDO_MIN:
        raise SinSaldo(f"no hay saldo en vast.ai ({dinero(s)}): recárgalo en cloud.vast.ai → Billing")


def _carpeta_orden(nombre: str) -> Path:
    d = ORDENES / f"{_sello()}-{_limpio(nombre, 50)}"
    d.mkdir(parents=True, exist_ok=True)
    try:                                        # se quedan las 40 últimas
        viejas = sorted((x for x in ORDENES.iterdir() if x.is_dir()), key=lambda x: x.name)[:-40]
        for x in viejas:
            shutil.rmtree(x, ignore_errors=True)
    except OSError:
        pass
    return d


def _log(salida: Path, texto: str) -> None:
    with (salida / "nube.log").open("a", encoding="utf-8") as f:
        f.write(f"{time.strftime('%H:%M:%S')} {texto}\n")


def _candidatas(g: dict | None):
    if g:
        yield g["oferta"], g
    lista = ofertas(6)
    if not lista and not g:
        raise SinOfertas("ahora no hay ninguna máquina de vast.ai que sirva (tarjeta de 8 GB, 8 hilos, ≤ 0,60 $/h)")
    for o in lista:
        yield o, None


def _corre_orden(destino: list, paquete: Path, orden: str, salida: Path, max_s: int, oferta: dict, fila: dict) -> int:
    t = time.time()
    subir(destino, paquete)
    fila["subir_s"] = round(time.time() - t)
    maq = (f"export MAQ_HILOS={int(float(oferta.get('cpu_cores_effective') or 0))} "
           f"MAQ_RAM_GB={int(float(oferta.get('cpu_ram') or 0) // 1024)} ORDEN={shlex.quote(orden)} && ")
    t = time.time()
    with (salida / "maquina.log").open("ab") as f:
        rc = subprocess.run(_ssh(destino) + [f"cd /trabajo && {maq}bash comun/entrada.sh {int(max_s)} {SOLA_S}"],
                            stdin=subprocess.DEVNULL, stdout=f, stderr=subprocess.STDOUT, timeout=max_s + 120,
                            **SIN_VENTANA).returncode
    fila["rc"], fila["orden_s"] = rc, round(time.time() - t)
    t = time.time()
    try:
        bajar(destino, salida)
    except (Fallo, OSError, tarfile.TarError, subprocess.SubprocessError) as e:
        fila["traer"] = f"no se pudo traer: {e}"[:300]
        if rc == 0:
            raise Fallo(f"la orden salió, pero no se pudo traer lo hecho: {e}") from e
    fila["bajar_s"] = round(time.time() - t)
    return rc


def correr(paquete: Path, orden: str, nombre: str, video: str | None, max_min: float = 30) -> tuple[dict, Path]:
    """La orden, en una máquina guardada si la hay y contesta, o en la primera oferta que arranque (hasta cinco). La que
    acaba bien (o cuyo fallo es del trabajo: rc 4) se guarda GUARDAR_S; la demás se destruye. Devuelve la fila del libro y
    la carpeta donde quedó lo que volvió. Lanza Fallo si no se pudo (sin clave, saldo u ofertas, tope, vast.ai caído)."""
    with _Turno(nombre):
        return _correr(paquete, orden, nombre, video, max_min)


def _correr(paquete: Path, orden: str, nombre: str, video: str | None, max_min: float) -> tuple[dict, Path]:
    pub = _preparado()
    salida = _carpeta_orden(nombre)
    try:
        _barrer("repaso")
    except SinClave:
        raise
    except Fallo as e:
        _log(salida, f"repaso: {e}")
    max_s = int(max_min * 60)
    g = _toma(nombre)
    recibida = False
    saldo_visto = False
    try:
        probadas = 0
        for oferta, guardada in _candidatas(g):
            if probadas >= 5:
                break
            probadas += 1
            dph = float(oferta.get("dph_total") or 0)
            _comprueba_tope(dph, max_min)
            if not guardada and not saldo_visto:
                _comprueba_saldo()
                saldo_visto = True
            maquina = {k: oferta.get(k) for k in ("id", "machine_id", "host_id", "gpu_name", "cpu_name", "cpu_cores_effective",
                                                  "cpu_ram", "geolocation", "dph_total")}
            fila = {"trabajo": nombre, "video": video, "maquina": maquina, "estado": "?"}
            t0 = time.time()
            iid, destino, guardar = 0, [], False
            if g is not None and guardada is g:
                recibida = True                 # desde aquí, la guarda o la destruye el finally
            try:
                if guardada:
                    iid, destino, t0 = int(guardada["iid"]), guardada["destino"], float(guardada["libre"])
                    di(f"la máquina de antes ({maquina['gpu_name']}, guardada {round((time.time() - t0) / 60)} min)")
                    r = subprocess.run(_ssh(destino) + ["pkill -9 -f '[c]hrome' ; pkill -9 -f '[h]yperframes' ; "
                                                        "pkill -9 -f '[b]lender-[0-9]' ; true"],
                                       stdin=subprocess.DEVNULL, capture_output=True, timeout=60, **SIN_VENTANA)
                    if r.returncode != 0:
                        raise Otra(f"la máquina {iid} de antes ya no contesta")
                else:
                    di(f"alquilo {maquina['gpu_name']} · {int(float(maquina['cpu_cores_effective'] or 0))} hilos · "
                       f"{maquina['geolocation']} · {dinero(dph)}/h")
                    iid = crear(oferta, f"{ETIQUETA}-{_limpio(nombre, 30)}", pub)
                    with _Cerrojo():
                        _uso(iid, nombre)
                    # al libro ya: si este proceso muere, la factura de esta máquina sigue sabiendo de quién es
                    _apunta({"trabajo": nombre, "video": video, "maquina": maquina, "instancia": iid, "estado": "alquilada",
                             "coste": 0})
                    fila["instancia"] = iid
                    try:
                        destino = esperar(iid)
                    except Otra:
                        _apunta_mala(oferta, 24)
                        raise
                    fila["arranque_s"] = round(time.time() - t0)
                    r = subprocess.run(_ssh(destino) + ["ls /usr/lib/x86_64-linux-gnu/libEGL_nvidia.so.* >/dev/null 2>&1"],
                                       stdin=subprocess.DEVNULL, capture_output=True, timeout=60, **SIN_VENTANA)
                    if r.returncode != 0:
                        _apunta_mala(oferta, 24 * 30, anfitrion=False)
                        raise Otra("da la tarjeta sin la parte de gráficos del driver (libEGL_nvidia)")
                    di(f"contesta en {fila['arranque_s']} s")
                fila["instancia"] = iid
                rc = _corre_orden(destino, paquete, orden, salida, max_s, oferta, fila)
                di(f"subir {fila['subir_s']} s · la orden {fila['orden_s']} s · bajar {fila.get('bajar_s', '?')} s")
                fila["estado"] = "hecho" if rc == 0 else f"falló (rc {rc})"
                guardar = rc in (0, 4) and GUARDAR_S > 0
                return fila, salida
            except Otra as e:
                fila["estado"] = f"no arrancó: {e}"
                _log(salida, f"{e}: pruebo otra")
                di(f"{str(e)[:160]}: pruebo otra")
                continue
            except subprocess.TimeoutExpired:
                fila["estado"] = f"cortada a los {max_min:g} min"
                return fila, salida
            finally:
                if iid:
                    if guardar:
                        try:
                            _guarda({"iid": iid, "destino": destino, "oferta": oferta, "maquina": maquina, "dph": dph,
                                     "trabajo": nombre, "video": video})
                        except Exception as e:      # (sin cerrojo, o sin poder lanzar su vigía): nada se queda sin vigilar
                            _log(salida, f"no pude dejarla guardada ({type(e).__name__}: {e}): la destruyo")
                            guardar = False
                    destruida = False if guardar else destruir(iid)
                    with _Cerrojo():
                        _uso(iid, None)
                        if not guardar and not destruida:
                            _al_repaso(iid)
                    fila["segundos"] = round(time.time() - t0)
                    fila["coste"] = round(dph * fila["segundos"] / 3600, 4)
                    _apunta(fila)
                    if guardar:
                        di(f"máquina guardada {GUARDAR_S // 60} min para la orden siguiente")
        if not probadas:
            raise SinOfertas("ahora no hay ninguna máquina de vast.ai que sirva")
        raise SinOfertas(f"ninguna de las {probadas} máquinas que se probaron arrancó")
    except BaseException as e:
        if g is not None and not recibida:      # la guardada que tomó y no llegó a usar: fuera ya
            _suelta(g, f"sin usar: {str(e)[:120] or type(e).__name__}")
        raise


def _final(fila: dict, video: str | None) -> None:
    di(linea_gasto(float(fila.get("coste") or 0), video))


# --------------------------------------------------------------------------------------------------- lote (HyperFrames)

def _hyperframes() -> str:
    import anim                                 # la versión fijada del kit: 'hyperframes@0.8.34'
    return anim.HYPERFRAMES


def _fuera_work(work: Path):
    """Lo que no viaja de una carpeta de HyperFrames: fotos y renders de antes, y los vídeos que su index.html no usa."""
    try:
        html = (work / "index.html").read_text(encoding="utf-8", errors="replace")
    except OSError:
        html = ""

    def fuera(r: Path) -> bool:
        if r.parts[0] in ("snapshots", "renders", ".debug") or ".parcial." in r.name:
            return True
        return r.suffix.lower() in VIDEO_EXT and r.name not in html
    return fuera


def lote(trabajos: list[dict], nombre: str = "lote", video: str | None = None, par: int = 0) -> list[int]:
    """Varias carpetas de HyperFrames en una sola orden. trabajos: [{"work", "out", "fps", "calidad"}]. Deja cada vídeo en
    su «out» (con fecha de ahora) y devuelve los índices de los que volvieron. Lanza Fallo si la nube no se pudo usar."""
    if not trabajos:
        return []
    _listo()
    for d in trabajos:
        if not (Path(d["work"]) / "index.html").is_file():
            raise Fallo(f"no hay {Path(d['work']) / 'index.html'}")
    hf = _hyperframes()
    ids = [f"{i:03d}-{_limpio(Path(d['out']).stem)}" for i, d in enumerate(trabajos)]
    with tempfile.TemporaryDirectory(prefix="nube-") as tmp:
        paquete = Path(tmp) / "trabajo.tar"
        with tarfile.open(paquete, "w") as t:
            _comunes(t)
            _mete_lf(t, RECETAS / "preparar.sh", "kit/preparar.sh")
            _mete_lf(t, RECETAS / "lote.sh", "receta.sh")
            e = Empaquetador(t)
            for c, d in zip(ids, trabajos):
                w = Path(d["work"])
                e.carpeta(w, f"clips/{c}", fuera=_fuera_work(w))
                calidad = str(d.get("calidad") or "high")
                if not re.fullmatch(r"[a-z]+", calidad):
                    raise Fallo(f"calidad rara: {calidad}")
                _mete_texto(t, f"{int(d.get('fps') or 30)} {calidad}\n", f"clips/{c}/.render")
        di(f"{len(trabajos)} plano(s) a una máquina de vast.ai (paquete de {paquete.stat().st_size / 1e6:.1f} MB)")
        orden = f"HF_VERSION={hf.split('@')[1]} CLIPS_PAR={int(par)} CLIPS_WORKERS=2 bash receta.sh"
        fila, salida = correr(paquete, orden, f"lote-{nombre}", video, min(75, 10 + 1.3 * len(trabajos)))
    hechos, faltan = [], []
    for i, (c, d) in enumerate(zip(ids, trabajos)):
        mp4, out = salida / f"{c}.mp4", Path(d["out"])
        if mp4.is_file() and mp4.stat().st_size > 1000:
            out.parent.mkdir(parents=True, exist_ok=True)
            parcial = out.with_name(out.stem + ".parcial.mp4")
            shutil.move(str(mp4), str(parcial))
            os.replace(parcial, out)
            os.utime(out, None)                 # con la fecha de ahora (anim-comparativa mira que sea nuevo)
            hechos.append(i)
        else:
            faltan.append(out.name)
    di(f"✓ {len(hechos)} de {len(trabajos)} vídeo(s) de vuelta" if hechos else "✗ no volvió ningún vídeo")
    if faltan:
        di(f"no salieron: {', '.join(faltan)} (registros en {salida})")
    _final(fila, video)
    return hechos


def _pinta_aqui(work: Path, out: Path, fps: int, calidad: str) -> bool:
    """Un plano de un lote, pintado en este ordenador con el guardián (como anim-comparativa sin la nube)."""
    import anim
    import seguro
    hecho = work.parent / f"{work.name}.parcial.mp4"     # HyperFrames deja sus temporales junto a la salida: ruta corta
    hecho.unlink(missing_ok=True)
    with seguro.turno(f"render {out.name}", out.parent):
        r = anim.hyperframes("render", work, "-o", hecho, "--fps", fps, "-q", calidad, limite=3600)
    if r.returncode or not hecho.exists() or hecho.stat().st_size < 1000:
        hecho.unlink(missing_ok=True)
        print(f"falló el render de {work.name}:\n{(r.stdout or '')[-1500:]}\n{(r.stderr or '')[-1500:]}", flush=True)
        return False
    out.parent.mkdir(parents=True, exist_ok=True)
    parcial = out.with_name(out.stem + ".parcial.mp4")
    shutil.move(str(hecho), str(parcial))
    os.replace(parcial, out)
    return True


# --------------------------------------------------------------------------------------------------- los enganches

_solo_local = False             # (en este proceso: lo que queda va aquí, sin volver a preguntar a la nube)


def _sin_local() -> bool:
    return os.environ.get("ANIM_NUBE_SIN_LOCAL", "").strip() == "1"


def intenta(f, que: str = "el render"):
    """Lo que hacen los enganches: f() en la nube, o None si no se pudo (dicho en una línea). Con ANIM_NUBE_SIN_LOCAL=1, en
    vez de None, sale con error: ese ordenador no pinta."""
    global _solo_local
    if _solo_local:
        return None
    p = _pausa()
    motivo = None
    if p:
        motivo = f"{p.get('motivo')} (no vuelvo a probar hasta las {time.strftime('%H:%M', time.localtime(float(p['hasta'])))})"
    else:
        try:
            return f()
        except Fallo as e:
            _pon_pausa(e)
            motivo = str(e)
        except Exception as e:                  # lo que sea: la nube nunca para un render (sus finally ya soltaron la máquina)
            motivo = f"{type(e).__name__}: {str(e)[:300]}"
    if _sin_local():
        raise SystemExit(f"[nube] ✗ {motivo}. Con ANIM_NUBE_SIN_LOCAL=1 no pinto {que} aquí.")
    di(f"{motivo}: sigo en local, con el guardián")
    _solo_local = True
    return None


def render_clip(work, out, dur: float = 8.0) -> bool:
    """El enganche de anim.render() con ANIM_RENDER=nube: un plano de un build.py. True si el clip ya está en `out`."""
    import anim
    out = Path(out)
    r = intenta(lambda: lote([{"work": str(work), "out": str(out), "fps": anim.FPS, "calidad": "high"}],
                             nombre=_limpio(out.stem), video=_video_de(out)))
    if r == [0]:
        return True
    if r is not None:                           # la nube contestó pero el plano no salió: aquí, con el guardián
        if _sin_local():
            raise SystemExit(f"[nube] ✗ {out.name} no salió en la nube. Con ANIM_NUBE_SIN_LOCAL=1 no lo pinto aquí.")
        di(f"{out.name} no salió en la nube: lo pinto aquí, con el guardián")
    return False


def build_varios(anim, template, defaults, duration, three, check, args: list[str]) -> bool:
    """El enganche de anim.build() con ANIM_RENDER=nube y varios specs en la misma orden (`build.py planos/*.json`): cada
    plano se prepara aquí (el builder comprueba su spec antes de gastar nada), los que faltan o cambiaron van juntos en una
    sola orden, y después cada uno pasa otra vez por anim.build entero, que encuentra su clip ya hecho y deja su huella y su
    hoja como siempre. Lo que no vuelva se pinta aquí, con el guardián. False: no es para esto (un spec, u otras opciones
    como --snap o --preparar), y build sigue como siempre."""
    global _solo_local
    specs = [a for a in args if a.lower().endswith(".json")]
    if len(specs) < 2 or any(a not in specs and a != "--rehacer" for a in args):
        return False
    extra = ["--rehacer"] if "--rehacer" in args else []
    recogidos: dict[str, tuple[Path, Path, float]] = {}

    class _Recogido(Exception):
        pass

    def recoge(work, out, dur=8.0):
        recogidos[s] = (Path(work), Path(out), float(dur))
        raise _Recogido()

    def termina(work, out, dur=8.0):
        if Path(out) not in vueltos:
            real(work, out, dur)                # aquí, con el guardián (la nube ya no se vuelve a preguntar)
    real, argv, vueltos = anim.render, list(sys.argv), set()
    try:
        anim.render = recoge
        for s in specs:                         # 1: preparar y ver cuáles hay que pintar
            sys.argv = [argv[0], s, *extra]
            try:
                anim.build(template, defaults, duration=duration, three=three, check=check)
            except _Recogido:
                pass
        if recogidos:
            lista = list(recogidos.values())
            di(f"{len(lista)} de {len(specs)} planos por pintar")
            r = intenta(lambda: lote([{"work": str(w), "out": str(o), "fps": anim.FPS, "calidad": "high"} for w, o, _ in lista],
                                     nombre=_limpio(Path(specs[0]).resolve().parent.name or "planos"),
                                     video=_video_de(lista[0][1])))
            vueltos = {lista[i][1] for i in (r or [])}
            faltan = [o.name for _, o, _ in lista if o not in vueltos]
            if faltan and _sin_local():
                raise SystemExit(f"[nube] ✗ no salieron en la nube: {', '.join(faltan)}. Con ANIM_NUBE_SIN_LOCAL=1 no los "
                                 f"pinto aquí.")
            _solo_local = True
            anim.render = termina
            for s in recogidos:                 # 2: cada uno, como un build.py normal (huella, hoja y «done:»)
                sys.argv = [argv[0], s, *extra]
                anim.build(template, defaults, duration=duration, three=three, check=check)
    finally:
        anim.render = real
        sys.argv = argv
    return True


# --------------------------------------------------------------------------------------------------- montaje

KIT_MONTAJE = ("corto.py", "seguro.py", "subtitulos.py")


def _ficheros_montaje(P: Path) -> list[str]:
    """Lo que corto.py necesita del proyecto, en rutas relativas a P: el plan, las palabras y cada clip o imagen del plan."""
    if not (P / "montaje.json").is_file():
        raise Fallo(f"no hay {P / 'montaje.json'}")
    rels = {"montaje.json"}
    if (P / "voz" / "palabras.json").is_file():
        rels.add("voz/palabras.json")
    plan = json.loads((P / "montaje.json").read_text(encoding="utf-8"))
    for p in plan.get("planos", []):
        for k in ("clip", "imagen"):
            if p.get(k):
                f = (P / p[k]).resolve()
                if not f.is_file():
                    raise Fallo(f"montaje.json pide {p[k]} y no está en {P}")
                try:
                    rels.add(f.relative_to(P.resolve()).as_posix())
                except ValueError:
                    raise Fallo(f"montaje.json pide {p[k]}, fuera de la carpeta del vídeo") from None
    return sorted(rels)


def montaje(P: Path, previa: bool = False) -> Path:
    """La imagen del montaje (corto.py --sin-mezcla) en una máquina con todos sus hilos → P/renders/render.mp4 (o previa).
    Lanza Fallo si no se pudo."""
    P = Path(P).resolve()
    _listo()
    rels = _ficheros_montaje(P)
    peso = sum((P / r).stat().st_size for r in rels) / 1e6
    destino = P / "renders" / ("previa.mp4" if previa else "render.mp4")
    with tempfile.TemporaryDirectory(prefix="nube-") as tmp:
        paquete = Path(tmp) / "trabajo.tar"
        with tarfile.open(paquete, "w") as t:
            _comunes(t)
            _mete_lf(t, RECETAS / "montaje.sh", "receta.sh")
            for f in KIT_MONTAJE:
                _mete_lf(t, KIT / f, f"anim/{f}")
            Empaquetador(t).carpeta(KIT / "fonts", "anim/fonts")
            for r in rels:
                _mete_fichero(t, P / r, f"P/{r}")
        di(f"montaje de {P.name} a una máquina de vast.ai ({len(rels)} ficheros, {peso:.0f} MB)")
        fila, salida = correr(paquete, f"MONTAJE_PREVIA={1 if previa else 0} bash receta.sh", f"montaje-{P.name}", P.name,
                              25)
    vuelto = salida / "P" / "renders" / destino.name
    if not (vuelto.is_file() and vuelto.stat().st_size > 1000):
        log = salida / "montaje.log"
        cola = "\n".join(log.read_text(encoding="utf-8", errors="replace").splitlines()[-25:]) if log.exists() else ""
        _final(fila, P.name)
        raise Fallo(f"el montaje no salió en la nube ({fila.get('estado')}; registro en {salida})" + (f":\n{cola}" if cola else ""))
    destino.parent.mkdir(parents=True, exist_ok=True)
    parcial = destino.with_name(destino.stem + ".parcial.mp4")
    shutil.move(str(vuelto), str(parcial))
    os.replace(parcial, destino)
    if (salida / "P" / "subtitulos.ass").is_file():
        os.replace(salida / "P" / "subtitulos.ass", P / "subtitulos.ass")
    tiempos = (salida / "tiempos.txt").read_text(encoding="utf-8", errors="replace").strip() if (salida / "tiempos.txt").exists() else ""
    di(f"✓ {destino}" + (f" · {tiempos.replace(chr(10), ' · ')}" if tiempos else ""))
    _final(fila, P.name)
    return destino


def montaje_corto(proyecto, previa: bool = False) -> Path | None:
    """El enganche de corto.py con ANIM_RENDER=nube: la imagen, montada allí. None: se monta aquí, como siempre."""
    return intenta(lambda: montaje(Path(proyecto), previa), "el montaje")


# --------------------------------------------------------------------------------------------------- blender

def _fuera_escena(r: Path) -> bool:
    if r.suffix.lower() in VIDEO_EXT + (".wav", ".mp3", ".m4a", ".blend1") or ".parcial." in r.name:
        return True
    return any(x in ("__pycache__", ".work", ".nube", "renders", "referencia", "node_modules", ".git")
               or x.endswith((".fotogramas", ".snaps")) for x in r.parts)


def _polyhaven_de(*ficheros: Path) -> list[str]:
    """Los recursos de Poly Haven bajados aquí (~/.animaciones-ia/polyhaven/<id>) que nombran la escena o el .blend."""
    if not POLYHAVEN.is_dir():
        return []
    ids = [d.name for d in POLYHAVEN.iterdir() if d.is_dir()]
    datos = b"".join(f.read_bytes() for f in ficheros if f and f.is_file())
    return sorted(i for i in ids if i.encode() in datos)


def _paquete_blender(trabajos: list[dict], destino: Path) -> list[str]:
    r3d = SKILLS / "anim-render-3d" / "blender"
    if not (r3d / "rodaje.py").is_file():
        raise Fallo(f"falta {r3d / 'rodaje.py'} (la skill anim-render-3d en la copia de trabajo)")
    salidas = []
    with tarfile.open(destino, "w") as t:
        _comunes(t)
        _mete_lf(t, RECETAS / "blender.sh", "receta.sh")
        e = Empaquetador(t)
        e.carpeta(r3d, "s/anim-render-3d/blender", fuera=lambda r: "__pycache__" in r.parts)
        _mete_lf(t, KIT / "seguro.py", "s/animaciones/kit/seguro.py")
        carpetas: dict[Path, str] = {r3d.resolve(): "s/anim-render-3d/blender"}

        def sitio(f: Path) -> str:
            c = f.resolve().parent
            if c not in carpetas:
                peso = sum(x.stat().st_size for x in c.rglob("*") if x.is_file() and not _fuera_escena(x.relative_to(c)))
                if peso > MAX_ESCENA:
                    raise Fallo(f"la carpeta de la escena ({c}) pesa {peso / 1e9:.1f} GB: pon la escena y sus recursos en "
                                f"una carpeta suya")
                carpetas[c] = f"p/{len(carpetas)}"
                e.carpeta(c, carpetas[c], fuera=_fuera_escena)
            return f"{carpetas[c]}/{f.name}"
        lineas, ph = [], set()
        for i, d in enumerate(trabajos):
            sal = f"o/{i:03d}/{d['salida'].name}"     # su carpeta: lo que la escena deje junto a la salida vuelve también
            salidas.append(sal)
            lineas.append(json.dumps({"escena": sitio(d["escena"]), "blend": sitio(d["blend"]) if d.get("blend") else "",
                                      "salida": sal, "args": [str(a) for a in d["args"]]}, ensure_ascii=False))
            ph |= set(_polyhaven_de(d["escena"], d.get("blend")))
        for i in sorted(ph):
            e.carpeta(POLYHAVEN / i, f"h/polyhaven/{i}")
        _mete_texto(t, "\n".join(lineas) + "\n", "trabajos.jsonl")
    return salidas


def blender(trabajos: list[dict], nombre: str = "blender", max_min: float = 45, serie: str = "4.2") -> list[int]:
    """Escenas de Blender en una máquina. trabajos: [{"escena": Path, "blend": Path | None, "salida": Path, "args": [...]}].
    Lo que cada escena deja junto a su salida (fotos de varios planos: foto-01-1.png...) vuelve junto a la «salida» de aquí.
    Devuelve los índices de las que salieron. Lanza Fallo si la nube no se pudo usar."""
    for d in trabajos:
        for k in ("escena", "blend"):
            if d.get(k) and not Path(d[k]).is_file():
                raise Fallo(f"no existe {d[k]}")
    if not re.fullmatch(r"\d+\.\d+", serie):
        serie = "4.2"
    _listo()
    video = _video_de(trabajos[0]["salida"])
    with tempfile.TemporaryDirectory(prefix="nube-") as tmp:
        paquete = Path(tmp) / "trabajo.tar"
        salidas = _paquete_blender(trabajos, paquete)
        di(f"{len(trabajos)} escena(s) de Blender {serie} a una máquina de vast.ai "
           f"(paquete de {paquete.stat().st_size / 1e6:.1f} MB)")
        fila, salida = correr(paquete, f"BLENDER_SERIE={serie} bash receta.sh", nombre, video, max_min)
    hechos = []
    bien = set((salida / "hechos.txt").read_text(encoding="utf-8").splitlines()) if (salida / "hechos.txt").exists() else set()
    for i, (sal, d) in enumerate(zip(salidas, trabajos)):
        dest = Path(d["salida"])
        vueltos = [f for f in sorted((salida / sal).parent.glob("*")) if f.is_file() and ".parcial." not in f.name]
        if sal not in bien or not vueltos:
            di(f"✗ no salió {dest.name} (registro: {salida / 'blender.log'})")
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        for f in vueltos:
            final = dest.parent / f.name
            parcial = final.with_name(final.stem + ".parcial" + final.suffix)
            shutil.move(str(f), str(parcial))
            os.replace(parcial, final)
        hechos.append(i)
        di(f"✓ {dest}" + (f" (y {len(vueltos) - 1} fichero(s) más a su lado)" if len(vueltos) > 1 else ""))
    if len(hechos) < len(trabajos) and (salida / "blender.log").exists():
        print("\n".join((salida / "blender.log").read_text(encoding="utf-8", errors="replace").splitlines()[-30:]), flush=True)
    _final(fila, video)
    return hechos


def _blender_aqui() -> str | None:
    """El Blender de este ordenador, para seguir en local si la nube no puede."""
    b = shutil.which("blender")
    if b:
        return b
    for patron in (Path(os.environ.get("ProgramFiles") or r"C:\Program Files") / "Blender Foundation",):
        if patron.is_dir():
            hallados = sorted(patron.glob("*/blender.exe"))
            if hallados:
                return str(hallados[-1])
    mac = Path("/Applications/Blender.app/Contents/MacOS/Blender")
    return str(mac) if mac.exists() else None


def _blender_local(d: dict) -> bool:
    b = _blender_aqui()
    if not b:
        di(f"no hay Blender en este ordenador para pintar {d['salida'].name} aquí")
        return False
    env = {k: v for k, v in os.environ.items() if k != "ANIM_RENDER"}
    orden = [b, "-b", *([str(d["blend"])] if d.get("blend") else []), "-P", str(d["escena"]), "--", str(d["salida"]),
             *map(str, d["args"])]
    # (en primer plano y en la misma consola, como cualquier render del kit: su salida se ve)
    return subprocess.run(orden, env=env).returncode == 0 and Path(d["salida"]).exists()


def blender_lote(trabajos: list[dict], maquinas: int, max_min: float, serie: str) -> list[int]:
    """Varias escenas repartidas en `maquinas` máquinas a la vez (cada una su orden)."""
    maquinas = max(1, min(maquinas, len(trabajos)))
    _listo()
    _comprueba_tope(PERFIL["dph"] * maquinas, max_min)     # las N a la vez, al precio más alto que se acepta
    grupos = [list(range(len(trabajos)))[i::maquinas] for i in range(maquinas)]
    hechos: list[int] = []
    cerrojo = threading.Lock()

    def uno(k: int) -> None:
        try:
            r = blender([trabajos[i] for i in grupos[k]], f"blender{k + 1}", max_min, serie)
            with cerrojo:
                hechos.extend(grupos[k][j] for j in r)
        except Fallo as e:
            di(f"máquina {k + 1}: {e}")
        except Exception as e:                  # un grupo que falla no para a los demás
            di(f"máquina {k + 1}: {type(e).__name__}: {e}")
    hilos = [threading.Thread(target=uno, args=(k,)) for k in range(maquinas)]
    for k, h in enumerate(hilos):
        h.start()
        time.sleep(4 if k < maquinas - 1 else 0)    # que no pidan la misma oferta a la vez
    for h in hilos:
        h.join()
    return sorted(hechos)


# --------------------------------------------------------------------------------------------------- informes

def linea_estado() -> str:
    """Para estado.py: una línea, sin preguntar nada a vast.ai."""
    gs = [g for g in _lee(GUARDADAS, []) if time.time() - float(g.get("libre") or 0) < GUARDAR_S]
    p = _pausa()
    return (f"con ANIM_RENDER=nube · tope {dinero(tope())}/día · hoy {dinero(gastado_hoy())}"
            + (f" · {len(gs)} máquina(s) guardada(s)" if gs else "")
            + (f" · en pausa: {p.get('motivo')}" if p else ""))


def estado() -> int:
    if not clave("VAST_API_KEY", obligatoria=False):
        print("clave de vast.ai: no está (es opcional): todo se pinta en este ordenador")
        return 0
    print(f"clave de vast.ai: puesta · tope del día {dinero(tope())} · hoy {dinero(gastado_hoy())} (estimado)")
    ahora = time.time()
    for g in _lee(GUARDADAS, []):
        queda = GUARDAR_S - (ahora - float(g.get("libre") or 0))
        print(f"  guardada: máquina {g.get('iid')} ({(g.get('maquina') or {}).get('gpu_name')}, {dinero(float(g.get('dph') or 0))}/h)"
              + (f", la apaga su vigía en {max(0, round(queda / 60))} min" if queda > 0 else ", su tiempo pasó: la apaga `limpiar`"))
    for x in _lee(EN_USO, []):
        print(f"  trabajando: máquina {x.get('iid')} ({x.get('trabajo')})"
              + ("" if _vivo(int(x.get("pid") or 0)) else " · su orden ya no vive: la apaga `limpiar`"))
    p = _pausa()
    try:
        s = saldo()
        if s is not None:
            print(f"saldo en vast.ai: {dinero(s)}")
            if p and s >= SALDO_MIN and "saldo" in str(p.get("motivo")):
                _quita_pausa()
                p = None
        mias = [m for m in _instancias() if _mia(m.get("label"))]
        print(f"máquinas de este equipo encendidas en tu cuenta: {len(mias)}"
              + "".join(f"\n  {m.get('id')} {m.get('gpu_name')} · {m.get('actual_status')} · "
                        f"{dinero(float(m.get('dph_total') or 0))}/h · {m.get('label')}" for m in mias))
    except Fallo as e:
        print(f"vast.ai: {e}")
    if p:
        print(f"en pausa hasta las {time.strftime('%H:%M', time.localtime(float(p['hasta'])))}: {p.get('motivo')}")
    return 0


def gasto(dias: int, real: bool) -> int:
    por_dia: dict = {}
    for f in libro(dias):
        d = por_dia.setdefault(str(f.get("dia")), {})
        v = f.get("video") or f.get("trabajo") or "?"
        d[v] = d.get(v, 0) + float(f.get("coste") or 0) * REAL_SOBRE_LIBRO
    print(f"lo gastado en vast.ai, {dias} día(s) (estimado: la tarjeta × {REAL_SOBRE_LIBRO:g} por disco y red):")
    for dia in sorted(por_dia):
        print(f"{dia}: {dinero(sum(por_dia[dia].values()))}")
        for v, c in sorted(por_dia[dia].items(), key=lambda x: -x[1]):
            print(f"    {dinero(c)}  {v}")
    print(f"total: {dinero(sum(sum(d.values()) for d in por_dia.values()))}")
    if real:
        mias = {int(f["instancia"]) for f in libro(dias + 1) if f.get("instancia")}
        desde = datetime.combine(date.today() - timedelta(days=dias - 1), datetime.min.time()).timestamp()
        d = _api("GET", "/v0/users/me/invoices/?owner=me&inc_charges=true", timeout=90)
        tot, conceptos = 0.0, {}
        for c in d.get("invoices") or []:
            try:
                iid = int(c.get("instance_id") or 0)
            except (TypeError, ValueError):
                continue
            if c.get("type") != "charge" or iid not in mias or float(c.get("timestamp") or 0) < desde:
                continue
            a = float(c.get("amount") or 0)
            tot += a
            palabras = str(c.get("description", "")).split()
            k = {"GPU": "tarjeta", "storage": "disco", "download": "bajada", "upload": "subida"}.get(
                palabras[2] if len(palabras) > 2 else "", "otro")
            conceptos[k] = conceptos.get(k, 0) + a
        print(f"facturado de verdad por esas máquinas: {dinero(tot)}"
              + (" (" + ", ".join(f"{k} {dinero(v)}" for k, v in sorted(conceptos.items(), key=lambda x: -x[1])) + ")"
                 if conceptos else "") + "; vast.ai factura por días: lo último puede no estar todavía")
    return 0


# --------------------------------------------------------------------------------------------------- órdenes

def _saca(args: list[str], nombre: str, valor: bool = True, defecto=None):
    """Saca una opción de la lista (antes del «--»), donde esté."""
    corte = args.index("--") if "--" in args else len(args)
    if nombre in args[:corte]:
        i = args.index(nombre)
        if valor:
            v = args[i + 1] if i + 1 < len(args) else defecto
            del args[i:i + 2]
            return v
        del args[i]
        return True
    return defecto if valor else False


def main(argv: list[str]) -> int:
    for s in (sys.stdout, sys.stderr):
        try:
            s.reconfigure(encoding="utf-8", errors="replace")    # type: ignore[union-attr]
        except Exception:
            pass
    if not argv or argv[0] in ("-h", "--help", "ayuda"):
        print(__doc__)
        return 0 if argv else 2
    orden, a = argv[0], list(argv[1:])
    if "-h" in a or "--help" in a:
        print(__doc__)
        return 0
    if orden == "vigia":
        vigia(int(a[0]), float(a[1]))
        return 0
    if orden == "estado":
        return estado()
    if orden == "tope":
        if a:
            v = float(a[0].replace(",", ".").rstrip("$").strip())
            if v <= 0:
                raise SystemExit("el tope va en dólares y mayor que 0: nube.py tope 5")
            _pon_ajuste("tope_dia", v)
        print(f"tope de gasto del día: {dinero(tope())}" + (" (por ANIM_NUBE_TOPE)" if os.environ.get("ANIM_NUBE_TOPE") else ""))
        return 0
    if orden == "gasto":
        return gasto(int(_saca(a, "--dias", defecto="7")), bool(_saca(a, "--real", valor=False)))
    if orden == "ofertas":
        lista = ofertas(12)
        if not lista:
            print("ahora no hay ninguna máquina que sirva")
        for o in lista:
            print(f"{dinero(float(o['dph_total']))}/h  {str(o.get('gpu_name')):16} {int(float(o.get('cpu_cores_effective') or 0)):3} hilos "
                  f"{int(float(o.get('cpu_ram') or 0) // 1024):3} GB  {o.get('geolocation')}")
        return 0
    if orden == "limpiar":
        n = limpiar(bool(_saca(a, "--todas", valor=False)))
        print(f"{n} máquina(s) destruida(s)")
        return 0
    if orden == "lote":
        nombre = _saca(a, "--nombre", defecto="lote")
        par = int(_saca(a, "--par", defecto="0"))
        if not a:
            raise SystemExit("lote <trabajos.json>")
        trabajos = json.loads(Path(a[0]).read_text(encoding="utf-8"))
        for d in trabajos:
            d["work"], d["out"] = str(Path(d["work"]).resolve()), str(Path(d["out"]).resolve())
        if not trabajos:
            di("nada que pintar")
            return 0
        hechos = set(intenta(lambda: lote(trabajos, _limpio(nombre), None, par), "este lote") or [])
        faltan = [i for i in range(len(trabajos)) if i not in hechos]
        for i in faltan:                         # lo que no volvió, aquí con el guardián (ANIM_NUBE_SIN_LOCAL ya salió antes)
            if _sin_local():
                raise SystemExit(f"[nube] ✗ {Path(trabajos[i]['out']).name} no salió. Con ANIM_NUBE_SIN_LOCAL=1 no lo pinto aquí.")
            d = trabajos[i]
            if _pinta_aqui(Path(d["work"]), Path(d["out"]), int(d.get("fps") or 30), str(d.get("calidad") or "high")):
                hechos.add(i)
        return 0 if len(hechos) == len(trabajos) else 2
    if orden == "montaje":
        previa = bool(_saca(a, "--previa", valor=False))
        sin_mezcla = bool(_saca(a, "--sin-mezcla", valor=False))
        if not a:
            raise SystemExit("montaje <proyecto> [--previa] [--sin-mezcla]")
        P = Path(a[0]).resolve()
        salida = intenta(lambda: montaje(P, previa), "el montaje")
        env = {k: v for k, v in os.environ.items() if k != "ANIM_RENDER"}
        if salida is None:                       # aquí, como siempre (corto.py ya hace también la mezcla)
            return subprocess.run([sys.executable, str(KIT / "corto.py"), str(P), *(["--previa"] if previa else []),
                                   *(["--sin-mezcla"] if sin_mezcla else [])], env=env).returncode
        if not previa and not sin_mezcla and (P / "voz" / "voz.wav").is_file():
            return subprocess.run([sys.executable, str(KIT / "mezcla.py"), str(P), "--render", str(salida)], env=env).returncode
        return 0
    if orden == "blender":
        serie = str(_saca(a, "--serie", defecto="4.2"))
        max_min = float(_saca(a, "--min", defecto="45"))
        blend = _saca(a, "--blend")
        lote_f = _saca(a, "--lote")
        maquinas = int(_saca(a, "--maquinas", defecto="3"))
        solo_nube = bool(_saca(a, "--solo-nube", valor=False))      # (rodaje.py: si no sale, sigue él en local)
        if "--" in a:
            a.remove("--")
        if lote_f:
            trabajos = []
            for linea in Path(lote_f).read_text(encoding="utf-8").splitlines():
                partes = shlex.split(linea, posix=not ES_WIN) if linea.strip() and not linea.strip().startswith("#") else []
                partes = [x.strip('"') for x in partes]
                if len(partes) >= 2:
                    trabajos.append({"escena": Path(partes[0]).resolve(), "blend": None,
                                     "salida": Path(partes[1]).resolve(), "args": partes[2:]})
        elif len(a) >= 2:
            trabajos = [{"escena": Path(a[0]).resolve(), "blend": Path(blend).resolve() if blend else None,
                         "salida": Path(a[1]).resolve(), "args": a[2:]}]
        else:
            raise SystemExit("blender [--blend x.blend] <escena.py> <salida> [args...]   (o --lote lote.txt)")
        if not trabajos:
            di("nada que pintar")
            return 0
        if lote_f and len(trabajos) > 1 and maquinas > 1:
            hechos = set(intenta(lambda: blender_lote(trabajos, maquinas, max_min, serie), "Blender") or [])
        else:
            hechos = set(intenta(lambda: blender(trabajos, "blender", max_min, serie), "Blender") or [])
        if solo_nube:
            return 0 if len(hechos) == len(trabajos) else 2
        for i, d in enumerate(trabajos):
            if i not in hechos:
                if _sin_local():
                    raise SystemExit(f"[nube] ✗ {d['salida'].name} no salió. Con ANIM_NUBE_SIN_LOCAL=1 no lo pinto aquí.")
                di(f"{d['salida'].name}: lo pinto aquí, con el guardián")
                if _blender_local(d):
                    hechos.add(i)
        return 0 if len(hechos) == len(trabajos) else 2
    print(__doc__)
    return 2


if __name__ == "__main__":
    _orden = sys.argv[1] if len(sys.argv) > 1 else ""
    _final_linea = _orden in ("lote", "montaje", "blender") and not {"-h", "--help"} & set(sys.argv)
    try:
        rc = main(sys.argv[1:])
    except Fallo as e:
        print(f"[nube] ✗ {e}", flush=True)
        sys.exit(3)
    except SystemExit as e:
        if e.code not in (None, 0):
            texto = e.code if isinstance(e.code, str) else f"salió con {e.code}"
            print(texto if str(texto).startswith("[nube]") else f"[nube] ✗ {texto}", flush=True)
            sys.exit(e.code if isinstance(e.code, int) else 2)
        raise
    except KeyboardInterrupt:
        print("[nube] ✗ cortado a mano", flush=True)
        sys.exit(130)
    # La última línea dice cómo acabó: quien espera en segundo plano mira solo esa.
    if _final_linea:
        print(f"[nube] {'✓ fin' if not rc else f'✗ fin con errores (rc {rc})'}", flush=True)
    sys.exit(rc or 0)
