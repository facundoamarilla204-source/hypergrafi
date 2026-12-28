#!/usr/bin/env bash
# Prepara una skill de estilo de Animaciones con IA: copia su estilo y esta base a la copia de trabajo
# (~/.animaciones-ia/skills, la misma para todos los estilos) y deja listo allí el kit.
#   bash <skill>/animaciones/preparar.sh                   # lo necesario
#   bash <skill>/animaciones/preparar.sh --transcripcion   # y faster-whisper
# La carpeta de la skill la gestiona la app de Claude y la puede reemplazar al actualizarla: por eso Node, Python, Chromium
# y HyperFrames se instalan en la copia de trabajo. Se puede repetir: no rehace lo hecho. Las VERSION se escriben al final,
# así que si algo falla, la próxima vez se vuelve a intentar.
# Desde la fuente (la base al lado de los estilos, no dentro), se dice qué estilo:
#   bash <fuente>/animaciones/preparar.sh --skill <fuente>/anim-lowpoly      (o ANIM_SKILL=<carpeta del estilo>)
set -euo pipefail
BASE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL="${ANIM_SKILL:-}"
ARGS=()
while [ $# -gt 0 ]; do
  if [ "$1" = "--skill" ] && [ $# -gt 1 ]; then SKILL="$2"; shift 2; else ARGS+=("$1"); shift; fi
done
set -- ${ARGS[@]+"${ARGS[@]}"}
[ -n "$SKILL" ] || SKILL="$(dirname "$BASE")"
SKILL="$(cd "$SKILL" && pwd)"
if [ ! -f "$SKILL/SKILL.md" ]; then
  echo "no hay SKILL.md en $SKILL. Desde la fuente, di qué estilo: preparar.sh --skill <carpeta del estilo>" >&2; exit 1
fi
DESTINO="${ANIM_DESTINO:-$HOME/.animaciones-ia/skills}"
ESTILO="$(sed -n 's/^name:[[:space:]]*\([^[:space:]]*\).*/\1/p' "$SKILL/SKILL.md" | head -1)"
[ -n "$ESTILO" ] || ESTILO="$(basename "$SKILL")"
FV=""                                  # VERSION: la del estilo (en el zip) o, en la fuente, la de al lado de la base
for f in "$SKILL/VERSION" "$(dirname "$BASE")/VERSION" "$BASE/VERSION"; do
  if [ -f "$f" ]; then FV="$f"; break; fi
done
[ -n "$FV" ] || { echo "no hay VERSION en $SKILL" >&2; exit 1; }
VERSION="$(head -1 "$FV" | tr -d '[:space:]')"
if [ "$SKILL" = "$DESTINO/$ESTILO" ]; then echo "preparar se lanza desde la skill, no desde su copia de trabajo" >&2; exit 1; fi

copia() {   # copia <desde> <hasta> [patrón que se queda fuera]
  mkdir -p "$2"
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --exclude VERSION --exclude node_modules --exclude .venv --exclude __pycache__ ${3:+--exclude "/$3"} "$1/" "$2/"
  else
    (cd "$1" && tar cf - --exclude=./VERSION --exclude=node_modules --exclude=.venv --exclude=__pycache__ ${3:+--exclude=./$3} .) | (cd "$2" && tar xf -)
  fi
}

echo "[$ESTILO] copia de trabajo: $DESTINO"
VER_BASE="$(head -1 "$DESTINO/animaciones/VERSION" 2>/dev/null | tr -d '[:space:]' || true)"
COPIA_BASE=0
if [ "$(printf '%s\n%s\n' "$VER_BASE" "$VERSION" | sort | tail -1)" = "$VERSION" ]; then COPIA_BASE=1; fi
if [ "$COPIA_BASE" = 1 ]; then rm -f "$DESTINO/animaciones/VERSION"; copia "$BASE" "$DESTINO/animaciones"; fi
rm -f "$DESTINO/$ESTILO/VERSION"
copia "$SKILL" "$DESTINO/$ESTILO" animaciones

bash "$DESTINO/animaciones/kit/setup.sh" "$@"

if [ "$COPIA_BASE" = 1 ]; then printf '%s\n' "$VERSION" > "$DESTINO/animaciones/VERSION"; fi
printf '%s\n' "$VERSION" > "$DESTINO/$ESTILO/VERSION"
echo "[$ESTILO] listo"
