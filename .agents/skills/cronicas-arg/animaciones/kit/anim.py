#!/usr/bin/env python3
"""Shared helpers for the animation skills (claude-animation-skills by Artem Novitckii, MIT; kept as is apart from the setup hint). Standard library only (plus ffmpeg and npx on the PATH).

A builder fills a skill's template.html with its spec and renders it with HyperFrames:
    anim.build(template, defaults, duration=lambda spec: 4.0, three=False)

From the command line:
    python3 kit/anim.py sheet <video.mp4> <out.jpg> [n] [--at 0.5,2.1 | --pct 10,50,90] [--hasta 2.4] [--sin-franja]
                                                            # contact sheet: red = Instagram's safe area, yellow = the
                                                            # subtitle band (read from the project's montaje.json)
    python3 kit/anim.py still <video.mp4> <t> <out.jpg>     # one frame
    python3 kit/anim.py hoja-fotos <spec.snaps>... [--salida hoja.jpg] [--ancho 180]
                                                            # the snapshots of several shots, one row per shot (any
                                                            # folder of .png/.jpg works too: Blender or cartoon stills)
    python3 kit/anim.py hoja-tiempos <video> <out.jpg> --desde 3 --hasta 6 [--cada 0.25] [--ancho 270] [--columnas 8]
                                                            # frames taken by number (30 fps), each with its second
    python3 kit/anim.py lado-a-lado <master.mp4> <referencia/hoja12.jpg> [out.jpg]
                                                            # the master's 12-frame sheet next to the reference's
    python3 kit/anim.py pareja <spec.snaps> <original.mp4> [--desde 12.4] [--salida x.jpg]
                                                            # each snapshot over the original's frame at the same second
    python3 kit/anim.py probar <spec.json | .work/<clip> | planos/>... [--motor node|navegador]
                                                            # dry run without painting: JS errors, NaN, shader patches,
                                                            # timeline length, text outside the safe area or in the band
    python3 kit/anim.py encuadre <idem>... [--n 8]          # where each box of window.__cajas(t) lands on screen
    python3 kit/anim.py revisar-literal <master.mp4> <original.mp4> [--fin 52.3]
                                                            # the literal-mode review (repaso.py --literal)

A builder also takes: --preparar (fill .work/<clip>/ and stop), --probar, --encuadre [--n 8], --snap 1.5,3.2 or
--pct 10,50,90 (snapshots; the old ones are removed first) and --pareja <original.mp4> (with the snapshots). A spec can
carry "duracion" (the clip's length in s; it wins over the builder's base and "hold", which may be negative), "plano" (the
shot's length in the edit: the clip's sheet stops there) and "datos" (a folder copied as datos/ next to index.html;
without it, <template>.datos/ if it exists). Any other field passes to the template as is.

Renders and snapshots go through seguro.py: one at a time on the whole machine, low priority, the workers and GPU of the
current mode, a time limit, and the clip written under a temporary name. A clip whose spec and template haven't changed
is not rendered again (pass --rehacer to force it), so after a crash you just run the same builds again.
"""
import hashlib
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

KIT = Path(__file__).resolve().parent
sys.path.insert(0, str(KIT))
import seguro  # noqa: E402

HYPERFRAMES = 'hyperframes@0.8.34'
W, H, FPS = 1080, 1920, 30
SAFE_TOP, SAFE_BOTTOM, SAFE_SIDE = 220, 1500, 100      # Instagram covers the top ~220 px and the bottom ~420 px
FRANJA = (1190, 1498)                                  # the subtitle band by default (62-78 % of the height)
KIT_FIELDS = {'out', 'hold', 'template', 'duracion', 'datos', 'plano', 'inicio', 'franja', 'ev', 'g0'}
# characters none of the kit fonts has (checked with fontTools); the superscript 4 only exists in Inter
SIN_GLIFO = {'≈': 'aprox.', '→': 'a', '≠': 'no es', '≤': 'hasta', '≥': 'desde', '✓': 'sí', 'μ': 'µ (el signo micro)',
             '⁴': '^4 (solo Inter lo tiene)'}


