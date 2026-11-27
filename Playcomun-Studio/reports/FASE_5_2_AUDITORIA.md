# PLAYCOMUN STUDIO — INFORME DE AUDITORÍA TÉCNICA (FASE 5.2)

- **Fecha:** 27 de noviembre de 2026
- **Workspace:** `j:\PROYECTOS\Hyperframes`
- **Proyecto inicializado:** `j:\PROYECTOS\Hyperframes\Playcomun-Studio`
- **Fuente de verdad estratégica:** `j:\PROYECTOS\Hyperframes\doc\PLAYCOMUN_STUDIO_MASTER.md` (v1.0, conservado sin modificaciones)

---

## 1. Resumen ejecutivo

| Área auditada | Estado | Resultado sintetizado |
| --- | --- | --- |
| Lectura y preservación de `PLAYCOMUN_STUDIO_MASTER.md` | `VERIFICADO` | 30 decisiones aprobadas (Secciones 1–4) separadas de propuestas (Secciones 5–9). Archivo original intacto. |
| Detección y lectura de skills de Antigravity | `VERIFICADO` | 47 skills en workspace (`.agents/skills/`) + skills globales en `C:\Users\Facundo-PC\.gemini\config\skills\`. |
| Entorno de desarrollo (Node, FFmpeg, FFprobe, Chrome, Git) | `VERIFICADO` | Windows x64, Node `v24.15.0`, npm `11.12.1`, FFmpeg/FFprobe `9.0.2`, Chrome del sistema, GPU AMD RX 580. |
| Auditoría y smoke test de **HyperFrames** (`0.9.102`) | `VERIFICADO` | `hyperframes check` aprobado (`0 errors`) y render MP4 H.264/AAC `1080×1920 @ 30 FPS`, `8.000s` (`878.5 KB`). |
| Auditoría y smoke test de **Remotion** (`4.0.539`) | `VERIFICADO` | `tsc --noEmit` limpio y render MP4 H.264/AAC `1080×1920 @ 30 FPS`, `8.000s` (`1.01 MB`) con Plus Jakarta Sans + Work Sans. |
| Arquitectura modular y documentación permanente | `VERIFICADO` | Estructura `Playcomun-Studio/`, `AGENTS.md`, `README.md`, `.gitignore`, `.env.example` y 9 archivos en `docs/`. |
| Recursos originales de marca (logo, nutria, fuentes) | `PARCIAL` | Logo (`logo.png`) y nutria (`otter.png`) localizados en `../playcomunapps-promo/assets/` pendientes de consolidación oficial; faltan SVG vectoriales y `.woff2` locales de Plus Jakarta Sans / Work Sans. |
| Integraciones de voz (ElevenLabs / whisper-cpp) | `PENDIENTE` | Sin API key ni `whisper-cpp` instalado. No se realizaron solicitudes pagas. |
| Revisión de reproducción completa en reproductor | `PENDIENTE` | Se validaron integridad, streams (`ffprobe`), decodificación completa (`ffmpeg -f null`), ausencia de fotogramas negros (`blackdetect`) e inspección visual de fotogramas estáticos; la reproducción humana en pantalla corresponde al director. |

---

## 2. Comprensión del documento maestro

- **Estado:** `VERIFICADO`
- **Ubicación detectada:** `j:\PROYECTOS\Hyperframes\doc\PLAYCOMUN_STUDIO_MASTER.md` *(observación: el prompt indicaba raíz del workspace, pero el archivo real reside en `doc/`; se preservó en su ubicación original sin alteraciones).*
- **Separación aplicada en toda la documentación:**
  - **Decisiones aprobadas (Secciones 1–4, 30 puntos):** público PyME/emprendedores, tono argentino con voseo, 7 pilares, 1 video `Daily` fijo + 1 flexible, 8 series editoriales, selección libre por video entre HyperFrames y Remotion, Light Mode blanco + `#7C3AED` + texto oscuro, Plus Jakarta Sans + Work Sans, subtítulos karaoke con voz / texto informativo sin voz, logo discreto y nutria original (sin sustitutos), aprobación humana obligatoria, publicación y métricas 100% manuales.
  - **Propuestas técnicas y validaciones pendientes (Secciones 5–9):** tokens secundarios (`#111111`, `#F5F3FF`, `#A78BFA`), pesos/tamaños tipográficos, mezcla `-14 LUFS / -1 dBTP`, ElevenLabs, canales complementarios, workflows `/investigar`..`/publicar`, rúbrica de calidad sobre 100.

