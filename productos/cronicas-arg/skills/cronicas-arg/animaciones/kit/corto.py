"""El montaje de un short hecho a base de planos: une los clips de cada plano al ritmo de la voz, quema los subtítulos y mezcla.

    python corto.py <proyecto>                  renders/render.mp4 (imagen + subtítulos) y, si hay voz, el máster con mezcla.py
    python corto.py <proyecto> --sin-mezcla     solo la imagen
    python corto.py <proyecto> --previa         a media resolución y rápido, para revisar el ritmo

Lee `<proyecto>/montaje.json`:

    {"planos": [
        {"clip": "planos/01-gancho.mp4", "palabra": 0},                      // empieza con la palabra 0 de voz/palabras.json
        {"clip": "planos/02-burla.mp4", "palabra": 14, "desde_clip": 0.5},   // salta el primer medio segundo del clip
        {"clip": "planos/03-mapa.mp4", "t": 12.4, "empuje": 0.06},           // o en un segundo exacto; con un acercamiento lento
        {"imagen": "planos/04-foto.png", "palabra": 40, "empuje": 0.08}      // una imagen fija (siempre con empuje: nada quieto)
     ],
     "subtitulos": {"y": 0.70, "tam": 96, "mayusculas": false}}             // o false si los planos ya los llevan

Cada plano dura hasta que empieza el siguiente; el último, hasta el final de la voz más 0,35 s. Si el clip es más corto que
su plano, se congela su último fotograma (y se nota: mejor un clip que dure lo suyo o un `empuje`; el montaje lo avisa). Todo
sale a 1080x1920 y 30 fps. Los clips de los estilos rápidos (build.py) duran unos 4 s: un plano de 2 a 4 s cada uno es justo
el ritmo del formato.

Cada corte cae en el fotograma de su palabra contado desde el principio del vídeo, F = round(30·inicio), y cada plano dura
justo los fotogramas que hay hasta el corte siguiente: los redondeos no se suman. Una escena continua repartida en varios
clips toma su g0 de `fotograma()` (o de planos.py). `renders/corto.log` dice cuántos fotogramas puso en cada plano.

Más campos de montaje.json:
    "fotograma": 412                     en un plano, en vez de «palabra» o «t»: empieza en ese fotograma (montaje por cortes)
    "entrada": "fundido", "fundido": 8   cómo entra el plano: corte (lo normal), fundido, barrido (fundido con desenfoque
                                         horizontal) o cortinilla (de izquierda a derecha); «fundido» son sus fotogramas
    "alinear": "centro"                  el fundido se centra en el corte; "empieza" (arranca en el corte) o "acaba"
    "fotogramas": 1753                   arriba: la duración del vídeo en fotogramas (la del original, en modo literal)
    "cortes": "suma"                     arriba: la cuenta de antes (cada plano round(30·d), sumados), para proyectos viejos
                                         cuyas escenas continuas se calcularon así
Con una entrada que no es corte, el fotograma 0 del clip cae donde empieza su fundido, y el plano anterior sigue debajo
hasta que acaba.
"""
from __future__ import annotations

import json
import math
import os  # nube (opcional)
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

KIT = Path(__file__).resolve().parent
W, H, FPS, COLA = 1080, 1920, 30, 0.35
sys.path.insert(0, str(KIT))
import seguro  # noqa: E402
import subtitulos  # noqa: E402

HILOS = str(seguro.perfil()["hilos"])


def corre(cmd, **kw):
    cmd = list(cmd)
    if cmd[0] == "ffmpeg":
        cmd.insert(1, "-nostdin")                        # que no se coma la entrada de un bucle que lo lance
        if "libx264" in cmd:                             # los hilos que deja el modo del guardián
            cmd[-1:-1] = ["-threads", HILOS]
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding="utf-8", errors="replace",
                       stdin=subprocess.DEVNULL, **kw)
    if r.returncode:
        sys.exit(f"falló: {' '.join(map(str, cmd))[:300]}\n{r.stderr[-1500:]}")
    return r


def duracion(ruta: Path) -> float:
    r = corre(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ruta])
    return float(r.stdout.strip() or 0)


def _ruta_filtro(p: Path) -> str:
    """Una ruta dentro de un filtro de ffmpeg: barras normales y los dos puntos de la unidad escapados (Windows)."""
    return "'" + p.resolve().as_posix().replace(":", r"\:") + "'"