def run(cmd, **kw):
    kw.setdefault('stdin', subprocess.DEVNULL)          # never eat the stdin of a loop that runs us
    return subprocess.run([str(c) for c in cmd], check=True, **kw)


def _ffmpeg(*args):
    """ffmpeg with the thread cap of the current mode"""
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-threads', seguro.perfil()['hilos'], *args])


def _size(media):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
                        '-of', 'csv=p=0', str(media)], capture_output=True, text=True, stdin=subprocess.DEVNULL)
    try:
        w, h = (int(x) for x in r.stdout.strip().split(',')[:2])
        return w, h
    except ValueError:
        return W, H


def franja_de(ruta):
    """The subtitle band of the project that holds `ruta` (looks for montaje.json upwards), the default one, or None if
    the project burns no subtitles."""
    import subtitulos
    d = Path(ruta).resolve()
    d = d if d.is_dir() else d.parent
    for p in [d, *d.parents][:4]:
        if (p / 'montaje.json').is_file():
            return subtitulos.franja(p)
    return FRANJA


def _marcas(ancho, franja=FRANJA, zona=True):
    """drawbox filters at a width of `ancho`: red frame = safe area, yellow fill = subtitle band"""
    k = ancho / W
    out = []
    if zona:
        out.append(f'drawbox=x={SAFE_SIDE * k:.0f}:y={SAFE_TOP * k:.0f}:w={(W - 2 * SAFE_SIDE) * k:.0f}:'
                   f'h={(SAFE_BOTTOM - SAFE_TOP) * k:.0f}:color=red@0.8:t=2')
    if franja:
        out.append(f'drawbox=x=0:y={franja[0] * k:.0f}:w={ancho}:h={(franja[1] - franja[0]) * k:.0f}:color=yellow@0.25:t=fill')
    return ','.join(out)


def _ruta_filtro(p):
    return "'" + Path(p).resolve().as_posix().replace(':', r'\:') + "'"


def _rotulos_ass(marcas, salida, w, h):
    """An .ass with a yellow label at the top left on each instant of `marcas` [(t, text)], one frame long. Burned with
    subtitles= (drawtext breaks on Windows paths)."""
    def ts(s):
        cs = max(0, s)
        return f'{int(cs // 3600)}:{int(cs // 60 % 60):02d}:{cs % 60:05.2f}'
    tam = max(14, round(h * 0.05))
    cab = (f'[Script Info]\nScriptType: v4.00+\nPlayResX: {w}\nPlayResY: {h}\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\n'
           'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, '
           'Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, '
           'MarginV, Encoding\n'
           f'Style: R,Nunito Black,{tam},&H0000FFFF,&H0000FFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,'
           f'{max(1, tam // 8)},0,7,{tam // 3},0,{tam // 4},1\n\n[Events]\n'
           'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n')
    filas = [f'Dialogue: 0,{ts(math.floor((t - 0.012) * 100) / 100)},{ts(math.ceil((t + 0.012) * 100) / 100)},R,,0,0,0,,{x}'
             for t, x in marcas]
    Path(salida).write_text(cab + '\n'.join(filas) + '\n', encoding='utf-8')
    return Path(salida)


