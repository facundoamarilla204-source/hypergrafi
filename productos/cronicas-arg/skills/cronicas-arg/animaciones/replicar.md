# Replicar un vídeo · `/anim-<estilo> <enlace> [notas]`

Hace un short propio que funciona por lo mismo que el vídeo de referencia. **Se copia el mecanismo, no el contenido**: el
tipo de gancho, el ritmo, la estructura, la escalada, la forma de explicar y el remate. Nunca su texto, sus personajes, sus
dibujos, su música ni su historia contada igual.

## Lo que llega

- **El enlace** (Instagram, TikTok, YouTube Shorts, o casi cualquier web de vídeo) o la ruta de un fichero.
- **El estilo** es el de la skill que te ha traído aquí. Si la referencia se contaría mejor en otro (la tabla de
  `referencias/replicar.md` § 4), dilo en una línea y nombra su skill, pero hazlo en el tuyo salvo que la persona cambie.
- **Notas**, si vienen: el tema nuevo («igual pero sobre la bolsa»), el idioma, la duración. Sin tema, la historia nueva
  sale del mismo terreno que la de la referencia.
- **El modo**. **Adaptar** (de serie): el mecanismo de la referencia con otra historia, los pasos de abajo. **Literal**:
  mismo guion, mismos planos y mismos tiempos que el original, en el estilo de la skill, cuando la persona trae su guion
  (su traducción del original, con permiso del autor) y lo pide así. Es la sección «Modo literal», al final. Si no está
  claro, pregunta una vez.

## Qué referencia sirve

- Se copia el mecanismo, no el estilo: dos reels del mismo formato no dan dos estilos distintos.
- Los reels de imagen real o de un solo plano son malas referencias: no hay planos ni ritmo que copiar. Si es lo que trae
  la persona, díselo en una línea y sigue.
- Mejor una historia que el estilo de la skill cuente mejor que ningún otro: metal, cielo, chispas y motores lucen en 3D;
  personas en primer plano, en cartoon (`referencias/replicar.md` § 4).

## Antes de empezar

Las variables (`ANIM`, `SKILL_DIR`, `BASE`, `KIT`, `PY`) son las del bloque «Preparar» de tu skill de estilo: lánzalo antes
si no lo has hecho. **Lee enteros** `$BASE/GUIA.md`, `$BASE/referencias/replicar.md` y
`$BASE/referencias/formato-viral.md` antes de seguir.

## Pasos

1. **El proyecto**: `P=shorts/<nombre-corto>` (sin tildes ni espacios), y `ESTADO.md` dentro.
2. **Bajar y medir**: `"$PY" "$KIT/referencia.py" "<enlace>" "$P" --idioma <idioma del vídeo>`. Si pide sesión y la persona
   lo permite, `--cookies-navegador chrome`. Si no, pídele el fichero.
3. **Mirar**: abre `referencia/gancho.jpg`, `referencia/hoja12.jpg` y `referencia/cada2s.jpg` (con pocos cortes o
   fundidos, `hoja.jpg` sale casi vacía y el ritmo se mide aquí), lee `ficha.json` y la transcripción, y escribe
   `referencia/analisis.md` con la plantilla de `referencias/replicar.md`. Escríbelo mirando, no de memoria.
   - Cruza la transcripción con los subtítulos que se leen en `cada2s.jpg`: se pierden frases y las cifras partidas corren
     los tiempos. Si falla en nombres o cifras, vuelve a lanzar `referencia.py` con `--pista "<los nombres y cifras de la
     pantalla o del texto del post>"` (no vuelve a bajar el vídeo).
   - El sonido, de `referencia/sonido-medido.json` y `espectro.png`, no de oído.
4. **El estilo**: el de tu skill (si la referencia pediría otro, ya lo has dicho al empezar).
5. **La historia nueva** (`investigacion.md`): la del tema de las notas, o una del mismo terreno que cumpla los cuatro
   requisitos del formato. Comprobada en dos fuentes.
6. **El guion** (`guion.md`, `guion.txt`): el gancho con el **mismo molde** que el de la referencia (y otros dos de moldes
   distintos para comparar), los mismos golpes de escalada y la pregunta y el mecanismo en el mismo sitio. De 200 a 215
   palabras, para 55 a 59,5 s, contadas por tramo mientras escribes. En `guion.md`, una tabla que ponga cada tramo de la
   referencia al lado del nuestro. Lo que no encaja a la primera, en `referencias/replicar.md` § 3.
7. **Enséñalo** a la persona en pocas líneas, antes de gastar voz: qué hace funcionar a la referencia, la historia nueva, el
   gancho y el guion. Sigue cuando diga que sí.
