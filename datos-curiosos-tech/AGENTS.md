# Configuración de Voz y Audio — `datos-curiosos-tech`

Al generar locuciones (voiceover) para los videos de esta carpeta usando el CLI de **ElevenLabs** (`elevenlabs text-to-speech convert`), usar siempre esta configuración por defecto salvo que el usuario indique lo contrario:

- **Voice ID:** `htFfPSZGJwjBv1CL0aMD`
- **Modelo (`--model-id`):** `eleven_v4_turbo` (Eleven v4 Turbo)
- **Carpeta de salida de audios:** `public/audio/`
- **Sincronización con escenas:** luego de guardar el `.mp3` en `public/audio/`, ejecutar el script correspondiente (`node scripts/sync-audio.mjs <preset>` / `npm run sync:<preset>`).
