# Domaine : Aménagement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@61544e3, wisal-front@8edc7f8, wisal-admin@1794fd1, wisal-Deploy@9891576). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/pros`, `/api/projects`, `/api/inspirations`, `/api/admin/designbuild` ; modules `designbuild`. Tout le reste est déduit du code.

## Vue d'ensemble

- 37 routes (12 d'administration), 7 tables propres, 12 pages du site, 2 écrans d'admin, 0 tâches, 23 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : memberships, organizations, pro_profiles, audit_logs, pro_photos, lead_events, project_forwards, project_quotes, project_requests, documents, notifications, project_events, leads, partners, lead_consents, lead_routing_rules, consent_texts, inspirations, tag_links.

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
| GET | `/api/pros/meta` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:40` |
| GET | `/api/pros` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:45` |
| GET | `/api/pros/me/profiles` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:50` |
| POST | `/api/pros/me/profiles` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:53` |
| PATCH | `/api/pros/me/profiles/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:56` |
| POST | `/api/pros/me/profiles/:id/submit` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:59` |
| POST | `/api/pros/me/profiles/:id/photos` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:62` |
| DELETE | `/api/pros/me/profiles/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:69` |
| GET | `/api/pros/me/requests` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:74` |
| GET | `/api/pros/me/requests/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:77` |
| POST | `/api/pros/me/requests/:id/quote` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:81` |
| DELETE | `/api/pros/me/requests/:id/documents/:docId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:97` |
| POST | `/api/pros/me/requests/:id/decline` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:101` |
| GET | `/api/pros/:slug` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:106` |
| POST | `/api/projects` | facultative |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:119` |
| GET | `/api/projects/mine` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:142` |
| GET | `/api/projects/mine/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:145` |
| POST | `/api/projects/mine/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:148` |
| POST | `/api/projects/mine/:id/documents` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:152` |
| POST | `/api/projects/mine/:id/professionals/:forwardId/consent` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:160` |
| DELETE | `/api/projects/mine/:id/professionals/:forwardId/consent` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:164` |
| DELETE | `/api/projects/mine/:id/documents/:docId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:168` |
| GET | `/api/projects/documents/:id/link` | obligatoire | can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:174` |
| GET | `/api/inspirations` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:185` |
| GET | `/api/inspirations/:slug` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:188` |
| GET | `/api/admin/designbuild/projects` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:206` |
| GET | `/api/admin/designbuild/projects/:id` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:209` |
| POST | `/api/admin/designbuild/projects/:id/forward` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:212` |
| POST | `/api/admin/designbuild/projects/:id/status` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:216` |
| GET | `/api/admin/designbuild/profiles` | obligatoire | can_access_admin, can_moderate | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:226` |
| GET | `/api/admin/designbuild/candidates` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:231` |
| POST | `/api/admin/designbuild/profiles/:id/moderate` | obligatoire | can_access_admin, can_moderate | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:234` |
| GET | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:238` |
| POST | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:241` |
| PATCH | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:244` |
| POST | `/api/admin/designbuild/inspirations/:id/image` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:247` |
| DELETE | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:251` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchPros() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:88`
- myProfiles() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:157`
- createProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:197`
- updateProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:239`
- submitProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:257`
- addProPhotos() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:265`
- deleteProPhoto() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:288`
- listProRequests() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:533`
- getProRequest() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:559`
- submitQuote() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:599`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:132`
- removeQuoteDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:663`
- declineRequest() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:645`
- getPublicPro() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:122`
- createProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:307`
- listMyProjects() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:399`
- getMyProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:420`
- cancelMyProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:454`
- assertRequester() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:500`
- setProfessionalConsent() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:485`
- removeProjectDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:656`
- canReadProjectDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:692`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:235`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:20`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:354`
- listInspirations() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:907`
- getInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:918`
- adminListProjects() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:726`
- adminGetProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:743`
- forwardProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:763`
- setProjectStatus() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:838`
- adminListProfiles() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:853`
- moderateProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:870`
- adminListInspirations() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:929`
- createInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:934`
- updateInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:947`
- setInspirationImage() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:961`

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

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:256`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/accords-partenaires.test.ts`
- API `wisal-backend/tests/accords-preuves.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/api-contrat.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/attente-suites.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/comptes-suites.test.ts`
- API `wisal-backend/tests/conservation.test.ts`
- API `wisal-backend/tests/demandes.test.ts`
- API `wisal-backend/tests/design-build.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/projets-labo-comptes.test.ts`
- API `wisal-backend/tests/projets-suites.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-design-build.mjs`
- e2e `wisal-backend/e2e/parcours/11-amenagement-travaux.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- site `wisal-front/src/app/espace/panne-saisie.test.tsx`
- site `wisal-front/src/app/espace/relecture.test.tsx`
- site `wisal-front/src/components/consents/accords.test.tsx`
- site `wisal-front/src/components/forms/form.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/remove-piece.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/designbuild/__tests__/format.test.ts`

## Dépendances envers les autres domaines

- Travaux (tables partagées : pro_profiles, pro_photos, project_requests, project_events, project_forwards, project_quotes)