def fotogramas(ruta: Path) -> int:
    """Los fotogramas de vídeo de un fichero, contados sin descodificar (paquetes)."""
    r = corre(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries",
               "stream=nb_read_packets", "-of", "csv=p=0", ruta])
    return int((r.stdout.strip().split(",") or ["0"])[0] or 0)


ENTRADAS = ("corte", "fundido", "barrido", "cortinilla")


def fotograma(t: float) -> int:
    """El fotograma (a 30 fps) en que cae el segundo t: el más cercano, con las mitades hacia arriba, como ffmpeg."""
    return int(math.floor(t * FPS + 0.5 + 1e-9))


def cortes(inicios: list[float], fin: float, suma: bool = False) -> list[int]:
    """El fotograma de cada corte contado desde el principio del vídeo, F_k = round(30·inicio_k), y al final el total.
    Así cada corte cae a menos de medio fotograma de su palabra. Con suma=True, la cuenta de antes: cada plano
    round(30·d) fotogramas, sumados (los redondeos se acumulan; solo para proyectos que la usaban)."""
    tiempos = [*inicios, fin]
    if not suma:
        return [fotograma(t) for t in tiempos]
    F = [fotograma(tiempos[0])]
    for k in range(len(inicios)):
        F.append(F[-1] + fotograma(round(tiempos[k + 1] - tiempos[k], 3)))
    return F


def inicios_de(planos: list[dict], pal: list[dict]) -> list[float]:
    """El segundo en que empieza cada plano: el de su «palabra», su «fotograma» o su «t». El primero, siempre en 0."""
    out = []
    for p in planos:
        if p.get("palabra") is not None:
            if not pal:
                sys.exit("un plano usa «palabra» pero no hay voz/palabras.json: antes, voz.py")
            out.append(float(pal[int(p["palabra"])]["ini"]))
        elif p.get("fotograma") is not None:
            out.append(int(p["fotograma"]) / FPS)
        else:
            out.append(float(p.get("t", 0)))
    out[0] = 0.0
    return out


