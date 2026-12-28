#!/usr/bin/env bash
# Receta «montaje» de nube.py, en la máquina alquilada y como root: corto.py --sin-mezcla con ffmpeg y todos los hilos.
# /trabajo/P es lo que el montaje necesita del proyecto (montaje.json, voz/palabras.json y los clips e imágenes del plan) y
# /trabajo/anim, los ficheros del kit (corto.py, seguro.py, subtitulos.py y fonts/).
#   MONTAJE_PREVIA 1: corto.py --previa
set -uo pipefail
S=/trabajo/salida
mkdir -p "$S"
T0=$(date +%s)
paso() { echo "$1 $(( $(date +%s) - T0 ))s" >> "$S/tiempos.txt"; T0=$(date +%s); }
# solo hace falta ffmpeg (con libass) y python3: una máquina guardada de otra orden ya los tiene
if ! command -v ffmpeg >/dev/null || ! command -v python3 >/dev/null || ! command -v curl >/dev/null; then
  export DEBIAN_FRONTEND=noninteractive
  { apt-get update -y && apt-get install -y --no-install-recommends ca-certificates curl python3 ffmpeg fontconfig procps; } \
    > "$S/preparar.log" 2>&1 || echo "apt salió con $?" >> "$S/preparar.log"
fi
paso preparar
# aquí no hay que cuidar ningún ordenador: todos los hilos y sin pausas
export ANIM_MODO=rapido ANIM_HILOS="$(nproc)" ANIM_GPU=0 PYTHONIOENCODING=utf-8
cd /trabajo/P || exit 2
echo "montaje · $(nproc) hilos · $(ffmpeg -version | head -1)" >> "$S/tiempos.txt"
extra=""; [ "${MONTAJE_PREVIA:-0}" = 1 ] && extra="--previa"
python3 /trabajo/anim/corto.py /trabajo/P --sin-mezcla $extra > "$S/montaje.log" 2>&1
rc=$?
paso montaje
if [ "$rc" -ne 0 ]; then
  echo "el montaje salió con $rc:"; tail -40 "$S/montaje.log"
  exit 4                                     # fallo del vídeo, no de la máquina: se guarda para la orden siguiente
fi
V=renders/render.mp4; [ "${MONTAJE_PREVIA:-0}" = 1 ] && V=renders/previa.mp4
[ -s "$V" ] || { echo "no salió $V"; exit 4; }
mkdir -p "$S/P/renders"
cp "$V" "$S/P/$V"
[ -f subtitulos.ass ] && cp subtitulos.ass "$S/P/"
exit 0