def hoja(video, tiempos, out, ancho=270, columnas=None, marcas='', rotulos=False):
    """A sheet of the frames of `video` at those seconds, taken by frame number at 30 fps (not with -ss, which repeats
    frames), in rows of `columnas`; with the safe-area/band marks and, if asked, the second of each frame on it."""
    fot = sorted({max(0, round(t * FPS)) for t in tiempos})
    w, h = _size(video)
    alto = round(ancho * h / w / 2) * 2
    cols = columnas or len(fot)
    filas = math.ceil(len(fot) / cols)
    sel = '+'.join(f'eq(n,{f})' for f in fot)
    vf = [f'fps={FPS}', f"select='{sel}'", f'scale={ancho}:{alto}']
    if marcas:
        vf.append(marcas)
    with tempfile.TemporaryDirectory() as tmp:
        if rotulos:
            ass = _rotulos_ass([(f / FPS, f'{f / FPS:.2f}'.replace('.', ',')) for f in fot], Path(tmp) / 'r.ass', ancho, alto)
            vf.append(f'subtitles={_ruta_filtro(ass)}:fontsdir={_ruta_filtro(KIT / "fonts")}')
        vf.append(f'tile={cols}x{filas}:padding=4')
        _ffmpeg('-i', video, '-vf', ','.join(vf), '-frames:v', '1', '-q:v', '3', out)
    return Path(out)


def duration(video):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(video)],
                       capture_output=True, text=True, check=True, stdin=subprocess.DEVNULL)
    return float(r.stdout.strip())


def link(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    try:
        os.link(src, dst)
    except OSError:
        shutil.copy(src, dst)


def check_setup(three):
    missing = []
    if not (KIT / 'vendor' / 'gsap.min.js').exists():
        missing.append('GSAP')
    if three and not (KIT / 'node_modules' / 'three' / 'build' / 'three.module.js').exists():
        missing.append('three.js')
    if missing:
        setup = f'powershell -ExecutionPolicy Bypass -File "{KIT / "setup.ps1"}"' if os.name == 'nt' else f'bash "{KIT}/setup.sh"'
        sys.exit(f'falta {" y ".join(missing)}: ejecuta una vez  {setup}  y vuelve a lanzar el build')


def load_spec(path, defaults):
    spec = json.loads(Path(path).read_text(encoding='utf-8'))
    for k, v in defaults.items():
        spec.setdefault(k, v)
    propios = sorted(set(spec) - set(defaults) - KIT_FIELDS)
    if propios:
        print(f'campos propios (pasan a la plantilla): {", ".join(propios)}')
    return spec


def _textos(x):
    if isinstance(x, str):
        yield x
    elif isinstance(x, dict):
        for v in x.values():
            yield from _textos(v)
    elif isinstance(x, (list, tuple)):
        for v in x:
            yield from _textos(v)


def avisar_textos(spec, donde=''):
    """Warns about characters the kit fonts lack (they come out in another font or as a box) and about notice labels
    («Ilustración», «Recreación»…), which never go in a video."""
    faltan = sorted({c for s in _textos(spec) for c in s if c in SIN_GLIFO})
    for c in faltan:
        print(f'aviso{donde}: «{c}» no está en las fuentes del kit (sale con otra fuente o como un cuadro); mejor «{SIN_GLIFO[c]}»')
    try:
        import repaso
        for raiz, frag in repaso.avisos_en_textos(list(_textos(spec))):
            print(f'aviso{donde}: «{frag}» parece un rótulo de aviso ({raiz}): nunca van en el vídeo; quítalo si se pinta')
    except ImportError:
        pass


def prepare(template, spec, dur, work, three=False, datos=None):
    """writes the render folder: index.html with the spec filled in, fonts, GSAP, (if needed) three.js and the data folder
    (`datos`, or <template>.datos/ if it exists), copied as datos/ next to index.html"""
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True)
    html = Path(template).read_text(encoding='utf-8')
    data = json.dumps(spec, ensure_ascii=False).replace('</', '<\\/')
    (work / 'index.html').write_text(html.replace('__SPEC__', data).replace('__DURATION__', f'{dur:.3f}'), encoding='utf-8')
    for f in (KIT / 'fonts').glob('*.woff2'):
        link(f, work / 'fonts' / f.name)
    link(KIT / 'vendor' / 'gsap.min.js', work / 'vendor' / 'gsap.min.js')
    if three:
        t = KIT / 'node_modules' / 'three'
        link(t / 'build' / 'three.module.js', work / 'vendor' / 'three' / 'three.module.js')
        for rel in ['environments/RoomEnvironment.js']:
            link(t / 'examples' / 'jsm' / rel, work / 'vendor' / 'three' / 'addons' / rel)
    datos = Path(datos) if datos else Path(template).with_suffix('.datos')
    if datos.is_dir():
        for f in datos.rglob('*'):
            if f.is_file():
                link(f, work / 'datos' / f.relative_to(datos))