8. **El estilo hace el resto**: vuelve a tu skill de estilo (su `SKILL.md`) y síguela desde la voz (paso 3 de la cadena de
   `$BASE/GUIA.md`). El plan de planos copia el **tipo** de plano de cada tramo de la referencia (primer plano del acto en
   el gancho, plano general para la escala, etc.), dibujado en el estilo elegido.
9. **Al entregar**: antes, `renders/lado-a-lado.jpg` (`"$PY" "$KIT/anim.py" lado-a-lado P/renders/<nombre>.mp4
   P/referencia/hoja12.jpg`) con las cinco preguntas de «Contra la referencia» (`formato-viral.md` § 7), contestadas en
   `renders/revision.md`: un solo «no» manda de vuelta a la imagen. Después, la ruta del máster, su duración, el gancho, en
   qué se parece a la referencia y en qué no, y una descripción para publicar que no nombre la referencia ni su cuenta.

## Reglas

- Nada de la referencia sale en el vídeo: ni frases traducidas, ni sus personajes, ni sus fotogramas, ni su audio. Su
  vídeo, su audio y su transcripción se quedan en `P/referencia/`, solo para estudiarlos, y no se publican.
- Si la persona pide «la misma historia», se cuenta con nuestras palabras, nuestro gancho y nuestros detalles, y con los
  hechos comprobados por nuestra cuenta.
- Sesiones y cookies del navegador, solo con permiso de la persona. Ninguna clave se lee ni se enseña.

## Modo literal

Mismo guion, mismos planos y mismos tiempos que el original; el aspecto, el de la skill. Manda sobre el resto de la guía
en lo que choque.

**Qué es literal**
- **La duración** del original, al fotograma, a 30 fps.
- **Un plano nuestro por cada plano suyo**, con el corte en su fotograma (±1), fundido donde funde, y el mismo encuadre,
  sujeto, acción, movimiento de cámara, elementos en pantalla (rótulos, contadores, flechas, mapas) y cambios de luz.
  Los rótulos, en castellano.
- **El guion de la persona, tal cual**, frase a frase, cada una en el segundo en que empieza en el original. Solo lo
  imprescindible, apuntado en `literal/cambios-guion.md` (frase, guion, voz y porqué): cifras en letra; medidas en metros,
  kilómetros y grados Celsius; una palabra que suena mal, cambiada solo en la voz; y si una frase no cabe ni apretada, un
  «Así que» de menos o un sinónimo más corto. Nunca un dato, un nombre ni el sentido. Si al guion le falta algo que dice
  el original, se pregunta; no se rellena.
- **El sonido**: música donde la hay (con sus cambios en los mismos segundos), un efecto donde el original lo tiene,
  silencio donde calla. Todo de `sonido.py` o de la persona, nunca el suyo. Si habla otra voz (un personaje, una
  entrevista), va con otra voz de Cartesia, en su propia subcarpeta (`P/voz-<quien>/`) y en sus tiempos, y entra en
  `sonido.json` como un efecto en `t: 0`.
- **El formato es el de la skill**: 1080x1920, subtítulos de una palabra en la franja (lo que el original tenía ahí sube o
  baja lo justo), zona segura y −14 LUFS. No cuentan el tope de 59,5 s, las 3,7 palabras por segundo ni «nada quieto más de
  3 s» si el original aguanta un plano (con su mismo movimiento lento).

**Lo que nunca se copia**: su cuenta, su logo y su marca de agua; su música y sus efectos; sus fotos y vídeos de archivo
(se recrean en el estilo; una persona real sale como figura genérica, sin su cara); las marcas y libreas (genéricas, sin
letras); sus subtítulos quemados, ni su formato (van los nuestros); y sus rótulos de aviso y notas sobre cómo está hecha la
imagen («Ilustración», «Recreación», «no a escala», «a cámara lenta», «en la realidad no se ve»), aunque los lleve. Los
rótulos de contenido (nombres, cifras, fechas, estados) sí se replican. `"$PY" "$KIT/repaso.py" --avisos P` busca los de
aviso en `planos/` antes del primer render: quitarlos después es repintar.

**La llamada final se quita** (seguir la cuenta, «comenta X», productos, cursos). La pregunta al público sobre el tema se
queda. El vídeo acaba en un fotograma entero de 0,8 a 1 s después de la última palabra que queda, con el plano en marcha y
sin fundido; la música se apaga ahí, y se van con ella su subtítulo, sus tarjetas y su remate de sonido. Es la única
excepción a la duración del original. Si la llamada ocupa una parte grande del vídeo, no vale como referencia.

