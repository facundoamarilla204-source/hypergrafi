# ENVIRONMENT.md — Auditoría del Entorno de Desarrollo

> Datos verificados mediante ejecución real el 27 de noviembre de 2026.

## 1. Sistema y hardware
- **Sistema operativo:** Windows (`Microsoft Windows NT 10.0.26200.0`, `win32 x64`)
- **CPU:** AMD Ryzen 5 5500 (12 hilos @ 3600 MHz)
- **Memoria RAM:** 15.8 GB totales (~5.9 GB disponibles al momento de la auditoría)
- **GPU:** AMD Radeon RX 580 Series (Driver `31.0.21923.11000`)
- **Almacenamiento libre:** Unidad `J:` `235.52 GB` libres · Unidad `C:` `24.10 GB` libres
- **Workspace:** `j:\PROYECTOS\Hyperframes` (proyecto en `j:\PROYECTOS\Hyperframes\Playcomun-Studio`)

## 2. Herramientas verificadas
| Herramienta | Estado | Versión | Ubicación / Notas |
| --- | --- | --- | --- |
| Node.js | VERIFICADO | `v24.15.0` | `C:\Program Files\nodejs\node.exe` |
| npm / npx | VERIFICADO | `11.12.1` | `C:\Program Files\nodejs\npm.ps1` |
| pnpm / yarn / bun | NO INSTALADO | — | Se utiliza `npm` como gestor estándar reproducible |
| Git | VERIFICADO | `2.53.0.windows.2` | `C:\Program Files\Git\cmd\git.exe` |
| Python | VERIFICADO | `3.12.3` | Útil para scripts auxiliares y síntesis de audio de prueba |
| FFmpeg | VERIFICADO | `9.0.2-full_build` | WinGet (`Gyan.FFmpeg`) |
| FFprobe | VERIFICADO | `9.0.2-full_build` | WinGet (`Gyan.FFmpeg`) |
| Google Chrome | VERIFICADO | Instalado | `C:\Program Files\Google\Chrome\Application\chrome.exe` |
| Microsoft Edge | VERIFICADO | Instalado | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` |
| Docker | PARCIAL | `29.9.3` | Instalado, daemon detenido (no requerido para render local) |
| HyperFrames CLI | VERIFICADO | `0.9.102` | Vía `npx --yes hyperframes` (Apache-2.0) |
| Remotion | VERIFICADO | `4.0.539` | Local en `engines/remotion/package.json` |
| whisper-cpp | NO INSTALADO | — | Opcional para transcripción local / karaoke offline |
| Kokoro TTS / MusicGen | NO INSTALADO | — | Opcionales locales; no requeridos en Fase 5.2 |

## 3. Fuentes y variables de entorno
- **Fuentes locales Windows:** `Plus Jakarta Sans` y `Work Sans` **no** están instaladas en el sistema operativo. Se cargan vía `@remotion/google-fonts` en Remotion (y requieren `@font-face` con archivos locales `.woff2` en HyperFrames para cumplir la regla `font_family_without_font_face` y garantizar reproducibilidad offline).
- **Variables de entorno externas:** no existen variables configuradas para ElevenLabs ni APIs de IA (`ELEVENLABS_API_KEY` ausente).
