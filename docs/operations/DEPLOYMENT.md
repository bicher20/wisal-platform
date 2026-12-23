# Déploiement

Guide complet (mise en ligne en 10 étapes, variables, sauvegardes, retour arrière) : `wisal-Deploy/docs/09-deploiement.md`. Résumé vérifié dans le dépôt :

1. Les versions en ligne sont des **commits exacts** dans `wisal-Deploy/versions.env:7` (production) et `versions-recette.env` (recette).
2. `bash scripts/versions.sh proposer` → commit et push de `versions.env` → `bash scripts/versions.sh publier` : vérifie que les commits sont sur `main` avec une CI verte, puis place les branches `production` (`wisal-Deploy/README.md:30`).
3. Dans Dokploy : Deploy du Compose « wisal » (api, worker et services) et/ou des Applications « wisal-front » et « wisal-admin ».
4. Au démarrage, l'API publie le modèle OpenFGA, applique les migrations, puis démarre ; le worker attend une API saine (`wisal-Deploy/dokploy/docker-compose.yml:264`).
5. Vérification : `bash scripts/wisal-doctor.sh` → « WISAL PRÊT ».
6. Retour arrière : `bash scripts/versions.sh retour`, push, `publier`, Deploy (`wisal-Deploy/README.md:33`). Une migration déjà appliquée n'est pas annulée : les migrations doivent rester rétrocompatibles.

## Ordre lorsqu'un changement touche plusieurs dépôts

1. Migration et API rétrocompatibles (l'ancien site et l'ancien admin continuent de fonctionner).
2. Admin et site qui utilisent le nouveau contrat.
3. Nettoyage de l'ancien contrat dans une version ultérieure.

État au 22/12/2026 : **jamais déployé** ; la recette (`wisal-Deploy/docs/09-deploiement.md:842`) n'est pas cochée.
