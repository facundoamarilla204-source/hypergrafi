# Animaciones con IA · la base de cada estilo

Con cada skill de estilo (`/anim-cartoon`, `/anim-minecraft`...), Claude Code hace **shorts animados verticales de 55 a 59,5 s, listos para publicar**. Cada uno lleva su
guion viral, la voz de Cartesia, la animación en el estilo elegido, subtítulos de una palabra, música, efectos y el máster
a −14 LUFS. Todo se hace en tu ordenador. Lo único que sale a internet es la llamada a Cartesia, para la voz, y yt-dlp
cuando bajas una referencia. Si el ordenador va justo, los renders pueden ir, **solo si la persona quiere**, a una
máquina alquilada en vast.ai («Renders fuera de tu ordenador (opcional)», más abajo).

**Dónde encaja.** Es el paso 1 de 4: (1) vídeos de contenido con una skill de estilo, `contenido_<id>.mp4`; (2) de uno de
ellos, una comparativa con `/anim-comparativa`, `comparativa_<id>_<PALABRA>.mp4`; (3) la landing en Hostinger con la skill
que se vende, que la persona adapta a su gusto antes de venderla; (4) `/publicar-zernio` programa todos los vídeos y, en las
comparativas, el DM con el enlace a quien comente la palabra. Por eso cada vídeo se entrega con su etiqueta (paso 8).

Esta carpeta es la base, y va dentro de las 9 skills: todas saben lo mismo de guiones, formatos, ritmos y duraciones, y cada una
lo hace en su estilo. Su `kit/` lleva las herramientas, `replicar.md` cómo se replica un vídeo, y en `referencias/` está el
detalle:

| Fichero | Para qué |
|---|---|
| `referencias/formato-viral.md` | **El formato**: la historia que vale, el gancho, la estructura segundo a segundo, cómo se escribe, la imagen y el sonido, y catorce formatos de gancho más (§ 8: la mayoría y la excepción, la ley del lugar, el sitio imposible, te pasa a ti, lo que hay al otro lado, el que queda, yo soy la cosa, lo construyes tú, el detalle que la destapa, la intuición rota, sin lo que hace falta, el papel cambiado, la escalera y hasta dónde llegan para proteger X) que sirven para cualquier tema. Se lee entero antes de escribir un guion. |
| `referencias/replicar.md` | Cómo se analiza un vídeo de referencia y se convierte en un guion propio (la plantilla de `analisis.md`). |
| `referencias/voz-cartesia.md` | La voz: voces de la casa, ritmo, tope de 59,5 s y qué hacer si se pasa. |
| `referencias/montaje.md` | `montaje.json` y `planos.py`, `sonido.json` y sus efectos, subtítulos, rótulos de cifra, la mezcla y el repaso del máster. |

## Los dos modos

1. **Una idea nueva**: `/anim-<estilo> <tu idea>`. Por ejemplo, `/anim-minecraft por qué los castillos tenían escaleras en
   espiral`. Si no hay idea, sino un tema (`/anim-mapas historias de rutas imposibles`), propón cinco historias, puntúalas
   con los cuatro requisitos del formato y quédate con la mejor. **Sin idea ni tema** (`/anim-lowpoly` a secas), propón tú
   cinco historias que le vayan al estilo («Le va bien a» de su guía), con su gancho en una línea, y que la persona elija.
   Si la idea la contaría mejor otro estilo (tabla de abajo), dilo en una línea y nombra su skill, pero hazla en el tuyo
   salvo que la persona cambie.
2. **Replicar un vídeo**: `/anim-<estilo> <enlace>`. El enlace es de Instagram, TikTok o YouTube Shorts (o un fichero).
   Se baja con yt-dlp, se mide (planos, ritmo, gancho) y se transcribe. Después se escribe un guion **propio** con el mismo
   mecanismo y se anima en el estilo de la skill. **Se copia el mecanismo, no el contenido.** Cómo, en `replicar.md`.

**Varios vídeos de una vez.** Valen los dos modos mezclados: «tres vídeos de misterios», varios enlaces seguidos o una
lista de ideas. Cada vídeo es su propio proyecto (`shorts/<id>/`) y pasa por la cadena entera. Primero la historia y el
guion de todos, y la persona los aprueba juntos. Después, la voz de cada uno y la imagen, vídeo a vídeo. Los renders
hacen fila en el guardián: nunca dos a la vez. Al final, una tabla con la etiqueta, la duración y el gancho de cada uno.

