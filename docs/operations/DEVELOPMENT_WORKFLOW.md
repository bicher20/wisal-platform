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
7. Dépôt central :
   1. `git submodule update --remote repos/<dépôt>` ;
   2. `config/reference.json` : reporter le `sha` et la `date` de chaque dépôt mis à jour (`git -C repos/<dépôt> log -1 --format="%H %cI"`) ;
   3. `./wisal audit`, puis `./wisal graph` (documents générés) ;
   4. `./wisal references` : corrige les lignes citées qui se sont déplacées. En cas de doute, il ne change rien et liste les citations à relire : corriger leurs numéros, puis `./wisal references <document> <dépôt/chemin>` ;
   5. `./wisal fraicheur`, commit de l'ensemble, puis `./wisal validate` (il lit le commit : le lancer avant échouerait).
8. Mise en ligne : [`DEPLOYMENT.md`](DEPLOYMENT.md).

## Sous-modules : pièges

- **HEAD détachée** : un commit fait sans `git switch -c` n'appartient à aucune branche ; toujours créer une branche avant de modifier.
- Le dépôt central enregistre un commit précis : une branche poussée dans un sous-dépôt ne change rien ici tant que le dépôt central n'est pas mis à jour et commité.
- Ne jamais committer dans le dépôt central un sous-module pointant vers un commit non poussé sur GitHub (`./wisal sync-check` le signalerait comme divergent).
