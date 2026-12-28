# Renders en una máquina alquilada (opcional)

Por defecto todo se pinta en tu ordenador, con el guardián (`seguro.py`). Esto es solo para quien lo pida: los renders van a
una máquina con tarjeta gráfica alquilada por segundos en vast.ai, con su cuenta y su saldo, y los vídeos vuelven a su sitio.

## Ponerlo en marcha

1. Una cuenta en cloud.vast.ai con saldo (con 5 $ hay para muchos vídeos) y una API Key: `"$PY" "$KIT/claves.py" pedir
   VAST_API_KEY` abre una ventana donde la pega la persona. Nunca va en el chat.
2. `ANIM_RENDER=nube` delante de la orden, o `export ANIM_RENDER=nube` para toda la sesión. Sin eso, nada cambia.
3. El tope del día: `"$PY" "$KIT/nube.py" tope 5` (3 $ si no se dice otro).

El primer uso crea una llave SSH solo para estas máquinas (`~/.animaciones-ia/nube/llave`, con `ssh-keygen`, que viene con
Windows 10/11, macOS y Linux) y la da de alta en la cuenta. La clave de vast.ai no sale nunca de este ordenador: solo se usa
para hablar con vast.ai, y no viaja a las máquinas.

## Qué va a la nube

| Orden | Con `ANIM_RENDER=nube` |
|---|---|
| `build.py <spec.json>` | el clip, en una máquina |
| `build.py planos/*.json` | todos los que faltan o cambiaron, juntos en una sola orden (mucho más rápido que uno a uno) |
| `corto.py <P>` | la imagen del montaje (clips, empujes, fundidos, subtítulos), con todos los hilos de la máquina; la mezcla de audio sigue aquí |
| `blender -b -P escena.py -- salida ...` | la orden entera de Blender, con la carpeta de la escena; vuelve lo que deja junto a su salida |
| `nube.py lote trabajos.json` | carpetas de HyperFrames ya preparadas (lo usa `/anim-comparativa` con `ANIM_RENDER_LOTE`) |
| `nube.py blender --lote lote.txt --maquinas 3` | varias escenas de Blender en tres máquinas a la vez |

Las fotos (`--snap`, `--pct`), `--preparar`, `--probar`, la voz, el sonido y la mezcla siguen siempre aquí.

Si algo falla (sin saldo, sin ofertas, el tope del día, vast.ai caído, un plano que no sale), la orden lo dice en una línea y
**sigue en tu ordenador, con el guardián**. Si no hay saldo u ofertas, no vuelve a preguntar en 15 o 5 minutos.
`ANIM_NUBE_SIN_LOCAL=1` hace lo contrario: si la nube no puede, error, y no se pinta nada aquí.

## Cómo va una orden

1. **Repaso**: destruye lo que quedara de antes sin dueño (de este equipo; las demás máquinas de la cuenta no se tocan).
2. **Máquina**: la de la orden anterior si sigue guardada (caliente, ya instalada), o una nueva: 1 tarjeta de 8 GB o más,
   8 hilos o más, 16 GB, verificada, a 0,60 $/h como mucho; primero las de cerca, después las de más hilos (hasta 24) y,
   entre iguales, la más barata. Si una no arranca en 90 s se destruye y se prueba otra (hasta cinco).
3. **Trabajo**: sube un tar con la receta y lo justo (nunca una clave), lo corre con un tiempo máximo, baja lo hecho y deja
   cada vídeo donde lo dejaría el render local.
4. **Guardada**: la máquina espera 10 minutos a la orden siguiente. La vigilan dos: un proceso suelto aquí (sin ventana) que
   la destruye pasado ese tiempo, y otro allí que la destruye ella sola si se queda 20 minutos sin latido, aunque este
   ordenador se apague.

Al acabar la sesión: `"$PY" "$KIT/nube.py" limpiar` (apaga lo que quede). Las máquinas llevan la etiqueta
`animaciones-ia-<equipo>-<trabajo>`, y en cloud.vast.ai → Instances se ven y se pueden borrar a mano.

## Qué cuesta

vast.ai cobra por segundo la tarjeta y, además, el disco y la red. La factura sale alrededor de un 60 % por encima del
precio por hora de la tarjeta, y lo que se enseña (y el tope) ya lo lleva. Con una máquina de 0,30 a 0,60 $/h:

| Qué | Aproximado |
|---|---|
| la primera orden en una máquina nueva (instalar Chrome, Node, HyperFrames; o bajar Blender) | 1 a 3 min de más |
| los planos de un vídeo (15 clips de 4 s, juntos) | 0,05 a 0,15 $ |
| el montaje de un vídeo | 0,02 a 0,05 $ |
| un plano de Blender (EEVEE, 3 s) | 0,03 a 0,10 $ |
| los 10 minutos que espera guardada si no viene otra orden | hasta 0,10 $ (`limpiar` lo ahorra) |

Al final de cada orden: `[nube] 0,02 $ · hoy 0,31 $ · este vídeo 0,12 $ (tope 3,00 $)`. Antes de alquilar, si lo gastado
hoy más lo peor que podría costar esa orden (su tiempo máximo) pasa del tope, no se alquila. Son estimaciones: la factura
de verdad, `nube.py gasto --real` (vast.ai la cierra por días).

## Órdenes

    "$PY" "$KIT/nube.py" estado               saldo, máquinas encendidas, lo gastado hoy y el tope
    "$PY" "$KIT/nube.py" limpiar [--todas]    apaga las de este equipo que no trabajan (--todas: también esas)
    "$PY" "$KIT/nube.py" gasto [--dias 7] [--real]
    "$PY" "$KIT/nube.py" tope [<dólares>]
    "$PY" "$KIT/nube.py" ofertas              lo que se alquilaría ahora (no alquila)

Variables: `ANIM_NUBE_TOPE` (manda sobre el tope guardado), `ANIM_NUBE_REGION` (`europa`, `america` o `todas`; si no, se
deduce de la hora del ordenador), `ANIM_NUBE_SIN_LOCAL=1`, `ANIM_NUBE_GUARDAR_S` (lo que espera guardada, 600),
`ANIM_NUBE_SOLA_S` (sin latido tanto tiempo, se destruye ella sola; 1200), `ANIM_NUBE_CASA` (dónde guarda su estado).

## Blender: lo que tiene que viajar

Viaja la carpeta de la escena entera (menos vídeos, audio, `renders/` y fotogramas sueltos), la skill `anim-render-3d` y lo
de Poly Haven que la escena o el `.blend` nombran. Una textura en otra carpeta de tu disco no llega: en un `.blend`,
Archivo → Datos externos → Empaquetar recursos antes de mandarlo. En la máquina se baja la misma serie de Blender que la
tuya (4.2, 4.5...). Si EEVEE no arranca allí, se repite con Cycles en la tarjeta.

## Ficheros

`nube.py` (todo), y aquí sus recetas, que corren en la máquina: `entrada.sh` (latido, vigía y tiempo máximo), `vigia.sh`
(la destruye si se queda sola), `preparar.sh` (Chrome, Node y el driver gráfico), `lote.sh` (HyperFrames), `montaje.sh`
(corto.py) y `blender.sh`. El estado, en `~/.animaciones-ia/nube/`: `gasto.jsonl` (cada máquina y cada orden), las
guardadas, la llave y las 40 últimas órdenes con sus registros (`ordenes/`).
