# Domaine : Cession et reprise

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/transfer`, `/api/admin/transfer`, `/api/files` ; modules `transfer`, `listings`, `documents`, `moderation`. Tout le reste est déduit du code.

## Vue d'ensemble

- 30 routes (2 d'administration), 5 tables propres, 16 pages du site, 4 écrans d'admin, 5 tâches, 55 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : access_requests, lead_events, leads, audit_logs, notifications, outbox, lead_routing_rules, staff_notifications, listings, listing_photos, documents, payment_events.

## Pages du site

- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/candidats` — `wisal-front/src/app/candidats/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/espace/cessions/demandes` — `wisal-front/src/app/espace/cessions/demandes/page.tsx`
- `/espace/cessions` — `wisal-front/src/app/espace/cessions/page.tsx`
- `/espace/cessions/[id]` — `wisal-front/src/app/espace/cessions/[id]/page.tsx`
- `/espace/demandes` — `wisal-front/src/app/espace/demandes/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`
- `/` — `wisal-front/src/app/page.tsx`
- `/transfer/annonce/[slug]` — `wisal-front/src/app/transfer/annonce/[slug]/page.tsx`
- `/transfer/ceder` — `wisal-front/src/app/transfer/ceder/page.tsx`
- `/transfer/dossier/[id]` — `wisal-front/src/app/transfer/dossier/[id]/page.tsx`
- `/transfer/estimation` — `wisal-front/src/app/transfer/estimation/page.tsx`
- `/transfer` — `wisal-front/src/app/transfer/page.tsx`
- `/transfer/ville/[city]` — `wisal-front/src/app/transfer/ville/[city]/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/cessions/demandes/page.tsx`
- `wisal-front/src/app/espace/cessions/page.tsx`
- `wisal-front/src/app/espace/cessions/[id]/page.tsx`
- `wisal-front/src/app/espace/demandes/page.tsx`
- `wisal-front/src/components/transfer/data-room.tsx`
- `wisal-front/src/components/transfer/request-panel.tsx`
- `wisal-front/src/components/transfer/valuation-form.tsx`
- `wisal-front/src/lib/seo/not-found-proxy.ts`
- `wisal-front/src/lib/transfer/data.ts`

## Écrans de l'admin

- `/moderation/a-la-une` — `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`
- `/moderation/annonces` — `wisal-admin/src/app/(admin)/moderation/annonces/page.tsx`
- `/moderation/signalements` — `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx`
- `/transfer` — `wisal-admin/src/app/(admin)/transfer/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/transfer/meta` | aucune |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:46` |
| GET | `/api/transfer/nda` | aucune |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:51` |
| GET | `/api/transfer/pricing` | aucune |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:55` |
| POST | `/api/transfer/valuation` | aucune |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:60` |
| GET | `/api/transfer/listings` | aucune |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:64` |
| GET | `/api/transfer/listings/:slug` | facultative |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:70` |
| GET | `/api/transfer/my-requests` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:75` |
| POST | `/api/transfer/listings/:id/access` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:80` |
| POST | `/api/transfer/listings/:id/finance` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:85` |
| GET | `/api/transfer/listings/:id/documents` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:90` |
| GET | `/api/transfer/documents/:id/link` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:98` |
| GET | `/api/transfer/my-listings` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:107` |
| POST | `/api/transfer/my-listings` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:111` |
| PATCH | `/api/transfer/my-listings/:id` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:121` |
| POST | `/api/transfer/my-listings/:id/photos` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:127` |
| POST | `/api/transfer/my-listings/:id/submit` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:135` |
| POST | `/api/transfer/my-listings/:id/renew` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:141` |
| POST | `/api/transfer/my-listings/:id/archive` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:147` |
| DELETE | `/api/transfer/my-listings/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:153` |
| POST | `/api/transfer/my-listings/:id/photos/order` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:159` |
| POST | `/api/transfer/my-listings/:id/republish` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:166` |
| DELETE | `/api/transfer/my-listings/:id` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:173` |
| GET | `/api/transfer/my-access-requests` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:181` |
| GET | `/api/transfer/my-listings/:id/access-requests` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:186` |
| POST | `/api/transfer/my-listings/:id/access-requests/:requestId` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:193` |
| POST | `/api/transfer/my-listings/:id/documents` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:203` |
| DELETE | `/api/transfer/my-listings/:id/documents/:docId` | obligatoire |  | `wisal-backend/src/modules/transfer/transfer.routes.ts:210` |
| GET | `/api/admin/transfer/access-requests` | obligatoire | can_manage_leads | `wisal-backend/src/modules/transfer/transfer.routes.ts:222` |
| POST | `/api/admin/transfer/access-requests/:id` | obligatoire | can_manage_leads | `wisal-backend/src/modules/transfer/transfer.routes.ts:227` |
| GET | `/api/files/:token` | obligatoire |  | `wisal-backend/src/modules/documents/files.routes.ts:11` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- getSetting() — `wisal-backend/src/modules/settings/settings.service.ts:347`
- estimateValue() — `wisal-backend/src/modules/transfer/transfer.service.ts:161`
- searchListings() — `wisal-backend/src/modules/listings/listings.service.ts:392`
- getListingBySlug() — `wisal-backend/src/modules/listings/listings.service.ts:440`
- isExistenceProbe() — `wisal-backend/src/shared/middlewares/probe.ts:7`
- myRequests() — `wisal-backend/src/modules/transfer/transfer.service.ts:115`
- requestAccess() — `wisal-backend/src/modules/transfer/transfer.service.ts:23`
- financeDeal() — `wisal-backend/src/modules/transfer/transfer.service.ts:181`
- getListingOr404() — `wisal-backend/src/modules/listings/listings.service.ts:47`
- assertRoomAccess() — `wisal-backend/src/modules/transfer/transfer.service.ts:103`
- listDocuments() — `wisal-backend/src/modules/documents/documents.service.ts:145`
- accessLog() — `wisal-backend/src/modules/documents/documents.service.ts:217`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:153`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:193`
- myListings() — `wisal-backend/src/modules/listings/listings.service.ts:467`
- createListing() — `wisal-backend/src/modules/listings/listings.service.ts:95`
- roomRef() — `wisal-backend/src/modules/transfer/transfer.service.ts:14`
- updateListing() — `wisal-backend/src/modules/listings/listings.service.ts:155`
- addPhotos() — `wisal-backend/src/modules/listings/listings.service.ts:235`
- submitListing() — `wisal-backend/src/modules/listings/listings.service.ts:171`
- renewListing() — `wisal-backend/src/modules/listings/listings.service.ts:218`
- archiveListing() — `wisal-backend/src/modules/listings/listings.service.ts:226`
- deletePhoto() — `wisal-backend/src/modules/listings/listings.service.ts:250`
- reorderPhotos() — `wisal-backend/src/modules/listings/listings.service.ts:257`
- republishListing() — `wisal-backend/src/modules/listings/listings.delete.ts:258`
- deleteListing() — `wisal-backend/src/modules/listings/listings.delete.ts:165`
- listRequests() — `wisal-backend/src/modules/transfer/transfer.service.ts:133`
- sellerDecide() — `wisal-backend/src/modules/transfer/transfer.service.ts:80`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:78`
- deleteDocument() — `wisal-backend/src/modules/documents/documents.service.ts:159`
- staffReview() — `wisal-backend/src/modules/transfer/transfer.service.ts:63`
- verifyLink() — `wisal-backend/src/modules/documents/documents.service.ts:199`
- logAccess() — `wisal-backend/src/modules/documents/documents.service.ts:213`

