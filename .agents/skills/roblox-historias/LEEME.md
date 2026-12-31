# /roblox-historias — Kit de Historias 3D Estilo Roblox para Shorts, TikTok y Reels

Crea videos verticales **3D estilo Roblox (1080×1920)** de **historias divertidas, mágicas y de suspenso amigable** ambientadas en la escuela o en casa, ideales para canales faceless orientados a niños, jóvenes y entretenimiento familiar.

---

## Qué incluye este paquete
- `SKILL.md` — Guía completa para tu agente de IA, parámetros del generador, 3 guiones listos y **10 ideas virales del nicho**.
- `template.html` — Motor 3D Three.js determinístico con aula colorida y luminosa, personajes blocky expresivos, **contadores flotantes sobre las cabezas**, pizarrón editable a tiza, reacciones de toda la clase y subtítulos pop de retención.
- `build.py` — Script para sacar capturas PNG (`--snap`) o renderizar MP4 directo.
- `ejemplo.historia.json` — Configuración lista para probar en segundos.

---

## Requisitos previos
- **Python 3.9+**
- **Node.js 18+**
- **FFmpeg** instalado en el sistema (`PATH`)

---

## Instalación (2 minutos)

1. Descomprime la carpeta `roblox-historias` dentro del directorio de skills de tu agente:
   - En proyectos `.agents`: `<tu-proyecto>/.agents/skills/roblox-historias/`
   - O en tu carpeta global de skills: `~/.gemini/config/skills/roblox-historias/` (o `~/.claude/skills/roblox-historias/`).
2. Asegúrate de tener el directorio `kit` (con `three` y `gsap`) o ejecuta `setup.sh` la primera vez.
3. Invoca la skill escribiendo `/roblox-historias` seguido de tu idea (por ejemplo: *"/roblox-historias haz la historia del chico al que le sube el contador de mentiras en clase"*).

---

## Uso rápido desde terminal

### 1. Crea tu archivo `mi-historia.json`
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

### 2. Capturas rápidas de prueba (~5 segundos)
```bash
python3 build.py mi-historia.json --snap 1.5,3.2,4.8
```

### 3. Renderizar video vertical MP4 (1080×1920)
```bash
python3 build.py mi-historia.json
```

---

## Licencia de uso
Incluye derechos comerciales completos para crear, publicar y monetizar videos ilimitados en YouTube Shorts, TikTok, Instagram Reels y proyectos de clientes.
