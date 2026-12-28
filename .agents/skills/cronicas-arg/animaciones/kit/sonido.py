"""Efectos y música de fondo hechos en código (numpy), para que un short suene sin bajar nada ni pagar licencias.

    python sonido.py efectos <carpeta> [--solo golpe,ding]               → una biblioteca de efectos .wav en <carpeta>
    python sonido.py musica <salida.wav> --dur 58 [--animo curioso] [--bpm 104] [--semilla 3] [--sin-colchon] [--bucle]

Efectos: whoosh, whoosh-bajada, golpe, impacto, pop, ding, brillo, campana, tic, boing, subida, latido, garabato, cajon,
error, acierto, rugido, siseo, lluvia, retumbo, fuego. Cómo suena cada uno, en referencias/montaje.md. Junto a ellos queda
`picos.json`: el segundo en que cada efecto suena más fuerte (la `subida` llega a su pico al final, a 2,57 s); mezcla.py lo
usa con `"pico": true` para que ese momento caiga en la palabra.

Ánimos de la música: curioso (pizzicato y glockenspiel, el de los shorts de curiosidades), misterio (bajo que repta y
tictac), epico (pads y tambores), nostalgia (notas largas y suaves). Todas llevan debajo un colchón continuo con los mismos
acordes, que tapa los huecos de final de compás en las pausas de la voz (`--sin-colchon`, la de antes). `--bucle` la hace de
compases enteros, sin fundidos y con las colas dadas la vuelta: repetida (mezcla.py la repite si se queda corta) empalma sin
notarse.

Lo que suena va en `sonido.json` (lo mezcla mezcla.py): la música unos 11 dB bajo la voz y un efecto en cada corte y en
cada golpe (en la práctica, de 25 a 50) atados a palabras del guion (un golpe en el remate, un whoosh en cada cambio de
plató, un ding en la cifra). Tu propia música o efectos con licencia también valen: se ponen en `audio/` y se nombran igual
en sonido.json.
Las recetas de los efectos y de la música salen del motor de palitos de claude-animation-skills (Artem Novitckii, MIT).
"""
from __future__ import annotations

import argparse
import json
import math
import sys
import wave
from pathlib import Path

import numpy as np

SR = 44100
rng = np.random.default_rng(3)


def T(n: int) -> np.ndarray:
    return np.arange(n) / SR


def banda(x: np.ndarray, lo: float = 0, hi: float = SR / 2) -> np.ndarray:
    """Filtro de banda por FFT (sin scipy): suficiente para ruido de whoosh y golpes."""
    f = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(x))


def guarda(ruta: Path, x: np.ndarray) -> None:
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(ruta), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def pon(buf: np.ndarray, x: np.ndarray, en: float, g: float = 1.0) -> None:
    i = int(en * SR)
    j = min(len(buf), i + len(x))
    if 0 <= i < len(buf):
        buf[i:j] += x[:j - i] * g


# ---------------------------------------------------------------- efectos
def whoosh(dur=.36, sube=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    k = np.linspace(0, 1, n) if sube else np.linspace(1, 0, n)
    return (banda(x, 250, 1200) * (1 - k) + banda(x, 1500, 6000) * k) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5


def golpe(f0=70, dur=.35):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12) + banda(rng.standard_normal(n), 0, 900) * np.exp(-t * 40) * .6


def impacto():
    n = int(1.4 * SR); t = T(n)
    x = golpe(45, 1.4) * 1.2 + banda(rng.standard_normal(n), 60, 3000) * np.exp(-t * 5) * .5
    return x * np.minimum(1, t / .002)


def campana(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    return x * .5 + golpe(90, dur)[:n] * .5


def ding(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003)


def brillo():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]):
        pon(out, ding(f, .5) * .5, i * .05)
    return out


def tic():
    n = int(.04 * SR); t = T(n)
    return banda(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4


def pop(f=600):
    n = int(.12 * SR); t = T(n)
    return np.sin(2 * np.pi * np.cumsum(f * (1 + 20 * t)) / SR) * np.exp(-t * 40)


def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n)
    fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5)


