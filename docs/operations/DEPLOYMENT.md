# Déploiement

Guide complet (mise en ligne en 10 étapes, variables, sauvegardes, retour arrière) : `wisal-Deploy/docs/09-deploiement.md`. Résumé vérifié dans le dépôt :

1. Les versions en ligne sont des **commits exacts** dans `wisal-Deploy/versions.env` (production) et `versions-recette.env` (recette).
2. `bash scripts/versions.sh proposer --depuis-recette` → `pr` (branche et PR de `versions.env`) → fusion, `git pull` → `publier` : vérifie que les commits sont sur `main` avec une CI verte, puis place les branches `production` (`wisal-Deploy/README.md:31`).
3. Dans Dokploy : Deploy du Compose « wisal » (api, worker et services) et/ou des Applications « wisal-front » et « wisal-admin ».
4. Au démarrage, l'API publie le modèle OpenFGA, applique les migrations, puis démarre ; le worker attend une API saine (`wisal-Deploy/dokploy/docker-compose.yml:280`).
5. Vérification : `bash scripts/wisal-doctor.sh` → « WISAL PRÊT ».
6. Retour arrière : `bash scripts/versions.sh retour`, `pr`, fusion, `git pull`, `publier`, Deploy (`wisal-Deploy/README.md:34`). Une migration déjà appliquée n'est pas annulée : les migrations doivent rester rétrocompatibles.

## Ordre lorsqu'un changement touche plusieurs dépôts

1. Migration et API rétrocompatibles (l'ancien site et l'ancien admin continuent de fonctionner).
2. Admin et site qui utilisent le nouveau contrat.
3. Nettoyage de l'ancien contrat dans une version ultérieure.

État au 22/12/2026 : **jamais déployé** ; la recette (`wisal-Deploy/docs/09-deploiement.md:1104`) n'est pas cochée.