---

## 3. Inventario de skills identificadas y utilizadas

- **Estado:** `VERIFICADO`
- **Ruta real de skills en el workspace:** `j:\PROYECTOS\Hyperframes\.agents\skills\` (47 carpetas + `skills-lock.json`). *No existe `.agent/`.*
- **Ruta global:** `C:\Users\Facundo-PC\.gemini\config\skills\` y `C:\Users\Facundo-PC\.gemini\config\plugins\anti-slop\skills\`.
- **Skills leídas y aplicadas activamente en Fase 5.2:**
  - `hyperframes`, `hyperframes-cli`, `hyperframes-core`, `hyperframes-animation` (vía CLI `0.9.102`): usadas para ejecutar `doctor`, redactar `index.html` conforme al contrato seek-safe (`data-*`, `window.__timelines`, `<audio id>` sin `crossorigin`), correr `check` y renderizar.
  - `remotion-best-practices`, `remotion-create`, `remotion-render`, `remotion-captions` (`4.0.539`): usadas para configurar `engines/remotion`, cargar fuentes vía `@remotion/google-fonts`, componer `<Composition>` determinista y renderizar H.264.
  - `emil-design-eng`: aplicada en curvas `ease-out` / `power3.out` y escalado desde `0.94/0.95` (evitando `scale(0)` artificial).
- **Detalle completo:** ver [`docs/SKILLS.md`](../docs/SKILLS.md).

---

## 4. Entorno de desarrollo y versiones

- **Estado:** `VERIFICADO`
- **Comandos ejecutados:** inspección PowerShell (`OSVersion`, `Get-PSDrive`, `Get-Command`, `Win32_VideoController`) y `npx --yes hyperframes doctor --json`.
- **Resultados reales:**
  - **SO:** `Microsoft Windows NT 10.0.26200.0` (`win32 x64`)
  - **Hardware:** AMD Ryzen 5 5500 (12 cores @ 3600 MHz), 15.8 GB RAM (5.9 GB libres), GPU AMD Radeon RX 580 Series (Driver `31.0.21923.11000`).
  - **Espacio libre:** `J:` `235.52 GB` · `C:` `24.10 GB`.
  - **Node.js:** `v24.15.0` · **npm/npx:** `11.12.1` · **Git:** `2.53.0.windows.2` · **Python:** `3.12.3`.
  - **FFmpeg / FFprobe:** `9.0.2-full_build` (WinGet `Gyan.FFmpeg`).
  - **Navegadores:** Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) y Microsoft Edge.
  - **Docker:** `29.9.3` instalado (daemon detenido).
  - **Documentación permanente:** [`docs/ENVIRONMENT.md`](../docs/ENVIRONMENT.md).

---

## 5. Dependencias disponibles y faltantes

| Dependencia | Estado | Detalle |
| --- | --- | --- |
| Node.js `v24.15.0` + npm `11.12.1` | `VERIFICADO` | Cumple requisitos de HyperFrames (≥22) y Remotion. |
| FFmpeg / FFprobe `9.0.2` | `VERIFICADO` | Disponible en `PATH`. |
| Google Chrome + Chrome Headless Shell | `VERIFICADO` | Chrome del sistema usado por HyperFrames; Headless Shell `157.0.8080.0` descargado automáticamente por Remotion. |
| Remotion `4.0.539` + React `19` + TS `5.7` | `VERIFICADO` | Instalado localmente en `engines/remotion/` con `package-lock.json`. |
| HyperFrames `0.9.102` | `VERIFICADO` | Ejecutado vía `npx --yes hyperframes` (cacheado localmente). |
| `pnpm` / `yarn` / `bun` | `NO APLICA` | No instalados; `npm` cubre todo el ciclo reproducible. |
| `whisper-cpp` | `PENDIENTE` | Opcional; requerido si se usa `hyperframes transcribe` o alineación offline. |
| `Kokoro TTS` / `MusicGen` | `PENDIENTE` | Opcionales locales; no requeridos si se usa ElevenLabs o audio provisto. |
| Fuentes locales `.woff2` (`Plus Jakarta Sans`, `Work Sans`) | `PENDIENTE` | Ausentes en `C:\Windows\Fonts`; necesarias para uso offline/local en HyperFrames. |
| `ELEVENLABS_API_KEY` | `PENDIENTE` | No configurada en variables de entorno. |

---

## 6. Auditoría de HyperFrames

- **Estado:** `VERIFICADO` (con observaciones de fuentes locales y captura)
- **Versión y licencia:** `0.9.102` · `Apache-2.0` (`npm view hyperframes`).
- **Capacidades verificadas por ejecución real:**
  - Composición HTML declarativa vertical `1080×1920`, `30 FPS`, `8s` (`data-composition-id`, `data-width`, `data-height`, `data-duration`, `data-start`).
  - Timeline GSAP pausado (`window.__timelines["smoke-hyperframes"]`) con animaciones tipográficas, tarjetas SVG y transición horizontal.
  - Integración y mezcla real de audio `<audio id="smoke-audio" src="./smoke-audio.wav">` exportado a AAC `48 kHz` estéreo.
  - Auditoría automatizada `npx --yes hyperframes check`: validó lint, runtime, 64 muestras de craft, 8 de overlap y audio (`0 errors`, 3 warnings útiles de piso tipográfico `28px` y permanencia mínima de cierre `2.0s`).
  - Exportación MP4 H.264 con deduplicación de frames estáticos (~22% frames reutilizados).
  - Nota de rendimiento observada: durante `check`, WebGL detectó hardware GPU (Radeon RX 580), pero el render usó `screenshot capture · software gpu` (9.4s captura + 19.6s setup).
- **Capacidades identificadas en documentación (no ejecutadas aún):** sub-composiciones `data-composition-src`, render `--batch`, Studio `preview`, `transcribe` (bloqueado por falta de `whisper-cpp`), adaptadores Lottie/Three.js/TypeGPU, render distribuido (Cloud/Lambda/CloudRun).
- **Limitaciones detectadas:** requiere `@font-face` a archivos locales `.woff2` para tipografías custom sin warning de lint; en el smoke test inyectó `Roboto` como fallback al usar `system-ui`.

---

## 7. Auditoría de Remotion

- **Estado:** `VERIFICADO`
- **Versión y licencia:** `4.0.539` · Dual (`Free License` gratuita incluso comercial para individuos y empresas de hasta 3 empleados; `Company License` paga para >3 empleados).
- **Capacidades verificadas por ejecución real:**
  - Composición React + TypeScript `1080×1920`, `30 FPS`, `240 frames` (`8.000s`).
  - Animaciones deterministas frame-a-frame con `useCurrentFrame()`, `interpolate()`, `spring()` y `Easing.bezier`.
  - Secuencias `<Sequence>`, gráficos SVG vectoriales y carga real de **`Plus Jakarta Sans` (700/800)** y **`Work Sans` (500/600/700)** vía `@remotion/google-fonts`.
  - Integración y exportación de audio `<Audio src={staticFile("smoke-audio.wav")} />` a AAC `48 kHz` estéreo.
  - Validación de tipos estricta (`npx tsc --noEmit`) y render CLI (`remotion render`) con concurrencia `6x`.
- **Capacidades identificadas en documentación (no ejecutadas en smoke test):** `@remotion/captions` (karaoke palabra por palabra), `remotion still`, `remotion studio`, `@remotion/transitions`, renderizado distribuido.
- **Limitaciones detectadas:** las composiciones deben residir dentro del alcance de resolución de `engines/remotion/node_modules/` (o configurar resolución de paquetes compartida) para evitar errores TS2307. El output por defecto usa `yuvj420p` (`pc` range / `bt470bg`); conviene estandarizar `yuv420p` / `bt709` en Fase 5.3 para máxima compatibilidad en Instagram.

---

## 8. Comparativa técnica entre HyperFrames y Remotion

| Criterio | HyperFrames (`0.9.102`) | Remotion (`4.0.539`) | Evidencia |
| --- | --- | --- | --- |
| Arquitectura | HTML/CSS + GSAP timeline pausado | React + TypeScript + frame math | Verificado |
| Facilidad de implementación | Muy alta para piezas HTML/CSS rápidas | Alta para sistemas tipados y parametrizables | Verificado |
| Calidad de animación | Excelente (GSAP, Lottie, CSS, Three.js) | Excelente (springs, SVG, lógica JS/TS) | Verificado / Doc |
| Control temporal | Basado en segundos (`data-start`, GSAP) | Exacto por fotograma (`useCurrentFrame`) | Verificado |
| Tipografía cinética y editorial | Muy alta (GSAP + CSS) | Muy alta (React + `@remotion/google-fonts`) | Verificado |
| UI Motion Design / Infografías | Muy buena (DOM nativo) | Sobresaliente (componentes dinámicos/data-driven) | Verificado |
| Transiciones complejas | Nativas + catálogo registry | `@remotion/transitions` o custom por frame | Documentación |
| Sincronización audiovisual | Verificada (`<audio id>`, AAC 48 kHz) | Verificada (`<Audio>`, AAC 48 kHz) | Verificado |
| Subtítulos karaoke | Requiere `whisper-cpp` o JSON + GSAP | Paquete oficial `@remotion/captions` | Documentación |
| Reutilización de componentes | Sub-composiciones HTML (`<template>`) | Componentes React tipados con props | Verificado / Doc |
| QA automatizado integrado | `hyperframes check` (layout, contraste, craft) | TypeScript (`tsc`) + scripts propios FFmpeg | Verificado |
| Tiempo de render (8s smoke) | `31.7s` interno (`44.89s` wall-clock con npx) | `29.15s` (incluyendo descarga 120 MB Headless Shell) | Verificado |
| Tamaño MP4 (8s, 1080p) | `878.5 KB` (`yuv420p`, `bt709`) | `1.01 MB` (`yuvj420p`) | Verificado |
| Licencia y costos | `Apache-2.0` (libre uso comercial) | Gratis ≤3 empleados; paga >3 empleados | Verificado |

*Nota estratégica (Decisión aprobada #12): no se impone ningún motor por serie; Antigravity elige libremente por video justificando la decisión.*

---

## 9. Arquitectura modular implementada

- **Estado:** `VERIFICADO`
- Creada en `j:\PROYECTOS\Hyperframes\Playcomun-Studio/` con separación limpia entre recursos compartidos (`docs/`, `design-system/`, `assets/`, `editorial/`, `productions/`, `exports/`, `scripts/`, `reports/`) y motores (`engines/hyperframes/`, `engines/remotion/`), más pruebas aisladas en `tests/smoke/`.
- Control de versiones: el workspace padre ya dispone de Git (`.git`); se añadió `.gitignore` específico en `Playcomun-Studio/` sin crear repositorios anidados ni remotos.

---

## 10. Documentación creada

- **Estado:** `VERIFICADO`
- Archivos creados: `AGENTS.md`, `README.md`, `.gitignore`, `.env.example`, `docs/BRAND.md`, `docs/EDITORIAL.md`, `docs/MOTION.md`, `docs/AUDIO.md`, `docs/PRODUCTION.md`, `docs/QUALITY.md`, `docs/SKILLS.md`, `docs/ARCHITECTURE.md`, `docs/ENVIRONMENT.md`.

---

## 11. Inventario de recursos de marca

| Recurso | Estado | Ubicación detectada / Observación |
| --- | --- | --- |
| Logotipo original de Playcomun (PNG) | `PARCIAL` | Encontrado en `../playcomunapps-promo/assets/logo.png` (horizontal con nutria y ondas violetas). Pendiente confirmación de versión oficial y copia a `Playcomun-Studio/assets/logos/`. |
| Logotipo original en SVG y variantes (monocromo/compacto) | `PENDIENTE` | No encontrados en el workspace. |
| Isotipo / Favicon original | `PARCIAL` | Encontrado `../playcomunapps-promo/assets/favicon.png`. Falta versión vectorial de alta resolución. |
| Mascota original (nutria de Playcomun) | `PARCIAL` | Encontrada en `../playcomunapps-promo/assets/otter.png` (ilustración violeta con laptop). Pendiente confirmación de variantes/poses oficiales. |
| Plus Jakarta Sans (archivos `.woff2` locales) | `PENDIENTE` | Disponible vía `@remotion/google-fonts` (SIL OFL 1.1); faltan `.woff2` locales en `assets/fonts/` para HyperFrames. |
| Work Sans (archivos `.woff2` locales) | `PENDIENTE` | Disponible vía `@remotion/google-fonts` (SIL OFL 1.1); faltan `.woff2` locales en `assets/fonts/` para HyperFrames. |
| Iconos / QR / capturas propias | `PARCIAL` | `qr-playcomun.svg` y capturas de herramientas en `../playcomunapps-promo/assets/`. |
| Música y efectos sonoros autorizados | `PENDIENTE` | Existen MP3 en `../PlaycomunWeb-que-necesita-tu-negocio/assets/audio/` sin registro de licencia comercial verificada. Para los smoke tests se sintetizó audio original libre de derechos (`smoke-audio.wav`). |

---

## 12. Pruebas ejecutadas

- **Estado:** `VERIFICADO`
- **Smoke Test HyperFrames:** `tests/smoke/hyperframes/index.html` → `npx --yes hyperframes check` + `npx --yes hyperframes render --quality looks --output ..\output\smoke-hyperframes.mp4`.
- **Smoke Test Remotion:** `engines/remotion/src/smoke/SmokeTest.tsx` → `npx tsc --noEmit` + `npm run render:smoke` (`../../tests/smoke/output/smoke-remotion.mp4`).
- **Audio de prueba:** `smoke-audio.wav` (48 kHz, 16-bit PCM, 8.0s, sintetizado originalmente con Python para validar sincronización y muxing AAC en ambos motores).

---

## 13. Resultados técnicos de los renders

| Métrica (`ffprobe` / `ffmpeg`) | `smoke-hyperframes.mp4` | `smoke-remotion.mp4` | Estado |
| --- | --- | --- | --- |
| Existencia e integridad | Sí (`probe_score: 100`) | Sí (`probe_score: 100`) | `VERIFICADO` |
| Resolución real | `1080 × 1920` | `1080 × 1920` | `VERIFICADO` |
| Relación de aspecto | `9:16` (`SAR 1:1`) | `9:16` (`SAR 1:1`) | `VERIFICADO` |
| Duración exacta | `8.000000 s` | `8.000000 s` | `VERIFICADO` |
| Frame rate / Fotogramas | `30/1 FPS` · `240 frames` | `30/1 FPS` · `240 frames` | `VERIFICADO` |
| Códec de video | `h264 (High, yuv420p, bt709)` | `h264 (High, yuvj420p, bt470bg)` | `VERIFICADO` |
| Códec de audio | `aac (LC, 48000 Hz, stereo)` | `aac (LC, 48000 Hz, stereo)` | `VERIFICADO` |
| Tamaño de archivo | `878,571 bytes` (`858.0 KB`) | `1,010,937 bytes` (`~1.01 MB`) | `VERIFICADO` |
| Errores de decodificación (`ffmpeg -v error`) | `0` | `0` | `VERIFICADO` |
| Fotogramas negros (`blackdetect`) | `0` | `0` | `VERIFICADO` |
| Inspección visual de fotogramas (`1.2s, 4.2s, 6.8s`) | `hf-s1.png`, `hf-s2.png`, `hf-s3.png` limpios y legibles | `rm-s1.png`, `rm-s2.png`, `rm-s3.png` limpios con fuentes oficiales | `VERIFICADO` |
| Revisión de reproducción completa humana | Pendiente del director | Pendiente del director | `PENDIENTE` |

---

## 14. Tiempos de renderizado

- **HyperFrames (`smoke-hyperframes.mp4`):** `31.7 s` reportados por el motor (`setup 19.6s`, `capture 9.4s`, `audio 2.0s`, `compile 1.6s`, `encode 0.3s`, `assemble 0.3s`), `44.89 s` totales de reloj incluyendo arranque `npx`.
- **Remotion (`smoke-remotion.mp4`):** `29.15 s` totales en primera ejecución (incluyendo descarga inicial de `120.1 MB` de Chrome Headless Shell; renders posteriores serán significativamente más rápidos gracias al bundle y browser cacheados).

---

## 15. Licencias y posibles costos

- **HyperFrames (`0.9.102`):** `Apache-2.0` — uso comercial gratuito sin restricciones de tamaño de empresa. (Opciones cloud de HeyGen/AWS/GCP son opcionales y tienen costo si se activan).
- **Remotion (`4.0.539`):** `Free License` gratuita incluso para uso comercial si Playcomun opera como individuo o empresa con **hasta 3 empleados**; requiere `Company License` paga si supera 3 empleados. **Validar encuadre societario antes de escalar.**
- **Fuentes (`Plus Jakarta Sans` y `Work Sans`):** SIL Open Font License 1.1 (uso comercial gratuito).
- **ElevenLabs (futuro):** servicio pago por caracteres/plan; acceso y presupuesto pendientes de confirmación.

---

## 16. Problemas encontrados y correcciones aplicadas

1. **Ubicación de `PLAYCOMUN_STUDIO_MASTER.md`:** se encontraba en `doc/PLAYCOMUN_STUDIO_MASTER.md` y no en la raíz directa. *Corrección:* se referenció su ruta real sin mover ni editar el original.
2. **Resolución de módulos TS en Remotion (`TS2307`):** inicialmente `SmokeTest.tsx` en `tests/smoke/remotion/` no resolvía `node_modules/` de `engines/remotion/`. *Corrección:* se movió la fuente a `engines/remotion/src/smoke/SmokeTest.tsx` dejando un `README.md` puntero en `tests/smoke/remotion/`; `tsc --noEmit` pasó con 0 errores.
3. **Warnings de `hyperframes check`:** reportó 3 warnings no bloqueantes (`text_below_floor` 26px < 28px en badge/subtítulo y `line_unread` 1.77s < 2.0s en cierre). *Acción:* registrados como hallazgo valioso del linter para fijar `28px` como piso tipográfico mínimo y `≥2.0s` de permanencia en el Design System de Fase 5.3.

---

## 17. Bloqueos y validaciones pendientes

- **Bloqueos técnicos críticos:** ninguno (`HyperFrames` y `Remotion` renderizan correctamente en local).
- **Validaciones pendientes del director antes de Fase 5.3:**
  1. Confirmar si `../playcomunapps-promo/assets/logo.png` y `otter.png` son los archivos oficiales definitivos o si proveerá versiones SVG/poses adicionales.
  2. Validar tokens secundarios (`#111111`, `#F5F3FF`, `#A78BFA`) y pesos/tamaños tipográficos.
  3. Confirmar licencia/acceso de **ElevenLabs** (y si se desea instalar `whisper-cpp` para alineación karaoke local).
  4. Confirmar elegibilidad de la **Free License de Remotion** (≤3 empleados).
  5. Confirmar licencias comerciales de los archivos de audio existentes en `PlaycomunWeb-que-necesita-tu-negocio/assets/audio/` antes de reutilizarlos.

