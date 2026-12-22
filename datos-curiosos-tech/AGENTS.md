# Reglas de producción — `datos-curiosos-tech`

## Voz en off obligatoria (ElevenLabs)

Siempre que se cree o actualice un video dentro de `datos-curiosos-tech`, se debe generar el audio de voz en off usando esta configuración fija (definida también en `src/theme/voice.ts`):

- **voice_id:** `htFfPSZGJwjBv1CL0aMD` (*Antonio - Confident, Gentle and Clear*)
- **model_id:** `eleven_v4_turbo`
- **language_code:** `es`
- **speed:** `1.05`
- **output_format:** `mp3_44100_128`
- **fps:** `60`

### Cómo generar el audio y sincronizar el video

1. Generar el MP3 en `public/audio/<slug>-voice.mp3` usando el script del proyecto (o el CLI/MCP de ElevenLabs `elevenlabs text-to-speech convert` con los mismos parámetros):
   ```bash
   npm --prefix datos-curiosos-tech run generate:voice -- --slug <slug> --file <ruta-guion.txt>
   ```
   *(También acepta `--text "..."`, `--out public/audio/...` y `--timestamps-out ...`)*.
2. Verificar la duración real del audio generado y los timestamps por párrafo/palabra a `60fps` (para presets anteriores también está disponible `node scripts/sync-audio.mjs <preset>` / `npm run sync:<preset>`).
3. En `src/videos/<NN>-<slug>/script.ts`:
   - Mantener `voiceover.enabled: true` y `voiceover.src: "audio/<slug>-voice.mp3"`.
   - Ajustar `totalFrames`, `SCENES` y `SUBTITLES` a los timestamps reales del MP3, dejando un respiro final limpio en `BrandOutroCTA`.
4. No modificar ni romper videos anteriores al trabajar en uno nuevo.