Si el usuario solo quiere **un clip** (4 o 5 s, para meter en otro vídeo o como un reel corto con texto), los estilos rápidos
lo hacen con un solo `build.py`: lo explica cada guía de estilo en «Un clip».

## Los estilos

Nueve estilos, cada uno en su propia skill, en dos familias: seis para **contar historias** y tres para **explicar** (un
recorrido, lo que hay dentro de algo, una cifra). Todos hacen un short entero con el formato viral. Si la persona tiene
instalada otra skill de estilo, también puedes meter un plano suyo dentro del short: su carpeta está al lado, en la copia de
trabajo (`$ANIM/anim-<estilo>/SKILL.md`).

### Para contar historias

| Comando | Cómo se ve | Motor | Un plano tarda | Le va bien a |
|---|---|---|---|---|
| `/anim-cartoon` | personajes planos de cabeza redonda en mundos 3D de dibujos con tinta negra, 153 piezas de kit | motor de la fábrica + HyperFrames | 10-20 min el short con tarjeta gráfica | historias con mecanismo real, el formato viral entero |
| `/anim-render-3d` | 3D renderizado de cine: agua, niebla, fuego, luz volumétrica y materiales de verdad (Blender), o impactos a cámara lenta con chispas y onda roja (three.js) | Blender + motor de impacto | ~3,5 s (EEVEE) a ~10 s (Cycles) el fotograma; el motor de impacto, ~10 min el short | planos «de cine», paisajes, objetos, «¿qué pasaría si…?», física, choques |
| `/anim-lowpoly` | 3D de la era PS1: píxel gordo, vértices que tiemblan, tramado, luz cálida, subtítulo amarillo pequeño | three.js + HyperFrames | ~1,5 min | historias reales, tristes o raras: animales, historia, hechos curiosos |
| `/anim-minecraft` | mundo de bloques (vóxeles) con texturas de 16 px dibujadas en código que se construye bloque a bloque | three.js + HyperFrames | ~1,5 min | construir algo, procesos, «paso a paso», récords |
| `/anim-vectorial` | divulgación en vector plano: espacio azul violeta, planetas con media luna oscura, etiquetas de colores | HTML + GSAP | ~10 s | ciencia, espacio, escalas, comparaciones de tamaño |
| `/anim-minimal` | línea fina blanca sobre negro: un punto que sube escalones, un árbol que se ramifica, una curva | HTML + GSAP | ~10 s | hábitos, decisiones, interés compuesto, ideas abstractas |

### Para explicar: mapas, despiece y técnico

Aquí no hace falta un personaje: el protagonista es una ruta, un objeto por dentro o una cifra. Cada uno hace su short
entero (el gancho, la escalada y el remate van en los tramos, en las capas o en las gráficas: lo cuenta su guía en «Un
short entero»), y también vale como plano dentro de un short de otro estilo (el mapa de la huida en una historia de
minecraft, la gráfica de la burbuja en una de cartoon).

| Comando | Cómo se ve | Motor | Un plano tarda | Le va bien a |
|---|---|---|---|---|
| `/anim-mapas` | ciudad en 3D (de día o de noche), una ruta que se dibuja, chincheta, tarjeta con la llegada | three.js + HyperFrames | ~1,5 min | viajes, rutas, «de A a B», distancias |
| `/anim-despiece` | un objeto que se abre por capas con líneas y etiquetas | three.js + HyperFrames | ~1,5 min | «qué hay dentro», cómo está hecho algo |
| `/anim-tecnico` | gráficas y datos: línea con área, barras, donut y cifras grandes que cuentan | HTML + GSAP | ~10 s | crecimientos, comparaciones, porcentajes, «de 0 a 100 000» |

## Preparar

Lo hace el primer bloque de cada skill de estilo: la primera vez, y cada vez que llega una versión nueva, copia su estilo y
esta base a `~/.animaciones-ia/skills` (la **copia de trabajo**, fuera de la carpeta que gestiona la app de Claude, que la
puede reemplazar al actualizarla) y prepara allí el kit. La copia es la misma para todos los estilos: el kit se instala una
sola vez. Todo se lanza desde ahí:

