# CHANGE IMPACT REPORT

Généré le 2026-12-22 sur les commits : wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c.

> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.

## Requested change

« Modifier une configuration Docker utilisée par plusieurs services »

Domaines reconnus : aucun · notions : docker.

## Business domains involved

_Aucun élément trouvé dans l'index pour cette section._

## Directly affected files

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | modèle de variables de production | `wisal-Deploy/dokploy/env.exemple` | chaque variable du compose y figure (wisal-Deploy/AGENTS.md:23) |
| VERIFIED | modèle de variables de recette | `wisal-Deploy/dokploy/recette/env.exemple` | chaque variable du compose y figure (wisal-Deploy/AGENTS.md:23) |
| VERIFIED | guide de déploiement (§ 8 variables, § 16 points à vérifier sur le serveur) | `wisal-Deploy/docs/09-deploiement.md` | chaque variable y est expliquée (contrôlé) |
| VERIFIED | docker-compose.yml (production) et ses variables | `wisal-Deploy/dokploy/docker-compose.yml` | fichier Compose unique de Dokploy |
| VERIFIED | routage Traefik | `wisal-Deploy/dokploy/traefik/wisal.yml` | routeurs et services HTTP |

## Indirectly affected components

_Aucun élément trouvé dans l'index pour cette section._

## Frontend impact

_Aucun élément trouvé dans l'index pour cette section._

## Backend impact

_Aucun élément trouvé dans l'index pour cette section._

## Admin impact

_Aucun élément trouvé dans l'index pour cette section._

## Database impact

_Aucun élément trouvé dans l'index pour cette section._

## API impact

_Aucun élément trouvé dans l'index pour cette section._

## Permission impact

_Aucun élément trouvé dans l'index pour cette section._

## Background jobs impact

_Aucun élément trouvé dans l'index pour cette section._

## Infrastructure impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | configuration partagée x-logging (&logging) utilisée par 10 services : postgres, redis, openfga-migrate, openfga, clamav, api, worker, statique, photon, sauvegarde | `wisal-Deploy/dokploy/docker-compose.yml:26` | ancre YAML référencée par plusieurs services |
| VERIFIED | configuration partagée x-hardening (&hardening) utilisée par 6 services : postgres, redis, openfga-migrate, openfga, clamav, photon | `wisal-Deploy/dokploy/docker-compose.yml:33` | ancre YAML référencée par plusieurs services |
| VERIFIED | configuration partagée x-sans-capacites (&sans-capacites) utilisée par 4 services : api, worker, statique, sauvegarde | `wisal-Deploy/dokploy/docker-compose.yml:38` | ancre YAML référencée par plusieurs services |
| VERIFIED | configuration partagée x-backend-env (&backend-env) utilisée par 2 services : api, worker | `wisal-Deploy/dokploy/docker-compose.yml:46` | ancre YAML référencée par plusieurs services |
| VERIFIED | configuration partagée services.api (&construction-api) utilisée par 2 services : api, worker | `wisal-Deploy/dokploy/docker-compose.yml:231` | ancre YAML référencée par plusieurs services |
| VERIFIED | service openfga-migrate (dépend de postgres) | `wisal-Deploy/dokploy/docker-compose.yml:158` | docker-compose.yml |
| VERIFIED | service openfga (dépend de postgres, openfga-migrate) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:172` | docker-compose.yml |
| VERIFIED | service api (dépend de postgres, redis, openfga, clamav) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:228` | docker-compose.yml |
| VERIFIED | service worker (dépend de api) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:274` | docker-compose.yml |
| VERIFIED | service statique (dépend de api) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:309` | docker-compose.yml |
| VERIFIED | service sauvegarde (dépend de postgres, api) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:385` | docker-compose.yml |

## Tests to execute

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | contrôle de configuration verifier-config.py | `wisal-Deploy/tests/verifier-config.py` | CI de wisal-Deploy |
| VERIFIED | contrôle de configuration verifier-env-api.py | `wisal-Deploy/tests/verifier-env-api.py` | CI de wisal-Deploy |
| VERIFIED | contrôle de configuration tester-doctor.sh | `wisal-Deploy/tests/tester-doctor.sh` | CI de wisal-Deploy |

## Deployment implications

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | redéployer le Compose « wisal » dans Dokploy (tous les services du fichier redémarrent si leur définition change) | `wisal-Deploy/docs/09-deploiement.md` | Compose unique |

## Risks

_Aucun élément trouvé dans l'index pour cette section._

## Recommended implementation order

1. wisal-Deploy : compose, variables (env.exemple ×2, guide § 8), verifier-config.py
2. Contrôles locaux (lint, typecheck, tests) puis CI verte, puis versions.sh proposer/publier

## Confidence level

19 VERIFIED, 1 INFERRED, 1 UNKNOWN sur 21 éléments (90 % vérifiés).

Niveau : **élevé** pour les relations listées ; aucune garantie d'exhaustivité.

## Unknowns

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| UNKNOWN | SQL brut (sql`…`), contenus du CMS et appels construits à l'exécution peuvent échapper à l'analyse | `—` | limite de l'analyse statique |
