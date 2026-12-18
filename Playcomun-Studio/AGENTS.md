# AGENTS.md — Playcomun Studio

## 1. Propósito del proyecto
**Playcomun Studio** es un sistema interno, modular, centralizado y semiautomatizado para la producción audiovisual de **Playcomun**, orientado a contenido educativo diario en formato vertical (principalmente Instagram Reels) para emprendedores y comerciantes.

**No es** una aplicación web, un SaaS, un panel administrativo ni un editor para usuarios finales.

## 2. Fuente de verdad y jerarquía documental
1. **Documento maestro (inmutable sin aprobación del director):** [`../doc/PLAYCOMUN_STUDIO_MASTER.md`](../doc/PLAYCOMUN_STUDIO_MASTER.md) — consolida las 30 decisiones aprobadas (Secciones 1–4) y separa explícitamente las propuestas técnicas y validaciones pendientes (Secciones 5–9).
2. **Ante cualquier conflicto:** prevalece siempre una **decisión aprobada** sobre una recomendación técnica.
3. **Orden de lectura recomendado para agentes:**
   1. `AGENTS.md` (este archivo)
   2. `../doc/PLAYCOMUN_STUDIO_MASTER.md`
   3. `docs/ARCHITECTURE.md` y `docs/ENVIRONMENT.md`
   4. `docs/SKILLS.md`
   5. `docs/BRAND.md`, `docs/EDITORIAL.md`, `docs/MOTION.md`, `docs/AUDIO.md`
   6. `docs/PRODUCTION.md` y `docs/QUALITY.md`

## 3. Reglas operativas obligatorias
- **Uso obligatorio de skills:** antes de diseñar, animar, renderizar o auditar con HyperFrames o Remotion, consultar las skills instaladas en `../.agents/skills/` (workspace) y en el entorno global (ver `docs/SKILLS.md`).
- **Selección libre de motor:** elegir entre **HyperFrames** o **Remotion** por cada video justificando calidad, complejidad, recursos y tiempo. No imponer un motor fijo por serie.
- **Identidad visual aprobada:** Light Mode (blanco predominante, violeta `#7C3AED`, texto oscuro), Plus Jakarta Sans + Work Sans. No rediseñar ni sustituir el logo original ni la nutria original por assets genéricos.
- **Aprobación humana obligatoria:** ningún video, cambio estratégico o publicación se considera aprobado sin autorización expresa del director.
- **Publicación y métricas manuales:** nunca implementar APIs de publicación automática, scraping de métricas, dashboards web ni bases de datos.
- **Veracidad en auditorías:** si una comprobación no puede ejecutarse, marcarla como `PENDIENTE` o `BLOQUEADO`, nunca como aprobada.
- **Seguridad:** no commitear ni exponer credenciales, claves API ni archivos `.env`.

## 4. Alcance por fases
- **Fase 5.1:** Documento maestro (completado).
- **Fase 5.2:** Inicialización, auditoría técnica, documentación, arquitectura base y smoke tests (fase actual).
- **Fase 5.3:** Design System audiovisual mínimo y tokens validados.
- **Fase 5.4:** Workflows de scaffold, render y auditoría.
- **Fase 5.5:** Piloto Daily real.
- **Fase 5.6:** Validación y operación diaria.

## 5. Configuración de Voz y Audio (ElevenLabs CLI)
Al generar locuciones (`voiceover`) para producciones de `Playcomun-Studio` usando el CLI de **ElevenLabs** (`elevenlabs text-to-speech convert`, autenticado vía OAuth en Windows Credential Manager y configurado en `voiceover.config.json`), usar siempre esta configuración por defecto salvo que el director indique lo contrario:
- **Voice ID:** `qnvusyIjzlSoWYJ0C2Nm` (`Facundo - Rhythmic and Expressive`)
- **Modelo (`--model-id`):** `eleven_v4_turbo` (Eleven v4 Turbo)
- **Carpeta de salida de audios:** `assets/audio/`
