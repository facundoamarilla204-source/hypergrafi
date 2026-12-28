#!/usr/bin/env bash
# El vigía de la máquina (nube.py): si pasan SOLA segundos sin latido, se destruye ella sola con la clave que vast.ai
# da a cada contenedor (solo sirve para él). Ninguna clave de la persona viaja aquí.
SOLA=${1:-1200}; L=/root/.anim-latido; P=/root/.anim-vigia.pid
if [ -f "$P" ] && [ "$(cat "$P")" != "$$" ] && kill -0 "$(cat "$P")" 2>/dev/null; then exit 0; fi
echo $$ > "$P"; [ -f "$L" ] || touch "$L"
v() { tr '\0' '\n' < /proc/1/environ 2>/dev/null | sed -n "s/^$1=//p" | head -1; }
while sleep 30; do
  [ $(( $(date +%s) - $(stat -c %Y "$L" 2>/dev/null || date +%s) )) -lt "$SOLA" ] && continue
  K=${CONTAINER_API_KEY:-$(v CONTAINER_API_KEY)}; I=${CONTAINER_ID:-$(v CONTAINER_ID)}
  [ -n "$K" ] && [ -n "$I" ] || { echo "sin la clave de la instancia"; sleep 60; continue; }
  U="https://console.vast.ai/api/v0/instances/$I/"
  echo "$(date -u +%T) más de $SOLA s sola: me destruyo"
  if command -v curl >/dev/null; then
    curl -fsS -m 30 -X DELETE -H "Authorization: Bearer $K" "$U" && exit 0
    curl -fsS -m 30 -X PUT -H "Authorization: Bearer $K" -H 'Content-Type: application/json' -d '{"state":"stopped"}' "$U" && exit 0
  elif command -v python3 >/dev/null; then
    python3 -c 'import sys,urllib.request as u
for m,d in (("DELETE",None),("PUT",b"{\"state\":\"stopped\"}")):
  try: u.urlopen(u.Request(sys.argv[1],data=d,method=m,headers={"Authorization":"Bearer "+sys.argv[2],"Content-Type":"application/json"}),timeout=30); sys.exit(0)
  except Exception: pass
sys.exit(1)' "$U" "$K" && exit 0
  fi
  sleep 60
done
