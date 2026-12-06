# Informe de Control de Calidad — PC-20261205-LAB-002 (Video 005)

- **Estado de la producción:** `EN REVISIÓN` (aprobación humana requerida antes de publicación)
- **Motor:** Remotion `4.0.539` (composición nativa registrada en el catálogo `PLAYCOMUN_VIDEOS`)
- **Video final exportado:** `exports/Video005-SistemaGestionComplejosDeportivos.mp4` (`12.41 MB`, copia archivada en `renders/PC-20261205-LAB-002-final.mp4`)
- **Portada independiente:** `cover/cover.png` (`1080 × 1350`, relación `4:5`, PNG)

## 1. Validación técnica (`ffprobe` / `ffmpeg` / `tsc`)

| Comprobación | Resultado | Estado |
| --- | --- | --- |
| Compilación TypeScript (`tsc --noEmit`) | `0` errores | `VERIFICADO` |
| Resolución y relación de aspecto (Video) | `1080 × 1920` (`9:16`) | `VERIFICADO` |
| Duración y fotogramas | `111.275 s` · `30/1 FPS` · `3338 frames` | `VERIFICADO` |
| Códec de video y píxel | `H.264` · `yuv420p` | `VERIFICADO` |
| Códec de audio | `AAC` · `48000 Hz` · `stereo` | `VERIFICADO` |
| Portada independiente | `1080 × 1350` (`4:5`) · `PNG` | `VERIFICADO` |
| Integridad de streams (`ffmpeg -v error`) | `0` errores | `VERIFICADO` |
| Auditoría de marca (ausencia total de referencias a terceros) | `0` coincidencias (`grep -ri`) | `VERIFICADO` |

## 2. Revisión visual y funcional

Se inspeccionaron visualmente `cover/cover.png` y 5 capturas clave en `previews/` (`s1.png`, `s3.png`, `s4.png`, `s6.png`, `s10.png`):

- **Identidad Playcomun:** paleta `#FFFFFF`, `#F5F3FF`, `#7C3AED`, `#A78BFA`, `#111111`; tipografías locales `Plus Jakarta Sans` + `Work Sans`; logotipo oficial `assets/logos/logo.png`.
- **Continuidad jugador ↔ administrador verificada:** `Lucas Fernández` (`+54 9 11 4829-3104`) reserva `Cancha 3 · Fútbol 7` el `Jueves 19:00 – 20:00` desde `reservas.complejonorte.app`, agrega `Quincho con Parrilla (+$18.000)` para un total de `$66.000`, abona la seña del `30%` (`$19.800`) mediante `Mercado Pago Checkout Pro` durante el bloqueo temporal de `10 minutos`, y la misma reserva `#4821` aparece inmediatamente en el calendario del panel de administración y en la ficha con acción directa de contacto por WhatsApp.
- **Alcance funcional respetado:** combinación de canchas (`Cancha 1 + Cancha 2 → C1+C2 Combinada F8`), turnos fijos semanales diferenciados de reservas ocasionales (aprobación, envío de solicitud de seña con plazo de 24 hs y vencimiento con liberación automática), acción directa de WhatsApp desde el contacto del complejo (sin bandeja de entrada ni chatbot ficticio), y selector multicomplejo (`Complejo Norte`, `Complejo Sur`, `Complejo Oeste`). Sin módulos de empleados ni inventario.
- **Subtítulos karaoke:** `Work Sans SemiBold`, máximo dos líneas, palabra activa en `#7C3AED`, ubicados en zona segura (`bottom: 385px`) sin tapar elementos clave de las interfaces.

## 3. Nota sobre la narración de voz

- `ELEVENLABS_API_KEY` no se encontraba configurada en el entorno local (`Playcomun-Studio/.env` inexistente).
- Para entregar un MP4 completo, audible y 100% sincronizado desde el primer momento, se generó una pista de locución de referencia en `assets/videos/Video005/voiceover.mp3` normalizada a `-16 LUFS` (`48 kHz` estéreo), mezclada con música electrónica sutil (`bg-music.wav`, volumen `0.06`) y efectos de sonido discretos de `assets/sfx/`.
- Si luego deseás reemplazar la locución por una toma generada con ElevenLabs (voz argentina), solo hay que sustituir `assets/videos/Video005/voiceover.mp3`, ajustar los timestamps en `engines/remotion/src/compositions/Video005/captions.ts` y volver a ejecutar `npm run render:video005`.
