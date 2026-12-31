---
name: anim-minecraft
description: "Shorts virales de 55-59 s en un mundo de bloques de píxel que se construye solo, con voz, subtítulos y música. Úsala con /anim-minecraft y una idea o el enlace de un reel a replicar."
---

# /anim-minecraft <idea>

```
┌──────────────────────┐
│ ▀▀▀  ▀▀▀▀   ▀▀       │  nubes planas de bloques
│      hogar.          │  texto en fuente de píxel (la segunda línea cae de golpe)
│        ▄█▄  ▓        │  la chimenea cae la última, con humo
│      ▄█████▄         │  tejado escalonado, paredes de tablas, esquinas de tronco
│ ▓▓   █ ▣ ▣ █   ▓▓    │  las ventanas se encienden, cálidas
│ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒   │  colina de hierba en terrazas, flores, árboles
└──────────────────────┘
```

**Le va bien a** construir algo, procesos paso a paso, récords, «cómo se hizo», historias de ingeniería o de arquitectura,
y todo lo que se pueda contar levantándolo.

## Preparar (cada vez; solo tarda la primera)

```bash
ORIGEN="<Base directory de esta skill>"          # donde la ha dejado la app de Claude
ANIM="$HOME/.animaciones-ia/skills"              # la copia de trabajo, compartida por todos los estilos
if [ "$(cat "$ANIM/anim-minecraft/VERSION" 2>/dev/null)" != "$(cat "$ORIGEN/VERSION")" ]; then
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*) powershell -NoProfile -ExecutionPolicy Bypass -File "$ORIGEN/animaciones/preparar.ps1" ;;
    *) bash "$ORIGEN/animaciones/preparar.sh" ;;
  esac
fi
SKILL_DIR="$ANIM/anim-minecraft"; BASE="$ANIM/animaciones"; KIT="$BASE/kit"
PY="$KIT/.venv/bin/python"; [ -x "$PY" ] || PY="$KIT/.venv/Scripts/python.exe"
"$PY" "$KIT/estado.py"; "$PY" "$KIT/claves.py"      # qué hay y qué falta (sin enseñar ninguna clave)
```

La primera vez, `preparar` copia este estilo y la base a la copia de trabajo e instala lo que falte: tarda unos minutos.
Díselo a la persona en una línea, lánzalo en segundo plano y, mientras, empieza con la historia. Si `claves.py` dice que
falta `CARTESIA_API_KEY`, dile que la saque en play.cartesia.ai → API Keys y lanza
`"$PY" "$KIT/claves.py" pedir CARTESIA_API_KEY`: le abre una ventana aparte para pegarla. **Nunca pidas, leas ni
escribas una clave en el chat.** Si preparar falla, «Si algo falla» de `$BASE/GUIA.md`.

Todo se renderiza en este ordenador. Si va justo, los renders pueden ir a vast.ai, opcional y de pago con la cuenta de la
persona: «Renders fuera de tu ordenador (opcional)» en `$BASE/GUIA.md`. Díselo una vez al empezar y no insistas.

Para un short entero, **lee `$BASE/GUIA.md` y
`$BASE/referencias/formato-viral.md`**: la cadena está allí, y esta guía solo dice cómo se hace la imagen.

## Replicar un vídeo

`/anim-minecraft <enlace>` (un reel de Instagram, un TikTok, un YouTube Short o un fichero de vídeo), con notas si las hay
(«igual pero sobre la bolsa»): sigue `$BASE/replicar.md` y hazlo en este estilo. Se copia el mecanismo, no el
contenido.
## Un clip (4 s)

```bash
"$PY" "$SKILL_DIR/build.py" clip.json                 # ~1,5 min → clip.mp4 y clip.sheet.jpg
"$PY" "$SKILL_DIR/build.py" clip.json --probar        # ensayo sin pintar, en segundos: errores, NaN, parches, textos
"$PY" "$SKILL_DIR/build.py" clip.json --snap 1.5,2.9  # fotos rápidas en clip.snaps/
```

