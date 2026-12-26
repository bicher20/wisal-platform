# Domaine : Équipement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@61544e3, wisal-front@8edc7f8, wisal-admin@1794fd1, wisal-Deploy@9891576). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/equip`, `/api/admin/equip` ; modules `equip`. Tout le reste est déduit du code.

## Vue d'ensemble

- 31 routes (15 d'administration), 2 tables propres, 8 pages du site, 4 écrans d'admin, 0 tâches, 31 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : lead_events, leads, partners, notifications, lead_consents, lead_routing_rules, consent_texts, audit_logs, project_forwards, products, product_photos, taxonomy_terms, content_trash.

## Pages du site

- `/equip/[slug]` — `wisal-front/src/app/equip/[slug]/page.tsx`
- `/equip/categorie/[slug]` — `wisal-front/src/app/equip/categorie/[slug]/page.tsx`
- `/equip/comparer` — `wisal-front/src/app/equip/comparer/page.tsx`
- `/equip/occasion` — `wisal-front/src/app/equip/occasion/page.tsx`
- `/equip` — `wisal-front/src/app/equip/page.tsx`
- `/espace/reventes/[id]` — `wisal-front/src/app/espace/reventes/[id]/page.tsx`
- `/espace/reventes/nouvelle` — `wisal-front/src/app/espace/reventes/nouvelle/page.tsx`
- `/espace/reventes` — `wisal-front/src/app/espace/reventes/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/reventes/[id]/page.tsx`
- `wisal-front/src/app/espace/reventes/page.tsx`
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
| GET | `/api/equip/meta` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:39` |
| GET | `/api/equip/products` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:44` |
| GET | `/api/equip/products/:slug` | facultative |  | `wisal-backend/src/modules/equip/equip.routes.ts:49` |
| POST | `/api/equip/compare` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:55` |
| POST | `/api/equip/requests` | facultative |  | `wisal-backend/src/modules/equip/equip.routes.ts:65` |
| GET | `/api/equip/my-resales` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:89` |
| POST | `/api/equip/my-resales` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:93` |
| POST | `/api/equip/my-resales/:id/photos` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:111` |
| POST | `/api/equip/my-resales/:id/submit` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:120` |
| GET | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:126` |
| PATCH | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:130` |
| DELETE | `/api/equip/my-resales/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:136` |
| POST | `/api/equip/my-resales/:id/photos/order` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:142` |
| POST | `/api/equip/my-resales/:id/archive` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:148` |
| POST | `/api/equip/my-resales/:id/republish` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:154` |
| DELETE | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:161` |
| GET | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:171` |
| POST | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:174` |
| PATCH | `/api/admin/equip/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:177` |
| GET | `/api/admin/equip/products` | obligatoire | can_access_admin | `wisal-backend/src/modules/equip/equip.routes.ts:191` |
| POST | `/api/admin/equip/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:198` |
| PATCH | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:202` |
| POST | `/api/admin/equip/products/:id/status` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:206` |
| POST | `/api/admin/equip/products/:id/photos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:212` |
| GET | `/api/admin/equip/import/template.csv` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:219` |
| POST | `/api/admin/equip/import` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:223` |
| POST | `/api/admin/equip/resales/:id/verify` | obligatoire | can_moderate | `wisal-backend/src/modules/equip/equip.routes.ts:230` |
| POST | `/api/admin/equip/resales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:243` |
| POST | `/api/admin/equip/resales/:id/submit` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:247` |
| DELETE | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:251` |
| POST | `/api/admin/equip/products/:id/restore` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:255` |

## Services backend (fonctions appelées par les routes)

- categoryTree() — `wisal-backend/src/modules/equip/equip.service.ts:57`
- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchCatalog() — `wisal-backend/src/modules/equip/equip.service.ts:134`
- getProduct() — `wisal-backend/src/modules/equip/equip.service.ts:169`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:20`
- compare() — `wisal-backend/src/modules/equip/equip.service.ts:202`
- requestQuote() — `wisal-backend/src/modules/equip/equip.service.ts:224`
- myResales() — `wisal-backend/src/modules/equip/equip.service.ts:323`
- createProduct() — `wisal-backend/src/modules/equip/equip.service.ts:254`
- addProductPhotos() — `wisal-backend/src/modules/equip/equip.service.ts:305`
- getProductOr404() — `wisal-backend/src/modules/equip/equip.service.ts:283`
- submitResale() — `wisal-backend/src/modules/equip/equip.service.ts:408`
- resaleDetail() — `wisal-backend/src/modules/equip/equip.service.ts:340`
- updateResale() — `wisal-backend/src/modules/equip/equip.service.ts:366`
- deleteProductPhoto() — `wisal-backend/src/modules/equip/equip.service.ts:390`
- reorderProductPhotos() — `wisal-backend/src/modules/equip/equip.service.ts:401`
- archiveProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:295`
- republishProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:303`
- deleteProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:235`
- upsertCategory() — `wisal-backend/src/modules/equip/equip.service.ts:68`
- adminListProducts() — `wisal-backend/src/modules/equip/equip.service.ts:444`
- updateProduct() — `wisal-backend/src/modules/equip/equip.service.ts:266`
- templateCsv() — `wisal-backend/src/modules/equip/equip.import.ts:21`
- importCatalog() — `wisal-backend/src/modules/equip/equip.import.ts:45`
- verifyResale() — `wisal-backend/src/modules/equip/equip.service.ts:418`
- createResaleForPractitioner() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:87`
- submitResaleByStaff() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:104`
- trashEquipProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:52`
- restoreEquipProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:62`

## Tables et relations

- products — `wisal-backend/src/db/schema.ts:755`
- product_photos — `wisal-backend/src/db/schema.ts:803`

Clés étrangères :

- products.category_id → taxonomy_terms
- products.seller_id → users
- product_photos.product_id → products

## Droits

`can_manage_catalog`, `can_access_admin`, `can_moderate`

## Tâches asynchrones

—

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:256`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/annonces-moderation.test.ts`
- API `wisal-backend/tests/api-admin.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/authz.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/champs-effaces.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/equip.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/paiements-fournitures.test.ts`
- API `wisal-backend/tests/recherche.test.ts`
- API `wisal-backend/tests/requetes-paralleles.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/session-panne.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-equip.mjs`
- e2e `wisal-backend/e2e/e2e-espace-annonces.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-4.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- e2e `wisal-backend/e2e/parcours/lancer.mjs`
- e2e `wisal-backend/e2e/seed-equip-resales.mjs`
- e2e `wisal-backend/e2e/seed-equip.mjs`
- e2e `wisal-backend/e2e/staff-session.mjs`
- site `wisal-front/src/app/espace/panne-saisie.test.tsx`
- site `wisal-front/src/components/consents/accords.test.tsx`
- site `wisal-front/src/components/forms/form.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/publish/envoi-photo.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/metadonnees-listes.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/equip/__tests__/compare-store.test.ts`

## Dépendances envers les autres domaines

—

