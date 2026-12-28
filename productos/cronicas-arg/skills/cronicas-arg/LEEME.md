# Crónicas Arg · Skill de Shorts Animados Cartoon

Creá **shorts animados verticales (55 a 59 s)** en estilo cartoon 3D con tinta negra, pensados para **historias, cultura, inventos y datos insólitos de Argentina** (ideal para creadores de contenido, divulgadores y docentes).

Incluye identidad visual propia (paleta celeste, blanco crema, dorado Sol de Mayo y terracota porteño), arquetipos de personajes locales (prócer con banda y chistera, gaucho con boina, periodista, inventor de barrio, vecino), subtítulos sincronizados en mayúsculas, música, efectos de sonido y 10 ideas listas para producir.

Todo se renderiza **en tu ordenador**. Lo único que sale a internet es la llamada a **Cartesia** para la voz (o podés usar tu propia voz / ElevenLabs) y `yt-dlp` cuando replicás un vídeo de referencia.

---

## Cómo instalar

### Opción 1: App de escritorio de Claude (recomendada)
1. Abrí **Plugins → Añadir → Subir plugin**.
2. Arrastrá el archivo **`cronicas-arg.zip`** tal cual, sin descomprimirlo.
3. Aparece en **Tus plugins** como **Crónicas Arg** y se usa en la pestaña **Code**.

### Opción 2: Claude Code en terminal o Antigravity
1. Descomprimí el `.zip` y copiá la carpeta `skills/cronicas-arg/` en tu carpeta de skills:
   - **Claude Code (Windows):** `C:\Users\<tu-usuario>\.claude\skills\cronicas-arg\SKILL.md`
   - **Claude Code (macOS/Linux):** `~/.claude/skills/cronicas-arg/SKILL.md`
   - **Antigravity:** `~/.gemini/config/skills/cronicas-arg/SKILL.md` (o instalando el plugin completo en `~/.gemini/config/plugins/cronicas-arg/`).
2. Reiniciá la sesión para que detecte el comando `/cronicas-arg`.

### Primera ejecución (instalación automática del motor)
La **primera vez** que uses `/cronicas-arg`, la skill prepara sola su entorno de trabajo en `~/.animaciones-ia/skills` e instala las dependencias necesarias (`ffmpeg`, `Node`, `three.js`, `Playwright`, `GSAP`, `HyperFrames`, `numpy`, `scipy` y `yt-dlp`). Tarda unos minutos y solo ocurre la primera vez.

Al final te abrirá una ventana aparte para que pegues tu clave de **Cartesia** (`play.cartesia.ai → API Keys`). No se muestra al escribirla y se guarda solo en tu máquina. **Nunca pegues claves en el chat.**

---

## Cómo usar

| Qué querés hacer | Qué escribís |
|---|---|
| Crear un short desde una idea | `/cronicas-arg el día que Argentina tuvo cinco presidentes en once días` |
| Pedir ideas del nicho | `/cronicas-arg` |
| Replicar el ritmo de un Reel / TikTok / Short | `/cronicas-arg https://www.instagram.com/reel/...` |
| Replicar con otro tema argentino | `/cronicas-arg https://www.tiktok.com/@cuenta/video/... igual pero sobre la birome` |
| Probar el ejemplo incluido (3 s) | Pedile a la IA que ejecute el ejemplo `ejemplos/plaza/` |

La skill primero investiga y verifica los datos en dos fuentes, te muestra el **gancho y el guion** para que los apruebes antes de gastar voz, y al terminar te entrega el vídeo final listo para publicar en `shorts/<nombre>/renders/<nombre>.mp4` y `entrega/`.

---

## Qué incluye este paquete

- `plugin.json` — Metadatos y prompts sugeridos del plugin **Crónicas Arg**.
- `skills/cronicas-arg/SKILL.md` — Instrucciones, paleta, iluminación, arquetipos de personajes, guion de ejemplo y 10 ideas listas del nicho.
- `skills/cronicas-arg/ejemplos/plaza/` — Escena de ejemplo «La plaza del cronista» (Obelisco, kiosco de diarios, estandartes, cronista, vecino y prócer).
- `skills/cronicas-arg/motor/` — Motor 3D (`three.js` + `HyperFrames` + `Nunito`) con 153 piezas de kit, 18 sombreros, 22 expresiones y 22 efectos.
- `skills/cronicas-arg/animaciones/` — Scripts de preparación, voz, subtítulos, mezcla de audio y guía de formato viral.

---

## Requisitos

- Windows 10/11, macOS o Linux con **8 GB de RAM** (con GPU dedicada los renders 3D van mucho más rápidos).
- Una cuenta en **Cartesia** para la voz (el plan inicial rinde decenas de shorts).

## Créditos

Basado en el motor de la fábrica de shorts de Adrián Sáenz (`motor/CREDITOS.md` y `motor/VERSIONES.md`), con `three.js` (MIT), `HyperFrames` y fuente `Nunito` (OFL). Personalizado y adaptado para **Crónicas Arg**.