def tramos(planos: list[dict], F: list[int]) -> list[dict]:
    """Dónde se ve cada plano, en fotogramas del vídeo: `a` (su fotograma 0, donde empieza su entrada), `f` (los fotogramas
    de su fundido de entrada; 0 en un corte), `corte` (F_k) y `hasta` (cuando acaba de entrar el siguiente)."""
    out = []
    for k, p in enumerate(planos):
        e = p.get("entrada") or "corte"
        if e not in ENTRADAS:
            sys.exit(f"el plano {k + 1} entra con «{e}»: vale {', '.join(ENTRADAS)}")
        f = 0 if k == 0 or e == "corte" else max(1, int(p.get("fundido") or 8))
        al = p.get("alinear") or "centro"
        a = F[k] - {"centro": f // 2, "empieza": 0, "acaba": f}.get(al, f // 2)
        out.append({"entrada": e if f else "corte", "f": f, "a": a, "corte": F[k], "alinear": al})
    for k, t in enumerate(out):
        sig = out[k + 1]["a"] if k + 1 < len(out) else F[-1]
        t["hasta"] = sig + (out[k + 1]["f"] if k + 1 < len(out) else 0)
        if sig - (t["a"] + t["f"]) < 2:
            sys.exit(f"el plano {k + 1} no dura nada fuera de sus fundidos (fotogramas {t['a']}-{sig}): revisa el orden de "
                     "sus «palabra»/«t»/«fotograma» o acorta los fundidos")
    return out


def _cadena(proyecto: Path, p: dict, t: dict, ancho: int, alto: int, desde: int, hasta: int) -> tuple[list, str]:
    """Las opciones de entrada y el filtro que sacan los fotogramas [desde, hasta) del plano p, contados desde su fotograma
    0, a ancho x alto y 30 fps, con su empuje repartido por todo lo que se ve el plano."""
    vis = t["hasta"] - t["a"]
    emp = float(p.get("empuje") or 0)
    # el acercamiento lento: se escala cada fotograma un poco más y se recorta al centro
    zoom = (f",scale=w='trunc({ancho}*(1+{emp}*(t+{desde / FPS:.4f})/{vis / FPS:.4f})/2)*2':h=-2:eval=frame,"
            f"crop={ancho}:{alto}" if emp else "")
    base = f"scale={ancho}:{alto}:force_original_aspect_ratio=increase,crop={ancho}:{alto},setsar=1,fps={FPS},format=yuv420p"
    corta = f"trim=start_frame={desde}:end_frame={hasta},setpts=PTS-STARTPTS"
    src = proyecto / (p.get("imagen") or p["clip"])
    if not src.is_file():
        sys.exit(f"no está {src}")
    if p.get("imagen"):
        return ["-loop", "1", "-framerate", str(FPS), "-i", src], f"{base},{corta}{zoom}"
    velocidad = float(p.get("velocidad") or 1)
    vel = f"setpts=PTS/{velocidad}," if velocidad != 1 else ""
    # si el clip se acaba antes que el plano, se repite su último fotograma (el montaje lo avisa)
    return (["-ss", f"{float(p.get('desde_clip') or 0):.3f}", "-i", src],
            f"{vel}{base},tpad=stop_mode=clone:stop=-1,{corta}{zoom}")


def _mezcla(entrada: str, f: int, ancho: int) -> tuple[str, str]:
    """El filtro de cada lado y el de la mezcla, para una entrada de f fotogramas (los de las réplicas literales)."""
    w = f"((N+0.5)/{f})"
    if entrada == "barrido":
        return f",avgblur=sizeX={max(2, round(28 * ancho / W))}:sizeY=1", f"blend=all_expr='A+(B-A)*{w}'"
    if entrada == "cortinilla":
        b = max(8, round(90 * ancho / W))
        return "", f"blend=all_expr='A+(B-A)*clip(((W+{2 * b})*{w}-{b}-X)/{b}+0.5,0,1)'"
    return "", f"blend=all_expr='A+(B-A)*{w}'"


def _tramo(entradas: list, filtro: str, n: int, seg: Path, previa: bool, mezcla: bool = False) -> None:
    cmd = ["ffmpeg", "-v", "error", "-y", *entradas]
    cmd += ["-filter_complex", filtro, "-map", "[v]"] if mezcla else ["-vf", filtro]
    cmd += ["-an", "-frames:v", str(n), "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast" if previa else "medium",
            "-crf", "18", "-pix_fmt", "yuv420p", seg]
    corre(cmd)


def montar(proyecto: Path, previa: bool = False) -> Path:
    plan = json.loads((proyecto / "montaje.json").read_text(encoding="utf-8"))
    pal_ruta = proyecto / "voz" / "palabras.json"
    pal = json.loads(pal_ruta.read_text(encoding="utf-8")) if pal_ruta.is_file() else []
    planos = plan["planos"]
    inicios = inicios_de(planos, pal)
    if plan.get("fotogramas"):
        fin = int(plan["fotogramas"]) / FPS
    else:
        fin = float(plan.get("duracion") or ((pal[-1]["fin"] + COLA) if pal else inicios[-1] + 3))
    suma = plan.get("cortes") == "suma"
    F = cortes(inicios, fin, suma)
    for k in range(len(planos)):
        if F[k + 1] - F[k] < 2:
            sys.exit(f"el plano {k + 1} no dura nada: revisa el orden de sus «palabra»/«t»")
    T = tramos(planos, F)
    total = F[-1]
    ancho, alto = (W // 2, H // 2) if previa else (W, H)
    renders = proyecto / "renders"
    renders.mkdir(exist_ok=True)
    log = [f"montaje de {proyecto.name} · {total} fotogramas ({total / FPS:.3f} s) a {FPS} fps · cada corte "
           + ("sumando los planos (la cuenta de antes)" if suma else "en el fotograma de su palabra")]
    avisos = []
    with tempfile.TemporaryDirectory() as tmp:
        lista = []
        for k, (p, t) in enumerate(zip(planos, T)):
            nombre = p.get("clip") or p.get("imagen")
            vis = t["hasta"] - t["a"]
            if not p.get("imagen") and (proyecto / p["clip"]).is_file():
                cabe = (duracion(proyecto / p["clip"]) - float(p.get("desde_clip") or 0)) / float(p.get("velocidad") or 1)
                if vis / FPS - cabe > 1.5 / FPS:
                    avisos.append(f"plano {k + 1} ({nombre}): el clip da {cabe:.2f} s y el plano se ve {vis / FPS:.2f} s; su "
                                  f"último fotograma se queda quieto {vis / FPS - cabe:.2f} s (dale al spec "
                                  f"\"duracion\": {vis / FPS + 0.25:.2f})")
            # lo que va solo de este plano
            fin_solo = T[k + 1]["a"] if k + 1 < len(T) else total
            n = fin_solo - (t["a"] + t["f"])
            ent, filtro = _cadena(proyecto, p, t, ancho, alto, t["f"], t["f"] + n)
            seg = Path(tmp) / f"{len(lista):03d}.mp4"
            _tramo(ent, filtro, n, seg, previa)
            lista.append(seg)
            # su mezcla con el siguiente, si entra con fundido, barrido o cortinilla
            if k + 1 < len(T) and T[k + 1]["f"]:
                s = T[k + 1]
                lado, mz = _mezcla(s["entrada"], s["f"], ancho)
                ent_a, f_a = _cadena(proyecto, p, t, ancho, alto, s["a"] - t["a"], s["a"] - t["a"] + s["f"])
                ent_b, f_b = _cadena(proyecto, planos[k + 1], s, ancho, alto, 0, s["f"])
                seg = Path(tmp) / f"{len(lista):03d}.mp4"
                _tramo([*ent_a, *ent_b], f"[0:v]{f_a}{lado}[a];[1:v]{f_b}{lado}[b];[a][b]{mz},format=yuv420p[v]",
                       s["f"], seg, previa, mezcla=True)
                lista.append(seg)
            if p.get("palabra") is not None:
                donde = f"palabra {p['palabra']} ({inicios[k]:.3f} s)"
            elif p.get("fotograma") is not None:
                donde = f"fotograma {p['fotograma']}"
            else:
                donde = f"t {inicios[k]:.3f} s"
            desvio = (t["corte"] / FPS - inicios[k]) * 1000
            entra = "" if t["entrada"] == "corte" else f" · entra con {t['entrada']} de {t['f']} ({t['alinear']})"
            log.append(f"plano {k + 1:02d} · {nombre} · {donde} · corte en el fotograma {t['corte']} ({desvio:+.0f} ms)"
                       f"{entra} · se ve del {t['a']} al {t['hasta']} ({vis} fotogramas)")
        (Path(tmp) / "lista.txt").write_text("".join(f"file '{s.as_posix()}'\n" for s in lista), encoding="utf-8")
        unido = Path(tmp) / "unido.mp4"
        corre(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", Path(tmp) / "lista.txt", "-c", "copy", unido])
        sub = plan.get("subtitulos", {"y": 0.70, "tam": 96})
        salida = renders / ("previa.mp4" if previa else "render.mp4")
        if sub and pal:
            ass = subtitulos.ass(proyecto, float(sub.get("y", 0.70)), int(sub.get("tam", 96)), bool(sub.get("mayusculas")))
            vf = f"subtitles={_ruta_filtro(ass)}:fontsdir={_ruta_filtro(KIT / 'fonts')}"
            if previa:
                vf = f"scale={W}:{H}," + vf + f",scale={ancho}:{alto}"
            corre(["ffmpeg", "-v", "error", "-y", "-i", unido, "-vf", vf, "-c:v", "libx264",
                   "-preset", "veryfast" if previa else "medium", "-crf", "18", "-pix_fmt", "yuv420p",
                   "-frames:v", str(total), salida])
        else:
            shutil.copy(unido, salida)
    hechos = fotogramas(salida)
    log.append(f"salida {salida.name}: {hechos} fotogramas" + ("" if hechos == total else f" · AVISO: tenían que ser {total}"))
    if hechos != total:
        avisos.append(f"{salida.name} tiene {hechos} fotogramas y el plan {total}")
    log += [f"AVISO {a}" for a in avisos]
    (renders / "corto.log").write_text("\n".join(log) + "\n", encoding="utf-8")
    print(f"{salida} · {len(planos)} planos · {total} fotogramas ({total / FPS:.2f} s) · plano medio "
          f"{total / FPS / len(planos):.2f} s · detalle en renders/corto.log")
    for a in avisos:
        print(f"⚠ {a}")
    return salida


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        sys.exit(__doc__)
    proyecto = Path(a[0]).resolve()
    previa = "--previa" in a
    seguro.bajar_prioridad()
    salida = None
    if os.environ.get("ANIM_RENDER", "").strip().lower() == "nube":    # nube (opcional): la imagen, montada
        import nube                                                                 # en una máquina alquilada (nube.py);
        salida = nube.montaje_corto(proyecto, previa)                               # si no sale, aquí como siempre
    if salida is None:
        with seguro.turno(f"montaje {proyecto.name}", proyecto):       # no se monta mientras otro render pinta
            salida = montar(proyecto, previa)
    if not previa and "--sin-mezcla" not in a and (proyecto / "voz" / "voz.wav").is_file():
        subprocess.run([sys.executable, str(KIT / "mezcla.py"), str(proyecto), "--render", str(salida)],
                       stdin=subprocess.DEVNULL)


if __name__ == "__main__":
    main()