```json
{"lines": ["bloque a bloque", "hogar."]}
```

- **`lines`**: la primera cae letra a letra a los 0,3 s y se va a los 2,6 s. La segunda aterriza con la chimenea a los 2,7 s.
  La primera, en menos de unos 17 caracteres, y la segunda, en menos de 9. Se lee mejor en minúscula. `[""]` no pone texto.
- **`rotulos`**: cifras o nombres en una placa oscura de 68 px, arriba (centrada en el 15,5 % del alto):
  `[{"texto": "1.200 bloques", "t": 0, "hasta": 2.5}]`. Con `"t": 0`, quieta desde el primer fotograma (la del gancho);
  si no, entra de golpe. Hasta unos 20 caracteres. Van donde las `lines`: con rótulos, `"lines": [""]`.
- **`duracion`**: lo que dura el clip, en segundos; manda sobre los 4 s. **`hold`**: segundos de más al final, o de menos
  (negativo). Pasados los 4 s, la cámara sigue girando y acercándose despacio.
- **`lift`**: sube el punto de mira (`0.13`: al 37 % del alto), y la obra queda encima de la franja de subtítulos.
- **`g0`**: el segundo de la obra en que empieza el clip. `"g0": 2.4` abre con la chimenea a punto de caer.
- **`out`**, **`template`**: como en todos los estilos.

Mira la hoja: la casa dentro del marco rojo y, en los últimos fotogramas, las ventanas encendidas y el humo.

## Otra construcción

La casa es una **lista de bloques, cada uno con su momento de caída**. Para levantar otra cosa (una torre, un puente, un
barco, una muralla, una pirámide), copia `"$SKILL_DIR/template.html"` junto al spec, pon `"template": "mi-obra.html"` y
cambia la lista:

- El orden: cimientos, paredes, tejado y el último bloque, el del golpe final. La posición y la escala de cada bloque
  dependen **solo del tiempo**, así que el vídeo se puede pintar desde cualquier fotograma.
- Las texturas se dibujan en un lienzo de 16x16 con filtro «nearest» (`makeTex`, `planks`, las paletas `GREENS`, `DIRT`,
  `LEAF`). Para otros materiales (piedra, arena, ladrillo, agua), copia una y cambia la paleta.
- Los árboles (`oak`), las nubes (`CLOUD`) y el terreno (`heightAt`) se reutilizan tal cual.
- La cámara está en `camera` (45°): para un plano más cerrado o un giro, añade campos al spec (`"cam"`, `"giro"`) y léelos
  en tu copia con `SPEC.cam`. `toScreen(v)` da el píxel de un punto, con el desplazamiento de `lift` ya contado.
- **Un solo material para una tierra entera** (el corte, los cubos sueltos y un planeta): un `MeshLambertMaterial` con
  `onBeforeCompile`, el color como función de la profundidad del bloque, y cuatro puntos de inyección que funcionan en
  three r169: `#include <common>` (sus funciones), `<worldpos_vertex>` (posición y normal de mundo, con
  `instanceMatrix`), `<map_fragment>` y `<emissivemap_fragment>`. Un parche que no encuentra su `#include` no falla: no
  hace nada. `--probar` comprueba cada uno. Dos escalas de profundidad (1 bloque = 1 m arriba, 30 m debajo) caben en una
  sola función `yOf(d)`, y la comparación sigue siendo honesta a ojo.
- **`window.__cajas(t)`**, al final: lo que importa en pantalla, para `--encuadre` (`build.py spec.json --encuadre` dice
  dónde cae cada caja y si pisa la franja o sale de la zona segura). Trae la casa y las placas; pon lo tuyo con
  `cajaDe(nombre, x0, y0, z0, x1, y1, z1)`.
- Los datos que lea tu obra (una lista de bloques larga, un mapa) van dentro del HTML o en la carpeta `<obra>.datos/`, a
  su lado: se copia como `datos/` junto a la página.

## Ejemplo

