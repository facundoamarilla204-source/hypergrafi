#!/usr/bin/env python3
"""/roblox-historias: spec.json -> historias divertidas y de suspenso amigable en escuela/casa estilo Roblox (1080x1920, 6.0 s).

    python3 build.py <spec.json> [--snap 1.8,3.4,4.8]
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'kit'))
import anim  # noqa: E402

DEFAULTS = {
    'lines': ['SI MIENTES,', 'EL NÚMERO SUBE...', '¡ATRAPADO!'],
    'board': ['REGLA:', 'NO MENTIR'],
    'question': '¿FUI YO?',
    'hoodie': '#2f6bff',
    'beanie': '#ffc928',
    'hairNormal': '#3a2418',
    'hairLie': '#ff2e43',
    'startCount': 0,
    'lieCount': 99,
}


def check(spec):
    if not isinstance(spec['lines'], list) or not 1 <= len(spec['lines']) <= 3:
        sys.exit('spec: "lines" acepta entre 1 y 3 textos cortos; el último es el remate grande')
    for line in spec['lines'][:-1]:
        if len(line) > 18:
            print(f'nota: "{line}" supera 18 caracteres; usa frases cortas de lectura rápida')
    if len(spec['lines'][-1]) > 11:
        print('nota: el último texto es grande; más de ~11 caracteres puede salirse del encuadre')
    if not isinstance(spec['board'], list) or len(spec['board']) > 2 or any(len(b) > 10 for b in spec['board']):
        sys.exit('spec: "board" acepta hasta 2 líneas de hasta 10 caracteres')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 6.0, three=True, check=check)
