#!/usr/bin/env bash
# Receta «lote» de nube.py, en la máquina alquilada y como root. Cada carpeta de /trabajo/clips es un proyecto de
# HyperFrames ya relleno (lo que deja anim.prepare en .work/<clip>, o el gemelo de anim-comparativa) con su .render
# («fps calidad»). Se pintan CLIPS_PAR a la vez con la tarjeta y vuelven a /trabajo/salida/<clip>.mp4 con su registro.
#   HF_VERSION (la del kit)   CLIPS_PAR (0: los que quepan)   CLIPS_WORKERS (Chrome por clip, 2)
set -uo pipefail
S=/trabajo/salida
mkdir -p "$S"
HF="hyperframes@${HF_VERSION:-0.8.34}"
T0=$(date +%s)
paso() { echo "$1 $(( $(date +%s) - T0 ))s" >> "$S/tiempos.txt"; T0=$(date +%s); }
bash /trabajo/kit/preparar.sh > "$S/preparar.log" 2>&1 || echo "preparar.sh salió con $?" >> "$S/preparar.log"
paso preparar
cd /trabajo || exit 2
export NODE_OPTIONS="--max-old-space-size=4096"
# El navegador fijado de HyperFrames, o el Chrome del sistema si esta máquina no lo puede bajar (y así npx baja
# HyperFrames una vez antes de lanzar varios a la vez: dos npx bajando el mismo paquete a la vez se pisan).
SIN_NAVEGADOR=/root/.anim-sin-navegador
if [ -f "$SIN_NAVEGADOR" ] || ! timeout 120 npx --yes "$HF" browser ensure > "$S/navegador.log" 2>&1; then
  touch "$SIN_NAVEGADOR"
  npx --yes "$HF" --version >> "$S/navegador.log" 2>&1 || true
  export HYPERFRAMES_BROWSER_PATH="$(command -v google-chrome-stable)"
  echo "navegador del sistema (el fijado no bajó)" >> "$S/tiempos.txt"
fi
paso navegador
N=$(ls clips | wc -l)
PAR=$(( ${MAQ_HILOS:-12} / 6 )); M=$(( ${MAQ_RAM_GB:-24} / 8 )); [ "$M" -lt "$PAR" ] && PAR=$M
[ "$PAR" -gt 4 ] && PAR=4; [ "$PAR" -lt 1 ] && PAR=1
[ "${CLIPS_PAR:-0}" -gt 0 ] && PAR=$CLIPS_PAR
W=${CLIPS_WORKERS:-2}
echo "clips $N · a la vez $PAR · trabajadores $W · ${MAQ_HILOS:-?} hilos ${MAQ_RAM_GB:-?} GB" >> "$S/tiempos.txt"
uno() {
  local c="$1" i FPS=30 Q=high
  [ -f "clips/$c/.render" ] && read -r FPS Q < "clips/$c/.render"
  for i in 1 2; do
    if npx --yes "$HF" render "clips/$c" -o "$S/$c.mp4" --fps "$FPS" -q "$Q" --workers "$W" --browser-gpu > "$S/$c.log" 2>&1 \
       && [ -s "$S/$c.mp4" ]; then
      echo "$c ok (intento $i)" >> "$S/hechos.txt"; return 0
    fi
    cp "$S/$c.log" "$S/$c.intento$i.log" 2>/dev/null; rm -f "$S/$c.mp4"
  done
  echo "$c" >> "$S/fallidos.txt"
}
export -f uno; export HF S W
ls clips | xargs -P "$PAR" -I{} bash -c 'uno "$1"' _ {}
paso render
grep -h -o -E "GPU: [^·]*" "$S"/*.log 2>/dev/null | sort | uniq -c | head -3 >> "$S/tiempos.txt" || true
if [ -f "$S/fallidos.txt" ]; then
  echo "fallaron: $(tr '\n' ' ' < "$S/fallidos.txt")"
  # si no salió ninguno, puede ser la máquina (5: se destruye); si salieron otros, es del clip (4: se guarda)
  [ -f "$S/hechos.txt" ] && exit 4
  exit 5
fi
exit 0
