# Playcomun Studio

Sistema interno, modular y semiautomatizado para la producción audiovisual de **Playcomun** (Reels educativos, tecnológicos, informativos y demostrativos), operado mediante agentes de Antigravity con **HyperFrames** y **Remotion**.

## Estado actual
- **Fase actual:** `5.2 — Inicialización y Auditoría Técnica`
- **Documento maestro:** [`../doc/PLAYCOMUN_STUDIO_MASTER.md`](../doc/PLAYCOMUN_STUDIO_MASTER.md) (conservado sin modificaciones)
- **Informe de auditoría:** [`reports/FASE_5_2_AUDITORIA.md`](reports/FASE_5_2_AUDITORIA.md)

## Estructura del proyecto
```text
Playcomun-Studio/
├── AGENTS.md                 # Punto de entrada y reglas para agentes
├── README.md                 # Guía general del proyecto
├── .gitignore                # Exclusiones de dependencias, cachés y renders
├── .env.example              # Plantilla de variables futuras (sin secretos)
├── docs/                     # Documentación permanente derivada del Master
├── design-system/            # Tokens, componentes, escenas, plantillas y transiciones (Fase 5.3)
├── assets/                   # Recursos compartidos de marca, fuentes, audio e iconos
├── engines/                  # Configuraciones independientes de HyperFrames y Remotion
├── editorial/                # Calendario, ideas, investigación y métricas manuales
├── productions/              # Producciones individuales por fecha/serie
├── exports/                  # Entregables finales para publicación manual
├── scripts/                  # Scripts de scaffold, render y validación (Fase 5.4)
├── tests/smoke/              # Pruebas técnicas mínimas de ambos motores
└── reports/                  # Informes técnicos y auditorías
```

## Requisitos verificados
- **Node.js:** `v24.15.0` / **npm:** `11.12.1`
- **FFmpeg / FFprobe:** `9.0.2-full_build`
- **Chrome:** instalado en el sistema (`chrome.exe`)
- **HyperFrames:** `0.9.102` (vía `npx --yes hyperframes`)
- **Remotion:** `4.0.539` (instalado localmente en `engines/remotion`)

## Ejecución de pruebas técnicas (Smoke Tests)
- **HyperFrames:**
  ```powershell
  cd tests/smoke/hyperframes
  npx --yes hyperframes check
  npx --yes hyperframes render --quality looks --output ../output/smoke-hyperframes.mp4
  ```
- **Remotion:**
  ```powershell
  cd engines/remotion
  npm run render:smoke
  ```
