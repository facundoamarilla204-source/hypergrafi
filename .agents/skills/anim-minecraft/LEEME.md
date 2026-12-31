# Animaciones con IA · skills de estilo para Claude Code

Cada skill hace **shorts animados verticales de 55 a 59 s, listos para publicar**, en su estilo. Las 9 saben lo mismo: el
guion con formato viral (gancho, burla, escalada, mecanismo y remate), los ritmos y las duraciones, la voz de **Cartesia**,
los subtítulos de una palabra, la música, los efectos y el máster a −14 LUFS. Y todas **replican** cualquier reel, TikTok o
short: lo bajan con **yt-dlp**, analizan por qué funciona y hacen uno propio con el mismo mecanismo, en su estilo.

Todo se renderiza **en tu ordenador**, sin máquinas alquiladas. Lo único que sale a internet es la llamada a Cartesia para
la voz.

## Instalar

En la app de escritorio de Claude: **Plugins → Añadir → Subir plugin**, y arrastra el `.zip` del estilo (por ejemplo,
`anim-cartoon.zip`) tal cual, sin descomprimirlo. Aparece en **Tus plugins** y se usa en la pestaña **Code**. (En versiones anteriores de la app: Personalización → Skills → Añadir → Cargar una habilidad.) Para tener otro
estilo, sube su `.zip` igual.

¿Usas Claude Code en la terminal? Descomprime el zip en `~/.claude/skills/` (en Windows, `C:\Users\<tú>\.claude\skills\`),
de forma que quede `~/.claude/skills/anim-cartoon/SKILL.md`, y reinicia Claude Code.

**La primera vez** que uses un estilo, la skill prepara sola lo que necesita: hace una copia de trabajo en
`~/.animaciones-ia/skills` e instala allí lo que falte (ffmpeg, Node, three.js, Playwright, GSAP, HyperFrames, numpy y
yt-dlp). Tarda unos minutos y solo pasa esa vez (los demás estilos aprovechan lo instalado). Al final te abre una ventana
para que pegues tu clave de Cartesia (de play.cartesia.ai → API Keys): no se ve al escribirla y no sale de tu ordenador.
Nunca la pegues en el chat.

## Usar

| Para | Escribe en Claude Code |
|---|---|
| Una idea nueva | `/anim-minecraft por qué los castillos tenían escaleras en espiral` |
| Replicar un vídeo en ese estilo | `/anim-cartoon https://www.tiktok.com/@cuenta/video/...` |
| Replicar con otro tema | `/anim-lowpoly https://www.instagram.com/reel/... igual pero sobre la bolsa` |
| Solo un clip de 4 s | `/anim-tecnico un clip de seguidores de 0 a 52.000` |

Los 9 estilos, cada uno en su skill y cada uno con su short entero:
- Para contar historias: `/anim-cartoon`, `/anim-render-3d`, `/anim-lowpoly`, `/anim-minecraft`, `/anim-vectorial` y
  `/anim-minimal`.
- Para explicar: `/anim-mapas` (rutas y viajes), `/anim-despiece` (lo que hay dentro de algo) y `/anim-tecnico` (gráficas
  y datos).

Claude te enseña el gancho y el guion antes de gastar voz, y al terminar te da la ruta del vídeo en
`shorts/<nombre>/renders/<nombre>.mp4`.

## Requisitos

- Claude Code.
- Windows 10/11, macOS o Linux, con 8 GB de RAM. Con tarjeta gráfica, los estilos 3D van mucho más rápidos.
- Una cuenta de Cartesia para la voz (el plan de 5 $ al mes da para unos 70 shorts).
- Para los planos de Blender de `/anim-render-3d`: Blender 4.2 o más nuevo (gratis).

## Si el ordenador se cuelga

Un render tiene la tarjeta gráfica al máximo durante minutos, y con un driver flojo eso puede acabar en pantallazo azul
incluso en un ordenador potente. Por eso los renders de estas skills hacen fila (uno cada vez), van con prioridad baja,
usan los hilos que aguanta tu máquina y descansan cada pocos fotogramas. Si aun así se cuelga, pide lo mismo otra vez:
sigue por donde iba, y pasa solo a **modo seguro** (sin tarjeta gráfica: más lento, pero no depende del driver). Lo normal
es que se arregle actualizando el driver de la tarjeta gráfica y el del chipset; después, vuelve al modo de siempre:

- Windows: `& "$HOME\.animaciones-ia\skills\animaciones\kit\.venv\Scripts\python.exe" "$HOME\.animaciones-ia\skills\animaciones\kit\seguro.py" modo prudente`
- macOS y Linux: `~/.animaciones-ia/skills/animaciones/kit/.venv/bin/python ~/.animaciones-ia/skills/animaciones/kit/seguro.py modo prudente`

O pídeselo a Claude: «vuelve los renders al modo prudente».

## Créditos

Lo que lleva dentro y sus licencias está en `animaciones/CREDITOS.md`.
