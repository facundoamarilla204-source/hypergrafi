---
name: roblox-historias
description: Crea animaciones verticales 3D (1080x1920) de historias divertidas y de suspenso amigable para chicos y jóvenes en escuela o casa, con personajes blocky expresivos, contadores flotantes sobre la cabeza, cambios de color mágicos y subtítulos pop de retención. Úsala con /roblox-historias.
---

# /roblox-historias

```
┌──────────────────────────┐
│  [ 0 ]   [ 99! ]   [ 1 ] │  contadores flotantes sobre cada cabeza
│  ┌────────────────────┐  │  pizarrón escolar editable
│  │ REGLA: NO MENTIR   │  │
│  └────────────────────┘  │
│    \o/    (•_•;)   \o/   │  compañeros señalan + protagonista nervioso
│   ┌███┐   ┌▟█▙┐   ┌███┐  │  pupitres, mochila, globo, reloj
│         ¡ATRAPADO!       │  subtítulo pop blanco/dorado
└──────────────────────────┘
```

## Propósito y público
Skill diseñada para **canales faceless de historias virales estilo Roblox** (YouTube Shorts, TikTok, Instagram Reels) en **español neutro**, enfocada en relatos cortos con "reglas mágicas o raras" en ambientes amigables (escuela, casa, dormitorio) aptos para niños y adolescentes.

## Primer uso
```bash
SKILL_DIR="<carpeta de esta skill>"
KIT=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","kit")))' "$SKILL_DIR")
[ -s "$KIT/vendor/gsap.min.js" ] && [ -d "$KIT/node_modules/three" ] || bash "$KIT/setup.sh"
```
Requiere Python 3, Node.js y FFmpeg.

## Flujo rápido (5 pasos)
1. **Regla e historia:** Define 1 a 3 frases cortas (`lines`), el texto del pizarrón (`board`) y los colores de tu personaje (`hoodie`, `beanie`, `hairLie`).
2. **Spec:** Crea un archivo `<nombre>.historia.json`.
3. **Capturas rápidas:** `python3 "$SKILL_DIR/build.py" <spec.json> --snap 1.4,3.2,4.8`.
4. **Render:** `python3 "$SKILL_DIR/build.py" <spec.json>` (o previsualiza cuadro a cuadro en Remotion Studio).
5. **Audio:** Añade voz en off narrativa en español neutro y efectos cómicos de pop/alerta.

## Parámetros de `spec.json`
```json
{
  "lines": ["SI MIENTES,", "EL NÚMERO SUBE...", "¡ATRAPADO!"],
  "board": ["REGLA:", "NO MENTIR"],
  "question": "¡YO NO FUI!",
  "hoodie": "#2f6bff",
  "beanie": "#ffc928",
  "hairNormal": "#3a2418",
  "hairLie": "#ff2e43",
  "startCount": 0,
  "lieCount": 99
}
```
- **`lines`**: 1 a 3 subtítulos pop (`0.4s`, `2.1s` y remate final grande a `3.85s`).
- **`board`**: Hasta 2 líneas de texto escrito a tiza en el pizarrón del aula.
- **`question`**: Palabra o frase corta que aparece sobre el protagonista cuando intenta mentir (`2.3s`).
- **`hoodie`**, **`beanie`**: Colores de la ropa del protagonista.
- **`hairNormal`** / **`hairLie`**: Color normal y color al activarse la regla mágica (ej. rojo al mentir).
- **`startCount`** / **`lieCount`**: Número flotante inicial y número final cuando es descubierto.

---

## Guiones de ejemplo listos para usar

### Ejemplo 1 — El contador de mentiras (Escuela)
- **Spec:** `lines: ["SI MIENTES,", "EL NÚMERO SUBE...", "¡ATRAPADO!"]`, `board: ["REGLA:", "NO MENTIR"]`, `question: "¡YO NO FUI!"`
- **Voz en off (6s):** *"En esta escuela todos tienen un número sobre la cabeza que cuenta tus mentiras... y cuando dije que sí hice la tarea, pasó esto."*

### Ejemplo 2 — Pelo rojo al mentir (Aula)
- **Spec:** `lines: ["CADA MENTIRA", "PONE TU PELO...", "¡ROJO!"]`, `board: ["¿QUIÉN", "FUE?"]`, `question: "NO SÉ..."`
- **Voz en off (6s):** *"Si mientes frente a la profesora, tu pelo brilla rojo frente a toda la clase... y olvidé ponerme el gorro."*

### Ejemplo 3 — Nivel de suerte del día (Casa / Escuela)
- **Spec:** `lines: ["HOY TENGO", "SUERTE NIVEL...", "¡CERO!"]`, `board: ["SUERTE", "DEL DÍA"]`, `question: "¿QUÉ?"`
- **Voz en off (6s):** *"Todos amanecieron con suerte nivel noventa y nueve... menos yo, que entré al salón con un enorme cero sobre la cabeza."*

---

## 10 ideas de video virales para el nicho de Historias Roblox

1. **Tienes un número sobre la cabeza que muestra tus mentiras** — El protagonista dice "yo hice la tarea" y su contador pasa de `0` a `99` en rojo mientras toda la clase lo señala.
2. **Cada vez que mientes, tu pelo cambia a color rojo neón** — Intenta taparse con un gorro o capucha en clase, pero el brillo rojo delata igual.
3. **Solo puedes decir 3 palabras en todo el día** — En la escuela todos hablan sin parar menos el protagonista, que guarda su última palabra para un momento épico.
4. **Si pisas la sombra de alguien, quedas congelado** — Desafío en el pasillo escolar o patio para llegar al pupitre sin tocar ninguna sombra.
5. **Un cartel flotante muestra lo que realmente estás pensando** — Comedia en el aula cuando la profesora pregunta quién quiere pasar al pizarrón.
6. **Cuando tu mamá cuenta hasta 3... y llega a 2.5** — En el dormitorio desordenado, reloj gigante bajando y el personaje corriendo estilo caricatura para esconder juguetes y ropa.
7. **El día que la gravedad se apagó solo en tu pupitre** — Todos sentados normal y el protagonista flotando lentamente hacia el techo mientras intenta sujetarse de la silla.
8. **Tu mejor amigo es invisible para todos menos para vos** — En el aula, una tiza escribe sola en el pizarrón y todos miran en shock al protagonista.
9. **Cada vez que alguien dice "SÍ", desaparece en bloques** — Trampa divertida en el salón donde el profesor hace preguntas capciosas.
10. **Te despiertas con un aura dorada de "Líder del Salón" sin saber por qué** — Todos los compañeros se paran a aplaudir y el protagonista mira nervioso sin entender nada.

---

## Cómo crear nuevas escenas en casa o escuela
Copia `template.html` junto a tu `spec.json`, añade `"template": "mi-historia.html"`, conserva el bloque `KIT ROBLOX HISTORIAS` y edita la sección `ESCENA`.
- Todo debe ser función pura de `t` (usa `rng(seed)` al inicio, nunca `Math.random()` en `renderAt(t)`).
- Funciones disponibles: `makeStage`, `makeRoom`, `makeKid`, `makeBadgeFloat` (etiquetas/contadores 3D flotantes sobre cabezas), `pose`, `POSES`, `mix`, `track`, `caption`, `onScreen`.