```bash
ANIM="$HOME/.animaciones-ia/skills"; BASE="$ANIM/animaciones"; KIT="$BASE/kit"
PY="$KIT/.venv/bin/python"; [ -x "$PY" ] || PY="$KIT/.venv/Scripts/python.exe"
"$PY" "$KIT/estado.py"          # qué hay y qué falta, sin enseñar ninguna clave, y el modo de los renders
```

`estado.py` termina con el informe del guardián de renders (`seguro.py`): el modo, lo que usará cada render en esta
máquina y si el último render no terminó. **Si dice que el ordenador se reinició a mitad de un render, o enseña
pantallazos azules, cuéntaselo a la persona antes de renderizar nada** (más abajo, «Si algo falla»).

Preparar tarda unos minutos la primera vez y se puede repetir sin miedo, porque no rehace lo que ya está. Instala lo que
falte: ffmpeg y Node (en Windows, con winget), three.js, Playwright y su Chromium, GSAP, HyperFrames, numpy, scipy y yt-dlp.
Para transcribir las referencias en local, lanza `"$ORIGEN/animaciones/preparar.ps1" -Transcripcion` (Windows) o
`bash "$ORIGEN/animaciones/preparar.sh" --transcripcion` (Mac y Linux), y añade faster-whisper. Lanzado desde la carpeta
fuente de las skills (la base al lado de los estilos, no dentro de uno), preparar tiene que saber qué estilo:
`-Skill <carpeta del estilo>` o `--skill <carpeta del estilo>`.

### Renders fuera de tu ordenador (opcional)

Por defecto, todo se pinta y se monta en tu ordenador, y no hace falta nada más. **Solo si la persona lo pide** (o si
`estado.py` enseña cuelgues y pantallazos azules y ella prefiere no arriesgar), los renders pueden ir a una máquina con
tarjeta gráfica alquilada por horas en **vast.ai**: céntimos por vídeo, con su cuenta y su saldo. Díselo una vez, en una
línea, al empezar el primer vídeo («Todo se hace en tu ordenador; si va justo, puedo mandar los renders a vast.ai, que es
opcional y de pago»), y no insistas.

- Necesita una cuenta en vast.ai con saldo y su clave: `"$PY" "$KIT/claves.py" pedir VAST_API_KEY` (la escribe la
  persona en su ventana, como la de Cartesia). El primer uso crea la llave SSH y la da de alta en su cuenta solo.
- Se enciende con `ANIM_RENDER=nube` delante de la orden (o `export ANIM_RENDER=nube` para toda la sesión): los
  `build.py`, el montaje de `corto.py` y Blender mandan sus renders allí y traen los vídeos. El resto (guion, voz, fotos,
  sonido) sigue igual.
- Tope de gasto del día: lo dice la persona la primera vez (3 $ si no dice nada) y se guarda con `"$PY" "$KIT/nube.py"
  tope 5`. Al final de cada orden se ve lo gastado
  (`0,02 $ · hoy 0,31 $`). Si no hay saldo, ofertas o se llega al tope, la orden lo dice en una línea y sigue en local.
- Al acabar la sesión, `"$PY" "$KIT/nube.py" limpiar` apaga y borra las máquinas que queden. `nube.py estado` enseña lo
  encendido y lo gastado.

**La clave de Cartesia** la escribe la persona, nunca en el chat. Si falta, `"$PY" "$KIT/claves.py" pedir
CARTESIA_API_KEY` le abre una ventana aparte donde la pega (no se ve al escribir) y espera a que esté. Se guarda en
`~/.animaciones-ia/claves.env`, solo legible por ella. `"$PY" "$KIT/claves.py"` dice qué claves hay, sin enseñarlas.
**Nunca leas, enseñes ni escribas una clave.** Lo mismo para `GROQ_API_KEY` u `OPENAI_API_KEY` si quiere transcribir sin
faster-whisper.

## El proyecto

Cada short es una carpeta en el directorio de trabajo (`shorts/<nombre-en-minusculas-con-guiones>/`). `P` es esa carpeta:

