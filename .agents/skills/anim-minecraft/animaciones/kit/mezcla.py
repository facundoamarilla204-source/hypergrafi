"""La mezcla de un short y su máster: voz + música + efectos, a -14 LUFS, unidos al vídeo.

    python mezcla.py <proyecto>                      mezcla (audio/mezcla.wav) y, si hay vídeo, el máster
    python mezcla.py <proyecto> --solo-audio         solo la mezcla
    python mezcla.py <proyecto> --render <mp4>       otro vídeo que no sea renders/render.mp4
    python mezcla.py <proyecto> --largo              sin el aviso de 59,5 s (modo literal: dura lo que el original)
    python mezcla.py <proyecto> --sin-repaso         sin el repaso técnico del máster (repaso.py) al acabar

Lee `<proyecto>/voz/voz.wav`, `<proyecto>/voz/palabras.json` y `<proyecto>/sonido.json`, el plan de sonido (todo opcional; sin
él, sale la voz sola):

    {"duracion": 58.4,                       // la del vídeo; si falta, la voz más 0,35 s de cola
     "voz": {"nivelar": true},               // por defecto
     "musica": {"archivo": "audio/musica.wav", "desde": 0, "db": 0, "entrada": 0.2, "salida": 0.6},
     "efectos": [{"archivo": "audio/efectos/whoosh.wav", "t": 3.21, "db": -4},
                 {"archivo": "audio/efectos/golpe.wav", "palabra": 37, "antes": 0.05, "db": 0, "recorta": 1.2},
                 {"archivo": "audio/efectos/subida.wav", "palabra": 52, "pico": true}],
     "huecos": [{"desde": 87, "hasta": 89}],                // la música se va antes de la palabra 87 y vuelve de golpe en la 89
     "cambios": [{"palabra": 197, "musica": "audio/musica-nostalgia.wav", "db": 0}],  // otra música desde esa palabra
     "silencios": [{"t0": 41.2, "t1": 42.0}],               // todo callado (voz incluida), como un silencio del original
     "tono_sala": -52}                                       // un ruido de sala a -52 dBFS que tapa los silencios digitales

`db` es un retoque sobre el nivel de la casa: la música va unos 11 dB por debajo de la voz y se agacha un poco más cuando la
voz habla. Los efectos se igualan por lo fuerte que suenan (su momento más fuerte a -23 LUFS con `db: 0`), no por su pico, y
ninguno pasa de -1 dBFS. `palabra` pone el efecto en el arranque de esa palabra (su índice en palabras.json); `antes` lo
adelanta; `"pico": true` pone en la palabra su momento más fuerte, no su principio (sonido.py deja el de cada efecto en
`audio/efectos/picos.json`; si no está, se mide). En `huecos` y `silencios`, `desde`/`hasta` son índices de palabra y
`t0`/`t1`, segundos. `"entrada": 0` en la música es arrancar sin fundido. La voz se nivela hacia arriba (las voces sintéticas
dejan caer la última palabra de cada frase) y el máster lleva un limitador de pico verdadero con techo de -2,5 dB: el AAC
sube el pico, y el máster ya codificado se mide; si pasa de -1 dBTP, se vuelve a codificar solo el audio con el margen que
falte. El vídeo nunca pasa de 59,5 s, y el máster dura justo lo que el render, fotograma a fotograma. Avisa de los cortes
del montaje que no llevan efecto a ±0,45 s.

Deja `<proyecto>/renders/<nombre>.mp4` (H.264, AAC 192 kb/s, arranque rápido), lo medido en `renders/mezcla.json` y, con
repaso.py, `renders/repaso.txt` y `renders/tira.jpg`.
Adaptado de la fábrica de shorts de Adrián Sáenz (herramientas/mezcla.py).
"""
from __future__ import annotations

import array
import json
import re
import subprocess
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent
VOZ_LUFS, MUSICA_LUFS, EFECTO_M, FINAL_LUFS = -16.0, -27.0, -23.0, -14.0
LIMITE = 0.75                    # techo del limitador: -2,5 dB (con 0,84 el AAC dejaba tres másteres por encima de -1 dBTP)
TOPE_TP = -1.0                   # pico real máximo del máster ya codificado
COLA = 0.35
# la voz se nivela a -26 LUFS (donde se midió la curva), sube por abajo y luego va a su nivel. Sube unos 0,9 dB en total.
NIVELA = "compand=attacks=0.003:decays=0.06:points=-90/-90|-60/-60|-46/-32|-34/-25|-22/-20|0/-6:soft-knee=4:gain=0"
NIVELA_LUFS, NIVELA_SUBE = -26.0, 0.9


