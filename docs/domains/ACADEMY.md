# Domaine : Academy et formation

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@3a9efe0, wisal-front@f8d8cc1, wisal-admin@ceb167c, wisal-Deploy@9da8f81). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/academy`, `/api/admin/academy` ; modules `academy`. Tout le reste est déduit du code.

## Vue d'ensemble

- 26 routes (3 d'administration), 3 tables propres, 7 pages du site, 1 écrans d'admin, 2 tâches, 12 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : academy_registrations, academy_sessions, payment_events, payments, lead_events, leads, lead_routing_rules, audit_logs, notifications, academy_courses, tag_links, outbox.

## Pages du site

- `/academy` — `wisal-front/src/app/academy/page.tsx`
- `/academy/theme/[slug]` — `wisal-front/src/app/academy/theme/[slug]/page.tsx`
- `/academy/[slug]` — `wisal-front/src/app/academy/[slug]/page.tsx`
- `/espace/academy/organisateur/nouvelle` — `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx`
- `/espace/academy/organisateur` — `wisal-front/src/app/espace/academy/organisateur/page.tsx`
- `/espace/academy/organisateur/[id]` — `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx`
- `/espace/academy` — `wisal-front/src/app/espace/academy/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx`
- `wisal-front/src/app/espace/academy/organisateur/page.tsx`
- `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx`
- `wisal-front/src/app/espace/academy/page.tsx`
- `wisal-front/src/components/academy/sessions-panel.tsx`
- `wisal-front/src/lib/academy/client.ts`
- `wisal-front/src/lib/academy/data.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/academy` — `wisal-admin/src/app/(admin)/academy/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/academy/meta` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:37` |
| GET | `/api/academy/courses` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:43` |
| GET | `/api/academy/courses/:slug` | facultative |  | `wisal-backend/src/modules/academy/academy.routes.ts:50` |
| GET | `/api/academy/sitemap` | aucune |  | `wisal-backend/src/modules/academy/academy.routes.ts:56` |
| POST | `/api/academy/sessions/:id/register` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:63` |
| POST | `/api/academy/courses/:id/enroll` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:68` |
| POST | `/api/academy/registrations/:id/pay` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:74` |
| GET | `/api/academy/my-registrations` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:78` |
| POST | `/api/academy/registrations/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:82` |
| GET | `/api/academy/manage/organizations` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:88` |
| GET | `/api/academy/manage/courses` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:92` |
| POST | `/api/academy/manage/courses` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:98` |
| GET | `/api/academy/manage/courses/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:106` |
| PATCH | `/api/academy/manage/courses/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:111` |
| POST | `/api/academy/manage/courses/:id/submit` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:119` |
| POST | `/api/academy/manage/courses/:id/archive` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:123` |
| DELETE | `/api/academy/manage/courses/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:128` |
| POST | `/api/academy/manage/courses/:id/sessions` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:133` |
| PATCH | `/api/academy/manage/sessions/:id` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:137` |
| POST | `/api/academy/manage/sessions/:id/cancel` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:141` |
| GET | `/api/academy/manage/sessions/:id/registrations` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:145` |
| GET | `/api/academy/manage/sessions/:id/registrations.csv` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:150` |
| POST | `/api/academy/manage/registrations/:id/status` | obligatoire |  | `wisal-backend/src/modules/academy/academy.routes.ts:158` |
| GET | `/api/admin/academy/courses` | obligatoire | can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:167` |
| GET | `/api/admin/academy/sessions` | obligatoire | can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:181` |
| POST | `/api/admin/academy/courses/:id/decision` | obligatoire | can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:185` |

## Services backend (fonctions appelées par les routes)

- upcomingCities() — `wisal-backend/src/modules/academy/academy.service.ts:322`
- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchCourses() — `wisal-backend/src/modules/academy/academy.service.ts:265`
- tagsOf() — `wisal-backend/src/modules/tags/tags.service.ts:51`
- getCourse() — `wisal-backend/src/modules/academy/academy.service.ts:335`
- tagsOfOne() — `wisal-backend/src/modules/tags/tags.service.ts:70`
- sitemapEntries() — `wisal-backend/src/modules/academy/academy.service.ts:409`
- registerToSession() — `wisal-backend/src/modules/academy/academy.service.ts:449`
- enrollElearning() — `wisal-backend/src/modules/academy/academy.service.ts:484`
- payRegistration() — `wisal-backend/src/modules/academy/academy.service.ts:516`
- myRegistrations() — `wisal-backend/src/modules/academy/academy.service.ts:711`
- setRegistrationStatus() — `wisal-backend/src/modules/academy/academy.service.ts:625`
- myTrainingOrganizations() — `wisal-backend/src/modules/academy/academy.service.ts:60`
- myCourses() — `wisal-backend/src/modules/academy/academy.service.ts:132`
- resolveUserTags() — `wisal-backend/src/modules/tags/tags.service.ts:112`
- createCourse() — `wisal-backend/src/modules/academy/academy.service.ts:71`
- setContentTags() — `wisal-backend/src/modules/tags/tags.service.ts:164`
- managedCourseDetail() — `wisal-backend/src/modules/academy/academy.service.ts:163`
- updateCourse() — `wisal-backend/src/modules/academy/academy.service.ts:91`
- submitCourse() — `wisal-backend/src/modules/academy/academy.service.ts:105`
- archiveCourse() — `wisal-backend/src/modules/academy/academy.service.ts:124`
- deleteCourse() — `wisal-backend/src/modules/listings/listings.delete.ts:235`
- createSession() — `wisal-backend/src/modules/academy/academy.service.ts:181`
- updateSession() — `wisal-backend/src/modules/academy/academy.service.ts:191`
- cancelSession() — `wisal-backend/src/modules/academy/academy.service.ts:213`
- sessionRegistrations() — `wisal-backend/src/modules/academy/academy.service.ts:675`
- sessionRegistrationsCsv() — `wisal-backend/src/modules/academy/academy.service.ts:700`
- listForReview() — `wisal-backend/src/modules/academy/academy.service.ts:740`
- listSessionsForAdmin() — `wisal-backend/src/modules/academy/academy.service.ts:842`
- decide() — `wisal-backend/src/modules/academy/academy.service.ts:754`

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

## Droits

`can_moderate`

## Tâches asynchrones

- `academy-reminders` (pattern: '5 * * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.ts:72`
- `payments-expire` (every: 10 * 60 * 1000) — `wisal-backend/src/worker.ts:80`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:243`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).

## Tests

- API `wisal-backend/tests/academy.test.ts`
- API `wisal-backend/tests/admin-content.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/taxonomy.test.ts`
- e2e `wisal-backend/e2e/e2e-academy.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-reliquats-4.mjs`
- site `wisal-front/src/lib/academy/__tests__/format.test.ts`
- site `wisal-front/src/lib/academy/__tests__/text.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`

## Dépendances envers les autres domaines

—