```
P/
  investigacion.md     la historia en cinco líneas, los cuatro requisitos, lo comprobado con sus enlaces
  guion.md             tres ganchos y por qué ganó uno, el guion con su tramo al lado, la cuenta de palabras
  guion.txt            SOLO lo que dice la voz, una frase por línea
  voz/                 voz.wav, palabras.json ([{i, texto, ini, fin}]) y voz.json        ← voz.py
  referencia/          (al replicar) video.mp4, hoja12.jpg, cada2s.jpg, gancho.jpg, hoja.jpg, espectro.png,
                       planos.json, ficha.json, sonido-medido.json, analisis.md
  literal/             (modo literal de replicar.md) frases.json, planos.json, sucesos.json, cambios-guion.md
  planos.md            el plan: una fila por plano, atado a las palabras                  ← planos.py
  planos/              plan.json, la plantilla del short, los specs y los clips de cada plano (estilos rápidos,
                       mapas, despiece, técnico y Blender)
  escena/ | motor/     el proyecto del motor (cartoon, o el de impacto de Render 3D)
  audio/               efectos/ (y picos.json), musica.wav
  montaje.json         qué clip va en qué palabra                                         ← corto.py
  sonido.json          música y efectos atados a palabras                                 ← mezcla.py
  renders/             render.mp4 (imagen), <nombre>.mp4 (EL MÁSTER), corto.log, mezcla.json, repaso.txt,
                       tira.jpg, lado-a-lado.jpg y revision.md
  ESTADO.md            qué está hecho, qué se decidió y por qué, lo que toca ahora
```

## La cadena, paso a paso

Ocho pasos, en orden. Cada uno deja algo en `P` y no se pasa al siguiente hasta que lo suyo se cumple. `ESTADO.md` se pone
al día al acabar cada uno: así, si la sesión se corta, otra sigue desde ahí.

Lo que más tiempo se lleva es la imagen: la plantilla o la escena, de 45 min a 5 h. Leer, analizar la referencia y
documentarse, de 10 a 45 min cada cosa. Montaje, rótulos, subtítulos y mezcla, menos de un minuto por pasada (la previa,
segundos): repetirlos no cuesta nada. Dos reglas: **el acabado va en la plantilla desde el principio**, no al final
(subirlo al final se llevó la mitad del tiempo de algún short), y **no se renderiza hasta pasar el ensayo, el encuadre y la
hoja de fotos contra la referencia** (paso 5). Un short cada vez: lo que ahorra tiempo es no repetir renders.

**1 · La historia** (`investigacion.md`). Busca en la web qué pasó de verdad. Tiene que cumplir los cuatro requisitos del
formato: un acto absurdo que se puede dibujar, alguien que se ríe, un mecanismo real con una comparación de andar por casa y
un remate irónico. El hecho central y cada cifra se comprueban en dos fuentes. Si falta un requisito, se busca otra historia
o se cuenta desde otro lado. Al replicar, este paso parte del análisis de la referencia (`replicar.md`).

**2 · El guion** (`guion.md`, `guion.txt`). Con `referencias/formato-viral.md`: tres ganchos de moldes o formatos distintos
(§ 3.2 y § 8) y el guion con los tramos de su formato, de **200 a 215 palabras** (190 a 200 en «Te pasa a ti» y «Lo construyes
tú»; `wc -w P/guion.txt`, contadas con la orden). Las cifras
van en letra («doce metros»). Para recortar sin tocar el gancho ni el remate, primero los tiempos compuestos («había
comido» → «comió») y los complementos largos. Enséñale a la persona el gancho y el guion antes de gastar voz, y sigue cuando diga que sí.

**3 · La voz** (`voz/`). `"$PY" "$KIT/voz.py" P --idioma es-ES` (o `es-MX`, `en`; `--voz <nombre>`; `voz.py voces`). Recorta
las pausas, aprieta hasta 3,7 palabras por segundo y nunca pasa de 59,5 s: si no cabe, sale con error y dice cuántas
palabras quitar. Lee `palabras.json` de arriba abajo: si una cifra o un nombre salió raro, corrige el guion y locuta otra
vez. **Cada locución gasta crédito: como mucho cuatro por vídeo.** Desde aquí, todo se ata al **índice de la palabra**, no a
segundos escritos a mano. Detalle en `referencias/voz-cartesia.md`.

