# Domaine : Academy et formation

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@9e004aa, wisal-front@38a235e, wisal-admin@29e3551, wisal-Deploy@a676db1). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/academy`, `/api/admin/academy` ; modules `academy`. Tout le reste est déduit du code.

## Vue d'ensemble

- 27 routes (3 d'administration), 3 tables propres, 39 pages du site, 1 écrans d'admin, 2 tâches, 23 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : academy_registrations, academy_sessions, leads, payment_events, payments, consent_texts, lead_events, partners, lead_consents, lead_routing_rules, audit_logs, staff_notifications, notifications, academy_courses, tag_links.

## Pages du site

- `/academy/[slug]` — `wisal-front/src/app/academy/[slug]/page.tsx`
- `/academy` — `wisal-front/src/app/academy/page.tsx`
- `/academy/theme/[slug]` — `wisal-front/src/app/academy/theme/[slug]/page.tsx`
- `/accords` — `wisal-front/src/app/accords/page.tsx`
- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/build/devis` — `wisal-front/src/app/build/devis/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/build/pro/[slug]` — `wisal-front/src/app/build/pro/[slug]/page.tsx`
- `/candidats` — `wisal-front/src/app/candidats/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/design/pro/[slug]` — `wisal-front/src/app/design/pro/[slug]/page.tsx`
- `/design/projet` — `wisal-front/src/app/design/projet/page.tsx`
- `/equip/[slug]` — `wisal-front/src/app/equip/[slug]/page.tsx`
- `/equip/comparer` — `wisal-front/src/app/equip/comparer/page.tsx`
- `/espace/academy/organisateur/[id]` — `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx`
- `/espace/academy/organisateur/nouvelle` — `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx`
- `/espace/academy/organisateur` — `wisal-front/src/app/espace/academy/organisateur/page.tsx`
- `/espace/academy` — `wisal-front/src/app/espace/academy/page.tsx`
- `/espace/demandes/[id]` — `wisal-front/src/app/espace/demandes/[id]/page.tsx`
- `/espace/demandes` — `wisal-front/src/app/espace/demandes/page.tsx`
- `/espace/favoris` — `wisal-front/src/app/espace/favoris/page.tsx`
- `/espace/messages/[id]` — `wisal-front/src/app/espace/messages/[id]/page.tsx`
- `/espace/messages` — `wisal-front/src/app/espace/messages/page.tsx`
- `/espace` — `wisal-front/src/app/espace/page.tsx`
- `/espace/pro/demandes/[id]` — `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx`
- `/espace/pro/demandes` — `wisal-front/src/app/espace/pro/demandes/page.tsx`
- `/espace/pro` — `wisal-front/src/app/espace/pro/page.tsx`
- `/espace/projets/[id]` — `wisal-front/src/app/espace/projets/[id]/page.tsx`
- `/espace/projets/demandes/[id]` — `wisal-front/src/app/espace/projets/demandes/[id]/page.tsx`
- `/espace/projets` — `wisal-front/src/app/espace/projets/page.tsx`
- `/finance/demande` — `wisal-front/src/app/finance/demande/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`
- `/immo/annonce/[slug]` — `wisal-front/src/app/immo/annonce/[slug]/page.tsx`
- `/immo` — `wisal-front/src/app/immo/page.tsx`
- `/immo/type/[slug]` — `wisal-front/src/app/immo/type/[slug]/page.tsx`
- `/immo/ville/[city]` — `wisal-front/src/app/immo/ville/[city]/page.tsx`
- `/` — `wisal-front/src/app/page.tsx`
- `/transfer/annonce/[slug]` — `wisal-front/src/app/transfer/annonce/[slug]/page.tsx`
- `/transfer/ceder` — `wisal-front/src/app/transfer/ceder/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx`
- `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx`
- `wisal-front/src/app/espace/academy/organisateur/page.tsx`
- `wisal-front/src/app/espace/academy/page.tsx`
- `wisal-front/src/components/academy/sessions-panel.tsx`
- `wisal-front/src/lib/academy/client.ts`
- `wisal-front/src/lib/academy/data.ts`
- `wisal-front/src/lib/consents.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/academy` — `wisal-admin/src/app/(admin)/academy/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/academy/meta` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:37` |
| GET | `/api/academy/courses` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:43` |
| GET | `/api/academy/courses/:slug` | facultative |  | `wisal-backend/src/modules/academy/academy.routes.ts:50` |
| GET | `/api/academy/courses/:id/contact-notice` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:57` |
| GET | `/api/academy/sitemap` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:62` |
| POST | `/api/academy/sessions/:id/register` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:69` |
| POST | `/api/academy/courses/:id/enroll` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:74` |
| POST | `/api/academy/registrations/:id/pay` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:80` |
| GET | `/api/academy/my-registrations` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:84` |
| POST | `/api/academy/registrations/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:88` |
| GET | `/api/academy/manage/organizations` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:94` |
| GET | `/api/academy/manage/courses` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:98` |
| POST | `/api/academy/manage/courses` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:104` |
| GET | `/api/academy/manage/courses/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:112` |
| PATCH | `/api/academy/manage/courses/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:117` |
| POST | `/api/academy/manage/courses/:id/submit` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:125` |
| POST | `/api/academy/manage/courses/:id/archive` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:129` |
| DELETE | `/api/academy/manage/courses/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:134` |
| POST | `/api/academy/manage/courses/:id/sessions` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:139` |
| PATCH | `/api/academy/manage/sessions/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:143` |
| POST | `/api/academy/manage/sessions/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:147` |
| GET | `/api/academy/manage/sessions/:id/registrations` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:151` |
| GET | `/api/academy/manage/sessions/:id/registrations.csv` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:156` |
| POST | `/api/academy/manage/registrations/:id/status` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:164` |
| GET | `/api/admin/academy/courses` | obligatoire | can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:173` |
| GET | `/api/admin/academy/sessions` | obligatoire | can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:187` |
| POST | `/api/admin/academy/courses/:id/decision` | obligatoire | can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:191` |