**Pasos**
1. **El proyecto y la referencia**, como en los pasos 1-2. El guion de la persona, en `P/literal/guion-usuario.txt`.
2. **Medir el original antes de escribir nada.**
   - `P/literal/planos.json` (`[{"n", "desde", "hasta"}]`) con los cortes de verdad, en la rejilla de 30 fps
     (`round(30·t)/30`). El detector se salta cortes dentro de fundidos y movimientos, y a veces se inventa alguno:
     compruébalo con `anim.py still` en cada corte.
   - `P/literal/plano-a-plano.md`: por plano, sus tiempos, lo que se ve (sujeto, encuadre, cámara, texto en pantalla), lo
     que se dice, lo que suena y cómo lo harás en el estilo.
   - Lo que pasa dentro de cada plano (cuándo entra un rótulo, cuándo empieza un zoom, cada valor de un contador), medido en
     una hoja cada 0,25 s, con los fotogramas sacados por número:
     `"$PY" "$KIT/anim.py" hoja-tiempos P/referencia/video.mp4 P/literal/plano-03.jpg --desde 6.2 --hasta 9.1`. Va a
     `P/literal/sucesos.json` (`{"nombre": t}`), que lee `planos.py`. Lo que crece (una bola de fuego), fotograma a fotograma.
   - El sonido: `"$PY" "$KIT/medir_sonido.py" P` (de serie lo deja `referencia.py`): la música bajo la voz, los silencios,
     los golpes y en qué banda suenan, y los `db` propuestos.
3. **El guion, frase a frase.**
   - `"$PY" "$KIT/alinear_voz.py" --plantilla P` deja `P/literal/frases.json`: cada frase del original con su `t` y su hueco.
   - `--afinar P`: la transcripción pega la respiración a la primera palabra y adelanta 0,2-0,8 s el arranque de muchas
     frases. Mide cuándo se oye cada una, dibuja en `literal/arranques/` el espectrograma de las dudosas y, con `--aplicar`,
     corrige las `t`.
   - Reparte el guion de la persona en el `texto` de cada frase, partido donde partía el original. Lo que se dice de una
     manera y se escribe de otra («efe pe uve» → «FPV») va en `"escribe"`.
   - `--comprobar P` estima por sílabas si cabe cada frase y escribe `guion.txt`.
4. **Enséñalo** antes de gastar voz: los planos (una línea por plano), los `texto` con su `t`, lo que no cabe y tus dudas.
5. **La voz**: `"$PY" "$KIT/voz.py" P --idioma es-ES --pps 0 --duracion-max 0` (ritmo natural y sin tope) y después
   `"$PY" "$KIT/alinear_voz.py" P`, que pone cada frase en su `t`. Si una no cabe, por este orden: `--estirar-max 1.2`,
   `--forzar` (hasta x1,3, para una o dos frases cortas) y, solo si no hay otra, el retoque mínimo. `--frenar 0.9` frena la
   que va más deprisa que el original. Como mucho cuatro locuciones, sumando todas las voces. Sin la llamada final,
   `--cola P` calla lo que se cuele de la frase quitada.
6. **Los planos**: `planos/plan.json` con `"literal": true`, `"fotogramas"` (la duración, o la del corte final) y cada
   plano en su corte (`"fotograma"`, `"t"` o un suceso), con su `entrada`, `fundido` y `alinear` medidos en el original.
   Los sucesos de dentro del plano van en `ev`, por su nombre. En escenas continuas, `"reloj": "mundo"`. Fotos de cada
   plano junto al fotograma del original en el mismo segundo: `build.py <spec> --pct 10,50,90 --pareja
   P/referencia/video.mp4`, y mira los rótulos a tamaño real.
7. **El sonido**: `sonido.json` (lo escribe `planos.py` con lo de `plan.json`): la música donde la tiene el original, con
   `huecos` y `cambios`; `silencios` donde calla; `tono_sala` si la voz deja silencios digitales que el original no tiene;
   un efecto en cada golpe suyo. `mezcla.py --largo`.
8. **La revisión**: `"$PY" "$KIT/anim.py" revisar-literal P/renders/<nombre>.mp4 P/referencia/video.mp4 [--fin 52.3]`
   (`--fin`, si se quitó la llamada final). Mide formato y fotogramas, volumen, el silencio del principio, los quietos que el
   original no tiene, cada corte en fotogramas (con una tira de 10 fotogramas, original arriba y réplica abajo, por cada
   corte que falla), el arranque de cada frase y una hoja pareada por plano, en `renders/revision-literal/`. Después, el
   paso 9 de arriba.