def hyperframes(orden, *args, limite=None):
    npx = shutil.which('npx') or 'npx'      # Windows: npx is npx.cmd, CreateProcess can't find a bare 'npx'
    args = [str(a) for a in args]
    extra = seguro.argumentos_hyperframes(orden, args)
    return seguro.correr([npx, '--yes', HYPERFRAMES, orden, *extra, *args], limite=limite, capturar=True)


def render(work, out, dur=8.0):
    out = Path(out)
    if os.environ.get('ANIM_RENDER', '').strip().lower() == 'nube':   # nube (opcional): en una máquina alquilada (nube.py);
        import nube                                                    # si no sale allí, aquí abajo como siempre
        if nube.render_clip(work, out, dur):
            return
    parcial = out.with_name(out.stem + '.parcial' + out.suffix)     # never a half-written clip under the real name
    parcial.unlink(missing_ok=True)
    limite = 600 + dur * FPS * 8                                     # ~8 s a frame even in software mode, then it is hung
    with seguro.turno(f'render {out.name}', out.parent):
        print(f'rendering {out.name} ...', flush=True)
        r = hyperframes('render', work, '-o', parcial, '--fps', FPS, '-q', 'high', limite=limite)
    if r.returncode or not parcial.exists() or parcial.stat().st_size < 1000:
        parcial.unlink(missing_ok=True)
        sys.exit(f'render failed:\n{(r.stdout or "")[-3000:]}\n{(r.stderr or "")[-3000:]}')
    os.replace(parcial, out)
    print('\n'.join(l.strip() for l in r.stdout.splitlines() if 'rendered in' in l))


def snapshots(work, times, out_dir, dur=None):
    """quick PNG frames at the given times, without a full render. Past the clip's end a snapshot comes out black, so the
    times are clamped to the last frame; the old snapshots of the folder are removed first; the times go to tiempos.json."""
    if dur:
        ultimo = round(dur - 1 / FPS, 3)
        fuera = [t for t in times if t > ultimo]
        if fuera:
            print(f'aviso: el clip dura {dur:.2f} s; las fotos en {", ".join(f"{t:g}" for t in fuera)} s van a {ultimo:g} s')
        times = sorted({min(max(0.0, t), ultimo) for t in times})
    with seguro.turno(f'snapshot {Path(work).name}', out_dir.parent):
        r = hyperframes('snapshot', work, '--at', ','.join(f'{t:g}' for t in times), '--no-end', limite=600)
    shots = sorted((work / 'snapshots').glob('frame-*.png'))
    if not shots:
        sys.exit(f'snapshot failed:\n{r.stdout[-3000:]}\n{r.stderr[-3000:]}')
    out_dir.mkdir(parents=True, exist_ok=True)
    for f in out_dir.glob('frame-*.png'):          # the snapshots of an earlier round would mix with these
        f.unlink()
    for f in shots:
        shutil.copy(f, out_dir / f.name)
    (out_dir / 'tiempos.json').write_text(json.dumps(list(times)), encoding='utf-8')
    print(f'wrote {len(shots)} snapshots to {out_dir}')