## Tables et relations

- listings — `wisal-backend/src/db/schema.ts:486`
- listing_photos — `wisal-backend/src/db/schema.ts:559`
- access_requests — `wisal-backend/src/db/schema.ts:616`
- documents — `wisal-backend/src/db/schema.ts:644`
- document_access_logs — `wisal-backend/src/db/schema.ts:671`

Clés étrangères :

- listings.owner_id → users
- listings.organization_id → organizations
- listing_photos.listing_id → listings
- access_requests.listing_id → listings
- access_requests.buyer_id → users
- access_requests.lead_id → leads
- document_access_logs.document_id → documents

## Droits

`can_manage_leads`

## Tâches asynchrones

- `listing-lifecycle` (pattern: '0 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.ts:63`
- `search-alerts` (pattern: '0 7 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.ts:65`
- `promotions-expire` (every: 60 * 60 * 1000) — `wisal-backend/src/worker.ts:66`
- `career-reminders` (pattern: '0 9 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.ts:67`
- `geo-reassign` (pattern: '30 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.ts:69`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:228`), PostgreSQL, Redis, OpenFGA.
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/account.test.ts`
- API `wisal-backend/tests/admin-content.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/admin.test.ts`
- API `wisal-backend/tests/alerts-newsletter-ads.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/career-matching.test.ts`
- API `wisal-backend/tests/career.test.ts`
- API `wisal-backend/tests/content.test.ts`
- API `wisal-backend/tests/correctifs-a.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/design-build.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/finance.test.ts`
- API `wisal-backend/tests/geo.test.ts`
- API `wisal-backend/tests/guest-contact.test.ts`
- API `wisal-backend/tests/immo.test.ts`
- API `wisal-backend/tests/lab.test.ts`
- API `wisal-backend/tests/leads.test.ts`
- API `wisal-backend/tests/maps.test.ts`
- API `wisal-backend/tests/notif-featured.test.ts`
- API `wisal-backend/tests/refonte-visuelle.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-audit.test.ts`
- API `wisal-backend/tests/sauvegardes.test.ts`
- API `wisal-backend/tests/securite.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/seo.test.ts`
- API `wisal-backend/tests/site-revalidate-listings.test.ts`
- API `wisal-backend/tests/stockage/stockage.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/taxonomy.test.ts`
- API `wisal-backend/tests/transfer.test.ts`
- API `wisal-backend/tests/unit.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-admin.mjs`
- e2e `wisal-backend/e2e/e2e-automatisations.mjs`
- e2e `wisal-backend/e2e/e2e-backlog-final.mjs`
- e2e `wisal-backend/e2e/e2e-backlog.mjs`
- e2e `wisal-backend/e2e/e2e-career.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-espace-annonces.mjs`
- e2e `wisal-backend/e2e/e2e-featured.mjs`
- e2e `wisal-backend/e2e/e2e-maps.mjs`
- e2e `wisal-backend/e2e/e2e-reliquats-4-admin.mjs`
- e2e `wisal-backend/e2e/e2e-reliquats-4.mjs`
- e2e `wisal-backend/e2e/e2e-stockage.mjs`
- e2e `wisal-backend/e2e/e2e-tags.mjs`
- e2e `wisal-backend/e2e/e2e-transfer.mjs`
- e2e `wisal-backend/e2e/lib-audit.mjs`
- e2e `wisal-backend/e2e/seed-e2e.mjs`
- e2e `wisal-backend/e2e/seed-transfer.mjs`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`

## Dépendances envers les autres domaines

- Immobilier dentaire (tables partagées : listings, listing_photos)
- Financement (tables partagées : documents)
- Emploi (tables partagées : listings)