## Services backend (fonctions appelées par les routes)

- upcomingCities() — `wisal-backend/src/modules/academy/academy.service.ts:399`
- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchCourses() — `wisal-backend/src/modules/academy/academy.service.ts:342`
- tagsOf() — `wisal-backend/src/modules/tags/tags.service.ts:52`
- getCourse() — `wisal-backend/src/modules/academy/academy.service.ts:412`
- tagsOfOne() — `wisal-backend/src/modules/tags/tags.service.ts:71`
- contactNotice() — `wisal-backend/src/modules/academy/academy.service.ts:529`
- sitemapEntries() — `wisal-backend/src/modules/academy/academy.service.ts:486`
- registerToSession() — `wisal-backend/src/modules/academy/academy.service.ts:554`
- enrollElearning() — `wisal-backend/src/modules/academy/academy.service.ts:592`
- payRegistration() — `wisal-backend/src/modules/academy/academy.service.ts:624`
- myRegistrations() — `wisal-backend/src/modules/academy/academy.service.ts:891`
- setRegistrationStatus() — `wisal-backend/src/modules/academy/academy.service.ts:791`
- myTrainingOrganizations() — `wisal-backend/src/modules/academy/academy.service.ts:56`
- myCourses() — `wisal-backend/src/modules/academy/academy.service.ts:148`
- resolveUserTags() — `wisal-backend/src/modules/tags/tags.service.ts:113`
- createCourse() — `wisal-backend/src/modules/academy/academy.service.ts:67`
- setContentTags() — `wisal-backend/src/modules/tags/tags.service.ts:165`
- managedCourseDetail() — `wisal-backend/src/modules/academy/academy.service.ts:179`
- updateCourse() — `wisal-backend/src/modules/academy/academy.service.ts:90`
- submitCourse() — `wisal-backend/src/modules/academy/academy.service.ts:104`
- archiveCourse() — `wisal-backend/src/modules/academy/academy.service.ts:136`
- deleteCourse() — `wisal-backend/src/modules/listings/listings.delete.ts:256`
- createSession() — `wisal-backend/src/modules/academy/academy.service.ts:197`
- updateSession() — `wisal-backend/src/modules/academy/academy.service.ts:207`
- cancelSession() — `wisal-backend/src/modules/academy/academy.service.ts:313`
- sessionRegistrations() — `wisal-backend/src/modules/academy/academy.service.ts:849`
- sessionRegistrationsCsv() — `wisal-backend/src/modules/academy/academy.service.ts:880`
- listForReview() — `wisal-backend/src/modules/academy/academy.service.ts:920`
- listSessionsForAdmin() — `wisal-backend/src/modules/academy/academy.service.ts:1038`
- decide() — `wisal-backend/src/modules/academy/academy.service.ts:934`

## Tables et relations

- academy_courses — `wisal-backend/src/db/schema/academy.ts:25`
- academy_sessions — `wisal-backend/src/db/schema/academy.ts:69`
- academy_registrations — `wisal-backend/src/db/schema/academy.ts:105`

Clés étrangères :

- academy_courses.created_by_id → users
- academy_courses.reviewed_by_id → users
- academy_sessions.course_id → academy_courses
- academy_registrations.course_id → academy_courses
- academy_registrations.user_id → users
- academy_registrations.contact_notice_version → consent_texts

## Droits

`can_moderate`

## Tâches asynchrones

- `academy-reminders` (pattern: '5 * * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:70`
- `payments-expire` (every: 10 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:82`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).

## Tests

- API `wisal-backend/tests/academy-inscriptions.test.ts`
- API `wisal-backend/tests/academy.test.ts`
- API `wisal-backend/tests/acces-croise.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/admin-content.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/champs-effaces.test.ts`
- API `wisal-backend/tests/compte-supprime.test.ts`
- API `wisal-backend/tests/envoi-suites.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/reunion-lots.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/securite-accords.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/taxonomy.test.ts`
- e2e `wisal-backend/e2e/e2e-academy.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-reliquats-4.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- site `wisal-front/src/app/espace/academy/organisateur/[id]/page.test.tsx`
- site `wisal-front/src/components/academy/sessions-panel.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/fuseau.test.ts`
- site `wisal-front/src/lib/__tests__/metadonnees-listes.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/__tests__/visiteur-panne.test.tsx`
- site `wisal-front/src/lib/academy/__tests__/format.test.ts`
- site `wisal-front/src/lib/academy/__tests__/text.test.ts`

## Dépendances envers les autres domaines

—

