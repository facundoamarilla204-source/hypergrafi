# Montaje, sonido y máster

## `montaje.json` (estilos de planos sueltos: los rápidos, mapas, despiece, técnico y Blender)

```json
{"planos": [
   {"clip": "planos/01-gancho.mp4", "palabra": 0},
   {"clip": "planos/02-estacion.mp4", "palabra": 9, "desde_clip": 1.2},
   {"clip": "planos/03-mapa.mp4", "palabra": 21, "empuje": 0.06},
   {"clip": "planos/04-tren.mp4", "palabra": 30, "velocidad": 1.5},
   {"imagen": "planos/05-faro.png", "palabra": 41, "empuje": 0.08}
 ],
 "subtitulos": {"y": 0.70, "tam": 96, "mayusculas": false}}
```

- Cada plano empieza en una palabra (`palabra`, su índice en `voz/palabras.json`), en un segundo (`t`) o en un fotograma
  (`fotograma`, el montaje por cortes del modo literal). Dura hasta que empieza el siguiente, y el último hasta el final de
  la voz más 0,35 s (o hasta `"fotogramas"`, arriba, si se da la duración del vídeo). El primero empieza siempre en 0.
- **Cada plano empieza en el fotograma de su palabra**, contado desde el principio del vídeo (F = round(30·inicio)), y dura
  justo los fotogramas que hay hasta el corte siguiente: los redondeos no se suman y cada corte cae a menos de medio
  fotograma de su palabra. `renders/corto.log` dice en qué fotograma cayó cada corte y cuánto se aparta de su palabra. Una
  escena continua repartida en varios clips toma su reloj de esos mismos fotogramas (el `inicio` y el `g0` de
  `planos.py`). `"cortes": "suma"`, arriba, vuelve a la cuenta de antes, solo para proyectos viejos que la usaban.
- `desde_clip` salta el principio del clip: los de los estilos rápidos tienen su momento bueno a mitad, como el perro al
  pasar el tren o la casa ya terminada.
- `velocidad` acelera (1,5) o frena (0,6) el clip. `empuje` hace un acercamiento lento (0,04 a 0,10): nada se queda quieto.
- Si un clip es más corto que su plano, se congela su último fotograma, se nota y el montaje lo avisa. **Cada clip dura su
  plano más 0,2-0,3 s**: `"duracion"` en su spec (manda sobre la base del build.py y sobre `hold`) o `hold` = eso − la
  base, que puede ser negativo. `planos.py` lo pone solo.
- `imagen` admite un PNG o JPG fijo (un fotograma de Blender, una foto), siempre con `empuje`.
- `entrada` dice cómo entra el plano: `corte` (lo normal), `fundido`, `barrido` (fundido con desenfoque horizontal) o
  `cortinilla` (de izquierda a derecha). `fundido` son sus fotogramas (8 si no se dice) y `alinear`, si se centra en el
  corte (`centro`), arranca en él (`empieza`) o acaba en él (`acaba`): en literal se mide en el original. El fotograma 0
  del clip cae donde empieza su fundido.
- `"quieto": true` en un plano que tiene que estar quieto (el original aguanta) y `"contador": true` en uno con un número
  que cuenta: el repaso del máster no avisa del primero y saca fotos seguidas del segundo.
- `subtitulos`: `y` es la altura de la palabra en tanto por uno del alto (0,70), `tam` su tamaño (96) y `mayusculas`. **La
  franja que se deja libre va con ellos**: del 62 al 78 % del alto (y 1190-1498) de serie; si cambian,
  `"$PY" "$KIT/subtitulos.py" franja P` dice dónde queda, y las hojas, el ensayo, el encuadre y el repaso la leen de aquí.
  `false` si los planos ya llevan el texto. Si no, `corto.py` hace `subtitulos.ass` y lo quema.
- `rotulo` pone una píldora de cifra en el plano: lo cuenta «Rótulos de cifra», más abajo.

### De una tabla: `planos.py`

