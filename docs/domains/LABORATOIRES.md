# Domaine : Laboratoires

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@aba6f17, wisal-front@e44e1f1, wisal-admin@1577adf, wisal-Deploy@a9efd8b). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/lab`, `/api/admin/lab` ; modules `lab`. Tout le reste est déduit du code.

## Vue d'ensemble

- 20 routes (1 d'administration), 5 tables propres, 6 pages du site, 1 écrans d'admin, 0 tâches, 21 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : lab_profiles, audit_logs, lab_profile_photos, idempotency_keys, lab_order_events, lab_orders, notifications, lab_order_messages.

## Pages du site

- `/espace/lab/commandes/[id]` — `wisal-front/src/app/espace/lab/commandes/[id]/page.tsx`
- `/espace/lab/fiche` — `wisal-front/src/app/espace/lab/fiche/page.tsx`
- `/espace/lab/nouveau` — `wisal-front/src/app/espace/lab/nouveau/page.tsx`
- `/espace/lab` — `wisal-front/src/app/espace/lab/page.tsx`
- `/lab/[slug]` — `wisal-front/src/app/lab/[slug]/page.tsx`
- `/lab` — `wisal-front/src/app/lab/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/lab/page.tsx`
- `wisal-front/src/components/introuvable.tsx`
- `wisal-front/src/components/lab/order-detail.tsx`
- `wisal-front/src/components/lab/order-form.tsx`
- `wisal-front/src/components/lab/profile-editor.tsx`
- `wisal-front/src/lib/lab/data.ts`
- `wisal-front/src/lib/lab/hooks.ts`
- `wisal-front/src/lib/lab/upload.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/lab` — `wisal-admin/src/app/(admin)/lab/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/lab/meta` | aucune |  | `wisal-backend/src/modules/lab/lab.routes.ts:68` |
| GET | `/api/lab/labs` | aucune |  | `wisal-backend/src/modules/lab/lab.routes.ts:84` |
| GET | `/api/lab/labs/:slug` | aucune |  | `wisal-backend/src/modules/lab/lab.routes.ts:88` |
| GET | `/api/lab/my-labs` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:94` |
| GET | `/api/lab/my-labs/:orgId/profile` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:98` |
| PUT | `/api/lab/my-labs/:orgId/profile` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:102` |
| POST | `/api/lab/my-labs/:orgId/photos` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:106` |
| DELETE | `/api/lab/my-labs/:orgId/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:111` |
| POST | `/api/lab/orders` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:119` |
| GET | `/api/lab/orders` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:124` |
| GET | `/api/lab/orders/:id` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:128` |
| POST | `/api/lab/orders/:id/status` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:133` |
| POST | `/api/lab/orders/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:137` |
| GET | `/api/lab/orders/:id/messages` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:141` |
| POST | `/api/lab/orders/:id/messages` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:145` |
| POST | `/api/lab/orders/:id/files` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:151` |
| DELETE | `/api/lab/orders/:id/files/:docId` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:166` |
| GET | `/api/lab/files/:docId/link` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:177` |
| GET | `/api/lab/orders/:id/pdf` | obligatoire |  | `wisal-backend/src/modules/lab/lab.routes.ts:185` |
| GET | `/api/admin/lab/orders` | obligatoire | can_supervise_lab | `wisal-backend/src/modules/lab/lab.routes.ts:231` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:118`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:168`
- listItems() — `wisal-backend/src/modules/content/content.service.ts:196`
- documentMaxBytes() — `wisal-backend/src/modules/documents/documents.service.ts:61`
- directory() — `wisal-backend/src/modules/lab/lab.service.ts:118`
- labBySlug() — `wisal-backend/src/modules/lab/lab.service.ts:145`
- myLabs() — `wisal-backend/src/modules/lab/lab.service.ts:33`
- getMyProfile() — `wisal-backend/src/modules/lab/lab.service.ts:158`
- upsertProfile() — `wisal-backend/src/modules/lab/lab.service.ts:169`
- addLabPhoto() — `wisal-backend/src/modules/lab/lab.service.ts:189`
- deleteLabPhoto() — `wisal-backend/src/modules/lab/lab.service.ts:201`
- envoiUnique() — `wisal-backend/src/shared/envoi-unique.ts:55`
- createOrder() — `wisal-backend/src/modules/lab/lab.service.ts:231`
- listOrders() — `wisal-backend/src/modules/lab/lab.service.ts:369`
- orderDetail() — `wisal-backend/src/modules/lab/lab.service.ts:313`
- orderFiles() — `wisal-backend/src/modules/lab/lab.service.ts:334`
- changeStatus() — `wisal-backend/src/modules/lab/lab.service.ts:402`
- cancelByDentist() — `wisal-backend/src/modules/lab/lab.service.ts:434`
- listMessages() — `wisal-backend/src/modules/lab/lab.service.ts:466`
- loadOrderAsParty() — `wisal-backend/src/modules/lab/lab.service.ts:307`
- postMessage() — `wisal-backend/src/modules/lab/lab.service.ts:484`
- fmt() — `wisal-backend/src/shared/utils/message.ts:23`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:132`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:235`
- ownSide() — `wisal-backend/src/modules/lab/lab.service.ts:330`
- orderClosed() — `wisal-backend/src/modules/lab/lab.service.ts:331`
- deleteDocument() — `wisal-backend/src/modules/documents/documents.service.ts:288`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:354`
- textOf() — `wisal-backend/src/modules/content/content.service.ts:188`
- staffListOrders() — `wisal-backend/src/modules/lab/lab.service.ts:507`

## Tables et relations

- lab_profiles — `wisal-backend/src/db/schema/lab.ts:18`
- lab_profile_photos — `wisal-backend/src/db/schema/lab.ts:42`
- lab_orders — `wisal-backend/src/db/schema/lab.ts:71`
- lab_order_events — `wisal-backend/src/db/schema/lab.ts:105`
- lab_order_messages — `wisal-backend/src/db/schema/lab.ts:120`

Clés étrangères :

- lab_profiles.organization_id → organizations
- lab_profile_photos.organization_id → organizations
- lab_orders.lab_organization_id → organizations
- lab_orders.dentist_id → users
- lab_order_events.order_id → lab_orders
- lab_order_events.actor_id → users
- lab_order_messages.order_id → lab_orders
- lab_order_messages.author_id → users

## Droits

`can_supervise_lab`

## Tâches asynchrones

—

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/acces-croise.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/compte-photos.test.ts`
- API `wisal-backend/tests/comptes-suites.test.ts`
- API `wisal-backend/tests/confiance.test.ts`
- API `wisal-backend/tests/conservation.test.ts`
- API `wisal-backend/tests/documents-acces-relu.test.ts`
- API `wisal-backend/tests/envoi-suites.test.ts`
- API `wisal-backend/tests/envoi-unique.test.ts`
- API `wisal-backend/tests/lab.test.ts`
- API `wisal-backend/tests/projets-labo-comptes.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/routes-publiques-sensibles.test.ts`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-2.mjs`
- e2e `wisal-backend/e2e/e2e-ux-simple.mjs`
- e2e `wisal-backend/e2e/parcours/8-laboratoire.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- site `wisal-front/src/app/espace/panne-saisie.test.tsx`
- site `wisal-front/src/app/espace/relecture.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/introuvable.test.tsx`
- site `wisal-front/src/components/lab/order-detail.test.tsx`
- site `wisal-front/src/components/remove-piece.test.tsx`
- site `wisal-front/src/lib/__tests__/cle-envoi.test.tsx`
- site `wisal-front/src/lib/__tests__/envoi-message.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/lab/__tests__/teeth.test.ts`

## Dépendances envers les autres domaines

—