**4 · El plan de planos** (`planos.md`). Una tabla, una fila por plano, que cubre todas las palabras sin huecos:

| Plano | Palabras (i–i) | Segundos | Lo que dice | Lo que se ve (literal) | Escenario y luz | Movimiento y cámara | Efecto de sonido |

**De 15 a 25 planos**, de 1,5 a 4,5 s cada uno, ninguno de más de 5 s. El primer fotograma ya enseña el acto absurdo, y cada
plano enseña lo que dice su frase. Lleva de dos a cuatro cambios de luz o de color con sentido. La franja de los subtítulos
(del 62 al 78 % de la altura, o donde los ponga `montaje.json`) se deja libre. Lo que pide cada estilo para un plano lo
dice su guía.

En los estilos de planos sueltos, el camino normal es **una plantilla propia del short** (la del estilo, copiada a
`planos/<short>.html`, con una escena o un modo por plano) y **una tabla**, `planos/plan.json`, de la que
`"$PY" "$KIT/planos.py" P` saca los specs, `montaje.json`, `sonido.json` y este `planos.md`, y comprueba duraciones, huecos,
cortes sin efecto y cuántos efectos hay. Todo va atado a palabras: si la voz cambia, se vuelve a lanzar. Cada clip dura su
plano más 0,25 s (`duracion` en su spec: la pone `planos.py`). Formato en `referencias/montaje.md`.

**5 · La imagen**. La hace la guía del estilo: planos sueltos en `planos/` (estilos rápidos, mapas, despiece, técnico y Blender) o un
proyecto del motor (cartoon y el motor de impacto de Render 3D). **Mira lo que haces** antes del render largo. En los estilos
de planos sueltos, siempre en este orden (en los motores, lo que diga su guía):
1. **Ensayo**: `build.py <spec> --probar` (o `"$PY" "$KIT/anim.py" probar P/planos/`) recorre cada fotograma sin pintar y
   avisa de errores de JavaScript, NaN, parches de shader que no encuentran su sitio, una línea de tiempo más larga que el
   clip y textos fuera de la zona segura, en la franja o solapados. Tarda segundos: tras cada cambio.
2. **Encuadre**: `build.py <spec> --encuadre` dice dónde cae en pantalla, a lo largo del plano y con su `empuje`, cada caja
   que la plantilla declara importante (`window.__cajas`), y marca lo que se sale de la zona segura (`!Z`), pisa la franja
   (`!F`) o se sale del cuadro (`!X`).
3. **Fotos de cada plano** al principio, en el golpe, en mitad del movimiento y al final (`build.py <spec> --pct
   5,40,60,95`), juntas en una hoja con la zona segura y la franja: `"$PY" "$KIT/anim.py" hoja-fotos P/planos/*.snaps`
   (vale cualquier carpeta de fotos). Los rótulos, además, a tamaño real: en miniatura todo parece bien. Y un trozo
   del clip pintado, no solo las fotos: carteles con franjas negras o restos en un lienzo 2D solo salen pintando en
   secuencia (un lienzo 2D que se repinta en cada fotograma, con `getContext('2d', {willReadFrequently: true})`).
4. Esa hoja **junto a `referencia/hoja12.jpg`** (sin referencia, junto a la de un ejemplo del estilo), con las cinco
   preguntas de «Contra la referencia» (`formato-viral.md` § 7) y la lista «Lo que se ve en el móvil» (§ 5).
5. Solo entonces, el render.

Con una plantilla común a todo el short, ciérrala así antes de renderizar: si la tocas después, cambia la huella de todos
los planos y se rehacen todos. Casi todos los fallos de un short se ven en dos segundos y no se ven en el código.

**6 · El sonido** (`audio/`, `sonido.json`). Efectos y música hechos en código, sin licencias:

```bash
"$PY" "$KIT/sonido.py" efectos P/audio/efectos                       # whoosh, golpe, pop, ding, subida, latido...
"$PY" "$KIT/sonido.py" musica P/audio/musica.wav --dur 60 --animo curioso   # curioso, misterio, epico, nostalgia
```