def sheet(video, out, n=6, tiempos=None, hasta=None, franja=FRANJA, ancho=270, zona=True):
    """contact sheet of a finished video: n frames spread over the clip (or up to `hasta`, the shot's length in the edit,
    so a short shot shows nothing past its cut) or at the given seconds; red = the part Instagram leaves uncovered,
    yellow = the subtitle band"""
    dur = duration(video)
    hasta = min(float(hasta), dur) if hasta else dur
    tiempos = tiempos or [(i + 0.5) * hasta / n for i in range(n)]
    tiempos = [min(max(0.0, t), hasta - 1 / FPS) for t in tiempos]
    return hoja(video, tiempos, out, ancho, len(tiempos), _marcas(ancho, franja, zona))


def hoja_fotos(carpetas, out, ancho=180, franja=FRANJA):
    """the snapshots of several shots in one sheet: a row per shot (its <spec>.snaps folder, or any folder of images, as
    the stills of Blender or the cartoon engine), a column per instant"""
    def fotos_de(c):
        c = Path(c)
        return (sorted(c.glob('frame-*.png')) or
                sorted(f for f in c.iterdir() if f.suffix.lower() in ('.png', '.jpg', '.jpeg')) if c.is_dir() else [])
    filas = [fotos_de(c) for c in carpetas]
    filas = [f for f in filas if f]
    if not filas:
        sys.exit('no hay fotos (frame-*.png, o .png/.jpg) en esas carpetas: antes, build.py <spec> --snap …')
    alto = round(ancho * H / W / 2) * 2
    cols = max(len(f) for f in filas)
    marcas = _marcas(ancho, franja)
    with tempfile.TemporaryDirectory() as tmp:
        hechas = []
        for i, fotos in enumerate(filas):
            ent = [x for f in fotos for x in ('-i', f)]
            cadena = ';'.join(f'[{k}:v]scale={ancho}:{alto},{marcas}[v{k}]' for k in range(len(fotos)))
            junta = (''.join(f'[v{k}]' for k in range(len(fotos))) + f'hstack=inputs={len(fotos)}' if len(fotos) > 1
                     else '[v0]null')
            fila = Path(tmp) / f'fila{i:03d}.png'
            _ffmpeg(*ent, '-filter_complex', f'{cadena};{junta},pad={cols * ancho}:{alto}:0:0:black[o]', '-map', '[o]',
                    '-frames:v', '1', fila)
            hechas.append(fila)
        ent = [x for f in hechas for x in ('-i', f)]
        vf = (''.join(f'[{k}:v]' for k in range(len(hechas))) + f'vstack=inputs={len(hechas)}[o]' if len(hechas) > 1
              else '[0:v]null[o]')
        _ffmpeg(*ent, '-filter_complex', vf, '-map', '[o]', '-frames:v', '1', '-q:v', '3', out)
    return Path(out)


def lado_a_lado(master, ref, out=None):
    """P1: the master's 12-frame sheet next to the reference's hoja12.jpg, at the same size, to answer the five questions.
    Two strips (12 x 1) go one over the other, reference on top; taller sheets, side by side."""
    master = Path(master)
    out = Path(out) if out else master.parent / 'lado-a-lado.jpg'
    rw, rh = _size(ref)
    with tempfile.TemporaryDirectory() as tmp:
        mia = sheet(master, Path(tmp) / 'hoja12.jpg', 12, franja=None, zona=False)
        mw, mh = _size(mia)
        if rw > 2 * rh:
            fc = f'[0:v]scale={mw}:-2[r];[r][1:v]vstack=inputs=2[o]'
        else:
            fc = f'[0:v]scale=-2:{mh}[r];[r][1:v]hstack=inputs=2[o]'
        _ffmpeg('-i', ref, '-i', mia, '-filter_complex', fc, '-map', '[o]', '-frames:v', '1', '-q:v', '3', out)
    return out


