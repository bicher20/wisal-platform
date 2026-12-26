#!/usr/bin/env bash
# Prépare l'environnement de test local de Wisal (macOS avec Colima, ou Linux avec Docker). Relançable sans effet de bord.
#   --check     vérifie seulement, n'écrit rien (par défaut)
#   --dry-run   affiche ce que --setup ferait
#   --setup     démarre Colima, construit le banc, lance PostgreSQL/Redis/OpenFGA de test, crée les bases, joue un essai
#   --status    état des services de test
#   --logs [n]  derniers journaux (n lignes, 40 par défaut)
#   --help      cette aide
# Variables : WISAL_RACINE (dossier des cinq dépôts), WISAL_ETAT (journaux et variables, défaut <racine>/.wisal-test), SANS_CHROME=1
# Codes de sortie : 0 prêt, 1 au moins un point bloqué, 2 mauvaise utilisation.
# Ne touche jamais à la production : Docker local exigé, ports ouverts sur 127.0.0.1 seulement, secrets tirés au hasard.
set -uo pipefail
ICI=$(cd "$(dirname "$0")" && pwd)
MODE=check; N=40
case "${1:---check}" in
  --check) ;; --setup) MODE=setup ;; --dry-run) MODE=essai ;; --status) MODE=status ;;
  --logs) MODE=logs; N=${2:-40}; case "$N" in ''|*[!0-9]*) echo "--logs attend un nombre" >&2; exit 2 ;; esac ;;
  --help|-h) sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
  *) echo "Option inconnue : $1 (voir --help)" >&2; exit 2 ;;
esac

PRETS=0; BLOQUES=(); AVIS=()
ok() { printf '  ok      %s\n' "$1"; PRETS=$((PRETS + 1)); }
ko() { printf '  BLOQUÉ  %s\n' "$1"; BLOQUES+=("$1"); }
avis() { printf '  avis    %s\n' "$1"; AVIS+=("$1"); }
titre() { printf '\n%s\n' "$1"; }
a() { command -v "$1" >/dev/null 2>&1; }
juger() { if [ "$1" = "$2" ]; then ok "$3"; else ko "$4"; fi; } # juger <obtenu> <attendu> <texte si égal> <texte sinon>

# --- Les cinq dépôts : reconnus par leur adresse GitHub, jamais par le seul nom du dossier
adresse() { git -C "$1" remote get-url origin 2>/dev/null | sed -E 's#^.*github\.com[:/]##; s#\.git$##'; }
trouver_racine() {
  if [ -n "${WISAL_RACINE:-}" ]; then (cd "$WISAL_RACINE" 2>/dev/null && pwd); return; fi
  local d=$ICI
  while [ "$d" != / ]; do
    d=$(dirname "$d")
    if [ "$(adresse "$d/wisal-backend")" = bicher20/wisal-backend ]; then echo "$d"; return; fi
  done
}
RACINE=$(trouver_racine)
[ -n "$RACINE" ] || { echo "Dossier des dépôts introuvable : définir WISAL_RACINE" >&2; exit 1; }
ETAT=${WISAL_ETAT:-$RACINE/.wisal-test}
ENVF=$ETAT/test.env
COMPOSE=(docker compose -f "$ICI/banc/compose.yml" --env-file "$ENVF")
BASES="wisal_test_unitaires wisal_test_integration wisal_e2e wisal_test_resilience wisal_mesures wisal_test_restauration"

# Reste d'une ancienne installation (Docker Desktop retiré) : ~/.docker/config.json réclame un programme absent et bloque les téléchargements
# publics. Le fichier de l'utilisateur n'est pas modifié : configuration propre aux tests, sans aucun identifiant.
magasin=$(sed -n 's/.*"credsStore": *"\([^"]*\)".*/\1/p' "${DOCKER_CONFIG:-$HOME/.docker}/config.json" 2>/dev/null)
if [ -n "$magasin" ] && ! a "docker-credential-$magasin"; then
  DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}; export DOCKER_HOST
  if [ "$MODE" = setup ]; then
    mkdir -p "$ETAT/docker"; g=/usr/libexec/docker/cli-plugins; [ -d /opt/homebrew/lib/docker/cli-plugins ] && g=/opt/homebrew/lib/docker/cli-plugins
    printf '{"cliPluginsExtraDirs":["%s"]}\n' "$g" > "$ETAT/docker/config.json"
  fi
  [ ! -f "$ETAT/docker/config.json" ] || export DOCKER_CONFIG=$ETAT/docker
fi