`ejemplos/castillo.html` es otra construcción hecha así: a la hora dorada, un castillo con torres, almenas y banderas lisas
se levanta en lo alto de una montaña con una cascada que cae a un lago; `lines[0]` es la palabra de arriba. Su fotograma
bueno es el de 3,3 s, con los últimos bloques aún cayendo (sin `--snap`, el clip entero):

```bash
cp "$SKILL_DIR"/ejemplos/castillo.* . && "$PY" "$SKILL_DIR/build.py" castillo.json --snap 3.3   # → castillo.snaps/frame-00-at-3.3s.png
```

## Un short entero (55-59 s)

Sigue la cadena de `$BASE/GUIA.md`. En el paso 5 (la imagen):

1. Cada sitio de la historia es una obra: de 5 a 8 copias de la plantilla en `P/planos/<sitio>.html` (el castillo, la mina,
   el puente...). Lo que la historia cuenta se construye, se rompe o se llena delante de la cámara. Construir es el chiste de
   este estilo.
2. Un spec por plano, `P/planos/NN-<nombre>.json`, con su `template`, `"lines": [""]` (los subtítulos los pone `corto.py`),
   `"lift": 0.13` y lo que dure: **cada clip dura su plano más 0,2-0,3 s**. Pon `duracion`, o `hold` = eso − 4 (puede ser
   negativo). Varios planos pueden salir de la misma obra en momentos distintos, cada uno con su `g0`: cimientos, mitad y
   terminada. Las cifras y los nombres que la voz no dice, en `rotulos`; el del gancho, con `"t": 0`.
3. Los personajes, si hacen falta, se hacen de bloques (cabeza, cuerpo y dos brazos de caja), con una cara de píxel en la
   textura de la cabeza.
4. **Ensayo y fotos primero** (`--probar` y `--snap`, todos en una tanda), luego el render de cada plano en segundo plano
   (~1,5 min cada uno), y mira cada hoja. La franja de los subtítulos (la de `montaje.json`) queda libre.
5. `montaje.json`, `sonido.json` y `corto.py` (pasos 6 y 7 de la base). Efectos que van muy bien aquí: `pop` en cada
   bloque que importa, `golpe` en el último y `brillo` cuando se encienden las luces.

Al terminar, el paso 8 de `$BASE/GUIA.md`: `publicar.txt` y `entregar.py`, que deja `entrega/contenido_<id>.mp4` con su
etiqueta para `/anim-comparativa` y `/publicar-zernio`. Acaba siempre diciendo los archivos finales con su ruta completa, uno por línea (el vídeo de `entrega/`, su `.txt` y el máster de `renders/`; `entregar.py` los lista); también tras un clip o una imagen sueltos.

## Un short de un solo decorado (8.13)

El formato 8.13 es un solo plano continuo de casi un minuto (un pozo que baja, una torre que sube). Con clips sueltos se
hace así: una escena que pinta el short entero y cada clip es una ventana de su reloj, cortada en una palabra. Los
empalmes no se ven porque a los dos lados del corte está el mismo instante.

1. **La escena**, `P/planos/<decorado>.html` (tu copia de la plantilla), pinta el short entero como función del reloj del
   mundo, `t = G0 + tc`: los segundos del vídeo final. Nada depende del fotograma anterior: azar con semilla fija, y un
   giro acumulado como la integral cerrada de su velocidad. Los instantes salen de `SPEC.ev` (`SPEC.ev.parte`), nunca de
   segundos escritos a mano.
2. **`P/decorado.json`**: la plantilla, las ventanas (nombre y palabra de `voz/palabras.json` en que empieza cada una: las
   mismas que serían los cortes), los instantes (`ev`: nombre y palabra) y lo que llevan todos los specs (`comun`, como
   `{"lift": 0.13}`). El formato, en `"$PY" "$SKILL_DIR/ventanas.py" --help`.