def _corre(cmd: list, texto: bool = True) -> subprocess.CompletedProcess:
    cmd = [str(c) for c in cmd]
    if cmd[0] == "ffmpeg":
        cmd.insert(1, "-nostdin")                    # que no se coma la entrada de un bucle que lo lance
    return subprocess.run(cmd, capture_output=True, text=texto, encoding="utf-8" if texto else None,
                          errors="replace" if texto else None, stdin=subprocess.DEVNULL)


def _pico_real(ruta: Path) -> float:
    """El pico real (true peak) del audio de un fichero, en dBTP, medido con ebur128=peak=true."""
    r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-i", ruta, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-"])
    m = re.findall(r"Peak:\s+(-?(?:\d+(?:\.\d+)?|inf))\s+dBFS", r.stderr)
    return float(m[-1]) if m and m[-1] != "-inf" else -70.0


def _fotogramas(ruta: Path) -> int:
    r = _corre(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries", "stream=nb_read_packets",
                "-of", "csv=p=0", ruta])
    try:
        return int(r.stdout.strip().split(",")[0])
    except ValueError:
        return 0


def pico_de(ruta: Path) -> float:
    """El segundo en que un efecto suena más fuerte: el de `audio/efectos/picos.json` (lo escribe sonido.py) o, si no está,
    medido (muestra de más amplitud, a 8 kHz)."""
    picos = ruta.parent / "picos.json"
    if picos.is_file():
        try:
            v = json.loads(picos.read_text(encoding="utf-8")).get(ruta.name)
            if v is not None:
                return float(v)
        except ValueError:
            pass
    r = _corre(["ffmpeg", "-v", "error", "-i", ruta, "-ac", "1", "-ar", "8000", "-f", "s16le", "-"], texto=False)
    a = array.array("h", r.stdout[: len(r.stdout) // 2 * 2])
    if not a:
        return 0.0
    i = max(range(len(a)), key=lambda k: abs(a[k]))
    return i / 8000


def _rango(x: dict, pal: list, antes: float = 0.0) -> tuple[float, float]:
    """(t0, t1) de un hueco o un silencio: `desde`/`hasta` en índices de palabra (desde, menos `antes`) o `t0`/`t1` en s."""
    if x.get("desde") is not None:
        return float(pal[int(x["desde"])]["ini"]) - antes, float(pal[int(x["hasta"])]["ini"])
    return float(x["t0"]), float(x["t1"])


def _envolvente(tramos: list[tuple[float, float]], bajo: float, baja: float, sube: float) -> str:
    """Una expresión de `volume` (eval=frame) que baja a `bajo` en cada tramo: rampa de `baja` s al entrar y de `sube` s al
    salir, centrada en el final del tramo."""
    partes = []
    for t0, t1 in tramos:
        s0, s1 = t1 - sube / 2, t1 + sube / 2
        partes.append(f"if(lt(t,{t0:.3f}),1,if(lt(t,{s0:.3f}),1-{1 - bajo:.4f}*min(1,(t-{t0:.3f})/{baja}),"
                      f"if(lt(t,{s1:.3f}),{bajo:.4f}+{1 - bajo:.4f}*(t-{s0:.3f})/{sube},1)))")
    return "*".join(partes) if partes else "1"


def cortes_sin_efecto(video: Path, palabras: list, efectos: list[tuple[float, float]], margen: float = 0.45) -> list[str]:
    """Los cortes del montaje (montaje.json) sin ningún efecto que empiece o tenga su pico a ±margen s."""
    m = video / "montaje.json"
    if not m.is_file():
        return []
    try:
        planos = json.loads(m.read_text(encoding="utf-8")).get("planos") or []
    except ValueError:
        return []
    out = []
    for k, p in enumerate(planos[1:], start=2):
        if p.get("palabra") is not None and int(p["palabra"]) < len(palabras):
            t = float(palabras[int(p["palabra"])]["ini"])
        elif p.get("fotograma") is not None:
            t = int(p["fotograma"]) / 30
        elif p.get("t") is not None:
            t = float(p["t"])
        else:
            continue
        if not any(abs(a - t) <= margen or abs(b - t) <= margen for a, b in efectos):
            out.append(f"el corte del plano {k} ({t:.2f} s) no lleva efecto a ±{margen:g} s")
    return out


def _lufs(ruta: Path) -> float:
    r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-i", ruta, "-af", "ebur128", "-f", "null", "-"])
    m = re.findall(r"I:\s+(-?\d+(?:\.\d+)?) LUFS", r.stderr)
    return float(m[-1]) if m else -70.0


def _momento(ruta: Path) -> tuple[float, float]:
    """Lo fuerte que suena un sonido en su momento más fuerte (sonoridad momentánea, ventanas de 400 ms, en estéreo como
    entra en la mezcla) y su pico, en dB."""
    r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-i", ruta, "-af", "aformat=channel_layouts=stereo,apad=pad_dur=0.5,ebur128,volumedetect",
                "-f", "null", "-"])
    ms = [float(x) for x in re.findall(r"\bM:\s*(-?\d+(?:\.\d+)?)", r.stderr)]
    pico = re.search(r"max_volume: (-?\d+(?:\.\d+)?) dB", r.stderr)
    return (max(ms) if ms else -70.0), (float(pico.group(1)) if pico else 0.0)


