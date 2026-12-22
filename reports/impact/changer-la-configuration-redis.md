# CHANGE IMPACT REPORT

Généré le 2026-12-22 sur les commits : wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c.

> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.

## Requested change

« Changer la configuration Redis »

Domaines reconnus : aucun · notions : redis.

## Business domains involved

_Aucun élément trouvé dans l'index pour cette section._

## Directly affected files

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | redis.ts (importe ioredis) | `wisal-backend/src/shared/jobs/redis.ts` | import du paquet ioredis |
| VERIFIED | leads.jobs.ts (importe bullmq) | `wisal-backend/src/modules/leads/leads.jobs.ts` | import du paquet bullmq |
| VERIFIED | queues.ts (importe bullmq) | `wisal-backend/src/shared/jobs/queues.ts` | import du paquet bullmq |
| VERIFIED | revalidate.ts (importe bullmq) | `wisal-backend/src/shared/revalidate.ts` | import du paquet bullmq |
| VERIFIED | worker.ts (importe bullmq) | `wisal-backend/src/worker.ts` | import du paquet bullmq |
| VERIFIED | supply.routes.ts (importe rate-limit-redis) | `wisal-backend/src/modules/supply/supply.routes.ts` | import du paquet rate-limit-redis |
| VERIFIED | rateLimit.ts (importe rate-limit-redis) | `wisal-backend/src/shared/middlewares/rateLimit.ts` | import du paquet rate-limit-redis |

## Indirectly affected components

_Aucun élément trouvé dans l'index pour cette section._

## Frontend impact

_Aucun élément trouvé dans l'index pour cette section._

## Backend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/modules/geo/geo.cache.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/modules/health/health.routes.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/modules/leads/leads.jobs.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/modules/supply/supply.routes.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/server.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/shared/jobs/queues.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/shared/middlewares/rateLimit.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/shared/revalidate.ts` | import statique |
| VERIFIED | utilise redis.ts (ioredis) | `wisal-backend/src/worker.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/modules/academy/academy.jobs.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/modules/admin-content/admin-content.jobs.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/modules/automations/automations.jobs.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/modules/emails/emails.jobs.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/modules/leads/leads.service.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/modules/maintenance/maintenance.jobs.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/server.ts` | import statique |
| VERIFIED | utilise leads.jobs.ts (bullmq) | `wisal-backend/src/worker.ts` | import statique |
| VERIFIED | utilise queues.ts (bullmq) | `wisal-backend/src/server.ts` | import statique |
| VERIFIED | utilise queues.ts (bullmq) | `wisal-backend/src/shared/email/mailer.ts` | import statique |
| VERIFIED | utilise queues.ts (bullmq) | `wisal-backend/src/worker.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/app.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/admin-content/admin-content.catalog.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/admin-content/admin-content.pros.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/admin-content/admin-content.service.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/cms/cms.service.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/cms/legal/seed.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/content/content.service.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/demo/demo.service.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/listings/listings.delete.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/listings/listings.revalidate.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/mediatheque/mediatheque.service.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/seo/seo.routes.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/tags/tags.routes.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/modules/taxonomy/taxonomy.service.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/server.ts` | import statique |
| VERIFIED | utilise revalidate.ts (bullmq) | `wisal-backend/src/worker.ts` | import statique |
| VERIFIED | utilise supply.routes.ts (rate-limit-redis) | `wisal-backend/src/app.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/app.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/account/account.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/auth/auth.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/career/career.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/equip/equip.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/geo/geocoding.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/immo/immo.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/lab/lab.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/leads/leads.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/newsletter/newsletter.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/tags/tags.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts` | import statique |
| VERIFIED | utilise rateLimit.ts (rate-limit-redis) | `wisal-backend/src/modules/transfer/transfer.routes.ts` | import statique |
| VERIFIED | lit env.REDIS_URL | `wisal-backend/src/shared/jobs/redis.ts` | référence directe |

## Admin impact

_Aucun élément trouvé dans l'index pour cette section._

## Database impact

_Aucun élément trouvé dans l'index pour cette section._

## API impact

_Aucun élément trouvé dans l'index pour cette section._

## Permission impact

_Aucun élément trouvé dans l'index pour cette section._

