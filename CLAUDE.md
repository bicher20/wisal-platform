# Instructions pour Claude (et tout contributeur) — wisal-platform

Ce dépôt est l'espace de travail central de Wisal. Il **ne contient aucun code applicatif** : les quatre applications sont des sous-modules (`repos/`), chacune avec ses propres règles (`repos/<dépôt>/AGENTS.md`, à lire avant d'y écrire).

## Avant toute modification importante d'une application

1. `wisal sync-check` : les sous-modules sont-ils à jour par rapport à GitHub ?
2. `wisal impact "<changement en une phrase>"` : lire le rapport (`reports/impact/…md`), en particulier les sections Database, API, Permission, Background jobs, Tests et Deployment.
3. Vérifier à la main les éléments INFERRED et UNKNOWN cités par le rapport ; l'analyse statique n'est jamais exhaustive.

## Travailler dans un sous-module

- Les sous-modules sont extraits en **HEAD détachée** sur le commit enregistré. Avant de modifier : `cd repos/<dépôt> && git status && git switch -c <branche>` depuis `main` à jour (`git fetch && git switch main && git pull --ff-only`).
- Commits, PR et CI se font **dans le dépôt de l'application**, jamais dans ce dépôt central.
- Une fois les PR fusionnées, mettre à jour ce dépôt central :
  1. `git submodule update --remote repos/<dépôt>` ;
  2. `config/reference.json` : reporter le `sha` et la `date` de chaque dépôt mis à jour (`git -C repos/<dépôt> log -1 --format="%H %cI"`) ;
  3. `wisal audit`, puis `wisal graph` (documents générés) ;
  4. `wisal references` : corrige les lignes citées qui se sont déplacées. En cas de doute, il ne change rien et liste les citations à relire : corriger leurs numéros, puis `wisal references <document> <dépôt/chemin>` ;
  5. `wisal fraicheur`, commit de l'ensemble, puis `wisal validate` (il lit le commit : le lancer avant échouerait).

## Règles

- Jamais de secret, de jeton ni de donnée personnelle dans ce dépôt.
- Les documents générés (en-tête « Généré par tools/… ») ne se modifient pas à la main : corriger l'outil ou `config/domaines.json`. `wisal fraicheur` (lancé en CI) échoue s'ils diffèrent de ce que le code produit.
- Toute relation documentée cite sa preuve (`dépôt/chemin:ligne`), puis `wisal references` enregistre le texte de la ligne dans `config/references.json` ; une hypothèse est marquée INFERRED ou UNKNOWN.
- Langue : français.