def subida(dur=2.6):
    n = int(dur * SR); t = T(n); f = 200 * (2 ** (t / dur * 2.5))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + banda(rng.standard_normal(n), 800, 5000) * .4 * (t / dur)) * (t / dur) ** 2


def latido():
    out = np.zeros(int(.8 * SR))
    pon(out, golpe(55, .3), 0, .8)
    pon(out, golpe(50, .3), .22, .6)
    return out


def garabato(dur=.25):
    n = int(dur * SR); t = T(n)
    return banda(rng.standard_normal(n), 1500, 6000) * (.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur)


def cajon():
    out = np.zeros(int(.9 * SR))
    pon(out, tic(), 0, 1); pon(out, ding(2637, .7), .04, .8); pon(out, ding(3520, .6), .1, .5)
    return out


def error():
    n = int(.5 * SR); t = T(n)
    return np.sign(np.sin(2 * np.pi * 140 * t)) * .5 * np.minimum(1, (0.5 - t) / .05) * np.minimum(1, t / .01)


def acierto():
    out = np.zeros(int(.7 * SR))
    pon(out, ding(1046, .5), 0); pon(out, ding(1568, .6), .09)
    return out


def rugido(dur=1.6):
    """Un rugido grave: ruido de banda baja con un temblor de 28 Hz, que sube y se apaga."""
    n = int(dur * SR); t = T(n)
    x = banda(rng.standard_normal(n), 60, 700) * (1 + .6 * np.sin(2 * np.pi * 28 * t))
    x += np.sin(2 * np.pi * np.cumsum(85 + 25 * np.sin(2 * np.pi * 3 * t)) / SR) * .5
    return x * np.minimum(1, t / .15) * np.exp(-np.maximum(0, t - .5) * 2.5)


def siseo(dur=1.2):
    """Un siseo (serpiente, vapor, gas): ruido agudo que entra y sale suave."""
    n = int(dur * SR); t = T(n)
    return banda(rng.standard_normal(n), 4000, 11000) * np.sin(np.pi * t / dur) ** .7 * (1 + .25 * np.sin(2 * np.pi * 7 * t))


def lluvia(dur=4.0):
    """Lluvia: un rumor de ruido medio y gotas sueltas encima. Larga, para ponerla de fondo con `recorta`."""
    n = int(dur * SR); t = T(n)
    x = banda(rng.standard_normal(n), 400, 8000) * .35
    for g in rng.uniform(0, dur, int(dur * 60)):
        pon(x, tic() * rng.uniform(.1, .45), g)
    return x * np.minimum(1, t / .4) * np.minimum(1, np.maximum(0, dur - t) / .4)


def retumbo(dur=2.5):
    """Un retumbo (trueno lejano, derrumbe, terremoto): subgrave que rueda."""
    n = int(dur * SR); t = T(n)
    x = banda(rng.standard_normal(n), 20, 160) * 2.5
    env = np.minimum(1, t / .08) * np.exp(-t * 1.6) * (1 + .5 * np.sin(2 * np.pi * 2.2 * t) ** 2)
    return x * env + golpe(40, dur)[:n] * .5


def fuego(dur=3.0):
    """Fuego: rumor grave con chasquidos. Largo, para ponerlo de fondo con `recorta`."""
    n = int(dur * SR); t = T(n)
    x = banda(rng.standard_normal(n), 80, 900) * .5 * (1 + .3 * np.sin(2 * np.pi * .7 * t))
    for g in rng.uniform(0, dur, int(dur * 9)):
        pon(x, banda(rng.standard_normal(int(.015 * SR)), 1500, 7000) * rng.uniform(.3, 1), g)
    return x * np.minimum(1, t / .3) * np.minimum(1, np.maximum(0, dur - t) / .3)