def pareja(snaps, original, desde=0.0, out=None, ancho=300):
    """L6: each snapshot of a shot over the original's frame at the same second (desde + t), both at the same size; the
    original's second is printed on it"""
    snaps = Path(snaps)
    fotos = sorted(snaps.glob('frame-*.png'))
    try:
        tiempos = json.loads((snaps / 'tiempos.json').read_text(encoding='utf-8'))
    except (OSError, ValueError):
        sys.exit(f'no está {snaps / "tiempos.json"}: saca antes las fotos con build.py <spec> --snap … (las de antes no lo dejaban)')
    if len(tiempos) != len(fotos):
        sys.exit(f'{snaps} tiene {len(fotos)} fotos y {len(tiempos)} tiempos: vuelve a sacarlas')
    out = Path(out) if out else snaps.with_suffix('.pareja.jpg')
    with tempfile.TemporaryDirectory() as tmp:
        nuestra = hoja_fotos([snaps], Path(tmp) / 'nuestra.png', ancho)
        suya = hoja(original, [desde + t for t in tiempos], Path(tmp) / 'suya.png', ancho, len(tiempos), rotulos=True)
        nw, _ = _size(nuestra)
        _ffmpeg('-i', nuestra, '-i', suya, '-filter_complex', f'[1:v]scale={nw}:-2[s];[0:v][s]vstack=inputs=2[o]', '-map', '[o]',
                '-frames:v', '1', '-q:v', '3', out)
    return out


def _carpetas_work(args):
    """the prepared folders (.work/<clip>/ with an index.html) of specs, .work folders or project folders"""
    out = []
    for a in args:
        p = Path(a).resolve()
        if p.suffix.lower() == '.json' and p.is_file():
            try:
                o = json.loads(p.read_text(encoding='utf-8')).get('out')
            except ValueError:
                o = None
            d = p.parent / '.work' / (Path(o).stem if o else p.stem)
            if not (d / 'index.html').is_file():
                sys.exit(f'{p.name} no está preparado: antes, su build.py {p.name} --preparar')
            out.append(d)
        elif (p / 'index.html').is_file():
            out.append(p)
        elif p.is_dir():
            base = p if p.name == '.work' else p / '.work'
            out += sorted(d for d in base.glob('*') if (d / 'index.html').is_file())
    if not out:
        sys.exit('no encuentro páginas preparadas (.work/<clip>/index.html): antes, build.py <spec> --preparar')
    return out


def _empuje_de(work):
    """the push-in of the shot whose clip is this .work folder, from the project's montaje.json (0 without it)"""
    d = Path(work).resolve()
    for p in list(d.parents)[:4]:
        m = p / 'montaje.json'
        if m.is_file():
            try:
                planos = json.loads(m.read_text(encoding='utf-8')).get('planos') or []
            except ValueError:
                return 0.0
            for pl in planos:
                if pl.get('clip') and Path(pl['clip']).stem == d.name:
                    return float(pl.get('empuje') or 0)
            return 0.0
    return 0.0


def ensayo(orden, carpetas, n=8, motor=None):
    """B14/B15: kit/ensayo.mjs on prepared pages, without painting. orden: probar | encuadre. Returns its exit code."""
    node = shutil.which('node')
    if not node:
        sys.exit('falta Node.js (lo usa también HyperFrames): instálalo y vuelve a probar')
    conf = []
    for d in carpetas:
        f = franja_de(d)
        conf.append({'dir': str(d), 'nombre': d.name, 'franja': list(f) if f else None, 'empuje': _empuje_de(d),
                     'zona': [SAFE_SIDE, SAFE_TOP, W - SAFE_SIDE, SAFE_BOTTOM]})
        try:
            import repaso
            for raiz, frag in repaso.avisos_en_html((d / 'index.html').read_text(encoding='utf-8')):
                print(f'{d.name}: aviso: «{frag}» parece un rótulo de aviso ({raiz}): nunca van en el vídeo')
        except ImportError:
            pass
    with tempfile.TemporaryDirectory() as tmp:
        cf = Path(tmp) / 'ensayo.json'
        cf.write_text(json.dumps(conf, ensure_ascii=False), encoding='utf-8')
        cmd = [node, str(KIT / 'ensayo.mjs'), orden, str(cf), '--n', str(n)] + (['--motor', motor] if motor else [])
        return subprocess.run(cmd, stdin=subprocess.DEVNULL).returncode


