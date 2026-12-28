---
name: cronicas-arg
description: "Shorts virales de 55-59 s sobre historia, cultura y datos insólitos de Argentina en estilo cartoon 3D con tinta negra, voz, subtítulos y música. Úsala con /cronicas-arg y una idea o el enlace de un reel a replicar."
---

# /cronicas-arg <idea>

```
┌──────────────────────────────────┐
│  ☀     ▄█▄  obelisco / plaza    │  mundo 3D porteño/criollo, tinta negra, paleta celeste y oro
│       ◯!       ◯                 │  personajes planos, cabeza blanca, cara expresiva
│      ▐█▌      ▐█▌   🎩 / 🧉      │  oficios locales: galera, boina, banda presidencial, delantal
│ ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀  │  luz de plaza al mediodía → atardecer dorado → noche de faroles
│            MIRÁ ESTO             │  subtítulo blanco cálido, borde azul noche, Nunito Black al 70 %
└──────────────────────────────────┘
```

**Le va bien a** historias reales de Argentina (cultura, inventos, economía bizarra, hechos históricos y anécdotas políticas del pasado sin grieta partidaria): un acto absurdo, alguien que se ríe o entra en pánico, un mecanismo real y un remate irónico. Pensada tanto para **creadores de contenido** como para **docentes y divulgadores**.

## Preparar (cada vez; solo tarda la primera)

```bash
ORIGEN="<Base directory de esta skill>"          # donde la ha dejado la app
ANIM="$HOME/.animaciones-ia/skills"              # la copia de trabajo, compartida por todos los estilos
if [ "$(cat "$ANIM/cronicas-arg/VERSION" 2>/dev/null)" != "$(cat "$ORIGEN/VERSION")" ]; then
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*) powershell -NoProfile -ExecutionPolicy Bypass -File "$ORIGEN/animaciones/preparar.ps1" ;;
    *) bash "$ORIGEN/animaciones/preparar.sh" ;;
  esac
fi
SKILL_DIR="$ANIM/cronicas-arg"; BASE="$ANIM/animaciones"; KIT="$BASE/kit"; MOTOR="$SKILL_DIR/motor"
PY="$KIT/.venv/bin/python"; [ -x "$PY" ] || PY="$KIT/.venv/Scripts/python.exe"
"$PY" "$KIT/estado.py"; "$PY" "$KIT/claves.py"      # qué hay y qué falta (sin enseñar ninguna clave)
CORTO="node $MOTOR/herramientas/corto.mjs"     # nuevo | sincronizar | foto | check | render | marcas (HyperFrames 0.8.61)
```

La primera vez, `preparar` copia este estilo y la base a la copia de trabajo e instala lo que falte: tarda unos minutos.
Díselo a la persona en una línea, lánzalo en segundo plano y, mientras, empieza con la historia. Si `claves.py` dice que
falta `CARTESIA_API_KEY`, dile que la saque en play.cartesia.ai → API Keys y lanza
`"$PY" "$KIT/claves.py" pedir CARTESIA_API_KEY`: le abre una ventana aparte para pegarla. **Nunca pidas, leas ni
escribas una clave en el chat.** Si preparar falla, «Si algo falla» de `$BASE/GUIA.md`.

Todo se renderiza en este ordenador. Si va justo, los renders pueden ir a vast.ai, opcional y de pago con la cuenta de la
persona: «Renders fuera de tu ordenador (opcional)» en `$BASE/GUIA.md`. Díselo una vez al empezar y no insistas.

**Lee enteros `$BASE/GUIA.md`,
`$BASE/referencias/formato-viral.md` y `$MOTOR/API.md`** (lo que el motor sabe hacer y cómo se le pide). No sigas sin
haberlos leído: lo que viene da por sabido lo que dicen. `$MOTOR/demo/` es un corto entero que funciona.
`API.md` es largo: una vez leído, búscalo con Grep en lugar de leerlo otra vez.

## Replicar un vídeo

`/cronicas-arg <enlace>` (un reel de Instagram, un TikTok, un YouTube Short o un fichero de vídeo), con notas si las hay
(«igual pero sobre la historia del obelisco»): sigue `$BASE/replicar.md` y hazlo en este estilo. Se copia el mecanismo, no el
contenido.

## Un short entero (55-59 s)

Pasos 1 a 3 de la cadena (`$BASE/GUIA.md`): historia, guion y voz. Reglas de tono para este nicho:
- **Español rioplatense natural y claro** (voseo cercano pero comprensible en todo LATAM; sin modismos oscuros).
- **Documentado y sin grieta:** toda fecha, nombre y cifra se verifica en dos fuentes (`investigacion.md`). Las anécdotas políticas históricas se cuentan desde el hecho insólito y el mecanismo humano, nunca desde la militancia partidaria.

