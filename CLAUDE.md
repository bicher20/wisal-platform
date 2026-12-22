# Instructions pour Claude (et tout contributeur) — wisal-platform

Ce dépôt est l'espace de travail central de Wisal. Il **ne contient aucun code applicatif** : les quatre applications sont des sous-modules (`repos/`), chacune avec ses propres règles (`repos/<dépôt>/AGENTS.md`, à lire avant d'y écrire).

## Avant toute modification importante d'une application

1. `wisal sync-check` : les sous-modules sont-ils à jour par rapport à GitHub ?
2. `wisal impact "<changement en une phrase>"` : lire le rapport (`reports/impact/…md`), en particulier les sections Database, API, Permission, Background jobs, Tests et Deployment.
3. Vérifier à la main les éléments INFERRED et UNKNOWN cités par le rapport ; l'analyse statique n'est jamais exhaustive.

## Travailler dans un sous-module

- Les sous-modules sont extraits en **HEAD détachée** sur le commit enregistré. Avant de modifier : `cd repos/<dépôt> && git status && git switch -c <branche>` depuis `main` à jour (`git fetch && git switch main && git pull --ff-only`).
- Commits, PR et CI se font **dans le dépôt de l'application**, jamais dans ce dépôt central.
- Une fois les PR fusionnées : `git submodule update --remote repos/<dépôt>`, `wisal audit`, `wisal graph`, `wisal validate`, puis commit du dépôt central (nouvelle référence + documentation régénérée).

## Règles

- Jamais de secret, de jeton ni de donnée personnelle dans ce dépôt.
- Les documents générés (en-tête « Généré par tools/… ») ne se modifient pas à la main : corriger l'outil ou `config/domaines.json`.
- Toute relation documentée cite sa preuve (`dépôt/chemin:ligne`) ; une hypothèse est marquée INFERRED ou UNKNOWN.
- Langue : français.
