#!/usr/bin/env python3
"""Un solo decorado continuo partido en ventanas atadas a la voz (formato 8.13 con planos sueltos).

    "$PY" "$SKILL_DIR/ventanas.py" P          escribe los specs, vista/todo.json, montaje.json y planos/ventanas.json
    "$PY" "$SKILL_DIR/ventanas.py" P --ver    solo enseña la tabla, sin escribir nada

Lee `P/decorado.json`:

    {"plantilla": "decorado.html",                    // en P/planos/: tu copia de template.html, que pinta el short entero
     "ventanas": [["gancho", 0], ["record", 10]],     // nombre y palabra (índice de voz/palabras.json) con que empieza
     "ev": {"agujero": 12, "granito": 44},            // los instantes de la escena: nombre -> palabra
     "comun": {"lift": 0.13}}                         // campos que llevan todos los specs (opcional)

La plantilla pinta el short entero como función del reloj del mundo G (los segundos del vídeo final) y cada clip es una
ventana de ese reloj: su spec lleva `g0` y la plantilla pinta G = g0 + t. De aquí sale todo, siempre desde las palabras:
  planos/NN-<nombre>.json  un spec por ventana: g0, `duracion` (la del tramo + 0,2 s) y `ev` (el segundo de cada instante)
  vista/todo.json          el short entero en un spec (g0 = 0), para sacar fotos de cualquier segundo con --snap
  montaje.json             cada plano en la palabra de su ventana (si ya existe, se quedan sus `subtitulos`)
  planos/ventanas.json     la tabla: palabra, inicio, fotogramas y g0 de cada ventana

g0 no es el segundo de la palabra: es el instante en que el plano empieza de verdad en el montaje. `corto.py` pone cada
corte en el fotograma de su palabra, F = round(30·inicio), y g0 de la ventana k es F_k / 30: el fotograma i del plano k
pinta justo su instante en el vídeo final, el decorado no adelanta ni retrasa a la voz y los empalmes no se ven. La
cuenta es la de `corto.cortes()`, la misma que usa el montaje (con `"cortes": "suma"` en montaje.json, la de antes). Con
un kit viejo sin ella, la regla de su `corto.py`: cada plano, round(30·d) fotogramas, sumados.

Los golpes: si `sonido.json` cuelga un efecto de la palabra de un instante y lo adelanta (`antes`), el instante va donde
arranca el efecto (inicio − antes): el golpe y su imagen caen en el mismo fotograma. Los whoosh y las subidas no cuentan:
anuncian un movimiento y suenan antes a propósito. Por eso se lanza otra vez después de escribir `sonido.json`.
"""
from __future__ import annotations

import json
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'animaciones' / 'kit'))
FPS = 30
COLA = 0.35                       # como corto.py: el vídeo dura hasta el final de la última palabra + 0,35 s
ANTICIPAN = ('whoosh', 'subida')  # efectos que suenan antes de su imagen a propósito
try:                              # la cuenta del montaje: ventanas y corto.py cuentan los fotogramas con la misma función
    from corto import cortes as cortes_kit  # type: ignore  # noqa: E402
except Exception:                 # noqa: BLE001 (un kit viejo: la regla de su corto.py, abajo)
    cortes_kit = None


def fotogramas(d: float) -> int:
    """los fotogramas que escribe `ffmpeg -t {d:.3f}` a 30 fps: round(30·d), las mitades hacia arriba. Con los
    milisegundos tal como los escribe corto.py, y en enteros, para que una mitad exacta no dependa de la coma flotante"""
    ms = int(f'{d:.3f}'.replace('.', ''))
    return (ms * FPS + 500) // 1000


def cortes(inicios: list[float], fin: float, suma: bool) -> list[int]:
    """el fotograma del vídeo final en que empieza cada plano, y al final el total: como los pondrá corto.py"""
    if cortes_kit:
        return list(cortes_kit(inicios, fin, suma))
    F, S = [], 0
    for k, ini in enumerate(inicios):
        F.append(S)
        S += fotogramas((inicios[k + 1] if k + 1 < len(inicios) else fin) - ini)
    return F + [S]


def golpes(P: Path) -> dict[int, float]:
    """palabra -> cuánto adelanta `sonido.json` el efecto que cuelga de ella (el mayor si hay varios)"""
    f = P / 'sonido.json'
    g: dict[int, float] = {}
    if f.is_file():
        for e in json.loads(f.read_text(encoding='utf-8')).get('efectos', []):
            if e.get('palabra') is not None and float(e.get('antes') or 0) > 0 and \
                    not Path(e.get('archivo', '')).stem.startswith(ANTICIPAN):
                g[int(e['palabra'])] = max(g.get(int(e['palabra']), 0.0), float(e['antes']))
    return g