Después, `sonido.json` (con `planos.py`, sale de los efectos de `plan.json`) con la música y **un efecto en cada corte y en
cada golpe: en la práctica, de 25 a 50**, cada uno en la palabra en que pasa algo que se ve (un whoosh en cada barrido, un
golpe en el remate, un ding en la cifra).
- Casi ningún efecto tiene el golpe al principio (la `subida` llega a lo más fuerte a los 2,6 s): `"pico": true` pone en la
  palabra su momento más fuerte (`sonido.py` deja el de cada uno en `audio/efectos/picos.json`).
- **Un evento con golpe propio va donde arranca el golpe, no donde empieza la palabra**: imagen y sonido, en el mismo
  fotograma. `planos.py` lo hace con el `"ev"` de cada efecto.
- `huecos` calla la música entre dos palabras y `cambios` pone otra desde una palabra; `sonido.py musica --bucle` la hace
  para repetirla sin que se note. Además de los de arriba hay rugido, siseo, lluvia, retumbo y fuego.
- Al replicar, `referencia/sonido-medido.json` dice cómo suena la referencia (la música bajo la voz, sus silencios, sus
  golpes por minuto y en los cortes) y propone los `db`.

Si la persona tiene su propia música o efectos con licencia, se ponen en `audio/`. Formato en `referencias/montaje.md`.

**7 · El montaje y el máster**.
- Estilos de planos sueltos (los rápidos, mapas, despiece, técnico y Blender): escribe `montaje.json` y lanza `"$PY" "$KIT/corto.py" P`
  (si un render se cortó, vuelve a lanzar antes los `build.py`: solo se pintan los planos que faltan o que cambiaron). Une los
  clips en sus palabras, los lleva a 1080x1920 y 30 fps, quema los subtítulos de una palabra (Nunito Black, blanca con
  contorno, al 70 % de la altura), mezcla y deja **`P/renders/<nombre>.mp4`**. `--previa` da una versión rápida a media
  resolución para revisar el ritmo.
- Motores (cartoon y el motor de impacto): su guía renderiza `P/renders/render.mp4` con los subtítulos ya puestos, y luego
  `"$PY" "$KIT/mezcla.py" P` deja el máster.
- `corto.py` pone cada corte en el fotograma de su palabra, sin sumar redondeos, lo apunta en `renders/corto.log` y avisa
  de un clip más corto que su plano (se congelaría). Los rótulos de cifra se queman antes en sus clips, con
  `"$PY" "$KIT/rotulos.py" P` (`referencias/montaje.md`).
- `mezcla.py` deja el máster con los fotogramas justos del render y el pico real por debajo de −1 dBTP (lo mide ya
  codificado), avisa de los cortes sin efecto y, al acabar, lanza el repaso técnico (`kit/repaso.py`):
  `renders/repaso.txt`, una línea por punto, «bien» o «AVISO» (formato, fotogramas, volumen, arranque de la voz,
  congelados, parpadeos, rótulos de aviso, cortes sin efecto), y las tiras `tira.jpg` y `seguidos.jpg`. Un AVISO se
  arregla en su paso.
- Antes del paso 8, **hoja contra hoja**: `"$PY" "$KIT/anim.py" lado-a-lado P/renders/<nombre>.mp4 P/referencia/hoja12.jpg`
  deja `renders/lado-a-lado.jpg` (sin referencia, con la hoja de 12 de un ejemplo del estilo). Las cinco preguntas de
  «Contra la referencia» (`formato-viral.md` § 7) se contestan en `renders/revision.md`, sí o no y por qué: un solo «no»
  manda de vuelta a la imagen, no a las métricas.

**8 · La revisión y la entrega**. `"$PY" "$KIT/anim.py" sheet P/renders/<nombre>.mp4 P/renders/hoja.jpg 12` y míralo
entero, con la lista del final de `referencias/formato-viral.md`. Lo que falle se arregla en su paso, no tapándolo después.
Cuando esté bien:

1. Escribe `P/publicar.txt`: en la primera línea, el título (puede ser la pregunta que la voz no hace: «El título pregunta,
   la voz afirma», 8.10); después, una línea en blanco y la descripción, de dos a cuatro frases, que acaba con 3-5
   hashtags (Instagram no deja más de 5). Sin cuentas ajenas, sin «sígueme» y sin cifras que el vídeo no diga.
