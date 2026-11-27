# PRODUCTION.md — Flujo de Producción y Responsabilidades

> Derivado de `PLAYCOMUN_STUDIO_MASTER.md` (Secciones 4 y 7).

## 1. División de responsabilidades (aprobado / propuesto)
- **Director (humano):** selecciona temas, aprueba guion/storyboard, autoriza el resultado final, publica manualmente en redes y consulta estadísticas manualmente.
- **ChatGPT (estrategia y creatividad):** investiga tendencias, redacta estrategia, guiones, storyboards, prompts y copy.
- **Antigravity (implementación técnica y QA):** selecciona el motor adecuado (`HyperFrames` o `Remotion`), integra recursos autorizados, anima, renderiza, ejecuta controles técnicos/visuales y genera el informe de calidad.

## 2. Flujo propuesto de punta a punta
`idea` → `investigación` → `aprobación del tema` → `guion` → `storyboard` → `aprobación creativa` → `elección de motor` → `implementación` → `render` → `auditoría` → `correcciones` → `aprobación humana` → `publicación manual` → `análisis manual`.

## 3. Convenciones propuestas por producción (a automatizar en Fase 5.4)
- **Identificador:** `PC-YYYYMMDD-SERIE-NNN` (conservando el ID si se reprograma la fecha de publicación).
- **Ubicación:** `productions/YYYY/MM/PC-YYYYMMDD-SERIE-NNN/` y entregables en `exports/YYYY/MM/PC-YYYYMMDD-SERIE-NNN/`.
- **Entregables por video:** `video.mp4`, `cover.png`, `caption.txt`, `subtitles.srt` (si hay narración), `metadata.json` y `quality-report.md`.
- **Workflows conceptuales (Fase 5.4):** `/investigar`, `/guion`, `/storyboard`, `/producir`, `/portada`, `/renderizar`, `/auditar`, `/publicar` (este último solo empaqueta entregables, nunca publica vía API).