Después:

**4 · El plan de planos** (`P/planos.md`), con `API.md` delante (sobre todo el § 14: las listas de nombres y el catálogo
del kit; lo que ya existe sale gratis). La tabla de la base, más estas columnas: plató y luz, personajes y su cara, cámara y
transición, efecto en pantalla. Reglas:

- **De 15 a 25 planos**, de 1,5 a 4,5 s cada uno. El primero ya enseña el acto absurdo.
- **De 5 a 8 platós**, y se vuelve a un plató cuando la historia vuelve a ese sitio. Al menos **dos cambios de luz** con
  sentido (`dia` → `dorado` → `noche` o `interior_calido`).
- Pide al motor las cosas por su nombre (piezas del kit, expresiones, poses, efectos, encuadres). Lo que no tenga, márcalo
  como pieza nueva: cuantas menos, mejor.
- Al final del plan: **los platós** (sitio, luz, piezas, **marcas con nombre** para cada personaje y objeto, los `id` de
  lo que se mueve, qué planos lo usan y desde dónde se mira), **el reparto** (cada personaje con un nombre de una palabra,
  su color y su sombrero; el protagonista, con un color que no lleve nadie más) y **los actos** (los planos repartidos en
  cuatro o cinco bloques seguidos).

**5 · La escena** (`P/escena/`):

```bash
$CORTO nuevo "$P/escena"                                # proyecto nuevo desde la plantilla, con su copia del motor
"$PY" "$KIT/subtitulos.py" cartoon "$P" "$P/escena"     # palabras.json de la voz en la escena
```

1. En `escena/index.html`, `data-duration` = el `fin` de la última palabra más 0,35 s (`subtitulos.py tiempos "$P"` lo
   dice). La duración la manda ese atributo, y `duracion` en `historia.js` va igual.
2. `historia.js`: importa los platós (`./platos/<nombre>.js`) y, si los separas, los actos (`./actos/acto1.js`...), y llama a
   `crearCorto({ duracion, palabras: './palabras.json', platos, reparto, planos, subtitulos: { y: 0.70, tam: 0.039, color: '#fff7e0', borde: '#0b1c36', mayusculas: true } })`. Ata todo a palabras (`'p12'`, `'p12f'`, `'p12+0.2'`), nunca a segundos escritos a mano: `$CORTO marcas "$P/escena"` lista cada palabra con su índice y su segundo (`marcas "$P/escena" mayo` busca una), y `marcas "$P/escena" --plato platos/<plató>.js`, las marcas del plató en metros.
3. Cada plató, en su fichero (`API.md` § 3 y § 12). Para verlo solo: `cd "$P/escena" && node banco.mjs platos/<plató>.js`
   (deja sus fotos en `fotos-banco/<plató>/`). Las piezas compartidas, en `escena/piezas/`, con el nombre del plató delante.
   `ayudas.js` trae `rampa`, `lleva`, `coge`, `porCamino`... para mover cosas en `alFotograma`.
4. **Fotos**, todas en una tanda:
   ```bash
   $CORTO foto "$P/escena" --at 0.5,3.2,7.9,12.4,18,25,33,41,48,55 --no-end --franja   # → escena/snapshots/
   $CORTO check "$P/escena"                                                     # la puerta del motor: tiene que pasar
   ```
   `--franja` pinta encima la zona segura (rojo) y la franja de los subtítulos (amarillo, con `subtitulos.y`); un render
   nunca las lleva. La primera tanda, un instante por plano; las siguientes, también **a mitad de cada movimiento** (de
   cámara y de los personajes) y en el segundo de después de cada corte: lo que se cruza por delante o gira tras el corte
   no sale en reposo. Hacen falta tres o cuatro tandas: cada una encuentra algo.
   **Lo que se mira en cada foto**: se entiende en un segundo qué pasa y dónde. El objeto del chiste está a la vista. Los
   personajes están de pie en el suelo, enteros, mirando a lo que pasa y con la cara que toca. Nada importante en la franja
   de los subtítulos: lo que está a ras de suelo cae dentro; súbelo o sube el encuadre con `desplaza: [0, 0.1]`. Color
   saturado y luz del momento, nada gris ni a oscuras. La tinta dibuja el mundo. Una pantalla **roja** es un error con su
   mensaje; una **negra**, un fichero que no carga.