## Background jobs impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | sla-check (file leads) dépend de Redis | `wisal-backend/src/worker.ts:57` | BullMQ stocke ses files dans Redis |
| VERIFIED | sla-sweep (file leads) dépend de Redis | `wisal-backend/src/worker.ts:58` | BullMQ stocke ses files dans Redis |
| VERIFIED | daily-digest (file leads) dépend de Redis | `wisal-backend/src/worker.ts:62` | BullMQ stocke ses files dans Redis |
| VERIFIED | listing-lifecycle (file leads) dépend de Redis | `wisal-backend/src/worker.ts:63` | BullMQ stocke ses files dans Redis |
| VERIFIED | cms-publish (file leads) dépend de Redis | `wisal-backend/src/worker.ts:64` | BullMQ stocke ses files dans Redis |
| VERIFIED | search-alerts (file leads) dépend de Redis | `wisal-backend/src/worker.ts:65` | BullMQ stocke ses files dans Redis |
| VERIFIED | promotions-expire (file leads) dépend de Redis | `wisal-backend/src/worker.ts:66` | BullMQ stocke ses files dans Redis |
| VERIFIED | career-reminders (file leads) dépend de Redis | `wisal-backend/src/worker.ts:67` | BullMQ stocke ses files dans Redis |
| VERIFIED | academy-reminders (file leads) dépend de Redis | `wisal-backend/src/worker.ts:68` | BullMQ stocke ses files dans Redis |
| VERIFIED | geo-reassign (file leads) dépend de Redis | `wisal-backend/src/worker.ts:69` | BullMQ stocke ses files dans Redis |
| VERIFIED | content-trash-purge (file leads) dépend de Redis | `wisal-backend/src/worker.ts:70` | BullMQ stocke ses files dans Redis |
| VERIFIED | emails-maintenance (file leads) dépend de Redis | `wisal-backend/src/worker.ts:71` | BullMQ stocke ses files dans Redis |
| VERIFIED | audit-retention (file leads) dépend de Redis | `wisal-backend/src/worker.ts:72` | BullMQ stocke ses files dans Redis |
| VERIFIED | db-vacuum-analyze (file leads) dépend de Redis | `wisal-backend/src/worker.ts:73` | BullMQ stocke ses files dans Redis |
| VERIFIED | payments-expire (file leads) dépend de Redis | `wisal-backend/src/worker.ts:75` | BullMQ stocke ses files dans Redis |
| VERIFIED | automations-frequent (file leads) dépend de Redis | `wisal-backend/src/worker.ts:74` | BullMQ stocke ses files dans Redis |
| VERIFIED | automations-daily (file leads) dépend de Redis | `wisal-backend/src/worker.ts:74` | BullMQ stocke ses files dans Redis |
| VERIFIED | automations-weekly (file leads) dépend de Redis | `wisal-backend/src/worker.ts:74` | BullMQ stocke ses files dans Redis |
| VERIFIED | automations-monthly (file leads) dépend de Redis | `wisal-backend/src/worker.ts:74` | BullMQ stocke ses files dans Redis |
| VERIFIED | send (e-mails) (file emails) dépend de Redis | `wisal-backend/src/worker.ts:39` | BullMQ stocke ses files dans Redis |
| VERIFIED | revalidate (site) (file site-revalidate) dépend de Redis | `wisal-backend/src/worker.ts:25` | BullMQ stocke ses files dans Redis |
| INFERRED | outbox (droits OpenFGA) (file boucle du worker) dépend de Redis | `wisal-backend/src/worker.ts:95` | BullMQ stocke ses files dans Redis |

## Infrastructure impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | service redis ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:136` | docker-compose.yml |
| VERIFIED | service api dépend de redis | `wisal-Deploy/dokploy/docker-compose.yml:228` | depends_on |
| VERIFIED | variable REDIS_URL : compose, dokploy/env.exemple et dokploy/recette/env.exemple, guide § 8 | `wisal-Deploy/AGENTS.md:23` | règle de cohérence contrôlée par tests/verifier-config.py |
| VERIFIED | variable REDIS_PASSWORD : compose, dokploy/env.exemple et dokploy/recette/env.exemple, guide § 8 | `wisal-Deploy/AGENTS.md:23` | règle de cohérence contrôlée par tests/verifier-config.py |

## Tests to execute

_Aucun élément trouvé dans l'index pour cette section._

## Deployment implications

_Aucun élément trouvé dans l'index pour cette section._

## Risks

_Aucun élément trouvé dans l'index pour cette section._

## Recommended implementation order

1. Backend : validation Zod, services, routes ; messages d'erreur (errors-extract) ; tests d'API
2. Tâches du worker qui lisent ou écrivent ces données
3. wisal-Deploy : compose, variables (env.exemple ×2, guide § 8), verifier-config.py
4. Contrôles locaux (lint, typecheck, tests) puis CI verte, puis versions.sh proposer/publier

## Confidence level

84 VERIFIED, 1 INFERRED, 1 UNKNOWN sur 86 éléments (98 % vérifiés).

Niveau : **élevé** pour les relations listées ; aucune garantie d'exhaustivité.

## Unknowns

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| UNKNOWN | SQL brut (sql`…`), contenus du CMS et appels construits à l'exécution peuvent échapper à l'analyse | `—` | limite de l'analyse statique |
