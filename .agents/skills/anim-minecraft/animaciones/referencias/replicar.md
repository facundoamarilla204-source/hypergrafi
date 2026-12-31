# Replicar un vídeo de referencia

Replicar un vídeo es copiar **por qué funciona** y contar otra cosa con eso. Lo que se copia es el tipo de gancho, el ritmo,
la estructura, la escalada, la forma de explicar el mecanismo, el remate y el tipo de plano en cada momento. Nunca se copia
su texto, sus personajes, sus dibujos, su música ni su historia, aunque se cambie de estilo. Si la persona pide la misma
historia, se cuenta con otras palabras, otros detalles y otro gancho, comprobando los hechos por nuestra cuenta, y en la
descripción no se nombra el vídeo original.

## 1. Bajar y medir

```bash
"$PY" "$KIT/referencia.py" "<enlace>" P --idioma es        # --pista "nombres propios" ayuda a transcribir
```

`referencia.py` baja el vídeo con yt-dlp (Instagram, TikTok, YouTube Shorts y casi cualquier web de vídeo; un fichero local
también vale), detecta los cortes de plano y transcribe con la marca de cada palabra. Para transcribir prueba por orden
`TRANSCRIPCION_URL`, faster-whisper en local, Groq y OpenAI, y se queda con el primero que haya. Deja en `P/referencia/`:

| Fichero | Qué es |
|---|---|
| `video.mp4`, `info.json` | el vídeo y sus metadatos (cuenta, vistas, me gusta, fecha, texto del post) |
| `gancho.jpg` | los 3 primeros segundos, cada 0,5 s: **lo primero que se mira** |
| `hoja12.jpg` | 12 fotogramas repartidos, con su segundo: la que mejor se lee, y la del lado a lado del final |
| `cada2s.jpg` | un fotograma cada 2 s con el segundo impreso: el ritmo y los subtítulos de la referencia |
| `hoja.jpg` | un fotograma por plano detectado, en orden (con un plano continuo o fundidos, sale casi vacía) |
| `planos.json` | los cortes: `[{n, desde, hasta, dura}]` |
| `transcripcion.json` | lo que se dice, palabra a palabra: `{"words": [{text, start, end}]}` (no es el esquema de `voz/palabras.json`) |
| `espectro.png`, `sonido-medido.json` | el sonido: voz, música en las pausas, silencios, golpes, bandas y los `db` propuestos |
| `ficha.json` | las cifras: duración, planos, plano medio y el más largo, `plano_continuo`, `cambios_por_segundo`, `quieto_mas_largo_s`, palabras por segundo, la frase del gancho, `voz_db`, `cama_db`, `musica_bajo_voz_db`, `efectos_por_minuto`, `efectos_en_cortes`, métricas |

Con `plano_continuo` (menos de 5 planos) el «plano medio» engaña: el ritmo es `cambios_por_segundo` (0, quieto; 10, cambia
todo cada décima) y lo que se ve en `cada2s.jpg`.

Si la red pide sesión (Instagram, TikTok y Facebook la piden a menudo), lo dice: con permiso de la persona,
`--cookies-navegador chrome`; si no, que baje ella el vídeo y pase el fichero. Sin transcripción posible
(`--sin-transcripcion`), el análisis se hace mirando y leyendo los subtítulos de `cada2s.jpg`.

## 2. Mirar y escribir `referencia/analisis.md`

**Escrito mirando** `gancho.jpg`, `hoja12.jpg`, `cada2s.jpg` y la transcripción, no de memoria ni a partir de la
descripción del vídeo. Si un tramo no se entiende en las hojas, saca sus fotogramas:
`"$PY" "$KIT/anim.py" still P/referencia/video.mp4 <segundo> P/referencia/t<segundo>.jpg`, o una hoja cada 0,25 s:
`"$PY" "$KIT/anim.py" hoja-tiempos P/referencia/video.mp4 P/referencia/t.jpg --desde <s> --hasta <s>`.

La transcripción se cruza con los subtítulos que se leen en `cada2s.jpg`: se pierden frases, y una cifra partida corre los
tiempos de las palabras siguientes. Los nombres y cifras de la pantalla o del texto del post van en `--pista`, y se vuelve
a lanzar `referencia.py` (no baja otra vez el vídeo).