2. `"$PY" "$KIT/entregar.py" P` deja `P/entrega/contenido_<id>.mp4` y `contenido_<id>.txt`. El id es el nombre de la
   carpeta (minúsculas, cifras y guiones; `--id` para otro). La etiqueta va también dentro del MP4, sin recodificar.
3. **Di los archivos finales con su ruta completa**, uno por línea, como los lista `entregar.py` al acabar: el vídeo
   y el `.txt` de `entrega/` y el máster de `renders/`. Son los que la persona adjunta luego en `/anim-comparativa` y en
   `/publicar-zernio`.

Entrega a la persona la ruta de `entrega/contenido_<id>.mp4`, su duración, el gancho, el título y la descripción. Dile
qué viene después: una comparativa de este vídeo con `/anim-comparativa` y, cuando tenga su landing, programarlo todo con
`/publicar-zernio`. **La etiqueta no se cambia a mano**: es lo que leen las otras dos skills (`kit/etiqueta.py`).

## Reglas de la casa

- **Verdad.** Los vídeos animados parecen documentales: una cifra falsa hace más daño aquí que en cualquier otro sitio. Lo
  que no se pudo comprobar se dice con matiz («se cree que») o se quita. Una lectura de experto no es un hecho: va
  atribuida en la voz («Un detective lo lee así: …»).
- **Nada copiado.** De una referencia se toma el mecanismo (ritmo, estructura, tipo de gancho, escalada, remate), nunca su
  texto, sus personajes, sus dibujos ni su música. Ningún canal ni cuenta ajena se nombra en el vídeo ni en su descripción.
  Ni personajes, ni modelos, ni texturas, ni logos de nadie: todo se dibuja o se modela en código (o es CC0). En el modo
  literal de `replicar.md`, el guion es el de la persona (su traducción, con permiso del autor); lo demás sigue sin
  copiarse.
- **Cada plano dice dónde estamos**: un decorado o un acabado que llena el cuadro. Nada de objetos sueltos sobre un
  degradado.
- **La franja es donde estén los subtítulos**: del 62 al 78 % de la altura (y 1190-1498) de serie; si `montaje.json` los
  mueve (`subtitulos.y`), la franja va con ellos, y `"$PY" "$KIT/subtitulos.py" franja P` dice dónde queda. Nada que
  importe dentro: lo miran el ensayo, el encuadre, las hojas y el repaso.
- **Los rótulos de cifra van arriba**, del 13 al 18 % de la altura, nunca debajo del subtítulo; el del gancho, desde el
  fotograma 0.
- **Lo que se ve en el móvil**: la lista de `formato-viral.md` § 5 (colores con significado fijo, rótulos que repiten lo
  que se oye o ponen la cifra que la voz no dice, tamaños mínimos, algo vivo en el fotograma 0) se repasa en cada hoja. Toda cifra pintada se redondea como la dice la
  voz, y reglas y contadores paran en esa cifra (si la voz dice treinta y tres, nada pinta «34 m»).
- **Lo que sale, con su ruta.** Cada vez que acabes un vídeo, un clip o una imagen, termina tu mensaje con los archivos
  finales y su ruta completa (absoluta), uno por línea. Nada de «está en renders/»: la ruta entera, para abrirlo o
  adjuntarlo sin buscar.
- **Ningún rótulo de aviso** («Ilustración», «Diagrama», «Recreación», «Reconstrucción», «Ilustrativo», «Simulación»,
  «Imagen de archivo»…) ni nota sobre cómo está hecha la imagen («dibujado», «en la realidad no se ve», «exagerado»,
  «ampliado», «a cámara lenta», «no a escala»), aunque la referencia lo lleve. Los rótulos de contenido (nombres, cifras,
  fechas, estados, lo que hay en pantalla) sí. `"$PY" "$KIT/repaso.py" --avisos P` los busca en `planos/`.
- **Las claves no se leen ni se enseñan.** Van a `~/.animaciones-ia/claves.env` (o a `P/.env`) y las escribe la persona.
- **Lo que cuesta**: solo la voz (crédito de Cartesia, como mucho cuatro locuciones por vídeo). Renders, fotos, efectos y
  música salen gratis, pero cuestan tiempo: pide las fotos en una sola tanda y lanza los renders con `run_in_background`,
  esperando el aviso, nunca con bucles de espera.
