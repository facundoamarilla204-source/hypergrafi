# Stickman Videos — Guía de Producción (2D y 3D sin narrador)

Estudio de animaciones **Stickman 2D y 3D** basado en la skill `/anim-cartoon` y **Remotion Studio** (1080×1920 vertical o 1920×1080 horizontal, 30 fps).

## Reglas Creativas (OBLIGATORIAS)
1. **CERO narrador, CERO voces en off, CERO diálogos hablados.**
   - No usar ElevenLabs, Cartesia ni ningún TTS.
   - En escenas del motor `/anim-cartoon`, pasar siempre `palabras: []` y `subtitulos: false`, y definir todos los tiempos directamente en segundos.
2. **Narrativa 100% visual y sonora:**
   - La historia se cuenta exclusivamente con **animación, poses, movimientos exagerados, expresiones faciales, reacciones (`!`, `?`, sudor, corazones, chispas), música, efectos de sonido (SFX) y textos breves en pantalla** (1–4 palabras tipo título, cartel temporal, onomatopeya o remate).
3. **Formatos soportados:**
   - **Stickman 2D**: usando `<Stickman2D>` (SVG articulado con expresiones, poses, caminar, saltar, props y reacciones) + animaciones de Remotion (`spring`, `interpolate`).
   - **Stickman 3D / Cartoon 3D**: usando el motor de `/anim-cartoon` (`public/motor/src/motor.js`, Three.js con tinta negra, platós 3D, iluminación, cámara dinámica y efectos) puenteado a Remotion con `<Scene3DFrame>`.
   - **Híbrido 2D + 3D**: escenario 3D en `<Scene3DFrame>` + overlays 2D (`<Stickman2D>`, `<OnScreenText>`, reacciones, transiciones).

## Diseño Canónico de BLACK (INNEGOCIABLE)
- **Referencia oficial:** `assets/black-character-sheet.png` (y composición `black-character-sheet`).
- **Cabeza:** círculo blanco grisáceo claro (`#DFDFDF`) con contorno negro grueso y sólido, proporción idéntica al torso.
- **Rostro:** dos ojos circulares blancos con pupilas negras centradas, cejas negras finas y arqueadas, boca simple de trazo negro. **Sin brillos extra en ojos, sin detalles de IA ni estilo cyberpunk.**
- **Cuerpo y extremidades:** líneas negras finas y limpias con articulaciones redondeadas, sin guantes gruesos, sin ropa, sin hoodies ni auriculares.
- **Accesorio identificador:** banda rectangular roja (`#E52B2B`) con leve highlight, **SIEMPRE en la muñeca izquierda anatómica** del personaje (nunca cambiar de brazo ni duplicar).
- **Integración 2D/3D:** trazo plano de alto contraste sobre fondos 3D oscuros con iluminación volumétrica suave, sombra de contacto en el suelo y leve rim light coherente con la luz del entorno.
- **Prohibido:** voces, diálogos, texto, gritos o reinterpretaciones del diseño.

## Reglas Técnicas 3D / Híbrido (ANTI-OCLUSIÓN — OBLIGATORIAS)
Para evitar que un personaje 2D/3D sea tapado o recortado por mallas invisibles o efectos en Three.js:
1. **Todo mesh de efecto inactivo** (humo, polvo, chispas, ondas, partículas) DEBE tener `mesh.visible = false` cuando no está activo; nunca dejarlo en `(0, 0, 0)` con `opacity: 0` y `visible = true`.
2. **Todo material transparente** (`transparent: true` en vidrios, líquidos, humo, polvo, haces de luz, partículas) DEBE llevar `depthWrite: false` para no escribir en el *depth buffer* ni recortar al personaje.
3. **Prioridad de render del personaje 2D híbrido:** el plano del personaje debe llevar `renderOrder = 50` (por encima del escenario y efectos de fondo) y `depthTest: false` (salvo que un objeto de primer plano deba taparlo intencionalmente). Además, las rotaciones del cuerpo (vuelos, caídas, resbalones) deben pivotar sobre la **cadera/centro de masa** y nunca sobre los pies, para que la cabeza nunca se recorte contra el borde del `CanvasTexture`.
4. **Verificación visual obligatoria:** antes de entregar cualquier video nuevo, capturar al menos 4–6 fotogramas clave (`npx remotion still`) cubriendo todas las escenas y comprobar visualmente que el personaje esté completo, visible y bien encuadrado en 9:16.

## Regla de Metodología (OBLIGATORIA)
- **NO renderizar automáticamente los videos MP4** al crear o editar un video (salvo que el usuario lo pida explícitamente).
- El flujo de trabajo para cada video es:
  1. **(Si usa escena 3D `/anim-cartoon`)**: crear `scenes/<slug>/historia.js` (y sus `platos/*.js` si aplica) y compilarla con:
     ```powershell
     npm run prepare:scene -- --slug <slug> --duration <segundos>
     ```
  2. **(Música y SFX)**: usar la biblioteca de 21 SFX ya generada en `public/audio/sfx/` (`whoosh`, `golpe`, `impacto`, `pop`, `ding`, `brillo`, `campana`, `tic`, `boing`, `subida`, `latido`, `garabato`, `cajon`, `error`, `acierto`, `rugido`, `siseo`, `lluvia`, `retumbo`, `fuego`) y generar música procedural cuando haga falta:
     ```powershell
     npm run generate:music -- --out public/audio/music/<slug>.wav --dur <segundos> --animo curioso --bpm 108 --bucle
     ```
  3. **Composición en Remotion**: crear `src/videos/<Nombre>.tsx` usando `<Scene3DFrame>`, `<Stickman2D>`, `<OnScreenText>` y `<AudioTimeline>`, y registrarla en `src/Root.tsx`.
  4. **Validar TypeScript**: ejecutar `npm run typecheck`.
  5. **Previsualización**: el usuario abre **Remotion Studio** (`npm run dev`), revisa cuadro a cuadro y renderiza manualmente cuando esté conforme.

## Comandos Rápidos
```powershell
# Abrir Remotion Studio para previsualizar y renderizar manualmente
npm run dev

# Preparar una escena 3D de /anim-cartoon para Remotion Studio
npm run prepare:scene -- --slug mi-prueba --duration 20

# Generar música procedural (ánimos: curioso | misterio | epico | nostalgia)
npm run generate:music -- --out public/audio/music/tema.wav --dur 30 --animo curioso --bpm 110 --bucle

# Regenerar la biblioteca de 21 SFX procedurales en public/audio/sfx/
npm run generate:sfx

# Verificar TypeScript
npm run typecheck

# Render manual (cuando el usuario lo pida)
npx remotion render src/index.ts <composition-id> renders/<composition-id>.mp4 --gl=angle
```
