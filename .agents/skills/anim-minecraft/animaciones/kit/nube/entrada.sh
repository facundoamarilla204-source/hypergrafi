#!/usr/bin/env bash
# La entrada de cada orden en la máquina (nube.py): el latido, el vigía (que la destruye si se queda sola) y la receta
# con su tiempo máximo.
#   ORDEN='...' bash comun/entrada.sh <segundos máximos> <segundos sola>
set -u
L=/root/.anim-latido
touch "$L"
unset ANIM_RENDER ANIM_RENDER_LOTE          # aquí todo se pinta aquí: nada vuelve a mandarse a otra máquina
cp /trabajo/comun/vigia.sh /root/anim-vigia.sh 2>/dev/null
if ! { [ -f /root/.anim-vigia.pid ] && kill -0 "$(cat /root/.anim-vigia.pid)" 2>/dev/null; }; then
  setsid nohup bash /root/anim-vigia.sh "${2:-1200}" >> /root/anim-vigia.log 2>&1 < /dev/null &
fi
# el latido, mientras dure esta orden (si la conexión se corta, esta entrada muere y el latido con ella)
( while kill -0 $$ 2>/dev/null; do touch "$L"; sleep 30; done ) > /dev/null 2>&1 &
cd /trabajo || exit 2
timeout -k 30 "${1:-3600}" bash -c "$ORDEN"
rc=$?
touch "$L"
[ "$rc" = 124 ] && echo "la orden pasó de ${1:-3600} s y la he parado"
exit $rc
