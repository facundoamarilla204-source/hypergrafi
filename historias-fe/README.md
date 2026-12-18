# Historias de Fe — Proyecto Unificado de Remotion

Proyecto único de Remotion para toda la serie vertical **Historias de Fe** (`1080×1920`, `60 fps`), con ilustraciones vectoriales 100% SVG animadas y duración dinámica calculada desde el audio de cada video.

## Estructura

```text
historias-fe/
├── public/
│   └── videos/
│       └── video1/
│           ├── audio.mp3       # Voz en off principal (100% volumen, define duración)
│           ├── musica.mp3      # Música de fondo (12% volumen, fade-in/fade-out)
│           └── sfx/            # Efectos opcionales
└── src/
    ├── Root.tsx                # Registro en <Folder name="Historias-de-Fe"> (video1, video2, ...)
    ├── shared/                 # UIFrame, Subtitles, AudioTracks, fonts, audioUtils
    └── videos/
        └── video1/             # Video 1: Jesús calma la tormenta (Marcos 4:39)
            ├── Video1.tsx
            ├── config.ts
            └── components/     # StormSky, OceanWaves, BoatIllustration, JesusCharacter, GoldenLight
```

## Comandos

```bash
# Abrir Remotion Studio con todos los videos en el sidebar izquierdo
npm run dev

# Verificar TypeScript y ESLint
npm run lint

# Renderizar Video 1
npx remotion render video1 out/video1.mp4
```

## Voz oficial de la serie (ElevenLabs)

- **Voz**: `El faraon`
- **Voice ID**: `8mBRP99B2Ng2QwsJMFQl`
- **Modelo**: `eleven_v4_turbo` (**Eleven v4 Turbo**) con etiquetas expresivas automáticas en el guion (`SERIES_VOICE` en `src/shared/theme.ts`)
- **Uso**: generar la voz en off (`audio.mp3`) desde `video3` en adelante.

## Cómo agregar `video2`, `video3`, etc.

1. Creá `src/videos/video2/` (copiando la estructura de `video1`) y `public/videos/video2/`.
2. Registrá `<Composition id="video2" ... />` dentro de `<Folder name="Historias de Fe">` en `src/Root.tsx`.
