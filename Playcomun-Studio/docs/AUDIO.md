# AUDIO.md — Estrategia Sonora, Narración y Subtítulos

> Actualizado en Fase 5.3 conforme a `PLAYCOMUN_STUDIO_MASTER.md` y `docs/VALIDACIONES.md`.

## 1. Decisiones aprobadas
- **Narración (`VAL-03`):** las voces se generan manualmente en ElevenLabs y el director provee los archivos de audio por producción. **No se implementa integración con la API de ElevenLabs.**
- **Audio híbrido:** voz en off cuando aporta comprensión; música, texto y SFX en piezas rápidas; toda pieza debe entenderse sin sonido.
- **Subtítulos karaoke:** sincronización palabra por palabra (`KaraokeCaptions`) en Work Sans SemiBold, texto `#111111` y resaltado `#7C3AED`, alimentados por JSON de timestamps controlados.
- **Biblioteca sonora nueva (`VAL-05`):** no reutilizar audios antiguos sin licencia comercial verificada.

## 2. Infraestructura y biblioteca inicial (`assets/music/`, `assets/sfx/`, `assets/audio-config.json`)
- **Música de prueba original (48 kHz):** `assets/music/tech-editorial-bed-40s.wav` (síntesis original interna, libre de derechos).
- **Efectos originales (48 kHz):** `whoosh.wav`, `click.wav`, `pop.wav`, `impact.wav`, `riser.wav`, `chime.wav`, `typing.wav`.
- **Objetivos de mezcla (`assets/audio-config.json`):** `48 kHz`, AAC estéreo, `-14 LUFS` integrados orientativos, pico máximo `-1 dBTP`, música atenuada bajo voz (`0.06` ducked / `0.16` base) y SFX al `0.24`.