docker_local() {
  local h; h=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}' 2>/dev/null)}
  case "$h" in unix://*) return 0 ;; *) return 1 ;; esac
}
faire() { # faire <texte> <commande…> : exécute en --setup, décrit en --dry-run
  local t=$1; shift
  if [ "$MODE" = essai ]; then printf '  ferait  %s\n' "$t"; return 0; fi
  local j; j="$ETAT/journaux/$(date +%Y%m%d-%H%M%S)-$(echo "$t" | tr -cs 'a-zA-Z0-9' '-' | cut -c1-40).log"
  if "$@" >"$j" 2>&1; then ok "$t"; else ko "$t (journal : $j)"; return 1; fi
}

if [ "$MODE" = status ] || [ "$MODE" = logs ]; then
  if ! docker info >/dev/null 2>&1; then echo "Docker ne répond pas : lancer --setup"; exit 1; fi
  docker_local || { echo "Docker distant : refusé"; exit 1; }
  if [ "$MODE" = status ]; then
    docker ps -a --filter label=ma.wisal.test=1 --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}'
    docker volume ls --filter label=ma.wisal.test=1; docker images --filter label=ma.wisal.test=1
  else
    # shellcheck disable=SC2012 # noms de journaux écrits par ce script, sans caractère spécial
    ls -t "$ETAT"/journaux/*.log 2>/dev/null | head -3 | while IFS= read -r f; do echo "== $f"; tail -n "$N" "$f"; done
    [ -f "$ENVF" ] && "${COMPOSE[@]}" logs --tail "$N" 2>&1
  fi
  exit 0
fi

titre "1. Dépôts ($RACINE)"
for r in wisal-front wisal-backend wisal-admin wisal-Deploy wisal-platform; do
  d=$RACINE/$r
  if [ "$(adresse "$d")" != "bicher20/$r" ]; then ko "$r absent de $RACINE : git clone https://github.com/bicher20/$r.git"; continue; fi
  n=$(git -C "$d" status --porcelain | wc -l | tr -d ' ')
  ok "$r $(git -C "$d" branch --show-current) $(git -C "$d" rev-parse --short HEAD)$([ "$n" = 0 ] || echo ", $n fichier(s) modifié(s)"), $(git -C "$d" worktree list | wc -l | tr -d ' ') dossier(s) de travail"
done

titre "2. Outils"
for o in git node npm docker shellcheck python3 openssl; do
  if a $o; then case $o in shellcheck) v=$(shellcheck --version | sed -n 's/^version: //p') ;; openssl) v=$(openssl version) ;; *) v=$($o --version 2>&1 | head -1) ;; esac; ok "$o : $v"; else ko "$o absent"; fi
done
v=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)
[ "$v" = 22 ] || avis "Node $v sur le poste, 22 en CI et en production : les résultats qui comptent viennent du banc (Node 22)"
if docker compose version >/dev/null 2>&1; then ok "docker compose : $(docker compose version --short)"; else ko "docker compose absent (macOS : brew install docker-compose, puis cliPluginsExtraDirs dans ~/.docker/config.json)"; fi
MAC=; [ "$(uname)" = Darwin ] && MAC=1
if [ -n "$MAC" ]; then if a colima; then ok "$(colima version | head -1)"; else ko "colima absent : brew install colima"; fi; fi

titre "3. Docker"
if ! docker info >/dev/null 2>&1; then
  if [ -n "$MAC" ] && a colima && [ "$MODE" != check ]; then
    faire "démarrer Colima" colima start --cpu 6 --memory 8 --disk 40 --mount "$RACINE:w"
  else ko "Docker ne répond pas (lancer --setup)"; fi
fi
PRET_DOCKER=
if docker info >/dev/null 2>&1; then
  if docker_local; then PRET_DOCKER=1; ok "Docker local $(docker info --format '{{.ServerVersion}} {{.Architecture}}, {{.NCPU}} cœurs, {{.MemTotal}} octets')"; else ko "Docker pointe vers une autre machine : refusé"; fi
  [ -z "$PRET_DOCKER" ] || [ "$(docker info --format '{{.MemTotal}}')" -ge 7000000000 ] || avis "Moins de 7 Go pour Docker : jouer les campagnes une par une"
fi

titre "4. Isolation de la production"
for x in RESEND_API_KEY CMI_STORE_KEY SENTRY_DSN DATABASE_URL REDIS_URL OPENFGA_API_URL; do
  if [ -n "${!x:-}" ]; then ko "$x est définie dans ce terminal : la retirer (unset $x) avant tout test"; fi
done
juger "$(awk '/^ *ports:/ && !/"127\.0\.0\.1:/' "$ICI/banc/compose.yml")" "" "ports de test limités à 127.0.0.1" "un port de test n'est pas limité à 127.0.0.1"

titre "5. Préparation"
if [ "$MODE" = check ]; then
  if [ -f "$ENVF" ]; then ok "variables de test présentes"; else avis "pas encore préparé : lancer --setup"; fi
elif [ -n "$PRET_DOCKER" ] || [ "$MODE" = essai ]; then
  if [ "$MODE" = setup ]; then mkdir -p "$ETAT/journaux" "$ETAT/resultats" && chmod 700 "$ETAT"; fi
  if [ -f "$ENVF" ]; then ok "secrets de test déjà tirés : gardés"
  elif [ "$MODE" = essai ]; then echo "  ferait  tirer des secrets de test au hasard dans $ENVF"
  else
    ( umask 077; { echo "# Secrets de TEST tirés au hasard par wisal-test-bootstrap.sh. Aucune valeur de production."
      for s in OPENFGA_API_TOKEN JWT_SECRET TOKEN_PEPPER; do echo "$s=$(openssl rand -hex 32)"; done
      echo "RESEND_API_KEY="; echo "DATABASE_URL=postgresql://postgres@127.0.0.1:55432/wisal_test_integration"
      echo "REDIS_URL=redis://127.0.0.1:56379/1"; echo "OPENFGA_API_URL=http://127.0.0.1:58080"; } > "$ENVF" ) && ok "secrets de test tirés au hasard ($ENVF, lisible par vous seul)"
  fi
  faire "construire le banc Linux (wisal-banc:base)" docker buildx build --load -q --target banc -t wisal-banc:base "$ICI/banc"
  [ -n "${SANS_CHROME:-}" ] || faire "construire le banc avec Chromium (wisal-banc:chrome)" docker buildx build --load -q --target chrome -t wisal-banc:chrome "$ICI/banc"
  if [ "$MODE" = essai ] || ! docker volume inspect wisal-test-npm >/dev/null 2>&1; then faire "créer le cache npm (wisal-test-npm)" docker volume create --label ma.wisal.test=1 wisal-test-npm; else ok "cache npm présent"; fi
  faire "lancer PostgreSQL, Redis et OpenFGA de test" "${COMPOSE[@]}" up -d --wait
fi

SQL() { "${COMPOSE[@]}" exec -T postgres psql -h 127.0.0.1 -U postgres -XAtq "$@"; }
if [ "$MODE" != essai ] && [ -n "$PRET_DOCKER" ] && [ -f "$ENVF" ]; then
  titre "6. Services et bases"
  if [ "$MODE" = setup ]; then
    for b in $BASES; do
      [ "$(SQL -c "select 1 from pg_database where datname='$b'" </dev/null)" = 1 ] || SQL -c "create database $b" </dev/null
      SQL -d "$b" -c 'create extension if not exists postgis' </dev/null 2>/dev/null
    done
  fi
  v=$(SQL -c 'show server_version' </dev/null 2>/dev/null); if [ -n "$v" ]; then ok "PostgreSQL $v"; else ko "PostgreSQL de test ne répond pas"; fi
  for b in $BASES; do v=$(SQL -d "$b" -c 'select postgis_lib_version()' </dev/null 2>/dev/null); if [ -n "$v" ]; then ok "base $b, PostGIS $v"; else ko "base $b absente ou sans PostGIS"; fi; done
  juger "$("${COMPOSE[@]}" exec -T redis redis-cli ping </dev/null 2>/dev/null)" PONG "Redis répond" "Redis de test ne répond pas"
  jeton=$(sed -n 's/^OPENFGA_API_TOKEN=//p' "$ENVF")
  code() { curl -s -o /dev/null -m 5 -w '%{http_code}' "$@"; }
  juger "$(printf 'header = "Authorization: Bearer %s"' "$jeton" | code -K - http://127.0.0.1:58080/stores)" 200 "OpenFGA accepte la clé de test" "OpenFGA de test ne répond pas"
  juger "$(code http://127.0.0.1:58080/stores)" 401 "OpenFGA refuse sans clé" "OpenFGA ne refuse pas une demande sans clé"
  if [ "$MODE" = setup ] && [ -d "$RACINE/wisal-backend" ]; then
    titre "7. Essai réel : migrations, modèle de droits et deux fichiers de tests de l'API sous Linux"
    faire "essai du banc" env WISAL_RACINE="$RACINE" "$ICI/banc/banc.sh" "$RACINE/wisal-backend" 'fga model test --tests authz/model.fga.yaml && npx vitest run tests/redis-reserve.test.ts tests/env-schema.test.ts'
  fi
fi

titre "Bilan : $PRETS point(s) prêts, ${#BLOQUES[@]} bloqué(s), ${#AVIS[@]} avis"
[ ${#AVIS[@]} -eq 0 ] || printf '  avis    %s\n' "${AVIS[@]}"
[ ${#BLOQUES[@]} -eq 0 ] || { printf '  BLOQUÉ  %s\n' "${BLOQUES[@]}"; exit 1; }
