#!/usr/bin/env bash
# banc.sh <dossier d'un dépôt> '<commande>' : copie du dossier dans un conteneur Linux jetable, npm ci, puis la commande.
# Le dossier du poste est monté en lecture seule : rien n'y est écrit. Résultats à garder : les écrire dans /sortie (dossier SORTIE du poste).
#   IMAGE=wisal-banc:chrome   avec Chromium        CPUS=2 MEMOIRE=2200m   limites        SANS_NPM=1   pas de npm ci
# Au plus PLACES conteneurs à la fois (3 par défaut), tous appels confondus : les suivants attendent leur tour.
set -euo pipefail
[ $# -ge 2 ] || { sed -n '2,6p' "$0" | sed 's/^# //'; exit 2; }
dossier=$(cd "$1" && pwd); shift
# Racine : le dossier qui contient les cinq dépôts. Un dossier de travail (git worktree) a besoin du dépôt d'origine, monté avec lui.
racine=${WISAL_RACINE:-}
if [ -z "$racine" ]; then racine=$dossier; while [ ! -d "$racine/wisal-platform" ] && [ "$racine" != / ]; do racine=$(dirname "$racine"); done; fi
case "$dossier" in "$racine"/*) ;; *) racine=/ ;; esac
[ "$racine" != / ] || { echo "banc.sh : $dossier n'est pas sous un dossier qui contient wisal-platform" >&2; exit 2; }
options=(--rm --init --label ma.wisal.test=1 --cpus "${CPUS:-2}" --memory "${MEMOIRE:-2200m}" -v "$racine:$racine:ro" -v wisal-test-npm:/root/.npm -e CI=true -e "D=$dossier" -e "RACINE=$racine" -e "SANS_NPM=${SANS_NPM:-}")
if [ -n "${SORTIE:-}" ]; then mkdir -p "$SORTIE"; options+=(-v "$(cd "$SORTIE" && pwd):/sortie"); fi
# Une place = un dossier créé d'un seul geste ; celle d'un programme disparu est reprise
places=${WISAL_ETAT:-$racine/.wisal-test}/places; mkdir -p "$places"; place=
while [ -z "$place" ]; do
  for i in $(seq 1 "${PLACES:-3}"); do
    p=$places/$i
    if [ -f "$p/pid" ] && ! kill -0 "$(cat "$p/pid" 2>/dev/null)" 2>/dev/null; then rm -f "$p/pid"; rmdir "$p" 2>/dev/null || true; fi
    if mkdir "$p" 2>/dev/null; then echo $$ > "$p/pid"; place=$p; break; fi
  done
  [ -n "$place" ] || sleep 2
done
trap 'rm -f "$place/pid"; rmdir "$place" 2>/dev/null' EXIT
# shellcheck disable=SC2016 # développé dans le conteneur
docker run "${options[@]}" "${IMAGE:-wisal-banc:base}" bash -c '
set -eo pipefail; mkdir /w; cd "$D"
n=$(git ls-files | wc -l); [ "$n" -gt 0 ] || { echo "BANC : aucun fichier suivi lisible dans $D, rien n est essayé" >&2; exit 91; }
git ls-files -co --exclude-standard -z | while IFS= read -r -d "" f; do [ -e "$f" ] || [ -L "$f" ] && printf "%s\0" "$f"; done | tar --null -T - -cf - | tar -xf - -C /w
cd /w; git init -q .; git add -A; git -c user.name=banc -c user.email=banc@localhost commit -qm banc
installer() { # npm ci, ou reprise d une installation identique (même package-lock.json, même Node, même processeur)
  cle=$(cat package-lock.json package.json | sha256sum | cut -c1-24)-$(node -p "process.version+process.arch"); garde=/root/.npm/installations/$cle.tar
  if [ -f "$garde" ]; then tar -xf "$garde"; return; fi
  npm ci --prefer-offline --no-audit --no-fund >/tmp/npm.log 2>&1 || { tail -30 /tmp/npm.log; exit 90; }
  mkdir -p "${garde%/*}"; tar -cf "$garde.$$.$(hostname)" node_modules && mv "$garde.$$.$(hostname)" "$garde"
}
if [ -f package-lock.json ] && [ -z "$SANS_NPM" ]; then installer; fi
set +eo pipefail; eval "$1"' _ "$*"