Lo normal es no escribir `montaje.json` a mano. `planos/plan.json` dice, plano a plano, en qué palabra empieza, sus eventos
(atados a palabras, con desfase opcional) y sus efectos, y `planos.py` escribe los specs (`planos/NN-nombre.json`, con
`duracion`, `plano`, `inicio` y `ev`), `montaje.json`, `sonido.json` y `planos.md`, y comprueba duraciones, huecos, eventos
fuera de su plano, cortes sin efecto y cuántos efectos hay. Si la voz cambia, se vuelve a lanzar:

```json
{"plantilla": "corto.html", "comun": {"lines": [""]},
 "musica": {"archivo": "audio/musica.wav", "entrada": 0.1, "salida": 0.8},
 "planos": [
   {"nombre": "gancho", "palabra": 0, "ev": {"llaves": 1, "gira": [3, -0.1]}, "efectos": [["golpe", 5]],
    "rotulo": {"texto": "12.500 m", "valor": "41.000 ft", "desde": 0, "hasta": 2.0}},
   {"nombre": "caja", "palabra": 14, "entrada": "fundido", "empuje": 0.05,
    "efectos": [["whoosh", [14, -0.15]], {"efecto": "golpe", "en": 18, "ev": "abre"}]}
 ]}
```

```bash
"$PY" "$KIT/planos.py" P          # specs, montaje.json, sonido.json y planos.md; ✗ en lo que no cuadre
```

Un efecto con `"ev"` pone ese evento donde arranca su golpe (lo cuenta `sonido.json`, abajo). `"reloj": "mundo"` da los
eventos en segundos del vídeo y a cada spec su `g0`, para escenas continuas. Todos los campos, en
`"$PY" "$KIT/planos.py" --help`.

```bash
"$PY" "$KIT/corto.py" P --previa      # rápido y a media resolución, para revisar el ritmo
"$PY" "$KIT/corto.py" P               # renders/render.mp4 y, si hay voz, el máster con mezcla.py
```

## `sonido.json`

```json
{"musica": {"archivo": "audio/musica.wav", "desde": 0, "db": 0, "entrada": 0.2, "salida": 0.6},
 "efectos": [
   {"archivo": "audio/efectos/whoosh.wav", "palabra": 9, "antes": 0.15},
   {"archivo": "audio/efectos/golpe.wav", "palabra": 37, "db": 2},
   {"archivo": "audio/efectos/subida.wav", "palabra": 52, "pico": true},
   {"archivo": "audio/efectos/ding.wav", "t": 21.4, "db": -4, "recorta": 1.0}
 ],
 "huecos": [{"desde": 87, "hasta": 89}],
 "cambios": [{"palabra": 197, "musica": "audio/musica-nostalgia.wav", "db": 0}]}
```

- La música va unos 11 dB por debajo de la voz y se agacha un poco más cuando la voz habla. `db` retoca sobre el nivel de la
  casa; `entrada` y `salida` son los fundidos (`0`, sin fundido).
- Los efectos se igualan por lo fuerte que suenan, no por su pico, y ninguno pasa de −1 dBFS. `palabra` los pone en el
  arranque de esa palabra y `antes` los adelanta (un whoosh, unos 0,15 s antes del corte). `recorta` corta un efecto largo.
- **Casi ningún efecto tiene el golpe al principio**: la `subida` llega a lo más fuerte al final (2,57 s), el whoosh a
  0,2 s, el brillo a 0,15 s. `"pico": true` pone en la palabra su momento más fuerte, no su principio (`sonido.py efectos`
  deja el de cada uno en `audio/efectos/picos.json`).
- **Un evento con golpe propio va donde arranca el golpe, no donde empieza la palabra** (con `"pico": true`, en el pico):
  así imagen y sonido caen en el mismo fotograma. `planos.py` lo hace solo con el `"ev"` de cada efecto. Los whoosh y las
  subidas no mueven nada: anuncian.
- `huecos` calla la música entre dos palabras (`desde` y `hasta`, índices; o `t0` y `t1` en segundos): se va antes de la
  primera y vuelve de golpe en la segunda. `cambios` pone otra música desde una palabra. `silencios` (`t0`, `t1`) calla
  todo, voz incluida, como un silencio del original, y `"tono_sala": -52` tapa con un ruido de sala inaudible los silencios
  digitales que deja la voz donde el original no los tiene.
