# Architecture du backend (wisal-backend)

Registres complets générés : [routes](../integrations/API_CONTRACTS.md), [tables](../data/DATABASE_SCHEMA.md), [droits](../integrations/PERMISSIONS.md), [tâches](../integrations/EVENTS_AND_JOBS.md), [dépendances entre modules](../impact/DEPENDENCY_MAP.md).

## Processus

| Processus | Point d'entrée | Rôle |
|---|---|---|
| web | `wisal-backend/src/server.ts:1` → `wisal-backend/src/app.ts:60` | API HTTP |
| worker | `wisal-backend/src/worker.ts:38` | e-mails (file `emails`), tâches (`leads`), revalidation du site, boucle outbox |

## Organisation

- `src/modules/<domaine>/` : `*.routes.ts` (Express), `*.schema.ts` (Zod), `*.service.ts` (métier + Drizzle), `*.jobs.ts` (planifications). 47 modules, dont 41 exposent des routes.
- `src/db/schema.ts` et `src/db/schema/*.ts` : 105 tables Drizzle, 62 `pgEnum`. Migrations générées dans `drizzle/` (53).
- `src/shared/` : middlewares (`auth`, `csrf`, `rateLimit`, `errorHandler`), e-mail, files BullMQ, stockage, journalisation.
- `authz/model.fga` : modèle OpenFGA (testé en CI).

## Chaîne d'une requête

`wisal-backend/src/app.ts:118` : routeur `/api` → `contentCacheMiddleware` (libellés) → `globalLimiter` (Redis) → `csrfProtection` → `requireTermsForWrites` → routeurs de modules (montés lignes 125 à 201). Erreurs : `wisal-backend/src/shared/middlewares/errorHandler.ts:23` (format `{code, message, details?}`, détails masqués en production).

Exceptions montées hors du routeur `/api` (sans limite globale ni CSRF) : webhook Resend (`wisal-backend/src/app.ts:93`), mesure « À la une » (`:111`), rappels CMI (`:113`), logo des e-mails et désinscription (`:115`-`:116`).

## Intégrations externes

| Service | Usage | Preuve |
|---|---|---|
| Resend | e-mails transactionnels, webhook de délivrance | `wisal-backend/src/shared/email/mailer.ts:1` |
| CMI | paiements (signature SHA-512) | `wisal-backend/src/modules/payments/cmi.ts:44` |
| Google | Maps, Places, géocodage (`GOOGLE_MAPS_BROWSER_KEY`), connexion (`GOOGLE_CLIENT_ID`) | `wisal-backend/src/config/env.schema.ts:90`, `wisal-backend/src/config/env.schema.ts:62` |
| Photon | géocodage de secours auto-hébergé (`PHOTON_URL`) | `wisal-backend/src/config/env.schema.ts:72` |
| ClamAV | antivirus des documents privés | `wisal-backend/src/modules/documents/antivirus.ts:12` |
| OpenFGA | autorisations | `wisal-backend/src/modules/authz/authz.service.ts:19` |

## Points de fragilité mesurés

- Une seule file BullMQ (`leads`) porte 19 des 22 tâches : une tâche lente retarde les contrôles de SLA (`wisal-backend/src/modules/leads/leads.jobs.ts:16`).
- Cycle d'imports `automations.ops.ts` ↔ `stockage.lifecycle.ts` (`reports/AUDIT.md`).
- 64 routes sans consommateur dans le site ni l'admin : webhooks, rappels bancaires, scripts, ou routes orphelines à confirmer ([liste](../integrations/API_CONSUMERS.md)).
