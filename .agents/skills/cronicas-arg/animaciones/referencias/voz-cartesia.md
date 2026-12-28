# La voz con Cartesia

`kit/voz.py` lee `P/guion.txt` y deja la voz y la marca de tiempo de cada palabra. Cartesia devuelve las marcas en la misma
llamada, así que no hace falta ningún modelo de alineado ni ninguna máquina alquilada.

```bash
"$PY" "$KIT/voz.py" P --idioma es-ES                  # la voz de la casa de ese acento
"$PY" "$KIT/voz.py" P --idioma es-ES --voz alvaro     # otra de la casa
"$PY" "$KIT/voz.py" voces --idioma es-MX              # las de la casa de un acento
"$PY" "$KIT/voz.py" catalogo es-ES                    # buscar otra en el catálogo de Cartesia
"$PY" "$KIT/voz.py" P --pps 3.8                       # solo volver a apretar: no llama a Cartesia ni gasta
```

| Acento | Voces de la casa (narrador, la primera es la de por defecto) |
|---|---|
| `es-ES` | diego, alvaro, octavio, manuel |
| `es-MX` | santiago, mateo, alonso, matias |
| `en` | daniel, ronald, kiefer, finn |

`--voz` también acepta el id de cualquier voz de Cartesia, incluida una clonada por la persona en su cuenta.

## Lo que deja

- `voz/voz-cartesia.wav` y `voz/palabras-cartesia.json`: lo que devolvió Cartesia, sin tocar.
- `voz/voz.wav`: la voz final, a 44,1 kHz y en mono. `voz/palabras.json`: `[{"i": 0, "texto": "Le", "ini": 0.04, "fin":
  0.12}, …]` (no es el esquema de la transcripción de una referencia, `{"words": [{text, start, end}]}`: lo cuenta
  `montaje.md`). `voz/voz.json`: qué voz, qué ritmo y cuánto dura.

## El ritmo y el tope

- Recorta las pausas largas por el centro hasta 0,18 s (`--pausa-max`) y aprieta con `atempo` de ffmpeg, que conserva el
  tono, hasta 3,7 palabras por segundo (`--pps`), con un máximo de x1,3. Nunca con el `speed` de Cartesia, que el modelo
  casi ignora.
- Dos formatos van más despacio (`formato-viral.md`): «Te pasa a ti» (8.6) con `--pps 3.4`, y «Lo construyes tú» (8.13)
  con `--pps 3.4 --pausa-max 0.35`, para que quede el compás de 0,3 s después de cada arreglo.
- **Nunca pasa de 59,5 s** (`--duracion-max`). Si se pasa por poco, acelera lo justo (hasta un 12 % más). Si ni así cabe,
  **sale con código 3 sin escribir la voz** y dice cuántas palabras sobran: se quitan del guion (una frase de la escalada,
  casi siempre) y se locuta otra vez.
- Si dice que apretó más de x1,2, la voz va a sonar atropellada: quita una frase o prueba otra voz.
- Si dura menos de 55 s, añade una frase (un golpe más en la escalada o un detalle en la situación).
- `voz.json` recuerda el ritmo y el tope: la siguiente vez, sin `--pps`, usa el mismo. `--pps 0` es el ritmo natural, sin
  apretar, y también se recuerda. En modo literal (`replicar.md`) la toma se saca así, `--pps 0 --duracion-max 0`, y después
  `alinear_voz.py` pone cada frase en su segundo del original.

## Antes y después

- **Antes**: `guion.txt` solo lleva lo que se dice, una frase por línea. Las cifras van en letra y los nombres raros
  escritos como suenan. Cada locución gasta crédito: **como mucho cuatro por vídeo**. Si el guion va a cambiar mucho, se
  cambia antes de locutar.
- **Después**: lee `palabras.json` entero. Una cifra partida, una palabra pegada o un nombre raro se corrigen en el guion y
  se locuta otra vez. Volver a apretar (`--pps`, `--pausa-max`) no gasta crédito y cambia los segundos, pero no los
  índices. Por eso todo se ata al índice `i` de la palabra.

## La propia voz

Si la persona quiere usar su propia grabación (leyendo `guion.txt`):

```bash
"$PY" "$KIT/voz.py" P --propia toma.m4a --idioma es-ES
```

Quita el silencio del principio y transcribe la toma para sacar la marca de cada palabra. Para eso usa faster-whisper en
local si está instalado (`setup --transcripcion`) y, si no, Groq u OpenAI si hay clave. Después aprieta el ritmo y aplica el
tope como con Cartesia, sin gastar crédito. Los subtítulos dicen lo que se oye. Lanzar otra vez `voz.py P` sigue usando la
toma; `--voz <nombre>` vuelve a Cartesia.

## Si falla

- `falta CARTESIA_API_KEY`: que la persona la guarde en su terminal (`"$PY" "$KIT/claves.py" guardar CARTESIA_API_KEY`).
  Nunca por el chat.
- `401` o `402`: la clave no vale o la cuenta no tiene crédito. Que lo mire la persona en su panel de Cartesia.
- `429`: demasiadas llamadas seguidas. Espera un minuto y repite una sola vez.
