# Domaine : Équipement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/equip`, `/api/admin/equip` ; modules `equip`. Tout le reste est déduit du code.

## Vue d'ensemble

- 31 routes (15 d'administration), 2 tables propres, 8 pages du site, 4 écrans d'admin, 0 tâches, 18 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : lead_events, leads, notifications, outbox, lead_routing_rules, staff_notifications, products, audit_logs, product_photos, taxonomy_terms, content_trash.

## Pages du site

- `/equip/categorie/[slug]` — `wisal-front/src/app/equip/categorie/[slug]/page.tsx`
- `/equip/comparer` — `wisal-front/src/app/equip/comparer/page.tsx`
- `/equip/occasion` — `wisal-front/src/app/equip/occasion/page.tsx`
- `/equip` — `wisal-front/src/app/equip/page.tsx`
- `/equip/[slug]` — `wisal-front/src/app/equip/[slug]/page.tsx`
- `/espace/reventes/nouvelle` — `wisal-front/src/app/espace/reventes/nouvelle/page.tsx`
- `/espace/reventes` — `wisal-front/src/app/espace/reventes/page.tsx`
- `/espace/reventes/[id]` — `wisal-front/src/app/espace/reventes/[id]/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/reventes/page.tsx`
- `wisal-front/src/app/espace/reventes/[id]/page.tsx`
- `wisal-front/src/components/equip/compare-view.tsx`
- `wisal-front/src/components/equip/quote-form.tsx`
- `wisal-front/src/components/espace/resale-form.tsx`
- `wisal-front/src/lib/equip/data.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/equip/categories` — `wisal-admin/src/app/(admin)/equip/categories/page.tsx`
- `/equip/import` — `wisal-admin/src/app/(admin)/equip/import/page.tsx`
- `/equip/produits` — `wisal-admin/src/app/(admin)/equip/produits/page.tsx`
- `/equipe` — `wisal-admin/src/app/(admin)/equipe/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/equip/meta` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:38` |
| GET | `/api/equip/products` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:43` |
| GET | `/api/equip/products/:slug` | facultative | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:48` |
| POST | `/api/equip/compare` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:53` |
| POST | `/api/equip/requests` | facultative |  | `wisal-backend/src/modules/equip/equip.routes.ts:63` |
| GET | `/api/equip/my-resales` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:87` |
| POST | `/api/equip/my-resales` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:91` |
| POST | `/api/equip/my-resales/:id/photos` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:109` |
| POST | `/api/equip/my-resales/:id/submit` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:116` |
| GET | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:122` |
| PATCH | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:126` |
| DELETE | `/api/equip/my-resales/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:132` |
| POST | `/api/equip/my-resales/:id/photos/order` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:137` |
| POST | `/api/equip/my-resales/:id/archive` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:143` |
| POST | `/api/equip/my-resales/:id/republish` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:149` |
| DELETE | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:156` |
| GET | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:166` |
| POST | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:169` |
| PATCH | `/api/admin/equip/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:172` |
| GET | `/api/admin/equip/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:184` |
| POST | `/api/admin/equip/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:187` |
| PATCH | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:191` |
| POST | `/api/admin/equip/products/:id/status` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:195` |
| POST | `/api/admin/equip/products/:id/photos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:201` |
| GET | `/api/admin/equip/import/template.csv` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:208` |
| POST | `/api/admin/equip/import` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:212` |
| POST | `/api/admin/equip/resales/:id/verify` | obligatoire | can_moderate | `wisal-backend/src/modules/equip/equip.routes.ts:219` |
| POST | `/api/admin/equip/resales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:231` |
| POST | `/api/admin/equip/resales/:id/submit` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:235` |
| DELETE | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:239` |
| POST | `/api/admin/equip/products/:id/restore` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:243` |

## Services backend (fonctions appelées par les routes)

- categoryTree() — `wisal-backend/src/modules/equip/equip.service.ts:46`
- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchCatalog() — `wisal-backend/src/modules/equip/equip.service.ts:120`
- getProduct() — `wisal-backend/src/modules/equip/equip.service.ts:158`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:19`
- compare() — `wisal-backend/src/modules/equip/equip.service.ts:188`
- requestQuote() — `wisal-backend/src/modules/equip/equip.service.ts:210`
- myResales() — `wisal-backend/src/modules/equip/equip.service.ts:285`
- createProduct() — `wisal-backend/src/modules/equip/equip.service.ts:239`
- addProductPhotos() — `wisal-backend/src/modules/equip/equip.service.ts:270`
- submitResale() — `wisal-backend/src/modules/equip/equip.service.ts:363`
- resaleDetail() — `wisal-backend/src/modules/equip/equip.service.ts:302`
- updateResale() — `wisal-backend/src/modules/equip/equip.service.ts:328`
- deleteProductPhoto() — `wisal-backend/src/modules/equip/equip.service.ts:350`
- reorderProductPhotos() — `wisal-backend/src/modules/equip/equip.service.ts:357`
- archiveProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:267`
- republishProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:275`
- deleteProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:216`
- upsertCategory() — `wisal-backend/src/modules/equip/equip.service.ts:57`
- adminListProducts() — `wisal-backend/src/modules/equip/equip.service.ts:393`
- updateProduct() — `wisal-backend/src/modules/equip/equip.service.ts:251`
- getProductOr404() — `wisal-backend/src/modules/equip/equip.service.ts:264`
- templateCsv() — `wisal-backend/src/modules/equip/equip.import.ts:21`
- importCatalog() — `wisal-backend/src/modules/equip/equip.import.ts:45`
- verifyResale() — `wisal-backend/src/modules/equip/equip.service.ts:373`
- createResaleForPractitioner() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:87`
- submitResaleByStaff() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:104`
- trashEquipProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:52`
- restoreEquipProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:62`

## Tables et relations

- products — `wisal-backend/src/db/schema.ts:712`
- product_photos — `wisal-backend/src/db/schema.ts:755`

Clés étrangères :

- products.category_id → taxonomy_terms
- products.seller_id → users
- product_photos.product_id → products

## Droits

`can_manage_catalog`, `can_moderate`

## Tâches asynchrones

—

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:228`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/equip.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-equip.mjs`
- e2e `wisal-backend/e2e/e2e-espace-annonces.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-4.mjs`
- e2e `wisal-backend/e2e/seed-equip-resales.mjs`
- e2e `wisal-backend/e2e/seed-equip.mjs`
- e2e `wisal-backend/e2e/staff-session.mjs`
- site `wisal-front/src/lib/equip/__tests__/compare-store.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`

## Dépendances envers les autres domaines

—

