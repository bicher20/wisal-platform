#!/usr/bin/env bash
# Lance tout Wisal sur ce poste : les images et le Compose de production, avec des identifiants fictifs. Relançable sans effet de bord.
#   demarrer      construit ce qui a changé, démarre, charge les textes légaux et les données d'exemple, crée le compte super admin
#   etat          vérifie chaque adresse            journaux [service]   derniers journaux
#   arreter       arrête, garde les données         effacer              arrête et efface les données de CET essai seulement
# Site http://localhost:3000 · admin http://localhost:3200 · API http://localhost:4000 · e-mails (jamais envoyés) http://localhost:8025
# Sources : les cinq dépôts à côté de wisal-platform ; WISAL_BACKEND, WISAL_FRONT, WISAL_ADMIN, WISAL_DEPLOY désignent un autre dossier.
set -euo pipefail
ICI=$(cd "$(dirname "$0")" && pwd)
RACINE=${WISAL_RACINE:-$ICI}; while [ ! -d "$RACINE/wisal-backend" ] && [ "$RACINE" != / ]; do RACINE=$(dirname "$RACINE"); done
[ "$RACINE" != / ] || { echo "Dossier des cinq dépôts introuvable : réglez WISAL_RACINE" >&2; exit 2; }
BACKEND=${WISAL_BACKEND:-$RACINE/wisal-backend} FRONT=${WISAL_FRONT:-$RACINE/wisal-front} ADMIN=${WISAL_ADMIN:-$RACINE/wisal-admin} DEPLOY=${WISAL_DEPLOY:-$RACINE/wisal-Deploy}
E=${WISAL_ETAT:-$RACINE/.wisal-test}/local; ENVF=$E/local.env; ACCES=$E/acces.txt
export WISAL_LOCAL_ICI=$ICI
mkdir -p "$E"; D=$(dirname "$E")/docker # réglage Docker préparé par wisal-test-bootstrap.sh --setup
if [ -d "$D" ]; then export DOCKER_CONFIG=$D; fi
[ -S "$HOME/.colima/default/docker.sock" ] && export DOCKER_HOST=unix://$HOME/.colima/default/docker.sock
case "$(docker context inspect --format '{{.Endpoints.docker.Host}}' 2>/dev/null)${DOCKER_HOST:-}" in *tcp://*|*ssh://*) echo "Docker distant : refusé" >&2; exit 2 ;; esac
dc() { docker compose --project-directory "$DEPLOY/dokploy" -f "$DEPLOY/dokploy/docker-compose.yml" -f "$ICI/compose.yml" --env-file "$ENVF" "$@"; }
SERVICES=(postgres redis openfga-migrate openfga clamav boite-mail api worker wisal-front wisal-admin statique)
LOCAUX=(--build-arg NEXT_PUBLIC_API_URL=http://localhost:4000 --build-arg NEXT_PUBLIC_SITE_URL=http://localhost:3000 --build-arg NEXT_PUBLIC_MEDIA_URL=http://localhost:8080)

preparer() {
  mkdir -p "$E/cartes" "$E/externe"; chmod 700 "$E"
  [ -f "$ENVF" ] && return
  ( umask 077
    secrets='POSTGRES_PASSWORD REDIS_PASSWORD OPENFGA_PRESHARED_KEY JWT_SECRET TOKEN_PEPPER API_INTERNAL_TOKEN REVALIDATE_TOKEN UMAMI_DB_PASSWORD UMAMI_APP_SECRET UMAMI_ADMIN_PASSWORD BACKUP_RESTIC_PASSWORD'
    { grep -vE "^(#|$)" "$DEPLOY/dokploy/env.exemple" | grep -vE "^(${secrets// /|}|WISAL_DOMAIN|TILES_PUBLIC_URL|TILES_HOST_DIR|BACKUP_NFS_HOST_DIR|DEMO_DATA_ALLOWED|WEB_URL|ADMIN_URL|API_PUBLIC_URL|MEDIA_PUBLIC_URL)="
      for v in $secrets; do echo "$v=$(openssl rand -hex 32)"; done
      printf '%s\n' WISAL_DOMAIN=wisal.test WEB_URL=http://localhost:3000 ADMIN_URL=http://localhost:3200 API_PUBLIC_URL=http://localhost:4000 MEDIA_PUBLIC_URL=http://localhost:8080 TILES_PUBLIC_URL= DEMO_DATA_ALLOWED=true "TILES_HOST_DIR=$E/cartes" "BACKUP_NFS_HOST_DIR=$E/externe"
    } > "$ENVF" )
}

# image <nom> <dossier> [options] : construite depuis le commit enregistré du dossier, seulement s'il a changé
image() {
  local nom=$1 dossier=$2 sous=${3:-.}; shift 3
  local version; version=$(git -C "$dossier" rev-parse "HEAD:$sous" 2>/dev/null || git -C "$dossier" rev-parse 'HEAD^{tree}')
  if [ "$(docker image inspect -f '{{index .Config.Labels "ma.wisal.version"}}' "wisal-local-$nom" 2>/dev/null)" = "$version" ]; then echo "  $nom : déjà à jour"; return; fi
  echo "  $nom : construction…"
  git -C "$dossier" archive --format=tar "HEAD${sous:+$([ "$sous" = . ] || echo ":$sous")}" | docker build -q -t "wisal-local-$nom" --label ma.wisal.local=1 --label "ma.wisal.version=$version" --build-arg "WISAL_COMMIT=$(git -C "$dossier" rev-parse HEAD)" "$@" - > "$E/construction-$nom.log" 2>&1 \
    || { echo "  $nom : ÉCHEC, voir $E/construction-$nom.log" >&2; tail -15 "$E/construction-$nom.log" >&2; return 1; }
}

attendre() { # attendre <adresse> <secondes>
  local fin=$((SECONDS + $2)); until curl -fsS -m 5 -o /dev/null "$1" 2>/dev/null; do [ $SECONDS -lt $fin ] || { echo "  pas de réponse : $1" >&2; return 1; }; sleep 2; done; }

superadmin() {
  [ -f "$ACCES" ] && return
  local mdp; mdp="Essai-$(openssl rand -hex 8)"
  printf '%s\n' "$mdp" | dc exec -T api node dist/scripts/create-super-admin.js --email admin@wisal.test --first Admin --last Local --phone 0600000000 > "$E/superadmin.log" 2>&1 || { cat "$E/superadmin.log" >&2; return 1; }
  ( umask 077; printf 'Compte FICTIF de cet essai local, sans valeur ailleurs.\nAdmin   http://localhost:3200\nE-mail  admin@wisal.test\nMot de passe  %s\nLe code de connexion arrive sur http://localhost:8025\n' "$mdp" > "$ACCES" )
}

etat() {
  local faute=0 nom url
  while read -r nom url; do
    if curl -fsS -m 20 -o /dev/null "$url" 2>/dev/null; then echo "  ok   $nom  $url"; else echo "  KO   $nom  $url"; faute=1; fi
  done <<'L'
site http://localhost:3000/
immobilier http://localhost:3000/immo
admin http://localhost:3200/connexion
API http://localhost:4000/health/ready
photos http://localhost:8080/sante
e-mails http://localhost:8025/sante
L
  [ -z "$(dc ps --status running -q worker)" ] && { echo "  KO   tâches de fond (worker) arrêtées"; faute=1; }
  if [ $faute = 0 ]; then echo WISAL_LOCAL_OK; else return 1; fi
}

case "${1:---help}" in
  demarrer)
    preparer
    echo "Images"
    image postgres "$DEPLOY" dokploy/postgres --platform linux/amd64 & p1=$!
    image statique "$DEPLOY" dokploy/statique & p2=$!
    image api "$BACKEND" . & p3=$!
    wait $p1; wait $p2; wait $p3
    image front "$FRONT" . "${LOCAUX[@]}"
    image admin "$ADMIN" . "${LOCAUX[@]}"
    echo "Démarrage"
    dc up -d --no-build --remove-orphans "${SERVICES[@]}" > "$E/demarrage.log" 2>&1 || { tail -20 "$E/demarrage.log" >&2; exit 1; }
    attendre http://localhost:4000/health/ready 240; attendre http://localhost:3000/connexion 90; attendre http://localhost:3200/connexion 90
    echo "Contenus"
    if [ ! -f "$E/contenus.ok" ]; then
      for c in legal demo-client; do
        dc exec -T api sh -c "ids=\$(node dist/scripts/authz-sync.js) && eval \"\$ids\" && node dist/scripts/seed-$c.js" > "$E/$c.log" 2>&1 || { echo "  $c : ÉCHEC, voir $E/$c.log" >&2; tail -5 "$E/$c.log" >&2; exit 1; }
      done
      touch "$E/contenus.ok"
    fi
    superadmin; etat
    echo "Identifiants de l'admin (fictifs) : $ACCES" ;;
  etat) etat ;;
  journaux) shift; dc logs --tail 60 "$@" ;;
  arreter) dc stop ;;
  effacer)
    echo "Efface les conteneurs et volumes du seul projet « wisal-local » :"; docker volume ls -q --filter label=com.docker.compose.project=wisal-local
    if [ "${2:-}" != --oui ]; then read -r -p "Taper EFFACER pour confirmer : " r; [ "$r" = EFFACER ] || { echo "Rien effacé."; exit 1; }; fi
    dc down -v --remove-orphans; rm -f "$E/contenus.ok" "$ACCES" "$ENVF" ;;
  --help|-h|aide) sed -n '2,7p' "$0" | sed 's/^# \{0,1\}//' ;;
  *) echo "Commande inconnue : $1 (voir --help)" >&2; exit 2 ;;
esac
