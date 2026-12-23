# Domaine : Aménagement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@8dbb7f7, wisal-front@44feaac, wisal-admin@7710c9a, wisal-Deploy@438bcdf). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/pros`, `/api/projects`, `/api/inspirations`, `/api/admin/designbuild` ; modules `designbuild`. Tout le reste est déduit du code.

## Vue d'ensemble

- 33 routes (12 d'administration), 7 tables propres, 12 pages du site, 2 écrans d'admin, 0 tâches, 9 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : memberships, organizations, pro_profiles, outbox, audit_logs, pro_photos, lead_events, project_forwards, project_quotes, project_requests, documents, notifications, project_events, leads, lead_routing_rules, staff_notifications, inspirations, tag_links.

## Pages du site

- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/build/devis` — `wisal-front/src/app/build/devis/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/build/pro/[slug]` — `wisal-front/src/app/build/pro/[slug]/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/design/pro/[slug]` — `wisal-front/src/app/design/pro/[slug]/page.tsx`
- `/design/projet` — `wisal-front/src/app/design/projet/page.tsx`
- `/espace/pro/demandes/[id]` — `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx`
- `/espace/pro/demandes` — `wisal-front/src/app/espace/pro/demandes/page.tsx`
- `/espace/pro` — `wisal-front/src/app/espace/pro/page.tsx`
- `/espace/projets/[id]` — `wisal-front/src/app/espace/projets/[id]/page.tsx`
- `/espace/projets` — `wisal-front/src/app/espace/projets/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/components/designbuild/espace/my-projects.tsx`
- `wisal-front/src/components/designbuild/espace/pro-requests.tsx`
- `wisal-front/src/components/designbuild/espace/pro-space.tsx`
- `wisal-front/src/components/designbuild/espace/shared.tsx`
- `wisal-front/src/components/designbuild/project-form.tsx`
- `wisal-front/src/lib/designbuild/data.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/design-build` — `wisal-admin/src/app/(admin)/design-build/page.tsx`
- `/moderation/a-la-une` — `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/pros/meta` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:38` |
| GET | `/api/pros` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:43` |
| GET | `/api/pros/me/profiles` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:48` |
| POST | `/api/pros/me/profiles` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:51` |
| PATCH | `/api/pros/me/profiles/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:54` |
| POST | `/api/pros/me/profiles/:id/submit` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:57` |
| POST | `/api/pros/me/profiles/:id/photos` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:60` |
| DELETE | `/api/pros/me/profiles/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:67` |
| GET | `/api/pros/me/requests` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:72` |
| GET | `/api/pros/me/requests/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:75` |
| POST | `/api/pros/me/requests/:id/quote` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:79` |
| POST | `/api/pros/me/requests/:id/decline` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:94` |
| GET | `/api/pros/:slug` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:99` |
| POST | `/api/projects` | facultative |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:112` |
| GET | `/api/projects/mine` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:135` |
| GET | `/api/projects/mine/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:138` |
| POST | `/api/projects/mine/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:141` |
| POST | `/api/projects/mine/:id/documents` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:145` |
| GET | `/api/projects/documents/:id/link` | obligatoire | can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:153` |
| GET | `/api/inspirations` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:164` |
| GET | `/api/inspirations/:slug` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:167` |
| GET | `/api/admin/designbuild/projects` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:185` |
| GET | `/api/admin/designbuild/projects/:id` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:188` |
| POST | `/api/admin/designbuild/projects/:id/forward` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:191` |
| POST | `/api/admin/designbuild/projects/:id/status` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:195` |
| GET | `/api/admin/designbuild/profiles` | obligatoire | can_access_admin, can_moderate | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:205` |
| GET | `/api/admin/designbuild/candidates` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:210` |
| POST | `/api/admin/designbuild/profiles/:id/moderate` | obligatoire | can_access_admin, can_moderate | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:213` |
| GET | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:217` |
| POST | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:220` |
| PATCH | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:223` |
| POST | `/api/admin/designbuild/inspirations/:id/image` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:226` |
| DELETE | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:230` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchPros() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:85`
- myProfiles() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:154`
- createProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:194`
- updateProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:233`
- submitProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:252`
- addProPhotos() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:260`
- deleteProPhoto() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:277`
- listProRequests() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:438`
- getProRequest() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:463`
- submitQuote() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:502`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:78`
- declineRequest() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:539`
- getPublicPro() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:119`
- createProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:292`
- listMyProjects() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:361`
- getMyProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:382`
- cancelMyProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:408`
- assertRequester() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:417`
- canReadProjectDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:555`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:153`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:19`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:193`
- listInspirations() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:727`
- getInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:738`
- adminListProjects() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:587`
- adminGetProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:604`
- forwardProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:615`
- setProjectStatus() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:669`
- adminListProfiles() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:679`
- moderateProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:693`
- adminListInspirations() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:749`
- createInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:754`
- updateInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:767`
- setInspirationImage() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:781`
- deleteInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:797`

## Tables et relations

- pro_profiles — `wisal-backend/src/db/schema/designbuild.ts:30`
- pro_photos — `wisal-backend/src/db/schema/designbuild.ts:70`
- project_requests — `wisal-backend/src/db/schema/designbuild.ts:88`
- project_events — `wisal-backend/src/db/schema/designbuild.ts:112`
- project_forwards — `wisal-backend/src/db/schema/designbuild.ts:132`
- project_quotes — `wisal-backend/src/db/schema/designbuild.ts:158`
- inspirations — `wisal-backend/src/db/schema/designbuild.ts:180`

Clés étrangères :

- pro_profiles.organization_id → organizations
- pro_photos.profile_id → pro_profiles
- project_requests.lead_id → leads
- project_events.request_id → project_requests
- project_forwards.request_id → project_requests
- project_forwards.profile_id → pro_profiles
- project_forwards.forwarded_by_id → users
- project_quotes.forward_id → project_forwards
- project_quotes.created_by_id → users

## Droits

`can_manage_leads`, `can_access_admin`, `can_moderate`, `can_edit_content`

## Tâches asynchrones

—

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:253`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/design-build.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-design-build.mjs`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/designbuild/__tests__/format.test.ts`

## Dépendances envers les autres domaines

- Travaux (tables partagées : pro_profiles, pro_photos, project_requests, project_events, project_forwards, project_quotes)

