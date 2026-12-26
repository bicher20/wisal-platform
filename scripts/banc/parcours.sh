#!/usr/bin/env bash
# parcours.sh <api> <site> <admin> [numéros…] : construit les trois applications comme en production puis joue les parcours Chrome du dépôt de
# l'API (e2e/parcours) sur une pile complète et vide : API, worker, PostgreSQL, Redis, OpenFGA, site, admin. Rien ne sort du conteneur.
# Résultats (journaux masqués, captures en échec) dans <racine>/.wisal-test/resultats/parcours-<date>/.
set -euo pipefail
[ $# -ge 3 ] || { sed -n '2,4p' "$0" | sed 's/^# //'; exit 2; }
ICI=$(cd "$(dirname "$0")" && pwd); api=$(cd "$1" && pwd); site=$(cd "$2" && pwd); admin=$(cd "$3" && pwd); shift 3
racine=$api; while [ ! -d "$racine/wisal-platform" ] && [ "$racine" != / ]; do racine=$(dirname "$racine"); done
export WISAL_RACINE=$racine
SORTIE=${WISAL_ETAT:-$racine/.wisal-test}/resultats/parcours-$(date +%Y%m%d-%H%M%S); mkdir -p "$SORTIE"; export SORTIE
for x in "$api" "$site" "$admin"; do echo "$(basename "$x") $(git -C "$x" rev-parse HEAD) $(git -C "$x" status --porcelain | wc -l | tr -d ' ') modification(s)"; done | tee "$SORTIE/versions.txt"
code=0
# shellcheck disable=SC2016 # développé dans le conteneur
IMAGE=wisal-banc:chrome CPUS=${CPUS:-4} MEMOIRE=${MEMOIRE:-5g} "$ICI/banc.sh" "$api" '
set -eo pipefail; export NEXT_PUBLIC_API_URL=http://localhost:4000 NEXT_PUBLIC_SITE_URL=http://localhost:3000 NEXT_PUBLIC_MEDIA_URL=http://localhost:4000/media NEXT_TELEMETRY_DISABLED=1
npm run build >/sortie/build-api.log 2>&1; (cd e2e; installer)
prendre() { mkdir "/$2"; (cd "$1" && git ls-files -co --exclude-standard -z | tar --null -T - -cf -) | tar -xf - -C "/$2"; cd "/$2"; git init -q .; installer; npm run build >"/sortie/build-$2.log" 2>&1; cp -r .next/static .next/standalone/.next/; cp -r public .next/standalone/; }
prendre '"'$site'"' site; prendre '"'$admin'"' admin
psql -qh 127.0.0.1 -U postgres -c "create database wisal_parcours"
nohup openfga run --datastore-engine memory --playground-enabled=false --log-level error >/sortie/openfga.log 2>&1 &
curl -fsS --retry 30 --retry-delay 1 --retry-all-errors http://127.0.0.1:8080/healthz >/dev/null
cd /w/e2e; DATABASE_URL=postgresql://postgres@127.0.0.1:5432/wisal_parcours REDIS_URL=redis://127.0.0.1:6379/1 OPENFGA_API_URL=http://127.0.0.1:8080 SITE_DIR=/site ADMIN_DIR=/admin E2E_SORTIE=/sortie node parcours/lancer.mjs '"$*" 2>&1 | tee "$SORTIE/sortie.log" || code=$?
echo "code $code" | tee "$SORTIE/bilan.txt"; echo "Résultats : $SORTIE"; exit "$code"
