# Studio-Roblox — Guía de Producción

Canal de YouTube de videos verticales **3D estilo Roblox** (1080×1920, 30 fps) usando la skill `/roblox`, con **voz en off de ElevenLabs** y **previsualización/edición en Remotion Studio**.

## Regla de Metodología (OBLIGATORIA)
- **NO renderizar automáticamente los videos MP4** al crear o editar un video (salvo que el usuario lo pida explícitamente).
- El flujo de trabajo es:
  1. Crear/editar la escena 3D en `scenes/<slug>/` (con `template.html` o escena custom + `spec.json`).
  2. Generar la voz en off con ElevenLabs (`npm run generate:voice`) → guarda el MP3 en `public/audio/<slug>/voiceover.mp3` y los timestamps en `data/<slug>-timestamps.json`.
  3. Preparar la escena para Remotion (`npm run prepare:scene -- --slug <slug> --spec scenes/<slug>/spec.json`).
  4. Registrar la composición en `src/videos/<Nombre>.tsx` y `src/Root.tsx` usando `<Scene3DFrame>`, `<Audio>` y `<CaptionsOverlay>`.
  5. Verificar `npm run typecheck`.
  6. El usuario abre **Remotion Studio** (`npm run dev`), previsualiza cuadro a cuadro y renderiza manualmente cuando esté conforme.

## Comandos Rápidos
```powershell
# Abrir Remotion Studio para previsualizar y renderizar manualmente
npm run dev

# Generar voz en off con ElevenLabs + timestamps a 30fps
npm run generate:voice -- --slug video01 --file scenes/video01/guion.txt --timestamps-out data/video01-timestamps.json

# Compilar escena Roblox (spec + template) para Remotion Studio
npm run prepare:scene -- --slug video01 --spec scenes/video01/spec.json

# Verificar TypeScript
npm run typecheck
```