- **Un efecto en cada corte y en cada golpe: en la práctica, de 25 a 50**, cada uno en algo que se ve. `mezcla.py` avisa de
  los cortes que no llevan ninguno a ±0,45 s. Los que hace `sonido.py efectos`, cómo suenan y cuándo usarlos:

| Efecto | Cómo suena | Cuándo |
|---|---|---|
| `whoosh`, `whoosh-bajada` | aire que pasa (sube o baja); lo más fuerte a 0,2 s | barridos, cambios de plano, algo que vuela |
| `golpe`, `impacto` | un golpe grave seco; `impacto`, más ancho y con cola | algo cae o choca; `impacto` es para el remate o el gran golpe |
| `pop` | un tapón | algo aparece (una etiqueta, un personaje, un bloque) |
| `ding`, `brillo`, `acierto` | una campanilla aguda; un destello que sube; dos notas que suben | una cifra, una idea, algo que sale bien |
| `campana` | una campana larga | un momento solemne, un reloj, una iglesia |
| `tic` | un clic de reloj | un reloj, un contador, pasos pequeños |
| `boing` | un muelle | algo cómico, un rebote, una caída tonta |
| `subida` | un crescendo de 2,6 s, con lo fuerte al final (`"pico": true`) | tensión antes de la pregunta o del mecanismo |
| `latido` | dos golpes graves de corazón | miedo, suspense |
| `garabato` | un rasgueo de lápiz (no un graznido) | algo que se dibuja o se escribe |
| `cajon` | un ka-ching de caja registradora | algo que se abre o se descubre, dinero |
| `error` | un zumbido grave de «no» | algo que sale mal, un «no» |
| `rugido` | un rugido grave y rasposo | una bestia, un motor, una tormenta que llega |
| `siseo` | un siseo de vapor o de serpiente | vapor, gas, una serpiente, aire que escapa |
| `lluvia` | 4 s de lluvia | lluvia, un temporal (debajo, con `db` bajo) |
| `retumbo` | un trueno lejano o un derrumbe | un trueno, una explosión lejana, algo enorme que cae |
| `fuego` | 3 s de fuego que crepita | fuego, una hoguera, un incendio |

- La música de `sonido.py musica` se elige por ánimo (`curioso`, `misterio`, `epico` y `nostalgia`) y por `--dur` (la del
  vídeo más 1 s). `--semilla` cambia poco la pieza (en `misterio`, casi nada). Lleva debajo un colchón con los mismos
  acordes que tapa los huecos de final de compás en las pausas de la voz (`--sin-colchon`, la de antes). `--bucle` la hace
  de compases enteros, para repetirla sin que se note.
- Al replicar, `"$PY" "$KIT/medir_sonido.py" P` mide la referencia: cuánto va la música bajo la voz (en las pausas), sus
  silencios, sus golpes por minuto y en los cortes, y las bandas (0-100 Hz para los golpes graves), y propone el `db` de la
  música y de los efectos. Es para empezar: se escucha.

```bash
"$PY" "$KIT/mezcla.py" P --solo-audio     # audio/mezcla.wav y sus avisos, sin tocar el vídeo
"$PY" "$KIT/mezcla.py" P                  # el máster: renders/<nombre>.mp4
```

`mezcla.py` deja `renders/mezcla.json` con lo medido. El máster dura justo los fotogramas del render (sin `-shortest`, que
se comía de 1 a 4), lleva un limitador con techo de −2,5 dB y se mide ya codificado: si el AAC lo sube por encima de
−1 dBTP, vuelve a codificar solo el audio con el margen que falte. Si avisa de algo (un efecto fuera del vídeo, un corte sin
efecto, un render que no dura lo mismo que la mezcla o un vídeo de más de 59,5 s), se arregla antes de dar el vídeo por
bueno. `--largo` quita el aviso de 59,5 s (modo literal). Al acabar lanza el repaso del máster (abajo).

Las palabras de la voz (`voz/palabras.json`) son `[{i, texto, ini, fin}]`. La transcripción de una referencia
(`referencia/transcripcion.json`) es otra cosa: `{"words": [{text, start, end}]}`. Un script que lea las dos necesita los
dos lectores (`medir_sonido.palabras_de` los tiene).

