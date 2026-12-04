# Informe de Control de Calidad — PC-20261130-DAILY-002

- **Título:** ¿Qué necesita tu negocio: una página web, una tienda online o una aplicación?
- **Estado de la producción:** `BORRADOR VISUAL DE REVISIÓN` (voz en off manual de ElevenLabs y subtítulos karaoke `PENDIENTE`)
- **Motor seleccionado:** Remotion `4.0.539` (justificación: mockups de interfaces reales e interactivas en React/TSX, reutilización directa del Design System de Playcomun, fuentes WOFF2 locales deterministas y sincronización elástica con ElevenLabs).
- **Video de revisión generado:** `productions/2026/11/PC-20261130-DAILY-002/renders/PC-20261130-DAILY-002-draft.mp4` (copiado a `exports/2026/11/PC-20261130-DAILY-002/video.mp4`)
- **Portada generada:** `productions/2026/11/PC-20261130-DAILY-002/cover/cover.png` (`1080 × 1920`, PNG, copiada a `exports/2026/11/PC-20261130-DAILY-002/cover.png`)

## 1. Validación técnica (`remotion ffprobe` / `tsc`)

| Comprobación | Resultado real | Estado |
| :--- | :--- | :---: |
| Compilación TypeScript (`tsc --noEmit`) | `0 errores` | `VERIFICADO` |
| Resolución y relación de aspecto | `1080 × 1920` (`9:16`) | `VERIFICADO` |
| Duración y fotogramas | `43.008 s` · `30/1 FPS` · `1290 frames` | `VERIFICADO` |
| Códec de video / píxel / color | `H.264` · `yuv420p` · `bt709` | `VERIFICADO` |
| Códec de audio / frecuencia / canales | `AAC` · `48000 Hz` · `stereo (2 ch)` | `VERIFICADO` |
| Tamaño y bitrate | `4.91 MB` (`4.906.725 bytes`) · `~913 kbps` | `VERIFICADO` |
| Portada vertical (`cover.png`) | `1080 × 1920` PNG renderizado limpio | `VERIFICADO` |
| `ffmpeg -f null -` / `blackdetect` | No ejecutado por build minimal de `ffmpeg` embebido en Remotion (sin muxer `wrapped_avframe`) | `PENDIENTE` |

## 2. Inspección visual de fotogramas y correcciones

Se inspeccionaron visualmente `cover.png` y los 6 fotogramas representativos en `previews/` (`s1-hook.png`, `s2-web.png`, `s3-store.png`, `s4-app.png`, `s5-system.png`, `s6-outro.png`):
- **Identidad visual y tipografías:** Light Mode predominante (`#FFFFFF`, `#F5F3FF`), violeta `#7C3AED`, negro `#111111`, fuentes locales `Plus Jakarta Sans` (`700/800`) y `Work Sans` (`500/600`), logotipo oficial (`assets/logos/logo.png`) y mascota oficial (`assets/mascot/otter.png`) intactos.
- **Calidad de mockups interactivos:**
  - Escena 1 (`s1-hook.png`): Tipografía cinética + 3 dispositivos simultáneos (`Estudio Norte`, `Kuma Store`, `Aura App`) sin recortes.
  - Escena 2 (`s2-web.png`): Notebook institucional con scroll suave, sección de servicios y microinteracción de envío de consulta. **Corrección aplicada:** se ajustó `scrollY` de `-295px` a `-255px` tras revisar el preview para encuadrar con mayor equilibrio la barra de contacto dentro de la pantalla antes del render MP4 final.
  - Escena 3 (`s3-store.png`): Tienda online con catálogo de 4 productos, precios en ARS, selección animada de `Set Barista Kuma` (`✓ Agregado`), actualización del carrito (`0 → 1`) y barra inferior de checkout.
  - Escena 4 (`s4-app.png`): Smartphone con transición horizontal entre vistas (`Inicio` → `Elegí tu horario`) y confirmación `✓ ¡Turno confirmado!` + 2 tarjetas flotantes laterales.
  - Escena 5 (`s5-system.png`): Dashboard administrativo `PlayOps` con navegación lateral, 3 KPIs con contadores animados (`$4.850.000`, `128`, `+42%`), gráfico de barras animado y tabla de operaciones etiquetada como *«Datos ilustrativos»*.
  - Escena 6 (`s6-outro.png`): Cierre minimalista sobre fondo blanco en dos tiempos (sin nutria, por indicación del director), con logotipo oficial de Playcomun limpio, línea violeta, propuesta de valor y pregunta final `¿Vos cuál necesitás?` en violeta institucional.
- **Zonas seguras:** Todos los titulares, subtítulos de apoyo, logos y elementos interactivos respetan los márgenes de Instagram Reels (`SAFE_ZONES`).

## 3. Tareas pendientes para versión final publicada

1. Grabar la locución manual en ElevenLabs siguiendo `script.md` y guardar el archivo en `assets/audio/pc-20261130-daily-002-voz.mp3` (o en la carpeta `audio/` de la producción).
2. Asignar `voiceoverSrc` en `engines/remotion/src/productions/PC-20261130-DAILY-002/config.ts`, bajar `musicVolume` a `0.06` (ducking) y ajustar `durationSec` por escena a las pausas reales de la voz.
3. Cargar los timestamps palabra por palabra en `VIDEO_02_CAPTIONS` (`captions.json`) para activar el componente `KaraokeCaptions` ya cableado en `QueNecesitaTuNegocioReel.tsx`.
4. Revisión completa y aprobación expresa del director antes de la publicación manual.
