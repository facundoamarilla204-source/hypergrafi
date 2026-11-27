# Informe de Control de Calidad — PC-20261127-DAILY-001

- **Estado de la producción:** `BORRADOR VISUAL` (voz en off manual de ElevenLabs `PENDIENTE`)
- **Motor:** HyperFrames `0.9.102` (`Apache-2.0`)
- **Video generado:** `renders/PC-20261127-DAILY-001-draft.mp4`
- **Portada generada:** `cover/cover.png` (`1080×1920`, PNG)

## 1. Validación técnica (`ffprobe` / `ffmpeg`)
| Comprobación | Resultado | Estado |
| --- | --- | --- |
| Resolución y relación de aspecto | `1080 × 1920` (`9:16`) | `VERIFICADO` |
| Duración y fotogramas | `34.000 s` · `30/1 FPS` · `1020 frames` | `VERIFICADO` |
| Códec de video / píxel / color | `H.264` · `yuv420p` · `bt709` | `VERIFICADO` |
| Códec de audio | `AAC` · `48000 Hz` · `stereo` | `VERIFICADO` |
| Errores de decodificación (`ffmpeg -v error`) | `0` | `VERIFICADO` |
| Fotogramas negros involuntarios (`blackdetect`) | `0` | `VERIFICADO` |
| `hyperframes check` | Aprobado (`0 errors`) | `VERIFICADO` |

## 2. Inspección visual de fotogramas y correcciones
Se inspeccionaron `cover.png` y 7 fotogramas representativos en `previews/` (`s1-hook`, `s2-papers`, `s2-digital`, `s3-chat`, `s4-finance`, `s5-benefits`, `s6-cta`):
- **Hallazgo detectado y corregido:** en `s1-hook.png`, la virgulilla de la `Ñ` en `SEÑALES` rozaba el límite superior de `.mask-line` (`line-height: 0.96`). Se corrigió a `line-height: 1.14; padding-top: 10px` y se re-renderizó el video.
- **Coherencia de marca:** paleta oficial `#FFFFFF`, `#7C3AED`, `#A78BFA`, `#F5F3FF`, `#111111`, fuentes locales `Plus Jakarta Sans` + `Work Sans`, `logo.png` en cápsula blanca de contraste y `otter.png` discreta en Escena 5.
- **Comprensión sin sonido:** textos informativos temporizados en zona segura; datos de Escena 4 etiquetados explícitamente como *«Valores ilustrativos»*.

## 3. Pendientes para versión final aprobada
1. Incorporar `audio/voiceover.mp3` (o `.wav`) generado manualmente en ElevenLabs por el director (conservando *«Perdés tiempo»*).
2. Reajustar tiempos de escenas en `production.json` y `source/index.html` a la locución real e implementar `KaraokeCaptions` sincronizado con los timestamps reales del audio.
3. Revisión de reproducción completa y autorización humana del director.