def still(video, t, out):
    _ffmpeg('-ss', f'{t:.3f}', '-i', video, '-frames:v', '1', out)


def build(template, defaults, duration=lambda spec: 4.0, three=False, check=None):
    """the whole builder CLI:  build.py <spec.json> [--snap 1.5,3.2] [--rehacer]  ->  <spec>.mp4 + <spec>.sheet.jpg"""
    args = sys.argv[1:]
    if not args or args[0] in ('-h', '--help'):
        sys.exit(f'usage: {Path(sys.argv[0]).name} <spec.json> [--rehacer] [--preparar] [--probar] [--encuadre [--n 8]]\n'
                 f'       [--snap 1.5,3.2 | --pct 10,50,90] [--pareja <original.mp4> [--desde s]]')
    if os.environ.get('ANIM_RENDER', '').strip().lower() == 'nube':     # nube (opcional): varios specs, una sola orden
        import nube
        if nube.build_varios(sys.modules[__name__], template, defaults, duration, three, check, args):
            return
    spec_path = Path(args[0]).resolve()
    snap = None
    if '--snap' in args:
        snap = [float(x) for x in args[args.index('--snap') + 1].split(',')]
    pct = [float(x) for x in args[args.index('--pct') + 1].split(',')] if '--pct' in args else None
    check_setup(three)
    spec = load_spec(spec_path, defaults)
    if 'franja' not in spec:                      # subtitles moved (montaje.json): the template learns the new band
        f = franja_de(spec_path)                  # (only then, so the clips of a default project keep their fingerprint)
        if f and tuple(f) != FRANJA:
            spec['franja'] = list(f)
    if check:
        check(spec)
    avisar_textos(spec)
    if spec.get('duracion') is not None:          # the clip's length (by hand or from planos.py) wins over base + hold
        dur = float(spec['duracion'])
    else:
        dur = duration(spec) + float(spec.get('hold', 0))     # hold may be negative: a clip shorter than the base
    if dur < 0.2:
        sys.exit(f'el clip dura {dur:.2f} s: revisa «duracion» o «hold»')
    out = Path(spec['out']) if spec.get('out') else spec_path.with_suffix('.mp4')
    if not out.is_absolute():
        out = spec_path.parent / out
    if spec.get('template'):                      # a customised copy of the skill's template, next to the spec
        template = (spec_path.parent / spec['template']).resolve()
    work = spec_path.parent / '.work' / out.stem
    datos = (spec_path.parent / spec['datos']).resolve() if spec.get('datos') else None
    if datos and not datos.is_dir():
        sys.exit(f'el spec pide los datos de {datos} y no está esa carpeta')
    prepare(template, spec, dur, work, three, datos)
    if '--preparar' in args:
        print(f'preparado: {work / "index.html"} ({dur:.2f} s)')
        return
    if '--probar' in args or '--encuadre' in args:
        n = int(args[args.index('--n') + 1]) if '--n' in args else 8
        motor = args[args.index('--motor') + 1] if '--motor' in args else None
        rc = ensayo('probar', [work], n, motor) if '--probar' in args else 0
        rc = (ensayo('encuadre', [work], n, motor) if '--encuadre' in args else 0) or rc
        if rc:
            sys.exit(rc)
        return
    if snap or pct:
        plano = float(spec.get('plano') or dur)
        snaps = out.with_suffix('.snaps')
        snapshots(work, snap or [p / 100 * plano for p in pct], snaps, dur)
        if '--pareja' in args:
            desde = float(args[args.index('--desde') + 1]) if '--desde' in args else float(spec.get('inicio') or 0)
            print(f'pareja: {pareja(snaps, args[args.index("--pareja") + 1], desde)}')
        return
    # the clip's fingerprint: the filled page plus the engine version. Same fingerprint and the clip is there: skip it.
    huella = hashlib.sha256(((work / 'index.html').read_bytes() + HYPERFRAMES.encode())).hexdigest()[:16]
    huellas_f = spec_path.parent / '.work' / 'huellas.json'
    try:
        huellas = json.loads(huellas_f.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        huellas = {}
    if out.exists() and huellas.get(out.name) == huella and '--rehacer' not in args:
        print(f'{out.name} is already rendered and nothing changed (--rehacer to render it again)')
        return
    render(work, out, dur)
    huellas[out.name] = huella
    huellas_f.write_text(json.dumps(huellas, indent=1), encoding='utf-8')
    sh = out.with_suffix('.sheet.jpg')
    sheet(out, sh, hasta=spec.get('plano'), franja=franja_de(spec_path))
    print(f'done: {out}\nsheet: {sh}')


def _opcion(a, nombre, tipo=str, defecto=None):
    if nombre in a:
        i = a.index(nombre)
        v = a[i + 1]
        del a[i:i + 2]
        return tipo(v)
    return defecto


def main():
    a = sys.argv[1:]
    orden = a[0] if a else ''
    if orden == 'sheet' and len(a) >= 3:
        at = _opcion(a, '--at')
        pct = _opcion(a, '--pct')
        hasta = _opcion(a, '--hasta', float)
        franja = None if '--sin-franja' in a else franja_de(a[1])
        a = [x for x in a if x != '--sin-franja']
        n = int(a[3]) if len(a) > 3 else 6
        tiempos = [float(x) for x in at.split(',')] if at else None
        if pct:
            base = hasta or duration(a[1])
            tiempos = [float(x) / 100 * base for x in pct.split(',')]
        sheet(a[1], a[2], n, tiempos, hasta, franja)
        print('wrote', a[2])
    elif orden == 'still' and len(a) == 4:
        still(a[1], float(a[2]), a[3])
        print('wrote', a[3])
    elif orden == 'hoja-fotos' and len(a) >= 2:
        salida = _opcion(a, '--salida')
        ancho = _opcion(a, '--ancho', int, 180)
        carpetas = a[1:]
        salida = salida or str(Path(carpetas[0]).parent / 'hoja-fotos.jpg')
        print('wrote', hoja_fotos(carpetas, salida, ancho, franja_de(carpetas[0])))
    elif orden == 'hoja-tiempos' and len(a) >= 3:
        desde = _opcion(a, '--desde', float, 0.0)
        hasta = _opcion(a, '--hasta', float)
        cada = _opcion(a, '--cada', float, 0.25)
        ancho = _opcion(a, '--ancho', int, 270)
        columnas = _opcion(a, '--columnas', int, 8)
        hasta = hasta if hasta is not None else duration(a[1])
        tiempos = [desde + i * cada for i in range(int((hasta - desde) / cada + 1e-6) + 1)]
        print('wrote', hoja(a[1], tiempos, a[2], ancho, columnas, rotulos=True))
    elif orden == 'lado-a-lado' and len(a) >= 3:
        print('wrote', lado_a_lado(a[1], a[2], a[3] if len(a) > 3 else None))
    elif orden == 'pareja' and len(a) >= 3:
        desde = _opcion(a, '--desde', float, 0.0)
        salida = _opcion(a, '--salida')
        print('wrote', pareja(a[1], a[2], desde, salida))
    elif orden in ('probar', 'encuadre') and len(a) >= 2:
        n = _opcion(a, '--n', int, 8)
        motor = _opcion(a, '--motor')
        sys.exit(ensayo(orden, _carpetas_work(a[1:]), n, motor))
    elif orden == 'revisar-literal' and len(a) >= 3:
        sys.exit(subprocess.run([sys.executable, str(KIT / 'repaso.py'), a[1], '--literal', a[2], *a[3:]],
                                stdin=subprocess.DEVNULL).returncode)
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main()