def _dur(ruta: Path) -> float:
    r = _corre(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ruta])
    return float(r.stdout.strip() or 0)


def mezcla(video: Path, largo: bool = False) -> dict:
    voz = video / "voz" / "voz.wav"
    if not voz.is_file():
        sys.exit(f"no hay {voz}: antes, voz.py (o pon tu propia voz ahí, con su palabras.json)")
    palabras = json.loads((video / "voz" / "palabras.json").read_text(encoding="utf-8"))
    plan_ruta = video / "sonido.json"
    plan = json.loads(plan_ruta.read_text(encoding="utf-8")) if plan_ruta.exists() else {}
    dur = float(plan.get("duracion") or (palabras[-1]["fin"] + COLA))
    entradas, filtros, pistas = ["-i", str(voz)], [], []
    # la voz, a su nivel (cada voz de Cartesia sale a uno distinto: de -25 a -15 LUFS medidos)
    l_voz = _lufs(voz)
    g_voz = VOZ_LUFS - l_voz
    nivelar = (plan.get("voz") or {}).get("nivelar", True) is not False
    cadena = (f"volume={NIVELA_LUFS - l_voz:.2f}dB,{NIVELA},volume={VOZ_LUFS - NIVELA_LUFS - NIVELA_SUBE:.2f}dB" if nivelar
              else f"volume={g_voz:.2f}dB")
    filtros.append(f"[0:a]aresample=48000,{cadena},acompressor=threshold=-18dB:ratio=3:attack=5:release=80:makeup=2dB,"
                   f"apad=whole_dur={dur:.3f},asplit=2[voz][llave]")
    pistas.append("[voz]")
    n = 1
    mus = plan.get("musica") or {}
    informe = {"duracion": round(dur, 3), "voz_db": round(g_voz, 2), "voz_nivelada": nivelar, "efectos": 0, "musica": None, "avisos": []}
    medidos: dict = {}
    tope = 59.5
    if dur > tope and not largo:
        informe["avisos"].append(f"el vídeo dura {dur:.2f} s y un short no pasa de {tope:g} s: vuelve a pasar voz.py, que lo ajusta")
    if mus.get("archivo"):
        # la música, en tramos: la de `musica` hasta el primer cambio y, desde cada cambio, la suya (desde su principio)
        cambios = sorted(plan.get("cambios") or [], key=lambda c: int(c["palabra"]))
        trozos = [{"archivo": mus["archivo"], "db": mus.get("db"), "ini": 0.0, "desde": float(mus.get("desde") or 0)}]
        for c in cambios:
            i = int(c["palabra"])
            c0 = float(palabras[i - 1]["fin"]) if i > 0 else float(palabras[i]["ini"]) - 0.1
            trozos[-1]["corte"] = c0                    # la que suena se va al acabar la palabra de antes
            trozos.append({"archivo": c["musica"], "db": c.get("db"), "ini": float(palabras[i]["ini"]), "desde": 0.0})
        fi = float(mus["entrada"]) if mus.get("entrada") is not None else 0.15
        fo = float(mus["salida"]) if mus.get("salida") is not None else 0.5
        etiquetas = []
        for j, tr in enumerate(trozos):
            ruta = video / tr["archivo"]
            if not ruta.is_file():
                sys.exit(f"sonido.json nombra {tr['archivo']} y no está")
            fin_tr = min(dur, tr["corte"] + 0.25) if tr.get("corte") is not None else dur
            largo_tr = max(0.05, fin_tr - tr["ini"])
            if _dur(ruta) - tr["desde"] < largo_tr:
                informe["avisos"].append(f"{tr['archivo']} dura menos que su tramo desde {tr['desde']:g} s: se repite")
            g = MUSICA_LUFS - _lufs(ruta) + float(tr.get("db") or 0)
            entradas += ["-stream_loop", "-1", "-ss", f"{tr['desde']:.3f}", "-i", str(ruta)]
            ent = (f"afade=t=in:d={fi}," if fi > 0 else "") if j == 0 else "afade=t=in:d=0.18,"
            sal = (f"afade=t=out:st={max(0, largo_tr - 0.3):.3f}:d=0.3" if tr.get("corte") is not None
                   else f"afade=t=out:st={max(0, largo_tr - fo):.3f}:d={fo}" if fo > 0 else "anull")
            retraso = f",adelay={int(round(tr['ini'] * 1000))}:all=1" if tr["ini"] > 0 else ""
            filtros.append(f"[{n}:a]aresample=48000,atrim=0:{largo_tr:.3f},volume={g:.2f}dB,"
                           f"{ent}{sal}{retraso},apad=whole_dur={dur:.3f}[m{j}]")
            etiquetas.append(f"[m{j}]")
            if j == 0:
                informe["musica"] = {"archivo": tr["archivo"], "db": round(g, 2)}
            else:
                informe.setdefault("cambios", []).append({"archivo": tr["archivo"], "t": round(tr["ini"], 3), "db": round(g, 2)})
            n += 1
        junta = (f"{''.join(etiquetas)}amix=inputs={len(etiquetas)}:normalize=0:dropout_transition=0,atrim=0:{dur:.3f}"
                 if len(etiquetas) > 1 else f"{etiquetas[0]}anull")
        # los huecos: la música baja a -26 dB en 0,25 s antes de la palabra y vuelve de golpe en la otra
        huecos = [_rango(h, palabras, antes=0.10) for h in plan.get("huecos") or []]
        if huecos:
            junta += f",asetnsamples=n=256,volume='{_envolvente(huecos, 10 ** (-26 / 20), 0.25, 0.06)}':eval=frame"
            informe["huecos"] = [[round(a, 2), round(b, 2)] for a, b in huecos]
        filtros.append(f"{junta}[musc]")
        # la música se agacha cuando la voz habla (poco: va ya baja)
        filtros.append("[musc][llave]sidechaincompress=threshold=0.03:ratio=3:attack=15:release=350[mus]")
        pistas.append("[mus]")
    else:
        filtros.append("[llave]anullsink")
    momentos = []                                      # (empieza, pico) de cada efecto, para ver los cortes sin efecto
    for e in plan.get("efectos") or []:
        ruta = video / e["archivo"]
        if not ruta.is_file():
            sys.exit(f"sonido.json nombra {e['archivo']} y no está")
        pico = pico_de(ruta) if e.get("pico") else 0.0
        if e.get("palabra") is not None:
            t = palabras[int(e["palabra"])]["ini"] - float(e.get("antes") or 0) - pico
        else:
            t = float(e.get("t") or 0) - pico
        if t < 0 and e.get("pico"):
            informe["avisos"].append(f"{e['archivo']}: su pico va a {pico:.2f} s de su principio y no cabe antes de la palabra; "
                                     "empieza en 0")
        t = max(0.0, t)
        momentos.append((t, t + (pico if e.get("pico") else 0.0)))
        if t >= dur:
            informe["avisos"].append(f"{e['archivo']} cae fuera del vídeo ({t:.2f} s)")
            continue
        # cada efecto a lo fuerte que suena (su momento más fuerte), y de ahí su retoque; su pico, nunca por encima de -1 dBFS
        if ruta not in medidos:
            medidos[ruta] = _momento(ruta)
        m, pico = medidos[ruta]
        g = EFECTO_M - m + float(e.get("db") or 0)
        if pico + g > -1.0:
            if pico + g > 2.0:
                informe["avisos"].append(f"{e['archivo']} ({t:.2f} s) se queda {pico + g + 1:.0f} dB por debajo de su nivel: "
                                         "con más se pasaría de pico (es un golpe muy corto o muy flojo; busca otro si no se oye)")
            g = -1.0 - pico
        entradas += ["-i", str(ruta)]
        recorta = f"atrim=0:{float(e['recorta']):.3f},afade=t=out:st={max(0, float(e['recorta']) - 0.08):.3f}:d=0.08," if e.get("recorta") else ""
        filtros.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,{recorta}volume={g:.2f}dB,"
                       f"adelay={int(t * 1000)}:all=1[e{n}]")
        pistas.append(f"[e{n}]")
        informe["efectos"] += 1
        n += 1
    silencios = [_rango(s, palabras) for s in plan.get("silencios") or []]
    calla = (f",asetnsamples=n=256,volume='{_envolvente(silencios, 0.0, 0.02, 0.02)}':eval=frame" if silencios else "")
    filtros.append(f"{''.join(pistas)}amix=inputs={len(pistas)}:normalize=0:dropout_transition=0,atrim=0:{dur:.3f},"
                   f"aformat=channel_layouts=stereo{calla}[out]")
    if silencios:
        informe["silencios"] = [[round(a, 2), round(b, 2)] for a, b in silencios]
    informe["cortes_sin_efecto"] = cortes_sin_efecto(video, palabras, momentos)
    informe["avisos"] += informe["cortes_sin_efecto"]
    salida = video / "audio" / "mezcla.wav"
    salida.parent.mkdir(exist_ok=True)
    previa = salida.with_name("premezcla.wav")
    r = _corre(["ffmpeg", "-v", "error", "-y", *entradas, "-filter_complex", ";".join(filtros), "-map", "[out]", "-ar", 48000,
                "-c:a", "pcm_f32le", previa])
    if r.returncode:
        sys.exit(f"ffmpeg (mezcla): {r.stderr[-900:]}")
    # el tono de sala: un ruido rosa suave a `tono_sala` dBFS (rms) por debajo de todo, que tapa los silencios digitales de
    # la voz sin oírse; va después del limitador, para que el nivel final no lo mueva
    tono = plan.get("tono_sala")
    sala = []
    if tono is not None:
        fuente = f"anoisesrc=c=pink:r=48000:a=0.5:d={dur:.3f}:seed=7"
        r = _corre(["ffmpeg", "-hide_banner", "-nostats", "-f", "lavfi", "-i", fuente, "-af",
                    "highpass=f=80,lowpass=f=5000,volumedetect", "-f", "null", "-"])
        media = re.search(r"mean_volume: (-?\d+(?:\.\d+)?) dB", r.stderr)
        g_sala = float(tono) - (float(media.group(1)) if media else -15.0)
        sala = ["-f", "lavfi", "-i", fuente]
        informe["tono_sala"] = float(tono)
    # el nivel final, en dos pasadas: medir y subir lo que falte, con un limitador (el loudnorm de una pasada se pasaba 1 LU
    # en un vídeo corto). La ganancia va antes del limitador y el nivel se vuelve a medir después
    g = FINAL_LUFS - _lufs(previa)
    for _ in range(3):
        # el limitador a 192 kHz ve los picos entre muestras (el pico verdadero), con techo de -2,5 dB (0,75): el AAC sube el
        # pico, y con -1,5 dB tres de nueve másteres pasaban de -1 dBTP. Con su ataque de siempre (5 ms): con 2 ms
        # distorsionaba un golpe metálico y el AAC lo convertía en un pico de +8 dB
        nivel = f"volume={g:.2f}dB,aresample=192000,alimiter=limit={LIMITE}:level=false,aresample=48000"
        if sala:
            af = ["-filter_complex", f"[0:a]{nivel}[m];[1:a]highpass=f=80,lowpass=f=5000,volume={g_sala:.2f}dB,"
                                     f"aformat=channel_layouts=stereo[s];[m][s]amix=inputs=2:normalize=0:duration=first[o]",
                  "-map", "[o]"]
        else:
            af = ["-af", nivel]
        r = _corre(["ffmpeg", "-v", "error", "-y", "-i", previa, *sala, *af, "-ar", 48000, "-c:a", "pcm_s16le", salida])
        if r.returncode:
            sys.exit(f"ffmpeg (nivel): {r.stderr[-600:]}")
        informe["lufs"] = _lufs(salida)
        if abs(informe["lufs"] - FINAL_LUFS) <= 0.4:
            break
        g += FINAL_LUFS - informe["lufs"]          # el limitador se comió parte: se sube lo que falta
    previa.unlink(missing_ok=True)
    return informe