```markdown
# «<la frase del gancho>»: <el formato en pocas palabras>

## Datos
Duración <s> · planos <n> · plano medio <s> · cambios por segundo <n> · <palabras/s> · idioma · vistas <n> · subido el <fecha>

## El gancho (0-3 s)
| t | Qué se ve | Qué se dice | Texto en pantalla |
|---|---|---|---|
| 0,0 | | | |
| 0,5 | | | |
| 1,0 | | | |
| 1,5 | | | |
| 2,0 | | | |
| 2,5 | | | |

**Molde del gancho** (de `formato-viral.md` § 3.2 o § 8): <él hizo / si tú / un oficio hizo / hicieron / es ilegal, pero / mira / la mayoría y la excepción / la ley del lugar / el sitio imposible / te pasa a ti / lo que hay al otro lado / el que queda / yo soy la cosa / lo construyes tú / el detalle que la destapa / la intuición rota / sin lo que hace falta / el papel cambiado / la escalera / hasta dónde llegan para proteger X / otro>
**Por qué engancha**: <una o dos frases>

## La estructura
| Tramo | Desde-hasta | Qué hace | Frase que lo abre |
|---|---|---|---|
| Gancho | | | |
| Situación | | | |
| Burla | | | |
| Escalada | | | |
| Pregunta | | | |
| Mecanismo | | | |
| Remate | | | |
(los tramos que no tenga se dicen; si tiene otra estructura, la suya)

## Plano a plano
| n | Desde-hasta | Qué se ve | Qué se dice | Cámara y transición | Sonido |
|---|---|---|---|---|---|
(con un plano continuo, «Momentos»: | t | Qué cambia | Qué se dice | Cámara | Sonido |, cada 2 s o en cada cambio)

## Recursos
- Ritmo: medido en `cada2s.jpg` (y `cambios_por_segundo`), no en los cortes
- Subtítulos: tamaño, color, posición, cuántas palabras a la vez, cómo entran
- Carteles: qué textos fijos o rótulos lleva, dónde y cuánto duran
- Cámara: empujes, ráfagas, barridos, temblores
- Transiciones: corte, seguir un objeto, barrido, fundido, destello
- Color y luz: cuántas veces cambia y cuándo
- Música y efectos, de `sonido-medido.json`: la música a <n> dB bajo la voz (o sin música), silencios, <n> efectos por
  minuto, <n de m> en los cortes, golpes graves o agudos (bandas), y los `db` propuestos

## Qué se replica
- **El mecanismo que se copia**: <gancho de tal molde, escalada de N golpes, la pregunta en el segundo X, el remate que...>
- **La historia nueva**: <de qué va la nuestra y por qué tiene los cuatro requisitos>
- **El estilo**: <el pedido, o el más parecido y por qué>
- **Lo que no se copia**: <frases, personajes, dibujos, música que son suyos; y sus rótulos de aviso («Ilustración»,
  «Recreación», «no a escala»…), aunque los lleve>
```

## 3. De la referencia al guion propio

1. **Una historia nueva** con el mismo esqueleto. Si la referencia cuenta un truco de ingeniería en una guerra, la nuestra
   puede ser otro truco de ingeniería en otro sitio. Busca y comprueba como siempre (`investigacion.md`, dos fuentes).
2. **Mismo molde de gancho**, con palabras nuestras. Los tres ganchos de `guion.md` salen de ese molde y de otros dos.
3. **El mismo ritmo**: el número de golpes de la escalada, dónde cae la pregunta y cuánto dura el mecanismo. Si la
   referencia dura menos de 55 s o más de 59,5, se ajusta al formato y se apunta en `guion.md`.
4. **El mismo tipo de plano en cada tramo**: si en el gancho se ve el acto en primer plano y luego un plano general, en el
   nuestro también, en nuestro estilo.
5. A partir de aquí, la cadena normal desde el paso 3 (la voz) de `$BASE/GUIA.md`.

Lo que no encaja a la primera:
- **El gancho de la referencia es una pregunta** (que el § 3.2 de `formato-viral.md` prohíbe): conviértelo con el 8.10, «el
  título pregunta, la voz afirma».
- **La pregunta cae pronto** (a los 5 s, o antes del 40 %): va donde la ponga la referencia, y el mecanismo largo detrás.
- **Le falta un tramo del § 3.3** (la burla, el que se ríe): busca su equivalente en la historia, como la prueba de alguien
  que se opone.
- **Es larga o lenta**: para acortar se quitan peldaños enteros, no frases sueltas. Un reel lento da los mismos peldaños,
  más cortos.
- **Las palabras se cuentan por tramo mientras se escribe**, no al final: 200-215 en total. Una escalera de épocas en 57 s
  admite 5 peldaños más el giro, con frases de unas 20 palabras y las fechas en los carteles (8.18).

## 4. Qué estilo le iría mejor

Cada estilo es su propia skill y el short se hace en el de la skill que se usa. Esta tabla sirve para decirle a la
persona, en una línea, si la referencia se contaría mejor en otro.

| La referencia es... | Estilo | Las historias que mejor cuenta |
|---|---|---|
| personajes de dibujo, planos o 2D, con caras expresivas | `anim-cartoon` | gente que hace algo: un oficio, una burla, una reacción |
| 3D realista, de cine, o 3D de estudio con cámara lenta e impactos | `anim-render-3d` | metal, cielo, pista, chispas y motores; no personas en primer plano |
| 3D retro de baja resolución | `anim-lowpoly` | máquinas, vehículos, lugares y viajes, con humor |
| mundo de bloques | `anim-minecraft` | algo que se construye o se derrumba bloque a bloque; un lugar que cambia con el tiempo |
| ilustración vectorial plana de ciencia o espacio | `anim-vectorial` | escalas de la naturaleza o el espacio, de lo pequeño a lo enorme |
| línea blanca sobre negro, ideas abstractas | `anim-minimal` | una idea, una ley física, un experimento mental |
| sobre todo mapas | `anim-mapas` | rutas, fronteras, distancias, dónde pasó algo |
| sobre todo despieces | `anim-despiece` | cómo funciona un objeto por dentro, pieza a pieza |
| sobre todo gráficas o datos | `anim-tecnico` | cifras que crecen o encogen; si es una escalera de antes y ahora, la cifra va fija arriba (el contador del 8.10) y encoge en cada peldaño |

Si se parece a dos, elige el que mejor cuenta **nuestra** historia, no la suya.
