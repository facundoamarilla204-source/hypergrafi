#!/usr/bin/env python3
"""/anim-minecraft: spec.json -> una casita de bloques se construye sola, bloque a bloque, en una colina de hierba; la chimenea cae de golpe y se encienden las ventanas (1080x1920, 4 s).

    python3 build.py <spec.json> [--snap 2.9]

`"duracion": s` fija lo que dura el clip (manda sobre los 4 s y sobre `hold`); `hold` suma o resta (puede ser negativo).
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'animaciones' / 'kit'))
import anim  # noqa: E402

DEFAULTS = {'lines': ['bloque a bloque', 'hogar.']}
BASE = 4.0


def duracion(spec):
    """la base, o la `duracion` del spec menos el `hold` (anim.py suma el hold después): el clip dura justo `duracion`"""
    hold = float(spec.get('hold', 0))
    if spec.get('duracion') is not None:
        d = float(spec['duracion'])
        if d <= 0:
            sys.exit('spec: "duracion" son los segundos del clip, más de 0')
        return d - hold
    if BASE + hold <= 0:
        sys.exit(f'spec: con "hold" {hold:g} el clip no dura nada (la base son {BASE:g} s); usa "duracion"')
    return BASE


def check(spec):
    if not isinstance(spec['lines'], list) or not 1 <= len(spec['lines']) <= 2:
        sys.exit('spec: "lines" lleva 1 o 2 líneas cortas de texto')
    if len(spec['lines'][0]) > 17:
        print('ojo: con más de unos 17 caracteres, la primera línea se sale del encuadre a este tamaño; acórtala')
    if len(spec['lines']) > 1 and len(spec['lines'][1]) > 9:
        print('ojo: la segunda línea es grande (150 px); con más de unos 9 caracteres se sale del encuadre')
    rotulos = spec.get('rotulos') or []
    for r in rotulos:
        texto = r.get('texto', '') if isinstance(r, dict) else str(r)
        if len(texto) > 20:
            print(f'ojo: el rótulo "{texto}" pasa de unos 20 caracteres y se sale del cuadro a 68 px; acórtalo')
    if rotulos and any(spec['lines']):
        print('ojo: los rótulos van arriba, donde están las líneas de "lines"; con rótulos, "lines": [""]')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=duracion, three=True, check=check)
