# MOTION.md — Sistema de Animaciones y Lenguaje de Movimiento

> Derivado de `PLAYCOMUN_STUDIO_MASTER.md` (Secciones 2, 3 y 6) y las skills `hyperframes-animation`, `remotion-best-practices` y `emil-design-eng`.

## 1. Decisiones aprobadas
- **Estilos audiovisuales base (5):**
  1. Tipografía cinética
  2. Motion graphics minimalista
  3. UI Motion Design
  4. Motion graphics editorial
  5. Infografías animadas
  *(Seleccionar según el tema; no imponer 3D ni storytelling ilustrado como base).*
- **Calidad del movimiento:** dinámico y premium, con intención, ritmo y jerarquía; evitar movimiento gratuito o decorativo sin función narrativa.
- **Continuidad visual:** usar transiciones dinámicas (morph, match cut, máscaras, zoom, desplazamientos o cortes limpios) que reutilicen elementos entre escenas cuando corresponda.

## 2. Propuestas técnicas y criterios de ingeniería (pendientes de consolidar en Fase 5.3)
- **Curvas y fisicalidad:** entradas con desaceleración natural (`power3.out` en GSAP / `cubic-bezier(0.22, 1, 0.36, 1)` o `spring` amortiguado en Remotion), evitando aparecer desde `scale(0)` salvo énfasis puntuales (preferir `0.94 -> 1`).
- **Propiedades seguras para rendimiento:** animar exclusivamente `transform` (`x`, `y`, `scale`, `rotation`), `opacity`, `clip-path` y `stroke-dashoffset`. Evitar animar `width`, `height`, `top` o `left`.
- **Determinismo obligatorio:**
  - En **HyperFrames:** una sola línea de tiempo pausada por composición (`window.__timelines["<id>"]`), sin `Date.now()`, `performance.now()` ni `Math.random()` sin semilla, sin `gsap.set` conflictivo sobre `.clip`.
  - En **Remotion:** toda animación derivada exclusivamente de `useCurrentFrame()`, `interpolate()` y `spring()`.
- **Tiempos orientativos:** transiciones de `250–800 ms`; gancho inmediato en el primer segundo; cierre breve de `1–3 s`.