EFECTOS = {"whoosh": lambda: whoosh(), "whoosh-bajada": lambda: whoosh(.5, False), "golpe": lambda: golpe(),
           "impacto": impacto, "pop": lambda: pop(), "ding": lambda: ding(), "brillo": brillo, "campana": lambda: campana(),
           "tic": tic, "boing": lambda: boing(), "subida": lambda: subida(), "latido": latido, "garabato": lambda: garabato(),
           "cajon": cajon, "error": error, "acierto": acierto, "rugido": lambda: rugido(), "siseo": lambda: siseo(),
           "lluvia": lambda: lluvia(), "retumbo": lambda: retumbo(), "fuego": lambda: fuego()}


def pico(x: np.ndarray) -> float:
    """El segundo en que un sonido suena más fuerte (su envolvente de 10 ms, en el máximo)."""
    k = max(1, int(.01 * SR))
    env = np.convolve(np.abs(x), np.ones(k) / k, mode="same")
    return round(float(np.argmax(env)) / SR, 3)


# ---------------------------------------------------------------- música
def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


def pulsada(m, dur=.45, brillo_=6.0):
    """Una cuerda pulsada (suma de armónicos que se apagan, más rápido los agudos)."""
    n = int(dur * SR); t = T(n); f = midi(m); x = np.zeros(n)
    for h in range(1, 7):
        x += np.sin(2 * np.pi * f * h * t) / h * np.exp(-t * brillo_ * h ** .7)
    return x * np.minimum(1, t / .004)


def glock(m, dur=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12)
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5


def colchon(ms, dur, rampa=.5):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR
            x += 2 * (ph % 1) - 1
    x = banda(x / (len(ms) * 3), 0, 1100)
    return x * np.minimum(1, t / rampa) * np.minimum(1, np.maximum(0, dur - t) / rampa)


def bombo(t0, buf, g=1.0):
    pon(buf, golpe(60, .3), t0, g)


ANIMOS = {
    "curioso": {"bpm": 104, "prog": [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))],
                "motivo": [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]},
    "misterio": {"bpm": 90, "prog": [(36, (60, 63, 67)), (36, (60, 63, 66)), (35, (59, 62, 66)), (34, (58, 61, 65))],
                 "motivo": [(0, 72), (1.5, 75), (3, 71)]},
    "epico": {"bpm": 96, "prog": [(38, (62, 65, 69)), (34, (58, 62, 65)), (36, (60, 64, 67)), (33, (57, 61, 64))],
              "motivo": [(0, 74), (1, 77), (2, 81), (3, 79)]},
    "nostalgia": {"bpm": 76, "prog": [(43, (67, 71, 74)), (40, (64, 67, 71)), (36, (60, 64, 67)), (38, (62, 66, 69))],
                  "motivo": [(0, 79), (1, 76), (2, 74), (3, 72)]},
}


