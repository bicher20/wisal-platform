#!/usr/bin/env bash
# Entrée du banc : PostgreSQL et Redis propres à ce conteneur, puis la commande demandée. Rien ne survit au conteneur.
set -e
if [ "${1:-}" = serveur-postgres ]; then ecoute="-c listen_addresses=*"; else ecoute=""; fi
if [ ! -s /pg/d/PG_VERSION ]; then
  install -d -o postgres /pg /pg/d
  su postgres -c "PATH=$PATH initdb -D /pg/d -A trust --locale=C.UTF-8 -E UTF8" >/dev/null
  # Le port n'est publié que sur 127.0.0.1 du poste : le réseau du projet de test est le seul à voir ce serveur
  echo "host all all all trust" >> /pg/d/pg_hba.conf
fi
if [ -n "$ecoute" ]; then exec su postgres -c "PATH=$PATH exec postgres -D /pg/d -k /tmp $ecoute"; fi
su postgres -c "PATH=$PATH pg_ctl -D /pg/d -o '-c fsync=off -k /tmp -c max_connections=200' -w -l /pg/log start" >/dev/null
psql -qh 127.0.0.1 -U postgres -c 'create database wisal_test'
redis-server --daemonize yes --save '' >/dev/null
git config --global --add safe.directory '*'
exec "$@"