## Rótulos de cifra

Una píldora (cápsula oscura, un punto y uno o dos valores, el segundo en amarillo: «12.500 m | 41.000 ft») se quema en el
clip de su plano. Va arriba, del 13 al 18 % del alto, nunca debajo del subtítulo; la del gancho, desde el fotograma 0:

```bash
"$PY" "$KIT/rotulos.py" P --muestra   # solo las imágenes, en planos/rotulos/, para mirarlas
"$PY" "$KIT/rotulos.py" P             # las quema (NN-nombre-r.mp4) y apunta montaje.json a esos clips
```

En el plano de `montaje.json` (o de `plan.json`): `"rotulo": {"texto": "12.500 m", "valor": "41.000 ft", "desde": 0,
"hasta": 2.06}`, con `desde` y `hasta` en segundos desde el fotograma 0 del clip, y `y` (0,13) si hace falta moverla.
Avisa si sale de la zona segura o pisa la franja. Quemar es codificar: va por el guardián, como un render. Después de
`planos.py`, que reescribe `montaje.json`, se lanza otra vez (no vuelve a quemar lo que no cambió).

## Subtítulos fuera de `corto.py`

Los motores llevan sus propios subtítulos. `subtitulos.py` les pasa las palabras de la voz en su formato:

```bash
"$PY" "$KIT/subtitulos.py" cartoon P P/escena          # palabras.json en la escena del motor cartoon
"$PY" "$KIT/subtitulos.py" impacto P P/motor           # CAPTIONS y DURATION en src/shots.js, audio/vo.wav
"$PY" "$KIT/subtitulos.py" ass P                       # subtitulos.ass para quemarlo tú con ffmpeg
```

## La revisión final

`mezcla.py` lanza solo el repaso técnico del máster (`kit/repaso.py`, también a mano). Mide y saca hojas, no cambia nada:

```bash
"$PY" "$KIT/repaso.py" P/renders/<nombre>.mp4             # renders/repaso.txt: una línea por punto, «bien» o «AVISO»
"$PY" "$KIT/anim.py" lado-a-lado P/renders/<nombre>.mp4 P/referencia/hoja12.jpg   # renders/lado-a-lado.jpg
"$PY" "$KIT/anim.py" sheet P/renders/<nombre>.mp4 P/renders/hoja.jpg 12   # 12 fotogramas, zona segura en rojo y franja en amarillo
```

| Punto | Bien si |
|---|---|
| Formato | 1080x1920 a 30 fps, de 55 a 59,5 s |
| Fotogramas | los mismos que `renders/render.mp4` |
| Volumen | −14 ±0,5 LUFS y pico real ≤ −1 dBTP, en el máster ya codificado |
| Arranque | la voz suena desde el primer fotograma |
| Congelados | nada quieto más de 1,5 s que el plan no pida (`"quieto": true`), tampoco solo la mitad de arriba |
| Parpadeos | ningún fotograma suelto que vuelve a como estaba dos atrás, ni uno distinto de sus dos vecinos iguales |
| Rótulos de aviso | ni «Ilustración», «Recreación», «Diagrama», «no a escala»… en las plantillas y specs de `planos/` |
| Cortes sin efecto | ninguno (de `renders/mezcla.json`) |

Deja también `renders/tira.jpg` (11 fotogramas repartidos), `renders/seguidos.jpg` (8 fotogramas seguidos de cada plano:
lo que se mueve mal de uno al siguiente, que una foto suelta no enseña) y, con `"contador": true`, `renders/contadores.jpg`
(6 seguidos de cada contador, para ver que recorre la escala sin saltos). `repaso.py <máster> --minimo` deja el valor más
oscuro de cada píxel en todo el vídeo: un rótulo fijo que sigue ahí se ve entero.

Mira la hoja entera con la lista del final de `formato-viral.md` y `lado-a-lado.jpg` con las cinco preguntas de su bloque
«Contra la referencia». Escucha el principio y el final, o mira al menos `renders/mezcla.json`: la voz tiene que estar en
la palabra 0 desde el primer fotograma, y el vídeo acaba en la última palabra.
