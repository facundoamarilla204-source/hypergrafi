# Créditos y licencias

## Lo que va dentro

- **claude-animation-skills**, de Artem Novitckii, con licencia MIT (`LICENCIA-MIT-animation-skills.txt`). De ahí salen:
  - las plantillas y los builders de los estilos rápidos y de los de explicar: low poly, minecraft (el de bloques), vectorial,
    minimal (escalones y árbol), mapas, despiece y técnico (el de la gráfica);
  - el motor de impacto de `anim-render-3d` y su short de ejemplo;
  - `kit/anim.py` y la base del setup;
  - las recetas de sonido en las que se basa `kit/sonido.py`.

  Los textos están traducidos al español, se han cambiado algunas rutas para que funcionen en Windows y se ha quitado la
  voz local (Kokoro y el alineado), porque aquí la voz y sus tiempos los da Cartesia.
- **Motor cartoon** (`anim-cartoon/motor`), de la fábrica de shorts de Adrián Sáenz. Sus créditos y versiones están en
  `anim-cartoon/motor/CREDITOS.md` y `VERSIONES.md`. Lleva dentro three.js (MIT) y las fuentes Nunito y Noto Sans (SIL OFL
  1.1).
- **Kit** (`kit/voz.py`, `mezcla.py`, `referencia.py`, `transcribir.py`, `claves.py`): adaptado de la fábrica de shorts y de
  la fábrica de reels de Adrián Sáenz. `subtitulos.py`, `corto.py`, `sonido.py` y `estado.py` son nuevos.
- **Fuentes** (`kit/fonts`): Inter, Inter Tight, JetBrains Mono, Pixelify Sans, Poppins y Nunito, todas con licencia SIL Open
  Font License 1.1 (ficheros `OFL-*.txt`). `NunitoBlack.ttf` es la Nunito 900 convertida a TTF para quemar los subtítulos
  con ffmpeg.
- **Propio de este paquete**: las escenas de Blender (`anim-render-3d/blender/faro.py` y `volcan.py`), el puente para
  trabajar con Blender abierto (`servidor_vivo.py` y `vivo.py`), `polyhaven.py` y los ejemplos de cada estilo (las
  carpetas `ejemplos/`).

## Lo que el setup instala aparte (cada uno con su licencia)

- three.js (MIT) y Playwright (Apache 2.0), desde npm, en `kit/node_modules`.
- GSAP (licencia estándar sin coste de GreenSock), en `kit/vendor`.
- HyperFrames (de HeyGen), con `npx`.
- numpy, scipy y soundfile (BSD), y yt-dlp (Unlicense), en `kit/.venv`. faster-whisper (MIT), si se pide.

## Lo que se usa y no va dentro

- **Cartesia**: el servicio de voz. Cada persona usa su propia cuenta y su clave.
- **Blender** (GPL): lo instala cada persona.
- **Poly Haven** (polyhaven.com): `polyhaven.py` baja de su API pública cielos, texturas y modelos con licencia CC0.
- La idea de manejar Blender abierto desde Claude viene del MCP para Blender de Siddharth Ahuja (GPL v3,
  https://github.com/ahujasid/mcp-for-blender). El puente de esta skill está escrito desde cero y no lleva código suyo.

## Los estilos

Ningún estilo usa personajes, logos, modelos, texturas ni dibujos de ningún canal, juego o marca: todo se dibuja o se
modela en código, o es CC0. El estilo minecraft se llama así porque se parece a ese juego de construcción: sus bloques y
texturas son propios. Minecraft es una marca de Mojang y Microsoft, y este paquete no está afiliado a ellos ni a nadie.
