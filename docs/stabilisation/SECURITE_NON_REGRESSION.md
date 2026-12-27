# Sécurité : contrôles rejoués

## Défauts trouvés et corrigés
Corrigés dans `main` et dans `recette` depuis la fusion du 27/12/2026. **Ne pas installer une version antérieure** (API avant `73a577a`).

| Gravité | Défaut | Correction |
|---|---|---|
| Moyenne | Le coefficient de prix des équipements, donc la marge, était lisible par tout visiteur | Réservé à l'équipe |
| Moyenne | Un candidat suspendu restait lisible et déblocable contre un crédit | Introuvable, aucun débit |
| Moyenne | Un arrêt au mauvais moment prenait un crédit sans ouvrir le CV | Une seule transaction |
| Moyenne | Le titre du profil d'un compte supprimé restait chez les recruteurs | Effacé, anciens comptes compris |
| Faible | Bouton « payer » affiché alors que la carte est coupée | Retiré |
| Faible | Alertes et relances en double si une tâche tourne deux fois | Un seul envoi |
| Faible | Fiches d'annonce gardées en cache alors que l'annonceur y lit plus | `private, no-store` |
| Faible | L'ordre du plan du site changeait avec un prix masqué | Ordre fixe |

## Contrôles

| Sujet | Preuve | État |
|---|---|---|
| Accord nommé, daté, retirable | `accords-*`, `accords-tous-chemins` : tout ce qu'un tiers peut lire ou recevoir | Tenu |
| Prix de cession masqué | `cession-prix-independance` : mêmes réponses quel que soit le prix | Tenu |
| Prix masqué dans les journaux de l'API | Aucun essai dédié | **Non prouvé** |
| CVthèque | `cvtheque-acces`. Pas d'accord par recruteur : décision du 27/12/2026 | Corrigé |
| Carte coupée, doubles rappels, remboursements | `carte-coupee`, `argent-paiements` | Tenu |
| Vraie validation bancaire | Documentation CMI absente | **Bloqué** |
| Sessions, quotas, tâches doublées | `session-*`, `emails`, `taches-doublees` | Tenu |
| Documents privés | `documents-*` ; essai réel : autre compte 403, visiteur 401 | Tenu |
| Champs sensibles en public | `routes-publiques-sensibles`, sur les lectures publiques du contrat | Corrigé |

## Limites
- Le résumé quotidien interne peut partir en double si sa tâche tourne deux fois.
- Un candidat suspendu reste visible du recruteur qui l'avait déjà débloqué.
- Une formation en ligne payante s'ouvre sans paiement confirmé tant que la carte est coupée. Voir [`CONTENUS_A_VALIDER.md`](CONTENUS_A_VALIDER.md).