---

## 18. Decisiones técnicas tomadas durante la fase

- Se ubicó el proyecto maestro en `j:\PROYECTOS\Hyperframes\Playcomun-Studio\` reutilizando el Git del workspace padre y las skills de `.agents/skills/` sin duplicarlas.
- Se fijó `npm` como gestor de paquetes reproducible para `engines/remotion` (`package-lock.json` generado).
- Se sintetizó audio original de 48 kHz (`smoke-audio.wav`) para validar muxing y sincronización sin introducir archivos con licencias sin verificar.

---

## 19. Archivos creados y modificados

- **Creados:**
  - `Playcomun-Studio/AGENTS.md`, `README.md`, `.gitignore`, `.env.example`
  - `Playcomun-Studio/docs/{BRAND,EDITORIAL,MOTION,AUDIO,PRODUCTION,QUALITY,SKILLS,ARCHITECTURE,ENVIRONMENT}.md`
  - `Playcomun-Studio/engines/remotion/{package.json,package-lock.json,tsconfig.json,remotion.config.ts,src/index.ts,src/Root.tsx,src/smoke/SmokeTest.tsx,public/smoke-audio.wav}`
  - `Playcomun-Studio/tests/smoke/hyperframes/{hyperframes.json,index.html,smoke-audio.wav}`
  - `Playcomun-Studio/tests/smoke/remotion/README.md`
  - `Playcomun-Studio/tests/smoke/output/{smoke-hyperframes.mp4,smoke-remotion.mp4,frames/*.png}`
  - `Playcomun-Studio/reports/FASE_5_2_AUDITORIA.md`
- **Modificados:** ninguno fuera de `Playcomun-Studio/`. `doc/PLAYCOMUN_STUDIO_MASTER.md` permanece intacto.

---

## 20. Recomendaciones para la Fase 5.3 (Identidad y Design System)

1. Consolidar en `Playcomun-Studio/assets/` el logo oficial, la nutria original y archivos locales `.woff2` de **Plus Jakarta Sans** y **Work Sans** (para paridad exacta entre HyperFrames y Remotion sin depender de red).
2. Definir `design-system/tokens/tokens.json` como fuente única de verdad consumida por ambos motores, estableciendo `28 px` como piso tipográfico mínimo móvil y zonas seguras verificadas de Instagram Reels.
3. Configurar en `engines/remotion/remotion.config.ts` salida `yuv420p` (`Config.setPixelFormat("yuv420p")`) para igualar el espacio de color estándar de Instagram.
4. Implementar solo los componentes mínimos requeridos para el piloto (`KineticTitle`, `KaraokeCaptions`, `ComparisonCard`, `InteractionCTA`) evitando sobreingeniería temprana.
