#!/usr/bin/env bash
# Receta «blender» de nube.py, en la máquina alquilada y como root.
#   /trabajo/s   la skill (anim-render-3d/blender y animaciones/kit/seguro.py, donde rodaje.py los busca)
#   /trabajo/p   las carpetas de las escenas, con sus recursos al lado      /trabajo/h/polyhaven  lo de Poly Haven que usan
#   /trabajo/trabajos.jsonl: {escena, blend, salida, args} por línea; «salida» es o/NNN/<nombre>: lo que la escena deje en
#   su carpeta vuelve con ella, y las que salieron se apuntan en hechos.txt
#   BLENDER_SERIE  la de la persona (4.2 si no se sabe); se baja una vez por máquina
set -uo pipefail
S=/trabajo/salida
mkdir -p "$S/o"
LOG="$S/blender.log"
T0=$(date +%s)
paso() { echo "$1 $(( $(date +%s) - T0 ))s" >> "$S/tiempos.txt"; T0=$(date +%s); }
export DEBIAN_FRONTEND=noninteractive
if ! command -v ffmpeg >/dev/null || ! command -v python3 >/dev/null || ! command -v curl >/dev/null || [ ! -f /root/.anim-blender-libs ]; then
  apt-get update -y >/dev/null 2>&1
  apt-get install -y --no-install-recommends ca-certificates curl xz-utils python3 ffmpeg procps libxi6 libxkbcommon0 \
    libxxf86vm1 libxfixes3 libxrender1 libsm6 libice6 libx11-6 libxext6 libxrandr2 libxinerama1 libxcursor1 libgl1 libegl1 \
    libglvnd0 libgomp1 libtbb12 >/dev/null 2>&1 && touch /root/.anim-blender-libs
fi
paso paquetes
baja() {   # baja la última versión de una serie (4.2, 4.5...) a /root/blender-<serie>
  local serie="$1" v
  [ -x "/root/blender-$serie/blender" ] && return 0
  v=$(curl -fsSL "https://download.blender.org/release/Blender$serie/" | grep -oE "blender-${serie//./\\.}\.[0-9]+-linux-x64\.tar\.xz" | sort -V | tail -1)
  [ -n "$v" ] || return 1
  echo "bajo $v" >> "$S/tiempos.txt"
  curl -fsSL "https://download.blender.org/release/Blender$serie/$v" -o /tmp/blender.tar.xz \
    && mkdir -p "/root/blender-$serie" && tar -xJf /tmp/blender.tar.xz -C "/root/blender-$serie" --strip-components=1
  rm -f /tmp/blender.tar.xz
  [ -x "/root/blender-$serie/blender" ]
}
SERIE=${BLENDER_SERIE:-4.2}
baja "$SERIE" || { echo "no hay Blender $SERIE para Linux: pruebo la 4.2" >> "$S/tiempos.txt"; SERIE=4.2; baja 4.2; }
BL="/root/blender-$SERIE/blender"
[ -x "$BL" ] || { echo "no se pudo instalar Blender"; exit 3; }
paso blender
"$BL" --version 2>/dev/null | head -1 >> "$S/tiempos.txt"
nvidia-smi --query-gpu=name,driver_version,memory.total --format=csv,noheader >> "$S/tiempos.txt" 2>&1 || true
# aquí no hay que cuidar ningún ordenador: la tarjeta, todos los hilos y sin pausas
export ANIM_MODO=rapido ANIM_GPU=1 PYTHONIOENCODING=utf-8
# donde las escenas buscan las cosas en el ordenador de la persona: ~/.animaciones-ia/skills/... y ~/.animaciones-ia/polyhaven
mkdir -p /root/.animaciones-ia && ln -sfn /trabajo/s /root/.animaciones-ia/skills
[ -d /trabajo/h/polyhaven ] && ln -sfn /trabajo/h/polyhaven /root/.animaciones-ia/polyhaven
PRE='import sys, os
sys.path.insert(0, "/trabajo/s/anim-render-3d/blender")
import rodaje
if os.environ.get("NUBE_CYCLES") == "1":
    _d = rodaje.dispositivo
    def dispositivo(sc, p=None):
        if sc.render.engine in rodaje.EEVEE:
            sc.render.engine = "CYCLES"
            sc.cycles.samples = int(os.environ.get("NUBE_MUESTRAS", "64"))
            sc.cycles.use_denoising = True
            print("[nube] EEVEE no arranca aquí: Cycles con la tarjeta", flush=True)
        return _d(sc, p)
    rodaje.dispositivo = dispositivo'
campo() { python3 -c 'import json,sys; v=json.loads(sys.argv[1]).get(sys.argv[2]) or ""; print("\n".join(v) if isinstance(v, list) else v)' "$1" "$2"; }
fallos=0
while IFS= read -r linea; do
  [ -n "$linea" ] || continue
  escena=$(campo "$linea" escena); blend=$(campo "$linea" blend); salida=$(campo "$linea" salida)
  mapfile -t args < <(campo "$linea" args | sed '/^$/d')
  B=(); [ -n "$blend" ] && B=("/trabajo/$blend")
  D="$S/$(dirname "$salida")"
  mkdir -p "$D"
  cd "/trabajo/$(dirname "$escena")" || { fallos=$((fallos+1)); continue; }
  echo "=== $escena ${blend:+($blend) }-> $salida ${args[*]:-}" >> "$LOG"
  ok=0
  for modo in normal cycles; do
    if [ "$modo" = cycles ]; then export NUBE_CYCLES=1; echo "--- otra vez, con Cycles" >> "$LOG"; else unset NUBE_CYCLES; fi
    n0=$(wc -l < "$LOG")
    if "$BL" -b "${B[@]}" --python-expr "$PRE" -P "/trabajo/$escena" -- "$S/$salida" "${args[@]}" >> "$LOG" 2>&1 \
       && find "$D" -maxdepth 1 -type f -size +0 ! -name '*.parcial.*' | grep -q .; then ok=1; break; fi
    tail -n +"$((n0 + 1))" "$LOG" | grep -qiE "egl|opengl|gpu context|failed to create|no display|GHOST" || break
  done
  rm -rf "$D"/*.fotogramas "$D"/*.parcial.*      # lo a medias no viaja (los fotogramas sueltos de un vídeo pesan mucho)
  if [ "$ok" = 1 ]; then paso "$salida"; echo "$salida" >> "$S/hechos.txt"
  else echo "falló $salida" >> "$S/tiempos.txt"; fallos=$((fallos+1)); fi
done < /trabajo/trabajos.jsonl
# Blender está y ha arrancado: lo que falle es de la escena (4: la máquina se guarda para la orden siguiente)
[ "$fallos" -eq 0 ] || { echo "fallaron $fallos"; tail -30 "$LOG"; exit 4; }
exit 0