def musica(dur: float, animo: str = "curioso", bpm: float | None = None, semilla: int = 3, con_colchon: bool = True,
           bucle: bool = False) -> np.ndarray:
    global rng
    rng = np.random.default_rng(semilla)
    a = ANIMOS[animo]
    beat = 60 / (bpm or a["bpm"])
    if bucle:                                   # compases enteros, en vueltas completas de la progresión (4 compases)
        dur = math.ceil(dur / (16 * beat)) * 16 * beat
    buf = np.zeros(int((dur + 4) * SR))
    t, compas = 0.0, 0
    while t < dur:
        raiz, acorde = a["prog"][compas % 4]
        if con_colchon:
            # el colchón de serie: los acordes del compás, graves y suaves, empalmados sin hueco (rampas de 30 ms)
            pon(buf, colchon([m - 12 for m in acorde], 4 * beat + .03, .03), t, .16)
        if animo == "curioso":
            pon(buf, pulsada(raiz, .5), t, .9); pon(buf, pulsada(raiz + 7, .5), t + 2 * beat, .7)
            for b in (1, 3):
                for m in acorde:
                    pon(buf, pulsada(m - 12, .3, 9), t + b * beat, .25)
            if compas % 2 == 0:
                for (b, m) in a["motivo"]:
                    pon(buf, glock(m), t + b * beat, .3)
        elif animo == "misterio":
            for b in range(4):
                pon(buf, pulsada(raiz + (0, 3, 1, 0)[b], .6, 4), t + b * beat, .8)
                pon(buf, tic(), t + b * beat + beat / 2, .25)
            pon(buf, colchon([m - 12 for m in acorde], 4 * beat), t, .35)
            if compas % 4 == 3:
                for (b, m) in a["motivo"]:
                    pon(buf, glock(m - 12, 1.4), t + b * beat, .25)
        elif animo == "epico":
            pon(buf, colchon(acorde, 4 * beat), t, .6)
            pon(buf, pulsada(raiz, 1.0, 3), t, .9)
            for b in range(4):
                bombo(t + b * beat, buf, .7 if b % 2 == 0 else .4)
            if compas >= 2:
                for (b, m) in a["motivo"]:
                    pon(buf, pulsada(m, .8, 3), t + b * beat, .35)
        else:  # nostalgia
            pon(buf, colchon(acorde, 4 * beat), t, .45)
            for (b, m) in a["motivo"]:
                pon(buf, glock(m - 12, 2.0), t + b * beat, .35)
            pon(buf, pulsada(raiz, 2.0, 2), t, .6)
        t += 4 * beat
        compas += 1
    n = int(dur * SR)
    if bucle:                                   # lo que suena pasado el final vuelve al principio: empalma sin corte
        cola = buf[n:]
        buf = buf[:n].copy()
        buf[:min(n, len(cola))] += cola[:n]
        return buf
    buf = buf[:n]
    tt = T(n)
    return buf * np.minimum(1, tt / .3) * np.minimum(1, np.maximum(0, dur - tt) / 1.2)


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(prog="sonido.py", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    e = sub.add_parser("efectos", help="la biblioteca de efectos .wav, con su picos.json")
    e.add_argument("carpeta")
    e.add_argument("--solo", help="solo estos, separados por comas (p. ej. golpe,ding)")
    m = sub.add_parser("musica", help="una música de fondo hecha en código")
    m.add_argument("salida", help="el .wav que se escribe")
    m.add_argument("--dur", type=float, default=60.0, help="segundos (por defecto 60)")
    m.add_argument("--animo", default="curioso", choices=list(ANIMOS))
    m.add_argument("--bpm", type=float, default=None)
    m.add_argument("--semilla", type=int, default=3)
    m.add_argument("--sin-colchon", action="store_true", help="sin el colchón continuo de debajo (la música de antes)")
    m.add_argument("--bucle", action="store_true", help="compases enteros y sin fundidos, para repetirla sin que se note")
    a = ap.parse_args()
    if a.orden == "efectos":
        d = Path(a.carpeta); d.mkdir(parents=True, exist_ok=True)
        nombres = list(EFECTOS)
        if a.solo:
            nombres = [x.strip() for x in a.solo.split(",") if x.strip()]
            raros = [x for x in nombres if x not in EFECTOS]
            if raros:
                sys.exit(f"no hay {', '.join(raros)}: los efectos son {', '.join(EFECTOS)}")
        picos_f = d / "picos.json"
        try:
            picos = json.loads(picos_f.read_text(encoding="utf-8")) if picos_f.is_file() else {}
        except ValueError:
            picos = {}
        for nombre in EFECTOS:                 # todos, en su orden (la semilla común da los mismos sonidos de siempre)
            x = EFECTOS[nombre]()
            if nombre in nombres:
                guarda(d / f"{nombre}.wav", x)
                picos[f"{nombre}.wav"] = pico(x)
        picos_f.write_text(json.dumps(picos, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"{len(nombres)} efectos en {d}: " + ", ".join(nombres) + " · sus picos, en picos.json")
    else:
        guarda(Path(a.salida), musica(a.dur, a.animo, a.bpm, a.semilla, not a.sin_colchon, a.bucle))
        print(f"música «{a.animo}» de {a.dur:g} s en {a.salida}" + (" (en bucle: compases enteros)" if a.bucle else ""))


if __name__ == "__main__":
    main()
