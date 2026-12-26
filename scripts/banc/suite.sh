#!/usr/bin/env bash
# suite.sh <dossier d'un dépôt> [parts] : lint, types, suite complète (vitest, en parts parallèles, chacune avec sa propre base) et build de production.
# Résultats dans <racine>/.wisal-test/resultats/<dossier>-<commit>/ : un journal et un JSON par part, puis bilan.txt. Code 0 seulement si tout est vert.
set -uo pipefail
[ $# -ge 1 ] || { sed -n '2,3p' "$0" | sed 's/^# //'; exit 2; }
ICI=$(cd "$(dirname "$0")" && pwd); d=$(cd "$1" && pwd); parts=${2:-3}
racine=$d; while [ ! -d "$racine/wisal-platform" ] && [ "$racine" != / ]; do racine=$(dirname "$racine"); done
export WISAL_RACINE=$racine
R=${WISAL_ETAT:-$racine/.wisal-test}/resultats/$(basename "$d")-$(git -C "$d" rev-parse --short HEAD); mkdir -p "$R"
sale=$(git -C "$d" status --porcelain); [ -z "$sale" ] || echo "ATTENTION : modifications non enregistrées dans $d" | tee "$R/modifie.txt"
note() { echo "$1 $2" | tee -a "$R/bilan.txt"; }
: > "$R/bilan.txt"
# shellcheck disable=SC2016 # développé dans le conteneur
# D'abord ce qui remplit le cache des dépendances et échoue vite
SORTIE=$R MEMOIRE=3500m "$ICI/banc.sh" "$d" 'set -o pipefail; export NODE_OPTIONS=--max-old-space-size=3000; npm run lint >/sortie/lint.log 2>&1; echo "lint $?" >/sortie/codes; npm run typecheck >/sortie/types.log 2>&1; echo "types $?" >>/sortie/codes; if [ -f authz/model.fga ]; then fga model test --tests authz/model.fga.yaml >/sortie/fga.log 2>&1; echo "droits $?" >>/sortie/codes; DATABASE_URL=$TEST_DATABASE_URL npx drizzle-kit generate --name ci-check >/sortie/migrations.log 2>&1 && test -z "$(git status --porcelain drizzle/)"; echo "migrations $?" >>/sortie/codes; fi' > "$R/avant.log" 2>&1
while read -r n c; do note "$n" "$c"; done < "$R/codes"
i=1; while [ "$i" -le "$parts" ]; do
  SORTIE=$R "$ICI/banc.sh" "$d" "NODE_OPTIONS=--max-old-space-size=1536 npx vitest run --shard=$i/$parts --reporter=default --reporter=json --outputFile.json=/sortie/part-$i.json" > "$R/part-$i.log" 2>&1 &
  i=$((i + 1))
done; wait
python3 -I - "$R" "$parts" <<'P' | tee -a "$R/bilan.txt"
import json,sys
r,n=sys.argv[1],int(sys.argv[2]); t=dict(total=0,ok=0,ko=0,saute=0); manque=0; ko=[]
for i in range(1,n+1):
    try: d=json.load(open(f'{r}/part-{i}.json'))
    except Exception: manque+=1; continue
    t['total']+=d['numTotalTests'];t['ok']+=d['numPassedTests'];t['ko']+=d['numFailedTests'];t['saute']+=d['numPendingTests']+d.get('numTodoTests',0)
    for f in d['testResults']:
        bas=[a for a in f['assertionResults'] if a['status']=='failed']
        for a in bas: ko.append(f['name'].replace('/w/','')+' : '+a['fullName'])
        if f['status']=='failed' and not bas: ko.append(f['name']+' : fichier en échec '+(f.get('message') or '')[:200]); t['ko']+=1
print(f"tests {1 if t['ko'] or manque or not t['total'] else 0}  ({t['ok']} réussis sur {t['total']}, {t['ko']} en échec, {t['saute']} sautés, {manque} part(s) sans résultat)")
for k in ko: print('  KO',k)
P
env=''; grep -q '"next"' "$d/package.json" && env='NEXT_PUBLIC_API_URL=http://localhost:4000 NEXT_PUBLIC_SITE_URL=http://localhost:3000 NEXT_PUBLIC_MEDIA_URL=http://localhost:4000/media NEXT_TELEMETRY_DISABLED=1'
MEMOIRE=3500m "$ICI/banc.sh" "$d" "$env npm run build" > "$R/build.log" 2>&1; code=$?; note build "$code"
echo "Résultats : $R"; ! awk '$1!="KO" && $2!="0" {exit 1}' "$R/bilan.txt" && exit 1; exit 0
