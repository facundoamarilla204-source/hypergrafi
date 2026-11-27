# ARCHITECTURE.md — Arquitectura Modular Centralizada

> Actualizado en Fase 5.3 con tokens, assets compartidos y exportación estandarizada.

## 1. Separación de capas
- **Capa compartida:** `docs/`, `design-system/tokens/` (`tokens.json`, `tokens.css`), `assets/` (`logos`, `mascot`, `fonts`, `icons`, `images`, `music`, `sfx`, `INVENTORY.json`, `audio-config.json`), `editorial/`, `productions/`, `exports/`, `reports/`.
- **Motor Remotion (`engines/remotion/`):** `Config.setPublicDir("../../assets")` consume directamente los assets compartidos sin duplicación. Exportación estandarizada: `H.264`, `yuv420p`, `bt709`, `1080×1920`, `30 FPS`, `AAC 48 kHz`.
- **Motor HyperFrames (`engines/hyperframes/`):** scripts fijados a `hyperframes@0.9.102` en `engines/hyperframes/package.json`. Acceso a recursos compartidos sin duplicación mediante junction NTFS `catalog/assets -> ../../assets`.
- **Contratos compartidos:** los 12 componentes documentados en `design-system/README.md` mantienen paridad de tokens, proporciones y comportamiento visual entre ambos motores sin forzar abstracciones artificiales.