5. Si el trabajo es grande, reparte platós entre subagentes, lanzados a la vez en un solo mensaje. A cada uno dale la ficha
   completa de su plató copiada del plan, la ruta de `API.md` y dónde dejar el fichero. Comprueba sus fotos tú.

**6 · El sonido**: `sonido.py` + `sonido.json` (pasos 6 de la base). De 18 a 25 efectos, cada uno en una palabra en que pasa
algo que se ve.

**7 · Render y máster** (en segundo plano: de 10 a 20 minutos con tarjeta gráfica):

```bash
cd "$P/escena" && node "$MOTOR/herramientas/corto.mjs" render . --quality looks --fps 30 -o ../renders/render.mp4
"$PY" "$KIT/mezcla.py" "$P"                              # → P/renders/<nombre>.mp4
```

`render` y `foto` pasan solos por el guardián del kit (`seguro.py`): un render cada vez en todo el ordenador, prioridad
baja, y los trabajadores y la tarjeta gráfica que tocan según el modo. Por eso no se pasan `--workers` ni `--browser-gpu`
(si los pones, mandan los tuyos). En modo seguro va sin tarjeta gráfica: el motor baja la calidad solo y tarda bastante
más. El vídeo se escribe como `render.parcial.mp4` y se renombra al acabar; si el ordenador se cuelga a mitad, se lanza
la misma orden otra vez (este motor no puede seguir por la mitad: el render vuelve a empezar). Antes del render final, si
dudas del ritmo, haz una previa: `--quality draft`.

**8 · Revisión y entrega**: la hoja del máster (`anim.py sheet`, 12 fotogramas) con la lista del formato y de las fotos;
si es una réplica, al lado de `referencia/hoja12.jpg` (`anim.py lado-a-lado`). Al terminar, el paso 8 de `$BASE/GUIA.md`:
`publicar.txt` y `entregar.py`, que deja `entrega/contenido_<id>.mp4` con su etiqueta para `/anim-comparativa` y
`/publicar-zernio`. Acaba siempre diciendo los archivos finales con su ruta completa, uno por línea (el vídeo de `entrega/`, su `.txt` y el máster de `renders/`; `entregar.py` los lista); también tras un clip o una imagen sueltos.

## Estilo e identidad visual (`Crónicas Arg`)

- **Paleta Argentina saturada:**
  - Celeste cielo y acentos patrios: `#38a1e8` / `#74c0f4`
  - Blanco tiza / crema cálido: `#f6f1e4`
  - Dorado Sol de Mayo / bronce: `#f2c230`
  - Terracota / ladrillo porteño y teja colonial: `#c95b3c`
  - Verde plaza / parque: `#2fa866`
  - Sombras azul noche / violeta profundo y tinta negra `#0b1c36` (nunca grises apagados ni pasteles lavados).
- **Luz que marca el relato:** `dia` (mañana de plaza celeste), `dorado` (tarde dorada porteña de frente a los personajes), `interior_calido` (despacho o café antiguo con lámpara cálida), `noche` (faroles encendidos y cielo azul profundo).
- **Tipografía y subtítulos:** Nunito Black (del motor) en **mayúsculas**, blanco crema `#fff7e0`, contorno grueso azul noche `#0b1c36`, centrados al `70 %` de la altura (`y: 0.70`, `tam: 0.039`).
- **Arquetipos de personajes (se leen por sombrero, color y patrón):**
  - **Prócer / Gobernante:** `patron: 'banda'`, azul marino `#1e3a6e` con `color2: '#74c0f4'` o `#f2c230`, `sombrero: 'chistera'` o `'birrete'`, `barba: 'corta'` o `'larga'`.
  - **Gaucho / Paisano:** `patron: 'chaleco'`, `#8c4a27` y `#f6f1e4`, `sombrero: 'boina'` o `'sombrero'`, `bigote: 'grande'`.
  - **Inventor / Científico de barrio:** `patron: 'delantal'`, `#f6f1e4` y `#2fa866`, `pelo: 'rizado'` o `'tupe'`, `objeto: 'lupa'` o `'pergamino'`.
  - **Periodista / Cronista:** `patron: 'traje'`, `#4a5568` o `#c95b3c`, `sombrero: 'sombrero'`, `objeto: 'pergamino'` o `'megafono'`.
  - **Vecino / Ciudadano:** `patron: 'franjas'` o `'cuadros'`, `#38a1e8` y `#f6f1e4`, `objeto: 'taza'` (mate/café) o `'billete'`.
