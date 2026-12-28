"""El esqueleto de un short: de una tabla de planos atada a la voz salen los specs, montaje.json, sonido.json y planos.md.

    python planos.py <proyecto>              lee <proyecto>/planos/plan.json y escribe planos/NN-nombre.json (un spec por
                                             plano), montaje.json, sonido.json y planos.md; comprueba duraciones y huecos

Si la voz cambia (otra toma, otro --pps), se vuelve a lanzar y todo sigue en su sitio: nada va en segundos escritos a mano.
`planos/plan.json`:

    {"plantilla": "corto.html",               // la plantilla común del short, en planos/ (sin ella, la del estilo)
     "margen": 0.25,                          // cada clip dura lo que se ve su plano más esto
     "comun": {"lines": [""]},                // campos que llevan todos los specs
     "reloj": "plano",                        // los eventos, en segundos desde el fotograma 0 del clip; "mundo": en
                                              // segundos del vídeo, y cada spec lleva su g0 (escena continua)
     "subtitulos": {"y": 0.70, "tam": 96},
     "musica": {"archivo": "audio/musica.wav", "entrada": 0.1, "salida": 0.8},   // y huecos, cambios, silencios, tono_sala
     "literal": false,                        // true: sin las reglas del formato (1,5-4,5 s por plano, 25-50 efectos)
     "fotogramas": null,                      // la duración en fotogramas (la del original, en literal)
     "planos": [
       {"nombre": "gancho", "palabra": 0, "spec": {"momento": "gancho"},
        "ev": {"k1": 1, "k2": [3, -0.1], "explota": "estallido"},
        "efectos": [["golpe", 5], ["whoosh", [7, -0.12], -3],
                    {"efecto": "subida", "en": 12, "pico": true, "ev": "llega"}],
        "empuje": 0.04, "que": "lo que se ve, para planos.md"},
       {"nombre": "mapa", "t": 4.2, "entrada": "fundido", "fundido": 8, "contador": true}
     ]}

Dónde empieza un plano: `palabra` (su índice en voz/palabras.json), `t` (segundos), `fotograma` o `suceso` (un nombre de
`literal/sucesos.json`, lo medido en el original). Las referencias de eventos y efectos valen igual: un índice de palabra,
`[palabra, desfase en s]`, `{"t": s}`, `{"fotograma": n}` o el nombre de un suceso.

Un efecto con `"ev": "nombre"` coloca ese evento donde arranca su golpe (o, con `"pico": true`, donde suena más fuerte), no
donde empieza la palabra: imagen y sonido caen en el mismo fotograma. Los whoosh y las subidas no lo mueven: anuncian.

Cada plano empieza en el fotograma de su palabra (corto.fotograma, sin sumar redondeos) y cada spec lleva:
`duracion` (lo que se ve el plano más el margen), `plano` (lo que se ve), `inicio` (su fotograma 0, en segundos del vídeo:
lo usa `--pareja`), `ev` y, con reloj de mundo, `g0`. `sucesos.json` puede ser {"nombre": t} o [{"t": 12.4, "que": "nombre"}].
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent
sys.path.insert(0, str(KIT))
import corto  # noqa: E402

FPS = corto.FPS
ANTICIPAN = ("whoosh", "whoosh-bajada", "subida")          # suenan antes de lo que anuncian: no mueven su evento
CERCA = 0.45                                                # un corte sin efecto a menos de esto, avisa


class Plan:
    def __init__(self, proyecto: Path):
        self.P = proyecto
        f = proyecto / "planos" / "plan.json"
        if not f.is_file():
            sys.exit(f"no está {f}: escribe la tabla de planos (mira python planos.py --help)")
        self.plan = json.loads(f.read_text(encoding="utf-8"))
        pr = proyecto / "voz" / "palabras.json"
        self.pal = json.loads(pr.read_text(encoding="utf-8")) if pr.is_file() else []
        sr = proyecto / "literal" / "sucesos.json"
        self.sucesos = {}
        if sr.is_file():
            s = json.loads(sr.read_text(encoding="utf-8"))
            self.sucesos = ({str(x.get("que") or x.get("nombre")): float(x["t"]) for x in s} if isinstance(s, list)
                            else {k: float(v) for k, v in s.items()})
        self.problemas: list[str] = []

    def t(self, ref) -> float:
        """El segundo del vídeo de una referencia: palabra, [palabra, desfase], {"t"}, {"fotograma"} o un suceso."""
        if isinstance(ref, bool):
            raise ValueError(ref)
        if isinstance(ref, (int, float)) and not isinstance(ref, bool):
            return self._pal(int(ref))["ini"]
        if isinstance(ref, (list, tuple)):
            return self._pal(int(ref[0]))["ini"] + float(ref[1])
        if isinstance(ref, dict):
            if "t" in ref:
                return float(ref["t"])
            if "fotograma" in ref:
                return int(ref["fotograma"]) / FPS
            if "palabra" in ref:
                return self._pal(int(ref["palabra"]))["ini"] + float(ref.get("desfase") or 0)
        if isinstance(ref, str):
            if ref not in self.sucesos:
                sys.exit(f"no hay un suceso «{ref}» en literal/sucesos.json")
            return self.sucesos[ref]
        sys.exit(f"no entiendo la referencia {ref!r}")

    def _pal(self, i: int) -> dict:
        if not self.pal:
            sys.exit("el plan usa palabras y no hay voz/palabras.json: antes, voz.py (o alinear_voz.py)")
        if not 0 <= i < len(self.pal):
            sys.exit(f"no hay palabra {i}: voz/palabras.json tiene {len(self.pal)} (de 0 a {len(self.pal) - 1})")
        return self.pal[i]


def _texto(pal: list, a: int, b: int) -> str:
    return " ".join(p["texto"] for p in pal[a:b + 1])


def generar(proyecto: Path) -> int:
    G = Plan(proyecto)
    plan, pal = G.plan, G.pal
    planos = plan.get("planos") or []
    if not planos:
        sys.exit("plan.json no tiene planos")
    literal = bool(plan.get("literal"))
    mundo = plan.get("reloj") == "mundo"
    margen = float(plan.get("margen", 0.25))
    # dónde empieza cada plano, en el montaje (montaje.json) y en segundos
    entradas_m, inicios = [], []
    for k, p in enumerate(planos):
        m = {}
        for campo in ("palabra", "t", "fotograma"):
            if p.get(campo) is not None:
                m[campo] = p[campo]
                break
        else:
            if p.get("suceso"):
                m["t"] = round(G.t(p["suceso"]), 3)
            elif k == 0:
                m["t"] = 0
            else:
                sys.exit(f"el plano {k + 1} ({p.get('nombre')}) no dice dónde empieza: palabra, t, fotograma o suceso")
        entradas_m.append(m)
    inicios = corto.inicios_de([dict(m) for m in entradas_m], pal)
    if plan.get("fotogramas"):
        fin = int(plan["fotogramas"]) / FPS
    else:
        fin = float(plan.get("duracion") or ((pal[-1]["fin"] + corto.COLA) if pal else inicios[-1] + 3))
    for k in range(1, len(inicios)):
        if inicios[k] <= inicios[k - 1]:
            G.problemas.append(f"el plano {k + 1} ({planos[k].get('nombre')}) empieza antes que el {k}")
    if G.problemas:
        for x in G.problemas:
            print("  ✗", x)
        return 1
    F = corto.cortes(inicios, fin, plan.get("cortes") == "suma")
    montaje_planos = []
    for k, (p, m) in enumerate(zip(planos, entradas_m)):
        nn = f"{k + 1:02d}"
        x = {"clip": f"planos/{nn}-{p.get('nombre') or 'plano'}.mp4", **m}
        for campo in ("empuje", "entrada", "fundido", "alinear", "contador", "quieto", "desde_clip", "velocidad", "rotulo"):
            if p.get(campo) is not None:
                x[campo] = p[campo]
        montaje_planos.append(x)
    T = corto.tramos(montaje_planos, F)
    efectos, specs, filas, momentos = [], [], [], []
    for k, (p, t) in enumerate(zip(planos, T)):
        nn, nombre = f"{k + 1:02d}", p.get("nombre") or "plano"
        a, vis = t["a"] / FPS, (t["hasta"] - t["a"]) / FPS
        corte = t["corte"] / FPS
        dura_plano = (F[k + 1] - F[k]) / FPS
        if not literal and not 1.5 <= dura_plano <= 4.5:
            G.problemas.append(f"{nn} {nombre} dura {dura_plano:.2f} s (de 1,5 a 4,5)")
        # los eventos, en segundos del vídeo
        ev = {n: G.t(r) for n, r in (p.get("ev") or {}).items()}
        # los efectos del plano; los que llevan evento lo colocan donde arranca su golpe (o en su pico)
        for e in p.get("efectos") or []:
            if isinstance(e, dict):
                ef, ref, db = e.get("efecto"), e.get("en"), e.get("db", 0)
                extra = {c: e[c] for c in ("pico", "recorta", "archivo") if e.get(c) is not None}
                evn = e.get("ev")
            else:
                ef, ref, db = e[0], e[1], (e[2] if len(e) > 2 else 0)
                extra, evn = {}, None
            s = {"archivo": extra.pop("archivo", None) or f"audio/efectos/{ef}.wav"}
            if isinstance(ref, (int, list, tuple)) and not isinstance(ref, bool):
                w, off = (int(ref[0]), float(ref[1])) if isinstance(ref, (list, tuple)) else (int(ref), 0.0)
                G._pal(w)
                s["palabra"] = w
                if off:
                    s["antes"] = round(-off, 3)
            else:
                s["t"] = round(G.t(ref), 3)
            if db:
                s["db"] = db
            s.update(extra)
            efectos.append(s)
            golpe = G.t(ref)                            # = palabra - antes: donde arranca el golpe, o su pico con "pico"
            momentos.append(golpe)
            if evn:
                if ef in ANTICIPAN:
                    ev.setdefault(evn, golpe)
                else:
                    ev[evn] = golpe
        rel = {}
        for n, x in ev.items():
            r = x - a
            if r < -0.01 or r > vis + 0.01:
                G.problemas.append(f"{nn} {nombre}: el evento «{n}» cae fuera del plano ({r:+.2f} s de su fotograma 0, "
                                   f"que se ve {vis:.2f} s)")
            rel[n] = round(x if mundo else r, 3)
        spec = {}
        plantilla = p.get("plantilla") or plan.get("plantilla")
        if plantilla:
            spec["template"] = plantilla
        spec.update(plan.get("comun") or {})
        spec.update(p.get("spec") or {})
        spec["duracion"] = round(vis + margen, 3)
        spec["plano"] = round(vis, 3)
        spec["inicio"] = round(a, 6)
        if mundo:
            spec["g0"] = round(a, 6)
        if rel:
            spec["ev"] = rel
        ruta = proyecto / "planos" / f"{nn}-{nombre}.json"
        ruta.write_text(json.dumps(spec, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        specs.append(ruta)
        # una fila de planos.md: la voz que suena mientras se ve el plano
        dichas = [i for i, w in enumerate(pal) if F[k] / FPS - 0.02 <= w["ini"] < F[k + 1] / FPS - 0.02]
        voz = f"«{_texto(pal, dichas[0], dichas[-1])}»" if dichas else "—"
        entra = "" if t["entrada"] == "corte" else f" ({t['entrada']} {t['f']})"
        sfx = ", ".join((e[0] if not isinstance(e, dict) else e.get("efecto")) for e in p.get("efectos") or []) or "—"
        filas.append(f"| {nn} | {nombre}{entra} | {corte:.2f} | {dura_plano:.2f} | {t['corte']} | {voz} | "
                     f"{p.get('que') or '—'} | {sfx} |")
    # cortes sin efecto
    for k in range(1, len(planos)):
        c = T[k]["corte"] / FPS
        if not any(abs(m - c) <= CERCA for m in momentos):
            G.problemas.append(f"el corte del plano {k + 1:02d} ({c:.2f} s) no lleva efecto a ±{CERCA:g} s")
    if not literal and not 25 <= len(efectos) <= 50:
        G.problemas.append(f"{len(efectos)} efectos: uno en cada corte y en cada golpe, en la práctica de 25 a 50")
    # montaje.json
    montaje = {"planos": montaje_planos, "subtitulos": plan.get("subtitulos") or {"y": 0.70, "tam": 96, "mayusculas": False}}
    for c in ("fotogramas", "duracion", "cortes"):
        if plan.get(c) is not None:
            montaje[c] = plan[c]
    (proyecto / "montaje.json").write_text(json.dumps(montaje, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # sonido.json: los efectos salen del plan; lo demás (música, huecos…) del plan o, si no lo dice, del sonido.json de antes
    sr = proyecto / "sonido.json"
    try:
        sonido = json.loads(sr.read_text(encoding="utf-8")) if sr.is_file() else {}
    except ValueError:
        sonido = {}
    for c in ("musica", "huecos", "cambios", "silencios", "tono_sala", "voz", "duracion"):
        if plan.get(c) is not None:
            sonido[c] = plan[c]
    sonido.setdefault("musica", {"archivo": "audio/musica.wav", "desde": 0, "db": 0, "entrada": 0.1, "salida": 0.8})
    sonido["efectos"] = efectos
    sr.write_text(json.dumps(sonido, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # planos.md
    total = F[-1] / FPS
    md = [f"# Planos de {proyecto.name}", "",
          f"Generado por `kit/planos.py` desde `planos/plan.json` y `voz/palabras.json` ({len(pal)} palabras): "
          f"{len(planos)} planos, {total:.2f} s ({F[-1]} fotogramas), plano medio {total / len(planos):.2f} s, "
          f"{len(efectos)} efectos. Si la voz cambia, se vuelve a lanzar.", "",
          "| NN | plano | corte (s) | dura | fotograma | voz | lo que se ve | efectos |", "|---|---|---|---|---|---|---|---|",
          *filas, ""]
    (proyecto / "planos.md").write_text("\n".join(md), encoding="utf-8")
    print(f"{len(planos)} planos · {total:.2f} s · {len(efectos)} efectos · specs en planos/, montaje.json, sonido.json y "
          "planos.md")
    print(f"  siguiente: el build.py del estilo con cada spec (python <estilo>/build.py {specs[0].relative_to(proyecto).as_posix()} "
          "--probar, luego --snap y el render)")
    for x in G.problemas:
        print("  ✗", x)
    return 1 if G.problemas else 0


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
        return
    sys.exit(generar(Path(a[0]).resolve()))


if __name__ == "__main__":
    main()
