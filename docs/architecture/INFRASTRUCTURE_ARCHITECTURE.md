# Architecture de l'infrastructure (wisal-Deploy)

Diagramme généré : [`docs/diagrams/DEPLOYMENT_ARCHITECTURE.mmd`](../diagrams/DEPLOYMENT_ARCHITECTURE.mmd). Inventaire des services, réseaux et volumes : [`DEPENDENCY_MAP.md`](../impact/DEPENDENCY_MAP.md).

## Services (Compose Dokploy `wisal-Deploy/dokploy/docker-compose.yml`)

| Service | Rôle | Dépend de | Preuve |
|---|---|---|---|
| postgres | PostgreSQL 16 + PostGIS, bases `wisal` et `openfga` | — | `wisal-Deploy/dokploy/docker-compose.yml:106` |
| redis | files BullMQ, limites de débit, cache | — | `wisal-Deploy/dokploy/docker-compose.yml:136` |
| openfga-migrate / openfga | schéma puis serveur d'autorisations | postgres | `wisal-Deploy/dokploy/docker-compose.yml:158` |
| clamav | antivirus des documents privés | — | `wisal-Deploy/dokploy/docker-compose.yml:200` |
| api | API ; au démarrage : modèle OpenFGA, migrations, serveur | postgres, redis, openfga, clamav | `wisal-Deploy/dokploy/docker-compose.yml:228` |
| worker | tâches de fond | api (healthy) | `wisal-Deploy/dokploy/docker-compose.yml:274` |
| statique | Caddy : `media.<domaine>`, `tiles.<domaine>` | api | `wisal-Deploy/dokploy/docker-compose.yml:309` |
| photon | géocodage de secours (profil `secours`) | — | `wisal-Deploy/dokploy/docker-compose.yml:353` |
| sauvegarde | restic nocturne + vérification | postgres, api | `wisal-Deploy/dokploy/docker-compose.yml:385` |

Le site et l'admin sont deux **Applications Dokploy** séparées qui joignent l'API par le réseau `dokploy-network` (`wisal-Deploy/dokploy/docker-compose.yml:16`). Réseaux : `backend` interne (bases), `default` (sortie Internet), `dokploy-network` (Traefik) (`wisal-Deploy/dokploy/docker-compose.yml:453`). Routage HTTPS : `wisal-Deploy/dokploy/traefik/wisal.yml:1`.

## Conséquences d'une panne

| Panne | Effet | Fiabilité | Preuve |
|---|---|---|---|
| PostgreSQL indisponible | toute route qui lit ou écrit échoue ; `/health` signale `db: ko`, mais le contrôle de santé Docker de l'API interroge `/health/live`, qui ne teste pas la base : **Docker ne voit pas la panne** | VERIFIED | `wisal-backend/src/modules/health/health.routes.ts:9`, `wisal-Deploy/dokploy/docker-compose.yml:258` |
| Redis indisponible | files BullMQ arrêtées (e-mails, SLA, revalidation) ; toutes les limites de débit stockent leurs compteurs dans Redis sans `passOnStoreError` : avec le comportement par défaut d'express-rate-limit, les requêtes `/api` échouent | VERIFIED (stores Redis) / INFERRED (effet exact du défaut de la bibliothèque) | `wisal-backend/src/shared/middlewares/rateLimit.ts:10`, `wisal-backend/src/shared/middlewares/rateLimit.ts:44` |
| worker arrêté | plus d'e-mails, de contrôles de SLA, d'alertes, de publications programmées, de revalidation du site ; **les nouveaux droits OpenFGA (outbox) ne sont plus appliqués** : un utilisateur qui vient de publier peut ne pas pouvoir modifier son annonce | VERIFIED | `wisal-backend/src/worker.ts:95` |
| OpenFGA indisponible | toute route avec `requireRelation` ou `check` refuse ou échoue (320 routes admin et de nombreuses routes de l'espace) ; l'API ne démarre pas (dépendance healthy) | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:266` |
| ClamAV indisponible | dépôt de documents privés refusé en production ; démarrage de l'API non bloqué (`service_started`) | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:267` |
| statique indisponible | photos et tuiles de carte inaccessibles ; l'API fonctionne | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:309` |
| API indisponible | site : pages en cache servies, listes vides recalculées dès que l'API répond (`wisal-front/README.md:24`) ; admin inutilisable | VERIFIED | `wisal-front/README.md:24` |

## Que redéployer après une modification ?

| Modification | À redéployer |
|---|---|
| code ou migration de `wisal-backend` | Compose « wisal » (api et worker, même image) |
| `wisal-front` | Application « wisal-front » |
| `wisal-admin` | Application « wisal-admin » |
| `dokploy/docker-compose.yml` ou variables | Compose « wisal » (services dont la définition change) |
| `dokploy/traefik/wisal.yml` | fichier dynamique Traefik (rechargé par Dokploy) |
| ancre partagée (`x-backend-env`, `x-hardening`, `x-sans-capacites`, `x-logging`) | tous les services qui l'utilisent (voir [`DEPENDENCY_MAP.md`](../impact/DEPENDENCY_MAP.md)) |

Ordre et procédure : [`DEPLOYMENT.md`](../operations/DEPLOYMENT.md).
