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
5. **No ejecutar renders finales automáticos (`remotion render`) ni renderizar antes de tener la voz en off lista:** dejar la composición compilada, sincronizada y verificada con `tsc --noEmit` para que el usuario haga el render manualmente desde Remotion Studio.

---

## Modalidad alternativa: estilo `anim-cartoon` / `cronicas-arg` (opcional por video)

Además del flujo principal en Remotion (`src/videos/...`), este proyecto permite crear algunos videos de datos curiosos e historia usando la skill **`/anim-cartoon`** o nuestra skill propia **`/cronicas-arg`** (ubicada en `.agents/skills/cronicas-arg/` y empaquetada en `productos/cronicas-arg.zip`). **Ninguno de los dos flujos reemplaza al otro.**

- **Cuándo usar Remotion (`src/videos/`):** datos técnicos con UI, diagramas, código, ondas, hardware o estética *Dark Tech Glow & Vector Motion*.
- **Cuándo usar `anim-cartoon` / `cronicas-arg` (`cartoon/`):** historias reales del mundo y de Argentina, anécdotas históricas, misterios documentados, crónicas políticas/judiciales, situaciones con personajes o metáforas visuales dibujadas.

### Reglas acordadas para videos de crónicas históricas (`/cronicas-arg` / `anim-cartoon`)

1. **Duración:** alrededor de **1 minuto** (sin superar **1:30**).
2. **Tono y estructura:** serio, atrapante y documental (sin chistes forzados), siguiendo la **estructura narrativa de 7 actos** documentada en `cartoon/IDEAS-CRONICAS-ARG.md`. Aprobar siempre el guion con el usuario antes de generar la voz.
3. **Portada 1080×1920 para Reels/TikTok:** cada video debe incluir su `CoverFrame.tsx` (`Tech<NN>Cover`) en zona segura y 2 frames embebidos al inicio (`defaultCoverFrames: 2`).
4. **Cierre:** fade-out sobrio con pregunta final para comentarios (**sin** `BrandOutroCTA` / *"Seguime para más historias"*).
5. **Previsualización:** registrar en `src/Root.tsx`, verificar con `npx tsc --noEmit` y **no ejecutar `remotion render` automático**.

### Estructura y flujo para un video `anim-cartoon`

1. **Carpeta del video:** `cartoon/<NN>-<slug>/` (por ejemplo `cartoon/37-primer-mouse-madera/`).
2. **Voz del canal (ElevenLabs) o Cartesia:**
   - Para mantener la voz oficial del canal (`htFfPSZGJwjBv1CL0aMD`), generar el MP3 y timestamps con `generate:voice` y luego inicializar/sincronizar la escena con el puente del proyecto:
     ```bash
     npm run generate:voice -- --slug <slug> --file cartoon/<NN>-<slug>/guion.txt --timestamps-out cartoon/<NN>-<slug>/timestamps.json
     npm run cartoon:init -- --slug <NN>-<slug> --audio public/audio/<slug>-voice.mp3 --timestamps cartoon/<NN>-<slug>/timestamps.json
     ```
   - Alternativamente, se puede usar `voz.py` de `anim-cartoon` si se prefiere Cartesia.
3. **Escena, validación y sonido:** seguir los pasos de la skill `/anim-cartoon` (`platos/*.js`, `historia.js`, `corto.mjs check`, `corto.mjs foto --franja`, `sonido.py` y `mezcla.py`).
4. **Entrega final:** copiar o guardar el máster final en `out/<NN>-<slug>-cartoon.mp4` para mantener todos los videos terminados del canal en `out/`.
5. **No tocar** `src/videos/`, `package.json` ni los renders previos de Remotion al producir un video en `cartoon/`.
