#!/usr/bin/env bash
# Instalación del kit de animaciones en macOS y Linux. Se puede lanzar las veces que haga falta: no repite lo hecho.
#   bash setup.sh                   # todo lo necesario (paquetes de Node, GSAP, HyperFrames, numpy, yt-dlp)
#   bash setup.sh --transcripcion   # además faster-whisper (transcribir referencias en local)
# Adaptado del setup de claude-animation-skills (MIT): sin Kokoro ni Parakeet, porque la voz y sus tiempos los da Cartesia.
set -euo pipefail
KIT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
di() { printf '\033[1;36m%s\033[0m\n' "$*"; }

command -v ffmpeg >/dev/null || { echo "falta ffmpeg. Mac: brew install ffmpeg · Ubuntu: sudo apt install ffmpeg"; exit 1; }
ffmpeg -version >/dev/null 2>&1 || { echo "ffmpeg está instalado pero no arranca: prueba  ffmpeg -version"; exit 1; }
command -v npm >/dev/null || { echo "falta Node.js 18+. Mac: brew install node · Ubuntu: https://nodejs.org"; exit 1; }
PY=""
for c in python3.13 python3.12 python3.11 python3.10 python3; do
  p=$(command -v "$c" 2>/dev/null) || continue
  if "$p" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)' 2>/dev/null; then PY="$p"; break; fi
done
[ -n "$PY" ] || { echo "hace falta Python 3.10+. Mac: brew install python@3.12"; exit 1; }

di "instalando three.js y Playwright en kit/node_modules"
(cd "$KIT" && npm install --silent --no-audit --no-fund)
di "instalando el Chromium de Playwright (el motor de impacto de Render 3D y los estilos rápidos renderizan con él)"
(cd "$KIT" && npx --yes playwright install chromium >/dev/null)
mkdir -p "$KIT/vendor"
if [ ! -s "$KIT/vendor/gsap.min.js" ]; then
  di "bajando GSAP"
  curl -fsSL https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js -o "$KIT/vendor/gsap.min.js"
fi
di "preparando HyperFrames (la primera vez se baja)"
npx --yes hyperframes@0.8.34 --version >/dev/null 2>&1 || echo "aviso: HyperFrames aún no arranca; el primer render lo reintentará"
npx --yes hyperframes@0.8.61 --version >/dev/null 2>&1 || true

[ -x "$KIT/.venv/bin/python" ] || { di "creando kit/.venv"; "$PY" -m venv "$KIT/.venv"; }
"$KIT/.venv/bin/python" -m pip install -q --upgrade pip
di "instalando numpy, scipy, soundfile y yt-dlp en kit/.venv"
"$KIT/.venv/bin/python" -m pip install -q --upgrade numpy scipy soundfile yt-dlp
if [ "${1:-}" = "--transcripcion" ]; then
  di "instalando faster-whisper (el modelo se baja la primera vez que transcribe)"
  "$KIT/.venv/bin/python" -m pip install -q faster-whisper
fi
di "listo. Comprobación:"
"$KIT/.venv/bin/python" "$KIT/estado.py"
HAY="$("$KIT/.venv/bin/python" -c "import sys; sys.path.insert(0, sys.argv[1]); from claves import clave; print('si' if clave('CARTESIA_API_KEY', obligatoria=False) else 'no')" "$KIT")"
if [ "$HAY" != "si" ]; then
  echo
  printf '\033[1;33m%s\033[0m\n' "Falta solo tu clave de Cartesia (la escribes tú aquí, no se ve ni va al chat):"
  echo "    \"$KIT/.venv/bin/python\" \"$KIT/claves.py\" guardar CARTESIA_API_KEY"
fi
