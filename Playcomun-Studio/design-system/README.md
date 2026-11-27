# Playcomun Studio — Motion Design System v1.0

Guía técnica y creativa del Motion Design System de **Playcomun Studio** (Fase 5.3).

## 1. Fuente única de verdad (Design Tokens)
- **Archivo maestro:** [`tokens/tokens.json`](tokens/tokens.json)
- **Adaptador HyperFrames (CSS + `@font-face` locales):** [`tokens/tokens.css`](tokens/tokens.css)
- **Adaptador Remotion (TypeScript + `FontFace` local):** [`../engines/remotion/src/design-system/tokens.tsx`](../engines/remotion/src/design-system/tokens.tsx)

### Paleta oficial aprobada (`VAL-02`)
| Token | Hex | Uso principal |
| --- | --- | --- |
| `background` | `#FFFFFF` | Fondo predominante (Light Mode) |
| `primary` | `#7C3AED` | Acento institucional, énfasis, CTA, karaoke activo |
| `secondary` | `#A78BFA` | Barras secundarias, detalles y acentos suaves |
| `surface` | `#F5F3FF` | Superficies editoriales, tarjetas y cierres suaves |
| `text` | `#111111` | Titulares y lectura de alto contraste |

### Tipografía local (`assets/fonts/`, SIL OFL 1.1)
- **Plus Jakarta Sans:** `800` (ganchos `100–144 px`, datos `120–180 px`), `700` (títulos `72–96 px`).
- **Work Sans:** `600` (subtítulos `48–60 px`, etiquetas `28–36 px`), `500` (explicación `40–48 px`).
- **Piso mínimo:** `28 px` en composiciones `1080 × 1920`.

### Zonas seguras configurables (Instagram Reels)
- `top: 220px`, `bottom: 360px`, `left: 76px`, `right: 136px`.
- Guía visual `SafeAreaGuide` disponible en previsualización y excluida automáticamente durante el render final.

---

## 2. Biblioteca de 12 Componentes

| # | Componente | Propósito | Variantes | Estado Remotion | Estado HyperFrames |
| --- | --- | --- | --- | --- | --- |
| 1 | `KineticTitle` | Titulares y ganchos con palabras destacadas | `mask`, `words`, `stagger`; `hook` / `title` | Implementado (`TypographyAndCaptions.tsx`) | Implementado (`catalog/index.html` + GSAP) |
| 2 | `KaraokeCaptions` | Subtítulos palabra por palabra por timestamps JSON | Claro / Invertido, máx. 2 líneas | Implementado (`TypographyAndCaptions.tsx`) | Implementado (timeline GSAP sincronizado) |
| 3 | `AnimatedCounter` | Contadores numéricos con formato regional (`es-AR`) | Prefijo, sufijo, decimales, moneda | Implementado (`DataViz.tsx`) | Implementado (tween GSAP `onUpdate`) |
| 4 | `AnimatedChart` | Visualización matemática proporcional de datos | `bar`, `line`, punto destacado | Implementado (`DataViz.tsx`) | Implementado (SVG + `scaleY` / `strokeDashoffset`) |
| 5 | `ComparisonCard` | Comparativas antes/después o dos opciones | `horizontal`, `vertical`, énfasis | Implementado (`LayoutAndCards.tsx`) | Implementado (`.comp-row` / `.comp-card`) |
| 6 | `FeatureCard` | Tarjetas editoriales con icono y métrica opcional | Individual, grupo escalonado, `surface`/`white` | Implementado (`LayoutAndCards.tsx`) | Implementado (`.feature-card` + stagger) |
| 7 | `BrowserMockup` | Demostración web con marco discreto y zoom/cursor | Zoom configurable, cursor opcional | Implementado (`MockupsAndBrand.tsx`) | Implementado (`.browser` + zoom GSAP) |
| 8 | `PhoneMockup` | Demostración móvil responsive minimalista | Inclinación inicial, zoom interno | Implementado (`MockupsAndBrand.tsx`) | Implementado (`.phone` + rotación GSAP) |
| 9 | `AnimatedIcon` | Iconografía SVG coherente (10 iconos base) | `draw`, `scale`, `fade` | Implementado (`LayoutAndCards.tsx`) | Implementado (`.icon-box` + SVG) |
| 10 | `SceneTransition` | Continuidad entre escenas sin frames negros | `cut`, `slide`, `mask`, `zoom` | Implementado (`MockupsAndBrand.tsx`) | Implementado (clips temporales + GSAP) |
| 11 | `BrandSignature` | Presencia discreta de `logo.png` y `otter.png` oficiales | `logo`, `otter`, `combined` | Implementado (`MockupsAndBrand.tsx`) | Implementado (`./assets/logos/logo.png` y `otter.png`) |
| 12 | `InteractionCTA` | Cierre con una acción principal (hold ≥2 s) | `save`, `share`, `comment`, `follow` | Implementado (`MockupsAndBrand.tsx`) | Implementado (`.cta-pill` + cierre ≥2.5 s) |

### Ejemplos de uso rápido
**Remotion:**
```tsx
import { KineticTitle, AnimatedCounter } from "./design-system/components";
<KineticTitle text="¿Cómo escala tu negocio?" highlightWords={["escala"]} level="hook" variant="words" />
<AnimatedCounter from={0} to={125000} prefix="$ " label="Ejemplo regional" />
```
**HyperFrames:**
```html
<section id="s1" class="clip" data-start="0" data-duration="4">
  <h1 id="s1-title" class="h-hook">¿Cómo <span class="violet">escala</span> tu negocio?</h1>
</section>
```

## 3. Comandos de renderizado y pruebas
- **Catálogo Remotion (38 s):** `cd engines/remotion && npm run render:catalog`
- **Pruebas individuales Remotion:** `cd engines/remotion && npm run still:tests`
- **Check y Catálogo HyperFrames (38 s):** `cd engines/hyperframes && npm run check:catalog && npm run render:catalog`
