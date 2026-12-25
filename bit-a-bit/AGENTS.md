# Reglas de producción — `bit-a-bit`

## Organización y flujo de trabajo

- **Compositions en `src/Root.tsx`**: cada video se registra como una composición independiente (`video1`, `video2`, etc.) para previsualizar todos en Remotion Studio (`npm run dev`).
- **Salida exclusiva en `renders/`**: todos los `.mp4` finales se exportan directamente a `renders/` (ej. `renders/video1.mp4`, `renders/video2.mp4`), sin mezclarlos con `src/` ni `public/`.
- **Audios centralizados por video**: todas las locuciones y SFX viven en `public/audio/videoX/`.
- **Thumbnail integrada**: cada video comienza con `ThumbnailIntro` (~0.5s = 30 frames a 60fps) con frame 0 limpio y `MascotBot` quieto en `idle` + `normal` para elegir como portada en TikTok.
- **CTA fijo obligatorio en todos los guiones/cierres**:
  > `"Guardalo para cuando te toque codear y seguime para más código."`
- **Criterio técnico senior obligatorio**:
  - Mostrar siempre la mejor solución real de producción, incluyendo matices y trade-offs cuando correspondan; nunca enseñar parches malos.

## Voz en off obligatoria (ElevenLabs)

Siempre que se cree o actualice un video dentro de `bit-a-bit`, se debe generar el audio de voz en off usando esta configuración fija (definida también en `voiceover.config.json`):

- **voice_id:** `htFfPSZGJwjBv1CL0aMD` (*Antonio - Confident, Gentle and Clear*)
- **model_id:** `eleven_v4_turbo`
- **language_code:** `es`
- **speed:** `1.05`
- **output_format:** `mp3_44100_128`
- **fps:** `60`

### Cómo generar el audio y sincronizar el video

1. Generar el MP3 en `public/audio/videoX/voiceover.mp3` usando el script del proyecto:
   ```bash
   npm run generate:voice -- --out public/audio/videoX/voiceover.mp3 --text "..." --timestamps-out data/videoX-timestamps.json
   ```
2. Ajustar `totalFrames`, `TIMING` y `MASCOT_CUES` a los timestamps reales del MP3, sumando `0.5s` (`30f`) de `ThumbnailIntro`.
3. No modificar ni romper videos anteriores al trabajar en uno nuevo.
