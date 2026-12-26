#!/usr/bin/env bash
# Retire les ressources de test de Wisal, et elles seules : celles qui portent l'étiquette ma.wisal.test=1.
#   (sans option)  montre ce qui serait retiré, ne touche à rien
#   --arreter      arrête et retire les conteneurs et réseaux de test ; garde volumes, images et journaux
#   --tout         en plus, retire les volumes et images de test étiquetés
#   --help         cette aide
# Un volume sans l'étiquette n'est jamais retiré. Le dossier des journaux et des secrets de test n'est jamais effacé : son chemin est affiché.
set -euo pipefail
MODE=${1:-voir}
case "$MODE" in voir|--apercu) MODE=voir ;; --arreter|--tout) ;; --help|-h) sed -n '2,7p' "$0" | sed 's/^# //'; exit 0 ;; *) echo "Option inconnue : $1 (voir --help)" >&2; exit 2 ;; esac
hote=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}
case "$hote" in unix://*) ;; *) echo "Docker distant : refusé" >&2; exit 1 ;; esac
E=label=ma.wisal.test=1
liste() { case $1 in conteneurs) docker ps -aq --filter $E ;; reseaux) docker network ls -q --filter label=com.docker.compose.project=wisal-test ;; volumes) docker volume ls -q --filter $E ;; images) docker images --filter $E --format '{{.Repository}}:{{.Tag}}' | grep '^wisal-' || true ;; esac; }
echo "Conteneurs :"; docker ps -a --filter $E --format '  {{.Names}} ({{.Image}}, {{.Status}})'
for q in reseaux volumes images; do echo "$q :"; liste $q | sed 's/^/  /'; done
if [ "$MODE" = voir ]; then echo; echo "Aperçu : rien n'a été retiré. --arreter ou --tout pour agir."; exit 0; fi
retirer() { local q=$1; shift; local l; l=$(liste "$q"); [ -z "$l" ] || printf '%s\n' "$l" | xargs "$@"; }
retirer conteneurs docker stop -t 20 >/dev/null
retirer conteneurs docker rm -f >/dev/null
retirer reseaux docker network rm >/dev/null
if [ "$MODE" = --tout ]; then
  retirer volumes docker volume rm >/dev/null
  retirer images docker rmi >/dev/null
fi
echo; echo "Fait. Journaux et secrets de test conservés dans <racine>/.wisal-test."
