# Flux de développement

## Une modification type

1. `./wisal sync-check` puis, si besoin, mise à jour des sous-modules.
2. `./wisal impact "<changement>"` : lire le rapport, vérifier les éléments INFERRED.
3. Dans **chaque** dépôt concerné (`repos/<dépôt>`) :
   ```bash
   git status                      # aucune modification en cours
   git fetch && git switch main && git pull --ff-only
   git switch -c feat/<sujet>
   ```
   Lire `AGENTS.md` du dépôt (règles non négociables : sécurité, « rien en dur », jetons de design, migrations générées).
4. Ordre conseillé (repris par le rapport d'impact) : migration → backend (+ tests d'API) → admin → site → wisal-Deploy.
5. Contrôles locaux (`npm run lint`, `typecheck`, `test`, `build`), push de la branche, PR, **CI verte** dans chaque dépôt.
6. Fusion des PR dans l'ordre des dépendances (backend avant les consommateurs d'un nouveau contrat ; contrat rétrocompatible).
7. Dépôt central : `git submodule update --remote`, mise à jour de `config/reference.json`, `./wisal audit`, `./wisal graph`, `./wisal fraicheur`, commit, puis `./wisal validate` (il compare au commit).
8. Mise en ligne : [`DEPLOYMENT.md`](DEPLOYMENT.md).

## Sous-modules : pièges

- **HEAD détachée** : un commit fait sans `git switch -c` n'appartient à aucune branche ; toujours créer une branche avant de modifier.
- Le dépôt central enregistre un commit précis : une branche poussée dans un sous-dépôt ne change rien ici tant que le dépôt central n'est pas mis à jour et commité.
- Ne jamais committer dans le dépôt central un sous-module pointant vers un commit non poussé sur GitHub (`./wisal sync-check` le signalerait comme divergent).