def plan(P: Path) -> dict:
    deco = json.loads((P / 'decorado.json').read_text(encoding='utf-8'))
    pal = json.loads((P / 'voz' / 'palabras.json').read_text(encoding='utf-8'))
    ventanas = [(str(n), int(i)) for n, i in deco['ventanas']]
    idx = [i for _, i in ventanas]
    if not ventanas or idx[0] != 0 or any(b <= a for a, b in zip(idx, idx[1:])) or idx[-1] >= len(pal):
        sys.exit(f'decorado.json: las ventanas empiezan en la palabra 0 y siguen en orden, hasta la {len(pal) - 1}')
    for k, i in deco.get('ev', {}).items():
        if not 0 <= int(i) < len(pal):
            sys.exit(f'decorado.json: el instante «{k}» apunta a la palabra {i}, y hay {len(pal)}')
    adel = golpes(P)
    ev = {k: round(pal[int(i)]['ini'] - adel.get(int(i), 0.0), 3) for k, i in deco.get('ev', {}).items()}
    mf = P / 'montaje.json'                            # el final, como corto.py: sus fotogramas, su duración o la voz + 0,35 s
    mj = json.loads(mf.read_text(encoding='utf-8')) if mf.is_file() else {}
    fin = int(mj['fotogramas']) / FPS if mj.get('fotogramas') else float(mj.get('duracion') or pal[-1]['fin'] + COLA)
    ev['vozfin'], ev['fin'] = round(pal[-1]['fin'], 3), round(fin, 3)
    inicios = [0.0] + [float(pal[i]['ini']) for i in idx[1:]]
    F = cortes(inicios, fin, mj.get('cortes') == 'suma')
    filas = []
    for k, (nombre, i) in enumerate(ventanas):
        n = F[k + 1] - F[k]
        g0 = F[k] / FPS
        filas.append({'plano': f'{k + 1:02d}', 'nombre': nombre, 'palabra': i, 'texto': pal[i]['texto'],
                      'inicio': round(inicios[k], 3), 'fotogramas': n, 'g0': round(g0, 6),
                      'corte': round(g0 - inicios[k], 3), 'duracion': math.ceil((n / FPS + 0.2) * 10) / 10})
    movidos = {k: adel[int(i)] for k, i in deco.get('ev', {}).items() if int(i) in adel}
    return {'deco': deco, 'ev': ev, 'fin': fin, 'filas': filas, 'movidos': movidos, 'total': F[-1], 'pal': pal}


def escribir(P: Path, r: dict) -> None:
    deco, ev, filas = r['deco'], r['ev'], r['filas']
    comun = deco.get('comun', {})
    carpeta = P / 'planos'
    carpeta.mkdir(exist_ok=True)
    nombres = set()
    for f in filas:
        spec = {'template': deco['plantilla'], 'lines': [''], **comun, 'g0': f['g0'], 'duracion': f['duracion'], 'ev': ev}
        ruta = carpeta / f"{f['plano']}-{f['nombre']}.json"
        ruta.write_text(json.dumps(spec, ensure_ascii=False), encoding='utf-8')
        nombres.add(ruta.name)
    sobran = sorted(p.name for p in carpeta.glob('[0-9][0-9]-*.json') if p.name not in nombres)
    (P / 'vista').mkdir(exist_ok=True)
    todo = {'template': f"../planos/{deco['plantilla']}", 'lines': [''], **comun, 'g0': 0,
            'duracion': math.ceil(r['fin'] * 10) / 10 + 0.2, 'ev': ev}
    (P / 'vista' / 'todo.json').write_text(json.dumps(todo, ensure_ascii=False), encoding='utf-8')
    mf = P / 'montaje.json'
    montaje = json.loads(mf.read_text(encoding='utf-8')) if mf.is_file() else {'subtitulos': {'y': 0.70, 'tam': 96, 'mayusculas': False}}
    montaje['planos'] = [{'clip': f"planos/{f['plano']}-{f['nombre']}.mp4", 'palabra': f['palabra']} for f in filas]
    mf.write_text(json.dumps(montaje, ensure_ascii=False, indent=1), encoding='utf-8')
    (carpeta / 'ventanas.json').write_text(json.dumps({'ev': ev, 'golpes': r['movidos'], 'ventanas': filas},
                                                      ensure_ascii=False, indent=1), encoding='utf-8')
    if sobran:
        print('ojo: en planos/ sobran specs de otra tanda (no están en montaje.json): ' + ', '.join(sobran))


def main() -> None:
    sys.stdout.reconfigure(encoding='utf-8')
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help'):
        sys.exit(__doc__)
    P = Path(a[0]).resolve()
    r = plan(P)
    for f in r['filas']:
        print(f"{f['plano']} {f['nombre']:<12} palabra {f['palabra']:>3} «{f['texto']}» inicio {f['inicio']:6.2f} "
              f"({f['fotogramas']} f) g0 {f['g0']:.3f} (corte {f['corte'] * 1000:+.0f} ms) clip {f['duracion']:.1f} s")
    for k, i in r['deco'].get('ev', {}).items():
        print(f"  ev {k:<12} palabra {i:>3} «{r['pal'][int(i)]['texto']}» {r['ev'][k]:.3f} s")
    if r['movidos']:
        print('golpes (la imagen con su efecto): ' + ', '.join(f'{k} −{v * 1000:.0f} ms' for k, v in r['movidos'].items()))
    print(f"{len(r['filas'])} ventanas · {r['total']} fotogramas = {r['total'] / FPS:.3f} s (el vídeo acaba en {r['fin']:.3f})")
    if '--ver' not in a:
        escribir(P, r)
        print(f'escritos: planos/NN-*.json, vista/todo.json, montaje.json y planos/ventanas.json')


if __name__ == '__main__':
    main()
