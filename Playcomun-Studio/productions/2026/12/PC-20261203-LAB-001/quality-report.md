# Informe de Control de Calidad — PC-20261203-LAB-001

- **Estado de la producción:** `BORRADOR VISUAL COMPLETO` (voz en off manual de ElevenLabs `PENDIENTE` según `VAL-03`)
- **Motor:** HyperFrames `0.9.102` (`Apache-2.0`)
- **Video generado:** `renders/PC-20261203-LAB-001-draft.mp4` (`6.52 MB`)
- **Portada generada:** `cover/cover.png` (`1080×1350`, `4:5`, PNG)
- **Referencia funcional verificada:** inspección directa de `j:\PROYECTOS\FitAdmi\src\` (`Dashboard.tsx`, `DashboardHome.tsx`, `MembersManager.tsx`, `DniCheckInView.tsx`, `attendanceService.ts`) sin uso de marca, paleta, tipografía ni capturas de FitAdmi.

## 1. Validación técnica (`ffprobe` / `ffmpeg`)
| Comprobación | Resultado | Estado |
| --- | --- | --- |
| Resolución y relación de aspecto (Video) | `1080 × 1920` (`9:16`) | `VERIFICADO` |
| Duración y fotogramas | `48.000 s` · `30/1 FPS` · `1440 frames` | `VERIFICADO` |
| Códec de video / píxel / color | `H.264` · `yuv420p` · `bt709` | `VERIFICADO` |
| Códec de audio | `AAC` · `48000 Hz` · `stereo` | `VERIFICADO` |
| Portada independiente | `1080 × 1350` (`4:5`) · `PNG` | `VERIFICADO` |
| Errores de decodificación (`ffmpeg -v error`) | `0` | `VERIFICADO` |
| Fotogramas negros involuntarios (`blackdetect`) | `0` | `VERIFICADO` |
| `hyperframes check` | Aprobado (`0 errors`, `130/130` WCAG AA contrast) | `VERIFICADO` |

## 2. Inspección visual y correcciones aplicadas
Se inspeccionaron `cover/cover.png` y 10 capturas en `previews/` (`2.8s`, `7s`, `10s`, `15s`, `22s`, `29.5s`, `34.8s`, `40s`, `45.5s`, `47.75s`):
- **Escena 2 (corrección aplicada):** se redistribuyeron verticalmente las 3 tarjetas de planillas/cuadernos para eliminar superposiciones de texto ilegibles reportadas por `hyperframes check` manteniendo la sensación de desorden previo a la transformación digital.
- **Contraste WCAG AA (corrección aplicada):** se oscureció `#6B7280` → `#4B5563` sobre superficies lavanda (`#F5F3FF`), logrando `130/130` pruebas de contraste aprobadas.
- **Frame 0 (corrección aplicada):** la Escena 1 arranca visible en `t=0` para evitar miniatura en blanco en reproductores sociales.
- **Subtítulos karaoke (correcciones aplicadas):** se posicionaron en zona segura (`bottom: 385px`) sin tapar interfaces, se ajustó el espaciado entre palabras (`margin: 0 6px`, `scale: 1.03`) y se agregó fade-out limpio al final (`47.75s`).
- **Portada 4:5 (corrección aplicada):** se amplió `line-height` a `1.12` para dar aire a la tilde en `TAMBIÉN` y se ajustó la etiqueta inferior a `Gestión de Gimnasios`.

## 3. Coherencia funcional y de marca
- **Identidad 100% Playcomun:** paleta `#FFFFFF`, `#F5F3FF`, `#7C3AED`, `#A78BFA`, `#111111`; fuentes locales `Plus Jakarta Sans` + `Work Sans`; logo oficial `logo.png`.
- **Fidelidad funcional:** interfaz SaaS coherente con sidebar, dashboard ilustrativo, tabla de socios + ficha, y pantalla de Check-in por DNI con Caso A (`ACCESO PERMITIDO` + registro automático) y Caso B (`ACCESO DENEGADO` + sin registro de asistencia).

## 4. Pendientes para versión final aprobada
1. Incorporar el archivo de locución real de ElevenLabs en `audio/voiceover.mp3` (y copiarlo a `source/audio/voiceover.mp3`).
2. Reajustar los timestamps de las 7 escenas y de los subtítulos karaoke a la duración y pausas reales del audio, y bajar `bg-music` a `data-volume="0.06"`.
3. Revisión humana completa del director antes de pasar a `exports/` para publicación manual.
