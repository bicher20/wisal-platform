# Domaine : Équipement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/equip`, `/api/admin/equip` ; modules `equip`. Tout le reste est déduit du code.

## Vue d'ensemble

- 31 routes (15 d'administration), 2 tables propres, 8 pages du site, 4 écrans d'admin, 1 tâches, 44 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : lead_events, partners, notifications, lead_consents, lead_routing_rules, consent_texts, cabinet_project_events, audit_logs, project_forwards, staff_notifications, products, product_photos, taxonomy_terms, content_trash.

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
- `wisal-front/src/components/introuvable.tsx`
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
| GET | `/api/equip/meta` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:42` |
| GET | `/api/equip/products` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:47` |
| GET | `/api/equip/products/:slug` | facultative |  | `wisal-backend/src/modules/equip/equip.routes.ts:52` |
| POST | `/api/equip/compare` | aucune |  | `wisal-backend/src/modules/equip/equip.routes.ts:58` |
| POST | `/api/equip/requests` | facultative |  | `wisal-backend/src/modules/equip/equip.routes.ts:68` |
| GET | `/api/equip/my-resales` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:92` |
| POST | `/api/equip/my-resales` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:96` |
| POST | `/api/equip/my-resales/:id/photos` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:114` |
| POST | `/api/equip/my-resales/:id/submit` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:123` |
| GET | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:129` |
| PATCH | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:133` |
| DELETE | `/api/equip/my-resales/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:139` |
| POST | `/api/equip/my-resales/:id/photos/order` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:145` |
| POST | `/api/equip/my-resales/:id/archive` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:151` |
| POST | `/api/equip/my-resales/:id/republish` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:157` |
| DELETE | `/api/equip/my-resales/:id` | obligatoire |  | `wisal-backend/src/modules/equip/equip.routes.ts:164` |
| GET | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:174` |
| POST | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:177` |
| PATCH | `/api/admin/equip/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:180` |
| GET | `/api/admin/equip/products` | obligatoire | can_access_admin | `wisal-backend/src/modules/equip/equip.routes.ts:194` |
| POST | `/api/admin/equip/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:201` |
| PATCH | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:205` |
| POST | `/api/admin/equip/products/:id/status` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:209` |
| POST | `/api/admin/equip/products/:id/photos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:215` |
| GET | `/api/admin/equip/import/template.csv` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:222` |
| POST | `/api/admin/equip/import` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:226` |
| POST | `/api/admin/equip/resales/:id/verify` | obligatoire | can_moderate | `wisal-backend/src/modules/equip/equip.routes.ts:233` |
| POST | `/api/admin/equip/resales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:246` |
| POST | `/api/admin/equip/resales/:id/submit` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:250` |
| DELETE | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:254` |
| POST | `/api/admin/equip/products/:id/restore` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:258` |

## Services backend (fonctions appelées par les routes)

- publicCategoryTree() — `wisal-backend/src/modules/equip/equip.service.ts:70`
- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:118`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:168`
- searchCatalog() — `wisal-backend/src/modules/equip/equip.service.ts:164`
- getProduct() — `wisal-backend/src/modules/equip/equip.service.ts:199`
- peut() — `wisal-backend/src/modules/authz/authz.service.ts:47`
- compare() — `wisal-backend/src/modules/equip/equip.service.ts:234`
- requestQuote() — `wisal-backend/src/modules/equip/equip.service.ts:256`
- promisedCallback() — `wisal-backend/src/modules/leads/leads.parcours.ts:187`
- myResales() — `wisal-backend/src/modules/equip/equip.service.ts:356`
- createProduct() — `wisal-backend/src/modules/equip/equip.service.ts:287`
- addProductPhotos() — `wisal-backend/src/modules/equip/equip.service.ts:338`
- getProductOr404() — `wisal-backend/src/modules/equip/equip.service.ts:316`
- submitResale() — `wisal-backend/src/modules/equip/equip.service.ts:441`
- resaleDetail() — `wisal-backend/src/modules/equip/equip.service.ts:373`
- updateResale() — `wisal-backend/src/modules/equip/equip.service.ts:399`
- deleteProductPhoto() — `wisal-backend/src/modules/equip/equip.service.ts:423`
- reorderProductPhotos() — `wisal-backend/src/modules/equip/equip.service.ts:434`
- archiveProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:299`
- republishProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:307`
- deleteProduct() — `wisal-backend/src/modules/listings/listings.delete.ts:239`
- categoryTree() — `wisal-backend/src/modules/equip/equip.service.ts:59`
- upsertCategory() — `wisal-backend/src/modules/equip/equip.service.ts:76`
- adminListProducts() — `wisal-backend/src/modules/equip/equip.service.ts:477`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:34`
- updateProduct() — `wisal-backend/src/modules/equip/equip.service.ts:299`
- templateCsv() — `wisal-backend/src/modules/equip/equip.import.ts:21`
- importCatalog() — `wisal-backend/src/modules/equip/equip.import.ts:45`
- verifyResale() — `wisal-backend/src/modules/equip/equip.service.ts:451`
- createResaleForPractitioner() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:90`
- submitResaleByStaff() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:107`
- trashEquipProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:53`
- restoreEquipProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:63`

## Tables et relations

- products — `wisal-backend/src/db/schema.ts:787`
- product_photos — `wisal-backend/src/db/schema.ts:835`

Clés étrangères :

- products.category_id → taxonomy_terms
- products.seller_id → users
- product_photos.product_id → products

## Droits

`can_manage_catalog`, `can_access_admin`, `can_moderate`

## Tâches asynchrones

- `content-trash-purge` (pattern: '30 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:72`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/acces-croise.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/accords-tous-chemins.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/annonce-au-nom-de.test.ts`
- API `wisal-backend/tests/annonces-moderation.test.ts`
- API `wisal-backend/tests/api-admin.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/argent-paiements.test.ts`
- API `wisal-backend/tests/authz.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/carte-coupee.test.ts`
- API `wisal-backend/tests/champs-effaces.test.ts`
- API `wisal-backend/tests/compte-photos.test.ts`
- API `wisal-backend/tests/confiance.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/equip.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/matrice-droits.test.ts`
- API `wisal-backend/tests/paiements-fournitures.test.ts`
- API `wisal-backend/tests/pannes-services.test.ts`
- API `wisal-backend/tests/projet-cabinet.test.ts`
- API `wisal-backend/tests/recherche.test.ts`
- API `wisal-backend/tests/requetes-paralleles.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/routes-publiques-sensibles.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/session-panne.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-equip.mjs`
- e2e `wisal-backend/e2e/e2e-espace-annonces.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-4.mjs`
- e2e `wisal-backend/e2e/mesures/api.mjs`
- e2e `wisal-backend/e2e/mesures/routes.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- e2e `wisal-backend/e2e/parcours/lancer.mjs`
- e2e `wisal-backend/e2e/seed-equip-resales.mjs`
- e2e `wisal-backend/e2e/seed-equip.mjs`
- e2e `wisal-backend/e2e/staff-session.mjs`
- site `wisal-front/src/app/espace/panne-saisie.test.tsx`
- site `wisal-front/src/components/cabinet/rattachement.test.tsx`
- site `wisal-front/src/components/consents/accords.test.tsx`
- site `wisal-front/src/components/forms/form.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/introuvable.test.tsx`
- site `wisal-front/src/components/publish/envoi-photo.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/metadonnees-listes.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/__tests__/sans-photo.test.tsx`
- site `wisal-front/src/lib/__tests__/visiteur-panne.test.tsx`
- site `wisal-front/src/lib/equip/__tests__/compare-store.test.ts`

## Dépendances envers les autres domaines

—