- **El ordenador primero.** Un render pone la tarjeta gráfica al cien por cien durante minutos, y con un driver flojo eso
  es un pantallazo azul. Todo render pasa por el guardián del kit (`kit/seguro.py`, lo usan solos `build.py`, `corto.mjs`,
  `rodaje.py` y el motor de impacto lanzado con `seguro.py correr`): **un render cada vez en todo el ordenador** (si lanzas
  varios, hacen fila), prioridad baja, los hilos y trabajadores que aguanta la máquina y pausas para la gráfica. Nunca
  pongas otro trabajo pesado al lado de un render (otro Blender, navegadores sin ventana de miles de píxeles, un juego).
- **Tú diriges.** La historia, el guion, el plan de planos y la última mirada son tuyos. Puedes repartir entre subagentes
  el trabajo de pensar y construir (escenarios, escenas, planos); los renders de todos hacen fila en el guardián. A cada uno dale un encargo completo y comprueba
  lo que devuelva antes de usarlo.

## Si algo falla

- `estado.py` dice qué falta. `setup` lo arregla casi todo.
- **Si el ordenador se cuelga o se reinicia a mitad de un render**, lanza la misma orden otra vez: los planos que ya
  estaban hechos y no han cambiado no se repiten (`build.py`), Blender sigue por el fotograma que faltaba (`rodaje.py`) y
  el motor de impacto por el trozo de 5 s que faltaba. El guardián nota que el último render no terminó porque el
  ordenador se reinició, lo apunta y pasa solo a **modo seguro**: un trabajador, sin tarjeta gráfica (Chrome en software y
  Blender en CPU) y más pausas. Es más lento, pero no depende del driver. `"$PY" "$KIT/seguro.py"` dice el modo, lo que
  usará cada render y, en Windows, los pantallazos azules del último mes. Díselo a la persona: casi siempre se arregla
  actualizando el driver de la tarjeta gráfica (y el del chipset); después, `"$PY" "$KIT/seguro.py" modo prudente`.
  `modo rapido` quita los límites, solo para un ordenador que no se ha colgado nunca.
- Un render que sale negro o rojo es un error de JavaScript en la escena: pasa el ensayo (`build.py <spec> --probar`) o haz
  una foto del plano (`--snap` o la de su motor) y lee el mensaje. Una foto pedida después del final del clip saldría
  negra: el build la recorta a la duración y lo avisa.
- Un fichero de datos junto a la plantilla (un `costa.json`) no llega al render si no se dice: va en la carpeta
  `<plantilla>.datos/` o en la que diga `"datos"` en el spec, y la plantilla lo lee de `datos/`.
- Un signo que sale con otra fuente o como un cuadro: a las fuentes del kit les faltan ≈ → ≠ ≤ ≥ ✓ y la μ griega (y el ⁴,
  salvo a Inter), y el build avisa de los que lleva el spec. Escríbelo de otra manera («unos», «a», «más de», la µ de
  micro).
- Manchas o bloques negros que crecen en una escena three.js propia (sobre todo con brillo o bloom): en Windows la GPU da
  NaN con `pow(0, k)` o con base negativa en GLSL, y `isnan()` no siempre lo pilla. Usa `pow(max(x, 1e-4), k)`. Una
  `THREE.Shape` que repite su primer punto al cerrarse también da normales NaN: no lo repitas. Los planos rápidos solo
  cargan `three.module.js` y `RoomEnvironment.js`; un bloom o cualquier posproceso se escribe dentro de la plantilla.
- `voz.py` sale con código 3 cuando el guion no cabe en 59,5 s: quita las palabras que diga (casi siempre una frase de la
  escalada) y vuelve a locutar.
- `referencia.py` no baja el vídeo: Instagram, TikTok y Facebook piden sesión a menudo, y lo dice. Con permiso de la
  persona, `--cookies-navegador chrome`. Si no, que baje ella el vídeo y pase el fichero.
- En Windows, las rutas con espacios van siempre entre comillas, y `python3` puede ser el atajo de la Microsoft Store: usa
  siempre `$PY`.
