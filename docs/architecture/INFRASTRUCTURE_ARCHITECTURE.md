# Architecture de l'infrastructure (wisal-Deploy)

Diagramme généré : [`docs/diagrams/DEPLOYMENT_ARCHITECTURE.mmd`](../diagrams/DEPLOYMENT_ARCHITECTURE.mmd). Inventaire des services, réseaux et volumes : [`DEPENDENCY_MAP.md`](../impact/DEPENDENCY_MAP.md).

## Services (Compose Dokploy `wisal-Deploy/dokploy/docker-compose.yml`)

| Service | Rôle | Dépend de | Preuve |
|---|---|---|---|
| postgres | PostgreSQL 16 + PostGIS, bases `wisal` et `openfga` | — | `wisal-Deploy/dokploy/docker-compose.yml:131` |
| redis | files BullMQ, limites de débit, cache | — | `wisal-Deploy/dokploy/docker-compose.yml:161` |
| openfga-migrate / openfga | schéma puis serveur d'autorisations | postgres | `wisal-Deploy/dokploy/docker-compose.yml:183` |
| clamav | antivirus des documents privés | — | `wisal-Deploy/dokploy/docker-compose.yml:225` |
| api | API ; au démarrage : modèle OpenFGA, migrations, serveur | postgres, redis, openfga, clamav | `wisal-Deploy/dokploy/docker-compose.yml:253` |
| worker | tâches de fond | api (healthy) | `wisal-Deploy/dokploy/docker-compose.yml:299` |
| statique | Caddy : `media.<domaine>`, `tiles.<domaine>` | api | `wisal-Deploy/dokploy/docker-compose.yml:334` |
| photon | géocodage de secours (profil `secours`) | — | `wisal-Deploy/dokploy/docker-compose.yml:378` |
| sauvegarde | restic nocturne + vérification | postgres, api | `wisal-Deploy/dokploy/docker-compose.yml:481` |

Le site et l'admin sont deux **Applications Dokploy** séparées qui joignent l'API par le réseau `dokploy-network` (`wisal-Deploy/dokploy/docker-compose.yml:16`). Réseaux : `backend` interne (bases), `default` (sortie Internet), `dokploy-network` (Traefik) (`wisal-Deploy/dokploy/docker-compose.yml:599`). Routage HTTPS : `wisal-Deploy/dokploy/traefik/wisal.yml:1`.

## Conséquences d'une panne

| Panne | Effet | Fiabilité | Preuve |
|---|---|---|---|
| PostgreSQL indisponible | toute route qui lit ou écrit échoue ; `/health` signale `db: ko`, mais le contrôle de santé Docker de l'API interroge `/health/live`, qui ne teste pas la base : **Docker ne voit pas la panne**, la supervision la voit par `/health/ready` (`wisal-Deploy/dokploy/supervision/config.yaml:115`) | VERIFIED | `wisal-backend/src/modules/health/health.routes.ts:15`, `wisal-Deploy/dokploy/docker-compose.yml:283` |
| Redis indisponible | files BullMQ arrêtées (e-mails, SLA, revalidation). **Une demande est enregistrée, mais la requête reste ouverte jusqu'au retour de Redis** : sa création attend la mise en file des e-mails et du contrôle SLA, sur une connexion sans limite de reprise. Correctif A09-3 en cours, non livré. Connexion, inscription, mots de passe et codes de vérification sont refusés en 503 ; les lectures publiques et la recherche continuent sans limite de débit (décision du 22/12/2026) | VERIFIED | `wisal-backend/src/modules/leads/leads.service.ts:147`, `wisal-backend/src/modules/leads/leads.service.ts:157`, `wisal-backend/src/shared/jobs/redis.ts:7`, `wisal-backend/src/shared/middlewares/rateLimit.ts:11` |
| worker arrêté | plus d'e-mails, de contrôles de SLA, d'alertes, de publications programmées, de revalidation du site ; **les nouveaux droits OpenFGA (outbox) ne sont plus appliqués** : un utilisateur qui vient de publier peut ne pas pouvoir modifier son annonce | VERIFIED | `wisal-backend/src/worker.ts:104` |
| OpenFGA indisponible | toute route avec `requireRelation` ou `check` refuse ou échoue (toutes les routes admin et de nombreuses routes de l'espace) ; l'API ne démarre pas (dépendance healthy) | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:291` |
| ClamAV indisponible | dépôt de documents privés refusé en production ; démarrage de l'API non bloqué (`service_started`) | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:292` |
| statique indisponible | photos et tuiles de carte inaccessibles ; l'API fonctionne | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:334` |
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
