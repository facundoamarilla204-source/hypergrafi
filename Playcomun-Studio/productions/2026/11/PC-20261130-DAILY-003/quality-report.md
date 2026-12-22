    # Informe de Control de Calidad — PC-20261130-DAILY-003

- **Título:** Tu página web no debería ser solamente bonita
- **Estado de la producción:** `SINCRONIZADO CON LOCUCIÓN — PENDIENTE DE APROBACIÓN FINAL`
- **Motor seleccionado:** Remotion `4.0.539` (interfaces web realistas con transformación en vivo, demostración responsive simultánea en 3 dispositivos, recorrido interactivo de conversión, Design System oficial de Playcomun y fuentes WOFF2 locales deterministas).
- **Video final con voz en off y subtítulos karaoke:** `productions/2026/11/PC-20261130-DAILY-003/renders/PC-20261130-DAILY-003-final.mp4` (copiado a `exports/2026/11/PC-20261130-DAILY-003/video.mp4`)
- **Video borrador sin voz en off (conservado):** `productions/2026/11/PC-20261130-DAILY-003/renders/PC-20261130-DAILY-003-draft.mp4`
- **Portada generada:** `productions/2026/11/PC-20261130-DAILY-003/cover/cover.png` (`1080 × 1920`, PNG, copiada a `exports/2026/11/PC-20261130-DAILY-003/cover.png`)

## 1. Validación técnica del render final (`remotion ffprobe` / `tsc`)

| Comprobación | Resultado real | Estado |
| :--- | :--- | :---: |
| Compilación TypeScript (`tsc --noEmit`) | `0 errores` | `VERIFICADO` |
| Resolución y relación de aspecto | `1080 × 1920` (`9:16`) | `VERIFICADO` |
| Duración y fotogramas | `41.267 s` (`41.280 s` contenedor) · `30/1 FPS` · `1238 frames` | `VERIFICADO` |
| Códec de video / píxel | `H.264` (`avc1`) · `yuv420p` | `VERIFICADO` |
| Códec de audio / frecuencia / canales | `AAC` (`mp4a`) · `48000 Hz` · `stereo (2 ch)` | `VERIFICADO` |
| Tamaño y bitrate | `6.02 MiB` (`6.309.659 bytes`) · `~1223 kbps` | `VERIFICADO` |
| Locución integrada (`voiceover.mp3`) | `39.63 s` sincronizada con ducking musical (`0.06`) y SFX | `VERIFICADO` |
| Subtítulos karaoke | `Work Sans SemiBold` · máx. 2 líneas · palabra activa `#7C3AED` | `VERIFICADO` |
| Portada vertical (`cover.png`) | `1080 × 1920` PNG (`784 KB`) | `VERIFICADO` |

## 2. Sincronización de escenas con `voiceover.mp3` (`39.63 s`)

Se analizó el audio con `silencedetect` y escucha directa para alinear cada corte visual y cada bloque karaoke a las pausas exactas de la voz:

| Escena | Inicio | Duración | Referencia real de locución |
| :--- | :---: | :---: | :--- |
| **1. Hook** | `0.00 s` | `3.15 s` | *«Tu página web no debería ser solamente bonita.»* |
| **2. El Problema** | `3.15 s` | `9.75 s` | *«Una página web puede verse increíble, pero si no consigue resultados, algo está fallando. Una buena web tiene que hacer mucho más que mostrar información.»* |
| **3. Comunicación y Confianza** | `12.90 s` | `7.15 s` | *«Tiene que comunicar claramente qué ofrecés, transmitir confianza y ayudar a tus visitantes a encontrar lo que buscan.»* |
| **4. Experiencia de Usuario** | `20.05 s` | `3.80 s` | *«También tiene que funcionar rápido, adaptarse a celulares...»* |
| **5. Conversión** | `23.85 s` | `3.15 s` | *«...y tener llamados a la acción que inviten a dar el siguiente paso.»* |
| **6. Cierre de Marca** | `27.00 s` | `14.20 s` | *«Porque no se trata solamente de tener una web bonita. Se trata de tener una web que trabaje para tu negocio. En Playcomun combinamos diseño y desarrollo para crear experiencias digitales que generan resultados.»* (+ `1.57 s` de respiro final en el logo) |

## 3. Control visual
- Se verificaron los 9 previews de escena, la portada y el preview con subtítulos karaoke activos (`previews/s3-with-karaoke.png`).
- Todos los elementos (titulares, interfaces, subtítulos karaoke y logotipo oficial) respetan las zonas seguras de Instagram Reels.
- Aprobación humana final del director: `PENDIENTE` antes de la publicación manual.
