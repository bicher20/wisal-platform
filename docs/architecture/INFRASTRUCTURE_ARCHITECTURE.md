# Architecture de l'infrastructure (wisal-Deploy)

Diagramme généré : [`docs/diagrams/DEPLOYMENT_ARCHITECTURE.mmd`](../diagrams/DEPLOYMENT_ARCHITECTURE.mmd). Inventaire des services, réseaux et volumes : [`DEPENDENCY_MAP.md`](../impact/DEPENDENCY_MAP.md).

## Services (Compose Dokploy `wisal-Deploy/dokploy/docker-compose.yml`)

| Service | Rôle | Dépend de | Preuve |
|---|---|---|---|
| postgres | PostgreSQL 16 + PostGIS, bases `wisal` et `openfga` | — | `wisal-Deploy/dokploy/docker-compose.yml:141` |
| redis | files BullMQ, limites de débit, cache | — | `wisal-Deploy/dokploy/docker-compose.yml:171` |
| openfga-migrate / openfga | schéma puis serveur d'autorisations | postgres | `wisal-Deploy/dokploy/docker-compose.yml:193` |
| clamav | antivirus des documents privés | — | `wisal-Deploy/dokploy/docker-compose.yml:235` |
| api | API ; au démarrage : modèle OpenFGA, migrations, serveur | postgres, redis, openfga, clamav | `wisal-Deploy/dokploy/docker-compose.yml:263` |
| worker | tâches de fond | api (healthy) | `wisal-Deploy/dokploy/docker-compose.yml:319` |
| statique | Caddy : `media.<domaine>`, `tiles.<domaine>` | api | `wisal-Deploy/dokploy/docker-compose.yml:358` |
| photon | géocodage de secours (profil `secours`) | — | `wisal-Deploy/dokploy/docker-compose.yml:402` |
| umami (umami-init, umami-admin) | mesure d'audience | postgres | `wisal-Deploy/dokploy/docker-compose.yml:451` |
| supervision | sondes Gatus et alertes par e-mail | — | `wisal-Deploy/dokploy/docker-compose.yml:580` |
| sauvegarde | restic nocturne + vérification | postgres, api | `wisal-Deploy/dokploy/docker-compose.yml:506` |

Le site et l'admin sont deux **Applications Dokploy** séparées qui joignent l'API par le réseau `dokploy-network` (`wisal-Deploy/dokploy/docker-compose.yml:16`). Réseaux : `backend` interne (bases), `default` (sortie Internet), `dokploy-network` (Traefik) (`wisal-Deploy/dokploy/docker-compose.yml:626`). Routage HTTPS : `wisal-Deploy/dokploy/traefik/wisal.yml:1`.

## Conséquences d'une panne

| Panne | Effet | Fiabilité | Preuve |
|---|---|---|---|
| PostgreSQL indisponible | toute route qui lit ou écrit échoue ; `/health` signale `db: ko`, mais le contrôle de santé Docker de l'API interroge `/health/live`, qui ne teste pas la base : **Docker ne voit pas la panne**, la supervision la voit par `/health/ready` (`wisal-Deploy/dokploy/supervision/config.yaml:116`) | VERIFIED | `wisal-backend/src/modules/health/health.routes.ts:15`, `wisal-Deploy/dokploy/docker-compose.yml:301` |
| Redis indisponible | files BullMQ arrêtées (e-mails, SLA, revalidation). Une demande est enregistrée et la réponse part : chaque mise en file échoue en deux secondes au plus, puis tout de suite pendant cinq secondes ; e-mails et contrôle SLA sont repris par des balayages au retour de Redis. Connexion, inscription, mots de passe et codes de vérification sont refusés en 503 ; les lectures publiques et la recherche continuent sans limite de débit (décision du 22/12/2026) | VERIFIED | `wisal-backend/src/modules/leads/leads.service.ts:395`, `wisal-backend/src/shared/jobs/producteur.ts:16`, `wisal-backend/src/modules/leads/leads.jobs.ts:28`, `wisal-backend/src/shared/middlewares/rateLimit.ts:12` |
| worker arrêté | plus d'e-mails, de contrôles de SLA, d'alertes, de publications programmées, de revalidation du site ; **les nouveaux droits OpenFGA (outbox) ne sont plus appliqués** : un utilisateur qui vient de publier peut ne pas pouvoir modifier son annonce | VERIFIED | `wisal-backend/src/worker.ts:72` |
| OpenFGA indisponible | toute route avec `requireRelation` ou `check` refuse ou échoue (toutes les routes admin et de nombreuses routes de l'espace) ; l'API ne démarre pas (dépendance healthy) | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:309` |
| ClamAV indisponible | dépôt de documents privés refusé en production ; démarrage de l'API non bloqué (`service_started`) | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:310` |
| statique indisponible | photos et tuiles de carte inaccessibles ; l'API fonctionne | VERIFIED | `wisal-Deploy/dokploy/docker-compose.yml:358` |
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