def master(video: Path, render: Path, informe: dict) -> Path:
    """Une el render y la mezcla. El máster dura justo lo que el render (-t con sus fotogramas; con -shortest se perdían de 1
    a 4), y se mide su pico real ya codificado: si pasa de -1 dBTP, se vuelve a codificar solo el audio con lo que falte."""
    renders = video / "renders"
    salida = renders / f"{video.name}.mp4"
    n_render = _fotogramas(render)
    d = n_render / 30 if n_render else _dur(render)
    if abs(d - informe["duracion"]) > 0.25:
        informe["avisos"].append(f"el render dura {d:.2f} s y la mezcla {informe['duracion']:.2f} s")
    mezcla_wav = video / "audio" / "mezcla.wav"

    def codifica(baja: float) -> None:
        af = (f"volume={-baja:.2f}dB," if baja else "") + "apad"
        r = _corre(["ffmpeg", "-v", "error", "-y", "-i", render, "-i", mezcla_wav, "-map", "0:v:0", "-map", "1:a:0",
                    "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", "-t", f"{d:.3f}", "-movflags", "+faststart",
                    salida])
        if r.returncode:
            sys.exit(f"ffmpeg (máster): {r.stderr[-600:]}")

    codifica(0.0)
    tp = _pico_real(salida)
    if tp > TOPE_TP:
        baja = tp - TOPE_TP + 0.2
        informe["avisos"].append(f"el AAC dejó el pico real en {tp:.1f} dBTP: se vuelve a codificar el audio {baja:.1f} dB "
                                 "más bajo (el vídeo no se toca)")
        codifica(baja)
        tp = _pico_real(salida)
        informe["master_lufs"] = _lufs(salida)
        informe["bajado_db"] = round(baja, 2)
    informe["master_pico_real"] = round(tp, 2)
    n_master = _fotogramas(salida)
    informe["fotogramas_render"], informe["fotogramas_master"] = n_render, n_master
    if n_render and n_master != n_render:
        informe["avisos"].append(f"el máster tiene {n_master} fotogramas y el render {n_render}")
    if tp > TOPE_TP:
        informe["avisos"].append(f"el pico real del máster sigue en {tp:.1f} dBTP")
    informe["master"] = str(salida)
    informe["master_mb"] = round(salida.stat().st_size / 1e6, 1)
    return salida


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
        sys.exit(__doc__)
    video = Path(sys.argv[1]).resolve()
    informe = mezcla(video, largo="--largo" in sys.argv)
    renders = video / "renders"
    renders.mkdir(exist_ok=True)
    render = Path(sys.argv[sys.argv.index("--render") + 1]).resolve() if "--render" in sys.argv else renders / "render.mp4"
    salida = None
    if "--solo-audio" not in sys.argv and render.is_file():
        salida = master(video, render, informe)
    (renders / "mezcla.json").write_text(json.dumps(informe, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{video.name}: mezcla de {informe['duracion']} s a {informe['lufs']} LUFS · música {'sí' if informe['musica'] else 'no'} · "
          f"{informe['efectos']} efectos" + (f" · máster {informe.get('master_mb')} MB, pico real "
                                             f"{informe.get('master_pico_real')} dBTP" if informe.get("master") else
                                             " · sin render todavía"))
    for a in informe["avisos"]:
        print("  ⚠", a)
    if salida and "--sin-repaso" not in sys.argv:
        extra = ["--largo"] if "--largo" in sys.argv else []
        subprocess.run([sys.executable, str(KIT / "repaso.py"), str(salida), *extra], stdin=subprocess.DEVNULL)


if __name__ == "__main__":
    main()
