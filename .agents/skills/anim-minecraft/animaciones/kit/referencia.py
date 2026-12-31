"""El paquete de un vídeo de referencia (Instagram, TikTok, YouTube Shorts o un fichero): todo lo medible, para analizarlo MIRANDO.

    python referencia.py <enlace-o-fichero> <proyecto> [--idioma es] [--pista "nombres propios"] [--sin-transcripcion]
    python referencia.py <enlace> <proyecto> --cookies-navegador chrome    # si la red pide sesión (solo con permiso de la persona)

Deja en `<proyecto>/referencia/`:
  video.mp4 · info.json     el vídeo y sus metadatos (yt-dlp)
  transcripcion.json        lo que se dice, con el tiempo de cada palabra (transcribir.py)
  planos.json               los cortes de plano: [{n, desde, hasta, dura}]
  hoja.jpg                  un fotograma por plano, en orden (hasta 60)
  hoja12.jpg                12 fotogramas repartidos por todo el vídeo: la que mejor se lee
  cada2s.jpg                un fotograma cada 2 s con el segundo impreso (con un plano continuo o fundidos, el detector
                            de cortes se queda corto: el ritmo se mide aquí)
  gancho.jpg                los 3 primeros segundos cada 0,5 s (7 fotogramas)
  espectro.png              el espectrograma del sonido, y sus medidas en sonido-medido.json (medir_sonido.py)
  ficha.json                las cifras: duración, planos, plano medio, palabras por segundo, gancho, cambios por segundo,
                            plano continuo, música bajo la voz, efectos por minuto, métricas...

Lo que NO hace, a propósito: escribir el análisis. `referencia/analisis.md` se escribe después con la plantilla de
`referencias/replicar.md`, mirando gancho.jpg, hoja12.jpg, cada2s.jpg y la transcripción. Un análisis de memoria o de la
descripción miente. La transcripción se cruza con los subtítulos que se leen en cada2s.jpg; los nombres y cifras que se leen
en pantalla o en la descripción del post (ficha.json) van en --pista, y se vuelve a pasar.
**Se copia el mecanismo, no el contenido**: el ritmo, la estructura del gancho, la escalada y el remate; nunca su texto,
sus dibujos ni su música.

Umbral de escena 0,28 y cortes a menos de 0,35 s fundidos: en animación casi no hay temblor, así que el recuento del detector
se acerca mucho al real (en un vídeo con zooms dentro del plano, el de verdad es el del análisis, plano a plano).
Adaptado de la fábrica de reels de Adrián Sáenz (analizar_referencia.py).
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from transcribir import transcribir  # noqa: E402

UMBRAL_ESCENA = 0.28
FUNDIR_S = 0.35


def YTDLP():
    """yt-dlp como módulo del Python del kit (lo instala el setup) o, si no, el programa del PATH."""
    import importlib.util
    if importlib.util.find_spec("yt_dlp"):
        return [sys.executable, "-m", "yt_dlp"]
    if shutil.which("yt-dlp"):
        return ["yt-dlp"]
    sys.exit("falta yt-dlp: ejecuta el setup del kit (o  pip install -U yt-dlp)")


def ejecutar(cmd, **kw):
    cmd = [str(c) for c in cmd]
    if cmd[0] == "ffmpeg":
        cmd.insert(1, "-nostdin")
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", stdin=subprocess.DEVNULL,
                          **kw)


SESION = re.compile(r"login required|log in|requested content is not available|rate-limit|cookies|private|"
                    r"empty media response|not available", re.I)


def _no_baja(r, fuente):
    """El mensaje cuando yt-dlp no puede: si la red pide sesión, lo dice claro y ofrece el camino del fichero."""
    if SESION.search(r.stderr or "") and re.search(r"instagram|tiktok|facebook", f"{fuente} {r.stderr}", re.I):
        red = next(n for n in ("Instagram", "TikTok", "Facebook") if n.lower() in f"{fuente} {r.stderr}".lower())
        sys.exit(f"{red} pide sesión para este vídeo: descárgalo tú (desde la app o el navegador) y pásame el fichero:\n"
                 f"  python referencia.py <ruta del vídeo> <proyecto>\n"
                 "(o, con permiso de la persona, --cookies-navegador chrome)")
    sys.exit("yt-dlp no puede leer el enlace (¿es privado, pide sesión o está bloqueado en tu país? Descárgalo y pasa el "
             "fichero, o, con permiso de la persona, prueba --cookies-navegador chrome):\n" + (r.stderr or "")[-800:])


def descargar(fuente, carpeta, cookies):
    """Baja el vídeo con yt-dlp (o copia el fichero) y devuelve su info."""
    carpeta.mkdir(parents=True, exist_ok=True)
    if Path(fuente).exists():
        shutil.copy2(fuente, carpeta / "video.mp4")
        info = {"id": Path(fuente).stem, "webpage_url": str(Path(fuente).resolve())}
        (carpeta / "info.json").write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
        return info
    ytdlp = YTDLP()
    extra = ["--cookies-from-browser", cookies] if cookies else []
    r = ejecutar([*ytdlp, "--no-playlist", "-J", *extra, fuente])
    if r.returncode != 0:
        _no_baja(r, fuente)
    info = json.loads(r.stdout)
    (carpeta / "info.json").write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
    if not (carpeta / "video.mp4").exists():
        r = ejecutar([*ytdlp, "--no-playlist", *extra, "-f", "bv*+ba/b", "--merge-output-format", "mp4",
                      "-o", str(carpeta / "video.%(ext)s"), fuente])
        if r.returncode != 0 or not (carpeta / "video.mp4").exists():
            _no_baja(r, fuente)
    return info


def medir(video):
    r = ejecutar(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height,r_frame_rate",
                  "-of", "json", video])
    d = json.loads(r.stdout)
    v = next((s for s in d["streams"] if s.get("codec_type") == "video"), {})
    num, _, den = (v.get("r_frame_rate") or "30/1").partition("/")
    return {"duracion": round(float(d["format"]["duration"]), 2), "ancho": v.get("width"), "alto": v.get("height"),
            "fps": round(float(num) / float(den or 1), 2), "audio": any(s.get("codec_type") == "audio" for s in d["streams"])}


def cortes(video, duracion):
    r = ejecutar(["ffmpeg", "-hide_banner", "-i", video, "-filter:v", f"select='gt(scene,{UMBRAL_ESCENA})',showinfo",
                  "-an", "-f", "null", "-"])
    limpios = []
    for t in (float(m) for m in re.findall(r"pts_time:([0-9.]+)", r.stderr)):
        if t < FUNDIR_S or t > duracion - FUNDIR_S or (limpios and t - limpios[-1] < FUNDIR_S):
            continue
        limpios.append(t)
    bordes = [0.0, *limpios, duracion]
    return [{"n": i + 1, "desde": round(a, 2), "hasta": round(b, 2), "dura": round(b - a, 2)}
            for i, (a, b) in enumerate(zip(bordes, bordes[1:]))]


def _ass(texto, ruta, ancho):
    """Un rótulo amarillo arriba a la izquierda, para quemarlo con subtitles= (drawtext falla en Windows)."""
    tam = max(14, ancho // 9)
    ruta.write_text("[Script Info]\nScriptType: v4.00+\nPlayResX: %d\nPlayResY: %d\n\n[V4+ Styles]\n"
                    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, "
                    "Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, "
                    "MarginR, MarginV, Encoding\n"
                    "Style: R,Arial,%d,&H0000E6FF,&H0000E6FF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,2,0,7,6,6,4,1\n\n"
                    "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
                    "Dialogue: 0,0:00:00.00,0:00:30.00,R,,0,0,0,,%s\n"
                    % (ancho, ancho * 16 // 9, tam, texto), encoding="utf-8")


def _ruta_filtro(p):
    return Path(p).resolve().as_posix().replace(":", "\\:").replace("'", "\\'")


def mosaico(video, instantes, destino, ancho, columnas, rotulos=None):
    """Un fotograma por instante, en orden, en una sola imagen; con `rotulos`, cada uno con el suyo impreso (un .ass)."""
    with tempfile.TemporaryDirectory() as tmp:
        for i, t in enumerate(instantes):
            vf = f"scale={ancho}:-2"
            if rotulos:
                ass = Path(tmp) / f"{i:03d}.ass"
                _ass(rotulos[i], ass, ancho)
                vf += f",subtitles='{_ruta_filtro(ass)}'"
            ejecutar(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1",
                      "-vf", vf, Path(tmp) / f"{i:03d}.jpg"])
        n = len(list(Path(tmp).glob("*.jpg")))
        if not n:
            return 0
        if n < len(instantes):              # alguno no salió (pasado el final): los que haya, seguidos
            for i, f in enumerate(sorted(Path(tmp).glob("*.jpg"))):
                f.rename(Path(tmp) / f"s{i:03d}.jpg")
            for i, f in enumerate(sorted(Path(tmp).glob("s*.jpg"))):
                f.rename(Path(tmp) / f"{i:03d}.jpg")
        filas = -(-n // columnas)
        ejecutar(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "1", "-i", Path(tmp) / "%03d.jpg",
                  "-vf", f"tile={min(columnas, n)}x{filas}:padding=4:color=black", "-frames:v", "1", "-q:v", "3", destino])
        return n


def movimiento(video, paso=0.1, umbral=3.0):
    """Cuánto cambia la imagen, por diferencia entre fotogramas (no por cortes): (cambios por segundo de 0 a 10, el tramo
    más largo sin cambio en s). Con un plano continuo o una cámara que viaja, el plano medio engaña; esto no."""
    import numpy as np
    w, h = 64, 114
    r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(video), "-vf", f"fps={1 / paso:g},scale={w}:{h},format=gray",
                        "-f", "rawvideo", "-"], capture_output=True, stdin=subprocess.DEVNULL)
    a = np.frombuffer(r.stdout, np.uint8)
    n = len(a) // (w * h)
    if n < 2:
        return None, None
    f = a[:n * w * h].reshape(n, h, w).astype(np.float32)
    d = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2))
    cambia = d > umbral
    quieto, largo = 0, 0
    for c in cambia:
        quieto = 0 if c else quieto + 1
        largo = max(largo, quieto)
    return round(float(cambia.mean()) / paso, 2), round(largo * paso, 1)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("fuente", help="enlace de Instagram, TikTok o YouTube Shorts, o ruta de un vídeo")
    ap.add_argument("proyecto", help="la carpeta del short que se va a hacer")
    ap.add_argument("--idioma")
    ap.add_argument("--pista", help="nombres propios para Whisper")
    ap.add_argument("--cookies-navegador", help="chrome|firefox|edge|brave: solo con permiso de la persona")
    ap.add_argument("--sin-transcripcion", action="store_true")
    a = ap.parse_args()

    carpeta = Path(a.proyecto) / "referencia"
    info = descargar(a.fuente, carpeta, a.cookies_navegador)
    video = carpeta / "video.mp4"
    m = medir(video)
    planos = cortes(video, m["duracion"])
    (carpeta / "planos.json").write_text(json.dumps(planos, ensure_ascii=False, indent=1), encoding="utf-8")
    n_hoja = mosaico(video, [min(p["desde"] + p["dura"] / 2, m["duracion"] - 0.05) for p in planos[:60]], carpeta / "hoja.jpg", 240, 8)
    mosaico(video, [x * 0.5 for x in range(7) if x * 0.5 < m["duracion"]], carpeta / "gancho.jpg", 300, 7)
    doce = [(i + 0.5) * m["duracion"] / 12 for i in range(12)]
    mosaico(video, doce, carpeta / "hoja12.jpg", 270, 6, [f"{t:.1f} s".replace(".", ",") for t in doce])
    cada2 = [t * 2.0 for t in range(int(m["duracion"] // 2) + 1) if t * 2.0 < m["duracion"] - 0.05]
    mosaico(video, cada2, carpeta / "cada2s.jpg", 180, 10, [f"{t:g} s" for t in cada2])
    cambios_s, quieto_s = movimiento(video)

    t = {"words": [], "text": "", "language": None, "motor": None}
    if m["audio"] and not a.sin_transcripcion:
        try:
            t = transcribir(video, a.idioma, a.pista)
        except RuntimeError as e:
            print(f"aviso: {e}\n  (sin transcripción se analiza mirando y escuchando: instala faster-whisper con el setup del kit)",
                  file=sys.stderr)
        (carpeta / "transcripcion.json").write_text(json.dumps(t, ensure_ascii=False, indent=1), encoding="utf-8")

    sonido = None
    if m["audio"]:
        # el sonido, medido: la música en las pausas, la voz, los efectos y sus bandas (medir_sonido.py)
        import medir_sonido
        try:
            sonido = medir_sonido.medir(medir_sonido.audio(video), medir_sonido.palabras_de(carpeta / "transcripcion.json"),
                                        [p["desde"] for p in planos if p["desde"] > 0])
            (carpeta / "sonido-medido.json").write_text(json.dumps(sonido, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
            medir_sonido.espectro(video, carpeta / "espectro.png")
        except SystemExit as e:
            print(f"aviso: el sonido no se pudo medir ({e})", file=sys.stderr)

    palabras = t["words"]
    habla = (palabras[-1]["end"] - palabras[0]["start"]) if palabras else 0
    tres = [w for w in palabras if w["start"] < 3.0]
    primera = []
    for w in palabras:                                   # la primera frase entera: el gancho verbal
        primera.append(w["text"])
        if re.search(r"[.?!]$", w["text"]):
            break
    duras = [p["dura"] for p in planos]
    ficha = {
        "id": info.get("id"), "url": info.get("webpage_url") or a.fuente, "cuenta": info.get("uploader") or info.get("channel"),
        **m,
        "planos": len(planos), "plano_medio_s": round(m["duracion"] / max(len(planos), 1), 2),
        "plano_mas_largo_s": max(duras) if duras else None, "cortes_3s": sum(1 for p in planos if 0 < p["desde"] < 3.0),
        "plano_continuo": len(planos) < 5, "cambios_por_segundo": cambios_s, "quieto_mas_largo_s": quieto_s,
        "voz_db": sonido and sonido["voz_db"], "cama_db": sonido and sonido["cama_db"],
        "musica_bajo_voz_db": sonido and sonido["musica_bajo_voz_db"],
        "efectos_por_minuto": sonido and sonido["efectos"]["por_minuto"],
        "efectos_en_cortes": sonido and f"{sonido['efectos']['en_cortes']} de {sonido['efectos']['cortes']}",
        "idioma": t.get("language"), "palabras": len(palabras), "palabras_s": round(len(palabras) / habla, 2) if habla else 0,
        "voz_inicio_s": palabras[0]["start"] if palabras else None, "palabras_3s": len(tres),
        "frase_gancho": " ".join(primera), "palabras_gancho": len(primera),
        "texto": t.get("text"),
        "metricas": {k: info.get(k) for k in ("view_count", "like_count", "comment_count", "upload_date", "description")
                     if info.get(k) is not None},
        "hoja": "hoja.jpg" if n_hoja else None,
    }
    (carpeta / "ficha.json").write_text(json.dumps(ficha, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"carpeta": str(carpeta), "duracion": m["duracion"], "planos": len(planos), "palabras_s": ficha["palabras_s"],
                      "gancho": ficha["frase_gancho"], "transcripcion": t.get("motor"),
                      "plano_continuo": ficha["plano_continuo"], "cambios_por_segundo": cambios_s,
                      "musica_bajo_voz_db": ficha["musica_bajo_voz_db"],
                      "mirar": ["gancho.jpg", "hoja12.jpg", "cada2s.jpg", "hoja.jpg", "espectro.png"]},
                     ensure_ascii=False))


if __name__ == "__main__":
    main()
