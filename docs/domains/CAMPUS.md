# Domaine : Campus

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/campus`, `/api/admin/campus` ; modules `career`. Tout le reste est déduit du code.

## Vue d'ensemble

- 7 routes (5 d'administration), 1 tables propres, 6 pages du site, 1 écrans d'admin, 0 tâches, 8 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : audit_logs, campus_events, content_trash.

## Pages du site

- `/campus/evenements/[slug]` — `wisal-front/src/app/campus/evenements/[slug]/page.tsx`
- `/campus` — `wisal-front/src/app/campus/page.tsx`
- `/career/[slug]` — `wisal-front/src/app/career/[slug]/page.tsx`
- `/career/metier/[slug]` — `wisal-front/src/app/career/metier/[slug]/page.tsx`
- `/career` — `wisal-front/src/app/career/page.tsx`
- `/career/ville/[city]` — `wisal-front/src/app/career/ville/[city]/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/components/introuvable.tsx`
- `wisal-front/src/lib/career/data.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/career` — `wisal-admin/src/app/(admin)/career/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/campus/events` | aucune |  | `wisal-backend/src/modules/career/career.routes.ts:325` |
| GET | `/api/campus/events/:slug` | aucune |  | `wisal-backend/src/modules/career/career.routes.ts:344` |
| GET | `/api/admin/campus/events` | obligatoire | can_edit_content | `wisal-backend/src/modules/career/career.routes.ts:355` |
| POST | `/api/admin/campus/events` | obligatoire | can_edit_content | `wisal-backend/src/modules/career/career.routes.ts:360` |
| PATCH | `/api/admin/campus/events/:id` | obligatoire | can_edit_content | `wisal-backend/src/modules/career/career.routes.ts:369` |
| DELETE | `/api/admin/campus/events/:id` | obligatoire | can_edit_content | `wisal-backend/src/modules/career/career.routes.ts:374` |
| POST | `/api/admin/campus/events/:id/restore` | obligatoire | can_edit_content | `wisal-backend/src/modules/career/career.routes.ts:378` |

## Services backend (fonctions appelées par les routes)

- evenementAVenir() — `wisal-backend/src/modules/career/career.service.ts:681`
- uniqueSlug() — `wisal-backend/src/shared/utils/slug.ts:16`
- audit() — `wisal-backend/src/modules/audit/audit.service.ts:14`
- updateCampusEvent() — `wisal-backend/src/modules/career/career.service.ts:667`
- trashCampusEvent() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:169`
- restoreCampusEvent() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:179`

## Tables et relations

- campus_events — `wisal-backend/src/db/schema/career.ts:129`


## Droits

`can_edit_content`

## Tâches asynchrones

—

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).

## Tests

- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/api-admin.test.ts`
- API `wisal-backend/tests/career.test.ts`
- API `wisal-backend/tests/confiance.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/routes-publiques-sensibles.test.ts`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- site `wisal-front/src/components/introuvable.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`

## Dépendances envers les autres domaines

—