3. **`"$PY" "$SKILL_DIR/ventanas.py" P`** escribe un spec por ventana (con su `g0`, su `duracion` y los `ev`), `vista/todo.json`
   (el short entero en un spec), `montaje.json` (si ya existe, se quedan sus `subtitulos`) y `planos/ventanas.json`, la
   tabla. `--ver` la enseña sin escribir nada. Se lanza otra vez cada vez que cambian la voz o `sonido.json`: un instante
   con golpe propio va donde arranca su efecto, no donde empieza la palabra, y así el golpe y su imagen caen en el mismo
   fotograma.
4. **La escena entera antes que los clips**: `--probar` de `vista/todo.json` y `--snap` cada medio segundo, en tandas
   (o specs de 20 s con `g0` 0, 20 y 40). Mira cada foto con la franja de los subtítulos.
5. **Los clips**: `build.py` de cada `planos/NN-*.json`, en segundo plano. Si después tocas la cámara, rehaz todas las
   ventanas en que cambia: con tangentes Hermite, desde la llave anterior a la primera que tocaste hasta la siguiente a la
   última.
6. **El montaje**: `corto.py` como siempre. Si el formato sube los subtítulos (`"subtitulos": {"y": 0.45}` en
   `montaje.json`), la franja que se deja libre sube con ellos.

`g0` no es el segundo de la palabra: es el del fotograma en que el montaje pone el corte, y `ventanas.py` lo saca con la
misma cuenta que `corto.py`. Si lo escribes a mano, con 6 decimales: con 2, las ventanas se desfasan un fotograma. Si el
short ya va con la tabla de planos de la base (`"$PY" "$KIT/planos.py"`), su `"reloj": "mundo"` hace lo mismo y además
escribe `sonido.json`; `ventanas.py` es lo mínimo: ventanas e instantes.

## Gusto

- Una construcción satisfactoria por plano, con su golpe final. No todo un mundo.
- Cada plano dice dónde estamos: la plantilla trae su sitio (la colina en terrazas, flores, árboles y nubes). En otra
  construcción, quédate con él o pon el tuyo; nunca bloques sueltos sobre un cielo liso.
- Lo que pasó el listón en el short del pozo:
  - la cámara cerca: lo que protagoniza, grande en el cuadro;
  - bajo tierra, una sola luz (la que lleva la broca), y un agujero con las caras de dentro más oscuras (fondo ×0,5,
    lados ×0,7, suelo ×0,78): con la misma luz dentro que fuera, no se lee;
  - las motas de una roca, en grupos de 2x2 y con poco contraste (sueltas por píxel parecen nieve de televisión);
  - las ondas de las capas, solo a escala de kilómetros (a escala de metros salen a escalones);
  - el calor, como juntas de bloque al rojo, no como un tinte naranja;
  - el desenfoque de movimiento, con tope en píxeles y nulo mientras la cámara hace zoom;
  - etiquetas de 68 px sobre una placa oscura (la de `rotulos`): a 54 px no se leen sobre la roca.
- Algo se mueve siempre: una cámara fija parece un vídeo congelado. Pasados los 4 s la plantilla sigue girando despacio; en
  tu obra, igual (basta una deriva lenta de la altura y la distancia).
- Todas las texturas se dibujan en código. Ninguna textura, logo ni personaje de ningún juego.
- El estilo se llama por cómo se ve, sin marcas de nadie.

## Trampas

- **Colores**: con la gestión de color de three.js, `setRGB` va en lineal (los naranjas salen crema). Usa el hexadecimal o
  `setRGB(r, g, b, THREE.SRGBColorSpace)`.
- **Lo que va encima** (una X, una flecha), con `depthTest: false`: si no, el suelo le tapa un trozo.
- **Lo cercano tapa lo lejano**: antes de poner algo lejos, mira qué tiene delante desde la cámara (`toScreen` o
  `--encuadre`). Y mira cada foto a 360 px de ancho, el tamaño del móvil.
- **Al proyectar a mano**, cuenta el `setViewOffset` de la cámara: sin él, todo sale más bajo que en las fotos. `toScreen`
  ya lo cuenta.

Créditos: plantilla y builder de claude-animation-skills (Artem Novitckii, MIT), traducidos y adaptados.
