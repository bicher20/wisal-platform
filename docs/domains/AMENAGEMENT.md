# Domaine : Aménagement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/pros`, `/api/projects`, `/api/inspirations`, `/api/admin/designbuild` ; modules `designbuild`. Tout le reste est déduit du code.

## Vue d'ensemble

- 38 routes (12 d'administration), 7 tables propres, 14 pages du site, 14 écrans d'admin, 0 tâches, 38 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : memberships, organizations, pro_profiles, audit_logs, pro_photos, lead_events, project_forwards, project_quotes, project_requests, documents, project_events, notifications, staff_notifications, email_deliveries, leads, partners, lead_consents, lead_routing_rules, consent_texts, cabinet_project_events, inspirations, tag_links.

## Pages du site

- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/build/devis` — `wisal-front/src/app/build/devis/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/build/pro/[slug]` — `wisal-front/src/app/build/pro/[slug]/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/design/pro/[slug]` — `wisal-front/src/app/design/pro/[slug]/page.tsx`
- `/design/projet` — `wisal-front/src/app/design/projet/page.tsx`
- `/espace` — `wisal-front/src/app/espace/page.tsx`
- `/espace/pro/demandes/[id]` — `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx`
- `/espace/pro/demandes` — `wisal-front/src/app/espace/pro/demandes/page.tsx`
- `/espace/pro` — `wisal-front/src/app/espace/pro/page.tsx`
- `/espace/projets/[id]` — `wisal-front/src/app/espace/projets/[id]/page.tsx`
- `/espace/projets/demandes/[id]` — `wisal-front/src/app/espace/projets/demandes/[id]/page.tsx`
- `/espace/projets` — `wisal-front/src/app/espace/projets/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/page.tsx`
- `wisal-front/src/components/cabinet/demandes-libres.tsx`
- `wisal-front/src/components/cabinet/page-projet.tsx`
- `wisal-front/src/components/designbuild/espace/devis-compares.tsx`
- `wisal-front/src/components/designbuild/espace/my-projects.tsx`
- `wisal-front/src/components/designbuild/espace/pro-requests.tsx`
- `wisal-front/src/components/designbuild/espace/pro-space.tsx`
- `wisal-front/src/components/designbuild/espace/shared.tsx`
- `wisal-front/src/components/designbuild/project-form.tsx`
- `wisal-front/src/components/introuvable.tsx`
- `wisal-front/src/lib/designbuild/data.ts`
- `wisal-front/src/lib/designbuild/mesures.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/career` — `wisal-admin/src/app/(admin)/career/page.tsx`
- `/crm/[id]` — `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`
- `/crm/liste` — `wisal-admin/src/app/(admin)/crm/liste/page.tsx`
- `/crm` — `wisal-admin/src/app/(admin)/crm/page.tsx`
- `/crm/partenaires` — `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx`
- `/design-build` — `wisal-admin/src/app/(admin)/design-build/page.tsx`
- `/equipe` — `wisal-admin/src/app/(admin)/equipe/page.tsx`
- `/finance` — `wisal-admin/src/app/(admin)/finance/page.tsx`
- `/immo` — `wisal-admin/src/app/(admin)/immo/page.tsx`
- `/moderation/a-attribuer` — `wisal-admin/src/app/(admin)/moderation/a-attribuer/page.tsx`
- `/moderation/a-la-une` — `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`
- `/moderation/annonces` — `wisal-admin/src/app/(admin)/moderation/annonces/page.tsx`
- `/statistiques` — `wisal-admin/src/app/(admin)/statistiques/page.tsx`
- `/utilisateurs` — `wisal-admin/src/app/(admin)/utilisateurs/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/pros/meta` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:43` |
| GET | `/api/pros` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:48` |
| GET | `/api/pros/me/profiles` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:53` |
| POST | `/api/pros/me/profiles` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:56` |
| PATCH | `/api/pros/me/profiles/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:59` |
| POST | `/api/pros/me/profiles/:id/submit` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:62` |
| POST | `/api/pros/me/profiles/:id/photos` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:65` |
| DELETE | `/api/pros/me/profiles/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:72` |
| GET | `/api/pros/me/requests` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:77` |
| GET | `/api/pros/me/requests/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:80` |
| POST | `/api/pros/me/requests/:id/quote` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:84` |
| DELETE | `/api/pros/me/requests/:id/documents/:docId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:100` |
| POST | `/api/pros/me/requests/:id/decline` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:104` |
| GET | `/api/pros/:slug` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:109` |
| POST | `/api/projects` | facultative |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:122` |
| GET | `/api/projects/mine` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:145` |
| GET | `/api/projects/mine/:id` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:148` |
| POST | `/api/projects/mine/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:151` |
| POST | `/api/projects/mine/:id/choose` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:156` |
| POST | `/api/projects/mine/:id/documents` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:159` |
| POST | `/api/projects/mine/:id/professionals/:forwardId/consent` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:167` |
| DELETE | `/api/projects/mine/:id/professionals/:forwardId/consent` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:171` |
| DELETE | `/api/projects/mine/:id/documents/:docId` | obligatoire |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:175` |
| GET | `/api/projects/documents/:id/link` | obligatoire | can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:181` |
| GET | `/api/inspirations` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:192` |
| GET | `/api/inspirations/:slug` | aucune |  | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:195` |
| GET | `/api/admin/designbuild/projects` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:213` |
| GET | `/api/admin/designbuild/projects/:id` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:216` |
| POST | `/api/admin/designbuild/projects/:id/forward` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:219` |
| POST | `/api/admin/designbuild/projects/:id/status` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:223` |
| GET | `/api/admin/designbuild/profiles` | obligatoire | can_access_admin, can_moderate | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:233` |
| GET | `/api/admin/designbuild/candidates` | obligatoire | can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:238` |
| POST | `/api/admin/designbuild/profiles/:id/moderate` | obligatoire | can_access_admin, can_moderate | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:241` |
| GET | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:245` |
| POST | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:248` |
| PATCH | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:251` |
| POST | `/api/admin/designbuild/inspirations/:id/image` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:254` |
| DELETE | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:258` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:118`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:168`
- searchPros() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:104`
- myProfiles() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:172`
- createProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:212`
- updateProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:255`
- submitProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:273`
- addProPhotos() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:281`
- deleteProPhoto() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:304`
- listProRequests() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:584`
- getProRequest() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:610`
- submitQuote() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:650`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:132`
- removeQuoteDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:728`
- declineRequest() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:701`
- getPublicPro() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:137`
- createProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:318`
- promisedCallback() — `wisal-backend/src/modules/leads/leads.parcours.ts:187`
- listMyProjects() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:381`
- getMyProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:408`
- cancelMyProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:444`
- chooseQuote() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:465`
- assertRequester() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:550`
- setProfessionalConsent() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:536`
- removeProjectDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:721`
- canReadProjectDocument() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:757`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:235`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:34`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:354`
- listInspirations() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:974`
- getInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:985`
- adminListProjects() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:791`
- adminGetProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:808`
- forwardProject() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:830`
- setProjectStatus() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:906`
- adminListProfiles() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:919`
- moderateProfile() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:936`
- adminListInspirations() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:996`
- createInspiration() — `wisal-backend/src/modules/designbuild/designbuild.service.ts:1001`

## Tables et relations

- pro_profiles — `wisal-backend/src/db/schema/designbuild.ts:31`
- pro_photos — `wisal-backend/src/db/schema/designbuild.ts:71`
- project_requests — `wisal-backend/src/db/schema/designbuild.ts:91`
- project_events — `wisal-backend/src/db/schema/designbuild.ts:118`
- project_forwards — `wisal-backend/src/db/schema/designbuild.ts:138`
- project_quotes — `wisal-backend/src/db/schema/designbuild.ts:164`
- inspirations — `wisal-backend/src/db/schema/designbuild.ts:186`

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

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/acces-croise.test.ts`
- API `wisal-backend/tests/accords-partenaires.test.ts`
- API `wisal-backend/tests/accords-preuves.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/accords-tous-chemins.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/api-contrat.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/attente-suites.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/compte-photos.test.ts`
- API `wisal-backend/tests/comptes-suites.test.ts`
- API `wisal-backend/tests/confiance.test.ts`
- API `wisal-backend/tests/conservation.test.ts`
- API `wisal-backend/tests/contre-recette.test.ts`
- API `wisal-backend/tests/demandes-parcours.test.ts`
- API `wisal-backend/tests/demandes.test.ts`
- API `wisal-backend/tests/design-build.test.ts`
- API `wisal-backend/tests/documents-acces-relu.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/projet-cabinet.test.ts`
- API `wisal-backend/tests/projet-etats.test.ts`
- API `wisal-backend/tests/projets-labo-comptes.test.ts`
- API `wisal-backend/tests/projets-suites.test.ts`
- API `wisal-backend/tests/reunion-lots.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/routes-publiques-sensibles.test.ts`
- API `wisal-backend/tests/structure-renommee.test.ts`
- API `wisal-backend/tests/suivi-demandes.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-design-build.mjs`
- e2e `wisal-backend/e2e/parcours/11-amenagement-travaux.mjs`
- e2e `wisal-backend/e2e/parcours/13-projet-cabinet.mjs`
- e2e `wisal-backend/e2e/parcours/accords.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- site `wisal-front/src/app/espace/page.test.tsx`
- site `wisal-front/src/app/espace/panne-saisie.test.tsx`
- site `wisal-front/src/app/espace/relecture.test.tsx`
- site `wisal-front/src/components/account/stabilite.test.tsx`
- site `wisal-front/src/components/cabinet/projet.test.tsx`
- site `wisal-front/src/components/consents/accords.test.tsx`
- site `wisal-front/src/components/designbuild/espace/devis-compares.test.tsx`
- site `wisal-front/src/components/designbuild/project-form.test.tsx`
- site `wisal-front/src/components/forms/form.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/introuvable.test.tsx`
- site `wisal-front/src/components/remove-piece.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/__tests__/visiteur-panne.test.tsx`
- site `wisal-front/src/lib/designbuild/__tests__/format.test.ts`

## Dépendances envers les autres domaines

- Travaux (tables partagées : pro_profiles, pro_photos, project_requests, project_events, project_forwards, project_quotes)