- **Actuación:** cabeza blanca y casi redonda con contorno grueso; cara de cuatro trazos siempre expresiva (`sorpresa`, `pillo`, `codicia`, `miedo`, `risa`) + efectos (`sudor`, `exclamacion`, `interrogacion`, `bombilla`, `enfado`, `billetes`). Un personaje quieto y serio es un fallo.
- **Rótulos y cifras:** dentro del mundo (`cartel`, `tablon`, `pizarra`, `monitor_pared`) en la zona superior (13 al 18 % de la altura), nunca debajo de los subtítulos.

## Guion de ejemplo del nicho (estructura viral)

**Tema:** *El día que un inventor porteño creó la birome porque las lapiceras le manchaban el traje.*

- **Gancho (0–4 s):** Un periodista con traje impecable escribe una nota en la redacción y la lapicera le escupe un chorro de tinta negra en la camisa mientras el jefe se ríe a carcajadas.
- **Burla / Escalada (4–18 s):** En mil novecientos treinta y ocho, Ladislao Biro estaba harto de romper hojas y mancharse los dedos cada vez que escribía una línea. Probó plumas, papeles y tintas, y todas terminaban igual: un desastre.
- **Mecanismo real (18–45 s):** Hasta que vio a unos chicos jugando a las bolitas en la calle: cuando una bolita pasaba por un charco, dejaba una línea perfecta de agua sin chorrear. Ahí entendió el truco: poner una bolita diminuta en la punta de un tubo con tinta espesa de imprenta. Al girar, la bolita dosifica la tinta justa sobre el papel.
- **Remate (45–57 s):** La patentó en Buenos Aires en mil novecientos cuarenta y tres, y el mundo entero sigue usando su apellido cada vez que pide una birome.

## 10 ideas de vídeo propias del nicho

1. **El día que Argentina tuvo cinco presidentes en once días (2001):** Un sillón presidencial giratorio donde cada presidente se sienta dos segundos y sale volando mientras el reloj corre a toda velocidad.
2. **Por qué el Obelisco casi lo demuelen a los tres años de construirlo:** Un grupo de concejales midiendo el monumento con cara de asco frente a vecinos que lo defienden con cacerolas y banderas.
3. **El inventor argentino de las huellas dactilares (Juan Vucetich):** Un ladrón que se cree invisible dejando marcas de dedos gigantes por toda la comisaría mientras el policía saca la lupa.
4. **Cómo nació el colectivo en Buenos Aires (1928):** Un taxista sin pasajeros gritando "te llevo por diez centavos si compartís el asiento" y llenando el auto hasta el techo.
5. **El escocés que inventó la primera moneda de la Patagonia (Orélie Antoine):** Un hombre con corona de cartón y capa proclamándose rey ante un grupo de gauchos que lo miran con cara de interrogación.
6. **Por qué en Argentina decimos "che" y "quilombo" (origen histórico real):** Un mapa y personajes de distintas épocas pasándose las palabras como postas hasta llegar a un café porteño.
7. **El billete de un millón de pesos argentinos (1981):** Un vecino yendo al kiosco con una carretilla de billetes para comprar un paquete de yerba y recibiendo un billete con seis ceros.
8. **El médico argentino que cambió la historia del corazón (René Favaloro):** Un corazón gigante tapado como una cañería vieja y un cirujano dibujando un puente con tiza en el pizarrón.
9. **La vez que un porteño intentó vender el Obelisco (estafa criolla clásica):** Un estafador con chistera cobrando en efectivo a un turista distraído mientras señala el monumento con orgullo.
10. **Por qué el dulce de leche nació de una distracción en la cocina (la leyenda de Rosas):** Una olla hirviendo sola en la cocina mientras la cocinera sale a abrir la puerta y al volver encuentra el invento más famoso del país.

## Ejemplo incluido

`ejemplos/plaza/` es «La plaza del cronista»: un plano fijo de 3 s al atardecer dorado en Buenos Aires, con el Obelisco al fondo, un cronista señalando un cartel y un prócer sorprendido (`platos/plaza.js`). Su foto sale así:

```bash
$CORTO nuevo "$P/escena" && cp -r "$SKILL_DIR/ejemplos/plaza/." "$P/escena/"
$CORTO foto "$P/escena" --at 1.5 --no-end      # → escena/snapshots/frame-00-at-1.5s.png
```

Créditos: motor de la fábrica de shorts de Adrián Sáenz (`motor/CREDITOS.md` y `motor/VERSIONES.md`), con three.js (MIT),
HyperFrames y Nunito (OFL).
