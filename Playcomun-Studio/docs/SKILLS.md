# SKILLS.md — Inventario Real de Skills Instaladas

> Auditoría realizada en Fase 5.2 sobre `j:\PROYECTOS\Hyperframes\.agents\skills\` (workspace) y `C:\Users\Facundo-PC\.gemini\config\skills\` (entorno global).

## 1. Ubicación verificada de skills en Antigravity
- **Nivel workspace:** `j:\PROYECTOS\Hyperframes\.agents\skills\` (47 carpetas + `skills-lock.json` en la raíz del workspace). *No existe `.agent/`; la ruta real del workspace es `.agents/skills/`.*
- **Nivel global:** `C:\Users\Facundo-PC\.gemini\config\skills\` y plugins en `C:\Users\Facundo-PC\.gemini\config\plugins\`.
- **Política:** reutilizar las skills existentes sin duplicarlas dentro de `Playcomun-Studio/`.

## 2. Skills principales relevantes para Playcomun Studio

| Skill | Ubicación / Alcance | Versión | Aplicación concreta en Playcomun Studio |
| --- | --- | --- | --- |
| `hyperframes` | `.agents/skills/hyperframes` (workspace) | CLI `0.9.102` | Punto de entrada y enrutamiento de workflows HyperFrames. |
| `hyperframes-core` | `.agents/skills/hyperframes-core` (workspace) | CLI `0.9.102` | Contrato HTML/DOM (`data-composition-id`, `data-start`, `data-duration`, `window.__timelines`, reglas de determinismo y lint). |
| `hyperframes-cli` | `.agents/skills/hyperframes-cli` (workspace) | CLI `0.9.102` | Loop de desarrollo: `doctor`, `lint`, `check`, `snapshot`, `preview`, `render`. |
| `hyperframes-animation` | `.agents/skills/hyperframes-animation` (workspace) | CLI `0.9.102` | Reglas atómicas GSAP, transiciones, blueprints y adaptadores (GSAP, Lottie, Three.js, CSS, WAAPI). |
| `hyperframes-keyframes` | `.agents/skills/hyperframes-keyframes` (workspace) | CLI `0.9.102` | Animaciones seek-safe, cámaras, máscaras, SVG y diagnóstico de keyframes. |
| `hyperframes-audio` | `.agents/skills/hyperframes-audio` (workspace) | CLI `0.9.102` | Mezcla, ducking bajo voz en off y automatización de audio en HyperFrames. |
| `hyperframes-creative` | `.agents/skills/hyperframes-creative` (workspace) | CLI `0.9.102` | Dirección creativa, storyboards y ritmo audiovisual. |
| `hyperframes-registry` | `.agents/skills/hyperframes-registry` (workspace) | CLI `0.9.102` | Catálogo local de primitivos y bloques reutilizables. |
| `remotion-best-practices` | `.agents/skills/remotion-best-practices` (workspace) | `4.0.539` | Router maestro de buenas prácticas de Remotion. |
| `remotion-create` | `.agents/skills/remotion-create` (workspace) | `4.0.539` | Scaffolding, `<Composition>`, layout vertical y preview en Studio. |
| `remotion-markup` | `.agents/skills/remotion-markup` (workspace) | `4.0.539` | Reglas de marcado React, animaciones por frame y efectos en Remotion. |
| `remotion-render` | `.agents/skills/remotion-render` (workspace) | `4.0.539` | Exportación CLI (`remotion render`, `remotion still`, códecs). |
| `remotion-captions` | `.agents/skills/remotion-captions` (workspace) | `4.0.539` | Contrato `@remotion/captions` para subtítulos karaoke palabra por palabra. |
| `remotion-multimedia` | `.agents/skills/remotion-multimedia` (workspace) | `4.0.539` | Procesamiento multimedia y metadatos. |
| `remotion-studio` | `.agents/skills/remotion-studio` (workspace) | `4.0.539` | Previsualización interactiva en Remotion Studio. |
| `emil-design-eng` | `.agents/skills/emil-design-eng` y global | N/D | Criterios de polish, curvas `ease-out`, fisicalidad (`scale 0.94 -> 1`) y revisión de motion UI. |
| `animation-performance` | `.agents/skills/animation-performance` (workspace) | N/D | Reglas de rendimiento (animar solo `transform`/`opacity`). |
| `animation-vocabulary` | `.agents/skills/animation-vocabulary` (workspace) | N/D | Lenguaje compartido de motion design. |
| `motion-graphics` / `faceless-explainer` / `embedded-captions` / `media-use` | `.agents/skills/` (workspace) | N/D | Workflows especializados de piezas cortas, explicadores, subtítulos y tratamiento de medios. |
| `antislop` / `impeccable` | Global (`config/plugins/anti-slop` y `config/skills/impeccable`) | N/D | Filtro de calidad visual para evitar estética genérica de IA. |

## 3. Limitaciones registradas
- `hyperframes` CLI no está instalado globalmente; se ejecuta mediante `npx --yes hyperframes` (cacheado en `_npx`).
- `whisper-cpp`, `Kokoro TTS` y `MusicGen` no están instalados (opcionales; afectan `hyperframes transcribe` y síntesis local).
