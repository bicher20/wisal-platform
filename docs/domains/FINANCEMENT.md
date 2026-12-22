# Domaine : Financement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@3a9efe0, wisal-front@f8d8cc1, wisal-admin@ceb167c, wisal-Deploy@9da8f81). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/finance` ; modules `finance`, `leads`, `documents`. Tout le reste est déduit du code.

## Vue d'ensemble

- 8 routes (0 d'administration), 3 tables propres, 3 pages du site, 2 écrans d'admin, 4 tâches, 43 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : lead_events, leads, notifications, outbox, lead_routing_rules, staff_notifications, email_deliveries, documents.

## Pages du site

- `/espace/demandes/[id]` — `wisal-front/src/app/espace/demandes/[id]/page.tsx`
- `/finance/demande` — `wisal-front/src/app/finance/demande/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/demandes/[id]/page.tsx`
- `wisal-front/src/components/finance/request-flow.tsx`
- `wisal-front/src/lib/finance/data.ts`
- `wisal-front/src/lib/finance/upload.ts`

## Écrans de l'admin

- `/crm/[id]` — `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`
- `/finance` — `wisal-admin/src/app/(admin)/finance/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/finance/meta` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:24` |
| GET | `/api/finance/documents-checklist` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:30` |
| POST | `/api/finance/simulate` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:36` |
| POST | `/api/finance/capacity` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:44` |
| POST | `/api/finance/requests` | obligatoire |  | `wisal-backend/src/modules/finance/finance.routes.ts:50` |
| POST | `/api/finance/requests/:id/documents` | obligatoire | can_manage_leads, can_manage | `wisal-backend/src/modules/finance/finance.routes.ts:73` |
| GET | `/api/finance/requests/:id/documents` | obligatoire | can_manage_leads, can_manage | `wisal-backend/src/modules/finance/finance.routes.ts:81` |
| GET | `/api/finance/documents/:docId/link` | obligatoire | can_manage_leads, can_manage | `wisal-backend/src/modules/finance/finance.routes.ts:86` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- getSetting() — `wisal-backend/src/modules/settings/settings.service.ts:547`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- simulate() — `wisal-backend/src/modules/finance/finance.service.ts:16`
- capacity() — `wisal-backend/src/modules/finance/finance.service.ts:42`
- createLead() — `wisal-backend/src/modules/leads/leads.service.ts:72`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:78`
- listDocuments() — `wisal-backend/src/modules/documents/documents.service.ts:145`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:153`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:193`

## Tables et relations

- leads — `wisal-backend/src/db/schema.ts:379`
- lead_events — `wisal-backend/src/db/schema.ts:449`
- documents — `wisal-backend/src/db/schema.ts:668`

Clés étrangères :

- leads.stage_id → lead_stages
- leads.lost_reason_id → lead_lost_reasons
- leads.assignee_id → users
- lead_events.lead_id → leads

## Droits

`can_manage_leads`, `can_manage`

## Tâches asynchrones

- `sla-check` (à la demande) — `wisal-backend/src/worker.ts:60`
- `sla-sweep` (every: 15 * 60 * 1000) — `wisal-backend/src/worker.ts:61`
- `leads-recontact` (every: 60 * 60 * 1000) — `wisal-backend/src/worker.ts:65`
- `daily-digest` (pattern: '0 8 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.ts:66`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:243`), PostgreSQL, Redis, OpenFGA.
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/academy.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/admin.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/chat-google.test.ts`
- API `wisal-backend/tests/cms.test.ts`
- API `wisal-backend/tests/correctifs-a.test.ts`
- API `wisal-backend/tests/crm-relances.test.ts`
- API `wisal-backend/tests/design-build.test.ts`
- API `wisal-backend/tests/equip.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/finance.test.ts`
- API `wisal-backend/tests/guest-contact.test.ts`
- API `wisal-backend/tests/immo.test.ts`
- API `wisal-backend/tests/juridique-contact.test.ts`
- API `wisal-backend/tests/lab.test.ts`
- API `wisal-backend/tests/leads.test.ts`
- API `wisal-backend/tests/maps.test.ts`
- API `wisal-backend/tests/notif-featured.test.ts`
- API `wisal-backend/tests/parcours/delai-reponse.test.ts`
- API `wisal-backend/tests/parcours/demande-generique.test.ts`
- API `wisal-backend/tests/parcours/droits-crm.test.ts`
- API `wisal-backend/tests/parcours/lead-immo.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-3.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/rien-en-dur-audit.test.ts`
- API `wisal-backend/tests/stats/stats.test.ts`
- API `wisal-backend/tests/stockage/stockage.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/transfer.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-admin.mjs`
- e2e `wisal-backend/e2e/e2e-backlog.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-equip.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-4.mjs`
- e2e `wisal-backend/e2e/e2e-stockage.mjs`
- e2e `wisal-backend/e2e/e2e-transfer.mjs`
- e2e `wisal-backend/e2e/seed-transfer.mjs`
- site `wisal-front/src/lib/finance/__tests__/calc.test.ts`

## Dépendances envers les autres domaines

- Cession et reprise (tables partagées : documents)

