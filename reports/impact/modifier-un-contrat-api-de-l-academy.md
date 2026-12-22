# CHANGE IMPACT REPORT

Généré le 2026-12-22 sur les commits : wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c.

> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.

## Requested change

« Modifier un contrat API de l'Academy »

Domaines reconnus : academy · notions : contrat_api.

## Business domains involved

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | Academy et formation | `config/domaines.json` | mot-clé « academy » dans la demande |

## Directly affected files

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | academy.service.ts | `wisal-backend/src/modules/academy/academy.service.ts` | service métier d'une route du domaine |
| VERIFIED | academy.routes.ts | `wisal-backend/src/modules/academy/academy.routes.ts` | routes du domaine concernées |
| VERIFIED | academy.schema.ts | `wisal-backend/src/modules/academy/academy.schema.ts` | validation Zod des routes du domaine (academy.routes.ts) |

## Indirectly affected components

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | page /academy/[slug] | `wisal-front/src/app/academy/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy | `wisal-front/src/app/academy/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy/theme/[slug] | `wisal-front/src/app/academy/theme/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |

## Frontend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | POST /api/academy/manage/courses | `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx:21` | appel clientFetch → POST /api/academy/manage/courses |
| VERIFIED | GET /api/academy/manage/courses | `wisal-front/src/app/espace/academy/organisateur/page.tsx:19` | appel clientFetch → GET /api/academy/manage/courses |
| VERIFIED | GET /api/academy/manage/courses/:p | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:31` | appel clientFetch → GET /api/academy/manage/courses/:id |
| VERIFIED | GET /api/academy/manage/courses | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:33` | appel clientFetch → GET /api/academy/manage/courses |
| VERIFIED | PATCH /api/academy/manage/courses/:p | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:41` | appel clientFetch → PATCH /api/academy/manage/courses/:id |
| VERIFIED | POST /api/academy/manage/courses/:p/sessions | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:186` | appel clientFetch → POST /api/academy/manage/courses/:id/sessions |
| VERIFIED | GET /api/academy/manage/sessions/:p/registrations | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:285` | appel clientFetch → GET /api/academy/manage/sessions/:id/registrations |
| VERIFIED | PATCH /api/academy/manage/sessions/:p | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:291` | appel clientFetch → PATCH /api/academy/manage/sessions/:id |
| VERIFIED | POST /api/academy/manage/sessions/:p/cancel | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:299` | appel clientFetch → POST /api/academy/manage/sessions/:id/cancel |
| VERIFIED | POST /api/academy/manage/registrations/:p/status | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:307` | appel clientFetch → POST /api/academy/manage/registrations/:id/status |
| VERIFIED | GET /api/academy/my-registrations | `wisal-front/src/app/espace/academy/page.tsx:19` | appel clientFetch → GET /api/academy/my-registrations |
| VERIFIED | GET /api/academy/manage/organizations | `wisal-front/src/app/espace/academy/page.tsx:20` | appel clientFetch → GET /api/academy/manage/organizations |
| VERIFIED | POST /api/academy/registrations/:p/cancel | `wisal-front/src/app/espace/academy/page.tsx:22` | appel clientFetch → POST /api/academy/registrations/:id/cancel |
| VERIFIED | POST /api/academy/registrations/:p/pay | `wisal-front/src/app/espace/academy/page.tsx:30` | appel clientFetch → POST /api/academy/registrations/:id/pay |
| VERIFIED | GET /api/academy/courses/:p | `wisal-front/src/components/academy/sessions-panel.tsx:32` | appel clientFetch → GET /api/academy/courses/:slug |
| VERIFIED | POST /api/academy/registrations/:p/pay | `wisal-front/src/components/academy/sessions-panel.tsx:53` | appel clientFetch → POST /api/academy/registrations/:id/pay |
| VERIFIED | POST /api/academy/registrations/:p/cancel | `wisal-front/src/components/academy/sessions-panel.tsx:58` | appel clientFetch → POST /api/academy/registrations/:id/cancel |
| VERIFIED | GET /api/academy/meta | `wisal-front/src/lib/academy/client.ts:10` | appel clientFetch → GET /api/academy/meta |
| VERIFIED | GET /api/academy/manage/organizations | `wisal-front/src/lib/academy/client.ts:16` | appel clientFetch → GET /api/academy/manage/organizations |
| VERIFIED | GET /api/academy/courses | `wisal-front/src/lib/academy/data.ts:31` | appel serverGet → GET /api/academy/courses |
| VERIFIED | GET /api/academy/courses/:p | `wisal-front/src/lib/academy/data.ts:48` | appel serverGet → GET /api/academy/courses/:slug |
| VERIFIED | GET /api/academy/meta | `wisal-front/src/lib/academy/data.ts:60` | appel serverGet → GET /api/academy/meta |
| INFERRED | POST /api/academy/manage/courses/:p/:p | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:49` | appel clientFetch → POST /api/academy/manage/courses/:id/submit, POST /api/academy/manage/courses/:id/archive, POST /api/academy/manage/courses/:id/sessions |
| INFERRED | ? /api/academy/manage/courses/:p | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:88` | appel littéral → GET /api/academy/manage/courses/:id, PATCH /api/academy/manage/courses/:id, DELETE /api/academy/manage/courses/:id |
| INFERRED | ? /api/academy/manage/sessions/:p/registrations.csv | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:334` | appel littéral → GET /api/academy/manage/sessions/:id/registrations.csv |
| INFERRED | ? /api/academy/sessions/:p/register | `wisal-front/src/components/academy/sessions-panel.tsx:38` | appel littéral → POST /api/academy/sessions/:id/register |
| INFERRED | ? /api/academy/courses/:p/enroll | `wisal-front/src/components/academy/sessions-panel.tsx:38` | appel littéral → POST /api/academy/courses/:id/enroll |
| INFERRED | ? /api/academy/courses/:p | `wisal-front/src/lib/seo/not-found-proxy.ts:32` | appel littéral → GET /api/academy/courses/:slug |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/meta | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/courses | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/courses/:slug | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/sitemap | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/sessions/:id/register | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/courses/:id/enroll | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/registrations/:id/pay | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/my-registrations | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/registrations/:id/cancel | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/manage/organizations | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/manage/courses | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/manage/courses | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/manage/courses/:id | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur PATCH /api/academy/manage/courses/:id | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/manage/courses/:id/submit | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/manage/courses/:id/archive | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur DELETE /api/academy/manage/courses/:id | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/manage/courses/:id/sessions | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur PATCH /api/academy/manage/sessions/:id | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/manage/sessions/:id/cancel | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/manage/sessions/:id/registrations | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/academy/manage/sessions/:id/registrations.csv | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/manage/registrations/:id/status | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/admin/academy/courses | `wisal-backend/src/app.ts:165` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/admin/academy/sessions | `wisal-backend/src/app.ts:165` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/admin/academy/courses/:id/decision | `wisal-backend/src/app.ts:165` | revalidateOnWrite au montage |
| VERIFIED | page /espace/academy/organisateur/nouvelle | `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/academy/organisateur | `wisal-front/src/app/espace/academy/organisateur/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/academy/organisateur/[id] | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/academy | `wisal-front/src/app/espace/academy/page.tsx` | appelle l'API directement |
| VERIFIED | page /academy/[slug] | `wisal-front/src/app/academy/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy | `wisal-front/src/app/academy/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |

… et 11 autre(s) (voir le JSON : `reports/impact/*.json`).

## Backend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | upcomingCities() appelée par GET /api/academy/meta | `wisal-backend/src/modules/academy/academy.service.ts:322` | appel direct depuis le handler de la route |
| VERIFIED | searchCourses() appelée par GET /api/academy/courses | `wisal-backend/src/modules/academy/academy.service.ts:265` | appel direct depuis le handler de la route |
| VERIFIED | getCourse() appelée par GET /api/academy/courses/:slug | `wisal-backend/src/modules/academy/academy.service.ts:335` | appel direct depuis le handler de la route |
| VERIFIED | sitemapEntries() appelée par GET /api/academy/sitemap | `wisal-backend/src/modules/academy/academy.service.ts:409` | appel direct depuis le handler de la route |
| VERIFIED | registerToSession() appelée par POST /api/academy/sessions/:id/register | `wisal-backend/src/modules/academy/academy.service.ts:449` | appel direct depuis le handler de la route |
| VERIFIED | enrollElearning() appelée par POST /api/academy/courses/:id/enroll | `wisal-backend/src/modules/academy/academy.service.ts:484` | appel direct depuis le handler de la route |
| VERIFIED | payRegistration() appelée par POST /api/academy/registrations/:id/pay | `wisal-backend/src/modules/academy/academy.service.ts:516` | appel direct depuis le handler de la route |
| VERIFIED | myRegistrations() appelée par GET /api/academy/my-registrations | `wisal-backend/src/modules/academy/academy.service.ts:711` | appel direct depuis le handler de la route |
| VERIFIED | setRegistrationStatus() appelée par POST /api/academy/registrations/:id/cancel | `wisal-backend/src/modules/academy/academy.service.ts:625` | appel direct depuis le handler de la route |
| VERIFIED | myTrainingOrganizations() appelée par GET /api/academy/manage/organizations | `wisal-backend/src/modules/academy/academy.service.ts:60` | appel direct depuis le handler de la route |
| VERIFIED | myCourses() appelée par GET /api/academy/manage/courses | `wisal-backend/src/modules/academy/academy.service.ts:132` | appel direct depuis le handler de la route |
| VERIFIED | createCourse() appelée par POST /api/academy/manage/courses | `wisal-backend/src/modules/academy/academy.service.ts:71` | appel direct depuis le handler de la route |
| VERIFIED | managedCourseDetail() appelée par GET /api/academy/manage/courses/:id | `wisal-backend/src/modules/academy/academy.service.ts:163` | appel direct depuis le handler de la route |
| VERIFIED | updateCourse() appelée par PATCH /api/academy/manage/courses/:id | `wisal-backend/src/modules/academy/academy.service.ts:91` | appel direct depuis le handler de la route |
| VERIFIED | submitCourse() appelée par POST /api/academy/manage/courses/:id/submit | `wisal-backend/src/modules/academy/academy.service.ts:105` | appel direct depuis le handler de la route |
| VERIFIED | archiveCourse() appelée par POST /api/academy/manage/courses/:id/archive | `wisal-backend/src/modules/academy/academy.service.ts:124` | appel direct depuis le handler de la route |
| VERIFIED | createSession() appelée par POST /api/academy/manage/courses/:id/sessions | `wisal-backend/src/modules/academy/academy.service.ts:181` | appel direct depuis le handler de la route |
| VERIFIED | updateSession() appelée par PATCH /api/academy/manage/sessions/:id | `wisal-backend/src/modules/academy/academy.service.ts:191` | appel direct depuis le handler de la route |
| VERIFIED | cancelSession() appelée par POST /api/academy/manage/sessions/:id/cancel | `wisal-backend/src/modules/academy/academy.service.ts:213` | appel direct depuis le handler de la route |
| VERIFIED | sessionRegistrations() appelée par GET /api/academy/manage/sessions/:id/registrations | `wisal-backend/src/modules/academy/academy.service.ts:675` | appel direct depuis le handler de la route |
| VERIFIED | sessionRegistrationsCsv() appelée par GET /api/academy/manage/sessions/:id/registrations.csv | `wisal-backend/src/modules/academy/academy.service.ts:700` | appel direct depuis le handler de la route |
| VERIFIED | setRegistrationStatus() appelée par POST /api/academy/manage/registrations/:id/status | `wisal-backend/src/modules/academy/academy.service.ts:625` | appel direct depuis le handler de la route |
| VERIFIED | listForReview() appelée par GET /api/admin/academy/courses | `wisal-backend/src/modules/academy/academy.service.ts:740` | appel direct depuis le handler de la route |
| VERIFIED | listSessionsForAdmin() appelée par GET /api/admin/academy/sessions | `wisal-backend/src/modules/academy/academy.service.ts:842` | appel direct depuis le handler de la route |
| VERIFIED | decide() appelée par POST /api/admin/academy/courses/:id/decision | `wisal-backend/src/modules/academy/academy.service.ts:754` | appel direct depuis le handler de la route |
| VERIFIED | schéma de validation academy.schema.ts | `wisal-backend/src/modules/academy/academy.schema.ts` | importé par academy.routes.ts |
| VERIFIED | validation Zod de GET /api/academy/courses : query: catalogQuery | `wisal-backend/src/modules/academy/academy.routes.ts:43` | middleware validate() |
| VERIFIED | validation Zod de GET /api/academy/courses/:slug : params: z.object({ slug: z.string().regex(/^[a-z0-9-]{2,200 | `wisal-backend/src/modules/academy/academy.routes.ts:50` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/sessions/:id/register : params: idParams, body: registerSchema | `wisal-backend/src/modules/academy/academy.routes.ts:63` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/courses/:id/enroll : params: idParams, body: registerSchema | `wisal-backend/src/modules/academy/academy.routes.ts:68` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/registrations/:id/pay : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:74` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/registrations/:id/cancel : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:82` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/manage/courses : body: createCourseSchema | `wisal-backend/src/modules/academy/academy.routes.ts:98` | middleware validate() |
| VERIFIED | validation Zod de GET /api/academy/manage/courses/:id : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:106` | middleware validate() |
| VERIFIED | validation Zod de PATCH /api/academy/manage/courses/:id : params: idParams, body: updateCourseSchema | `wisal-backend/src/modules/academy/academy.routes.ts:111` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/manage/courses/:id/submit : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:119` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/manage/courses/:id/archive : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:123` | middleware validate() |
| VERIFIED | validation Zod de DELETE /api/academy/manage/courses/:id : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:128` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/manage/courses/:id/sessions : params: idParams, body: createSessionSchema | `wisal-backend/src/modules/academy/academy.routes.ts:133` | middleware validate() |
| VERIFIED | validation Zod de PATCH /api/academy/manage/sessions/:id : params: idParams, body: updateSessionSchema | `wisal-backend/src/modules/academy/academy.routes.ts:137` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/manage/sessions/:id/cancel : params: idParams, body: cancelSessionSchema | `wisal-backend/src/modules/academy/academy.routes.ts:141` | middleware validate() |
| VERIFIED | validation Zod de GET /api/academy/manage/sessions/:id/registrations : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:145` | middleware validate() |
| VERIFIED | validation Zod de GET /api/academy/manage/sessions/:id/registrations.csv : params: idParams | `wisal-backend/src/modules/academy/academy.routes.ts:150` | middleware validate() |
| VERIFIED | validation Zod de POST /api/academy/manage/registrations/:id/status : params: idParams, body: registrationStatusSchema | `wisal-backend/src/modules/academy/academy.routes.ts:158` | middleware validate() |
| VERIFIED | validation Zod de GET /api/admin/academy/courses : query: adminCourseQuery | `wisal-backend/src/modules/academy/academy.routes.ts:167` | middleware validate() |
| VERIFIED | validation Zod de GET /api/admin/academy/sessions : query: adminSessionsQuery | `wisal-backend/src/modules/academy/academy.routes.ts:181` | middleware validate() |
| VERIFIED | validation Zod de POST /api/admin/academy/courses/:id/decision : params: idParams, body: decisionSchema | `wisal-backend/src/modules/academy/academy.routes.ts:185` | middleware validate() |
| VERIFIED | refreshContentCache() appelée par GET /api/academy/meta | `wisal-backend/src/modules/content/content.service.ts:111` | utilitaire transverse appelé par la route |
| VERIFIED | termLabels() appelée par GET /api/academy/meta | `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25` | utilitaire transverse appelé par la route |
| VERIFIED | listLabels() appelée par GET /api/academy/meta | `wisal-backend/src/modules/content/content.service.ts:135` | utilitaire transverse appelé par la route |
| VERIFIED | tagsOf() appelée par GET /api/academy/courses | `wisal-backend/src/modules/tags/tags.service.ts:51` | utilitaire transverse appelé par la route |
| VERIFIED | tagsOfOne() appelée par GET /api/academy/courses/:slug | `wisal-backend/src/modules/tags/tags.service.ts:70` | utilitaire transverse appelé par la route |
| VERIFIED | resolveUserTags() appelée par POST /api/academy/manage/courses | `wisal-backend/src/modules/tags/tags.service.ts:112` | utilitaire transverse appelé par la route |
| VERIFIED | setContentTags() appelée par POST /api/academy/manage/courses | `wisal-backend/src/modules/tags/tags.service.ts:164` | utilitaire transverse appelé par la route |
| VERIFIED | tagsOfOne() appelée par POST /api/academy/manage/courses | `wisal-backend/src/modules/tags/tags.service.ts:70` | utilitaire transverse appelé par la route |
| VERIFIED | tagsOfOne() appelée par GET /api/academy/manage/courses/:id | `wisal-backend/src/modules/tags/tags.service.ts:70` | utilitaire transverse appelé par la route |
| VERIFIED | resolveUserTags() appelée par PATCH /api/academy/manage/courses/:id | `wisal-backend/src/modules/tags/tags.service.ts:112` | utilitaire transverse appelé par la route |
| VERIFIED | setContentTags() appelée par PATCH /api/academy/manage/courses/:id | `wisal-backend/src/modules/tags/tags.service.ts:164` | utilitaire transverse appelé par la route |
| VERIFIED | tagsOfOne() appelée par PATCH /api/academy/manage/courses/:id | `wisal-backend/src/modules/tags/tags.service.ts:70` | utilitaire transverse appelé par la route |
| VERIFIED | deleteCourse() appelée par DELETE /api/academy/manage/courses/:id | `wisal-backend/src/modules/listings/listings.delete.ts:233` | utilitaire transverse appelé par la route |

## Admin impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/admin/academy/sessions | `wisal-admin/src/app/(admin)/academy/page.tsx:88` | appel api → GET /api/admin/academy/sessions |
| VERIFIED | GET /api/admin/academy/sessions | `wisal-admin/src/app/(admin)/academy/page.tsx:121` | appel api → GET /api/admin/academy/sessions |
| VERIFIED | POST /api/admin/academy/courses/:p/decision | `wisal-admin/src/app/(admin)/academy/page.tsx:159` | appel api → POST /api/admin/academy/courses/:id/decision |
| VERIFIED | GET /api/admin/academy/courses | `wisal-admin/src/app/(admin)/academy/page.tsx:228` | appel api → GET /api/admin/academy/courses |
| VERIFIED | GET /api/admin/academy/courses | `wisal-admin/src/app/(admin)/academy/page.tsx:264` | appel api → GET /api/admin/academy/courses |
| VERIFIED | GET /api/academy/meta | `wisal-admin/src/components/content/content-courses.tsx:53` | appel api → GET /api/academy/meta |
| VERIFIED | page /academy | `wisal-admin/src/app/(admin)/academy/page.tsx` | appelle l'API directement |

## Database impact

_Aucun élément trouvé dans l'index pour cette section._

## API impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/academy/meta (auth aucune) | `wisal-backend/src/modules/academy/academy.routes.ts:37` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/courses (auth aucune) | `wisal-backend/src/modules/academy/academy.routes.ts:43` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/courses/:slug (auth facultative) | `wisal-backend/src/modules/academy/academy.routes.ts:50` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/sitemap (auth aucune) | `wisal-backend/src/modules/academy/academy.routes.ts:56` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/sessions/:id/register (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:63` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/courses/:id/enroll (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:68` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/registrations/:id/pay (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:74` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/my-registrations (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:78` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/registrations/:id/cancel (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:82` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/manage/organizations (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:88` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/manage/courses (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:92` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/manage/courses (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:98` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/manage/courses/:id (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:106` | préfixe d'API du domaine /api/academy |
| VERIFIED | PATCH /api/academy/manage/courses/:id (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:111` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/manage/courses/:id/submit (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:119` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/manage/courses/:id/archive (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:123` | préfixe d'API du domaine /api/academy |
| VERIFIED | DELETE /api/academy/manage/courses/:id (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:128` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/manage/courses/:id/sessions (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:133` | préfixe d'API du domaine /api/academy |
| VERIFIED | PATCH /api/academy/manage/sessions/:id (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:137` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/manage/sessions/:id/cancel (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:141` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/manage/sessions/:id/registrations (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:145` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/academy/manage/sessions/:id/registrations.csv (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:150` | préfixe d'API du domaine /api/academy |
| VERIFIED | POST /api/academy/manage/registrations/:id/status (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:158` | préfixe d'API du domaine /api/academy |
| VERIFIED | GET /api/admin/academy/courses (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/academy/academy.routes.ts:167` | préfixe d'API du domaine /api/admin/academy |
| VERIFIED | GET /api/admin/academy/sessions (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/academy/academy.routes.ts:181` | préfixe d'API du domaine /api/admin/academy |
| VERIFIED | POST /api/admin/academy/courses/:id/decision (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/academy/academy.routes.ts:185` | préfixe d'API du domaine /api/admin/academy |

## Permission impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/admin/academy/courses : can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:167` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/academy/sessions : can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:181` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/academy/courses/:id/decision : can_moderate | `wisal-backend/src/modules/academy/academy.routes.ts:185` | requireRelation / check OpenFGA |
| VERIFIED | écran /academy affiché si can_manage_content ou can_manage_wisal_content | `wisal-admin/src/lib/permissions.ts:23` | SECTION_PERMISSIONS |

## Background jobs impact

_Aucun élément trouvé dans l'index pour cette section._

## Infrastructure impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | service api reconstruit depuis wisal-backend | `wisal-Deploy/dokploy/docker-compose.yml:228` | build.context du Compose |
| VERIFIED | service worker reconstruit depuis wisal-backend | `wisal-Deploy/dokploy/docker-compose.yml:274` | build.context du Compose |
| VERIFIED | application Dokploy « wisal-front » (branche production) | `wisal-Deploy/README.md:41` | versions.env → branche production → Dokploy |
| VERIFIED | application Dokploy « wisal-admin » (branche production) | `wisal-Deploy/README.md:42` | versions.env → branche production → Dokploy |

## Tests to execute

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | test front not-found-proxy.test.ts | `wisal-front/src/lib/__tests__/not-found-proxy.test.ts` | importe un fichier touché |
| VERIFIED | test front proxy-category-redirect.test.ts | `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts` | importe un fichier touché |
| VERIFIED | test front rien-en-dur-2.test.ts | `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts` | importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) academy.test.ts | `wisal-backend/tests/academy.test.ts` | appelle /api/academy/manage/organizations, /api/academy/manage/courses |
| VERIFIED | test d'API (base réelle, CI) admin-content.test.ts | `wisal-backend/tests/admin-content.test.ts` | appelle /api/academy/courses/:p |
| VERIFIED | test d'API (base réelle, CI) backlog-final.test.ts | `wisal-backend/tests/backlog-final.test.ts` | appelle /api/academy/manage/organizations, /api/academy/manage/courses |
| VERIFIED | test d'API (base réelle, CI) espace-annonces.test.ts | `wisal-backend/tests/espace-annonces.test.ts` | appelle /api/academy/manage/organizations, /api/academy/manage/courses |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-4.test.ts | `wisal-backend/tests/rien-en-dur-4.test.ts` | appelle /api/academy/meta |
| VERIFIED | test d'API (base réelle, CI) taxonomy.test.ts | `wisal-backend/tests/taxonomy.test.ts` | appelle /api/academy/meta |
| VERIFIED | e2e e2e-academy.mjs | `wisal-backend/e2e/e2e-academy.mjs` | appelle /api/admin/academy/courses/:p/decision |
| VERIFIED | e2e e2e-crud-all.mjs | `wisal-backend/e2e/e2e-crud-all.mjs` | appelle /api/academy/manage/courses, /api/academy/manage/courses/:p/sessions |
| VERIFIED | e2e e2e-reliquats-4.mjs | `wisal-backend/e2e/e2e-reliquats-4.mjs` | appelle /api/academy/manage/organizations, /api/academy/manage/courses |

## Deployment implications

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | publier par versions.sh proposer → publier (commits exacts dans versions.env), puis Deploy dans Dokploy | `wisal-Deploy/README.md:21` | procédure de mise en ligne |
| INFERRED | ordre : API compatible avec l'ancien site/admin d'abord (contrat rétrocompatible), puis site et admin | `wisal-Deploy/README.md:38` | trois applications aux versions indépendantes |

## Risks

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/academy/meta consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/academy/academy.routes.ts:37` | appels des deux côtés |

## Recommended implementation order

1. Backend : validation Zod, services, routes ; messages d'erreur (errors-extract) ; tests d'API
2. Droits OpenFGA (authz/model.fga + tests du modèle) et SECTION_PERMISSIONS de l'admin si un écran change
3. Admin : types, tableaux, filtres, formulaires, actions
4. Site : types, fiches, filtres, badges, formulaires ; clés de dictionnaire (« rien en dur ») déclarées côté API
5. wisal-Deploy : compose, variables (env.exemple ×2, guide § 8), verifier-config.py
6. Contrôles locaux (lint, typecheck, tests) puis CI verte, puis versions.sh proposer/publier

## Confidence level

173 VERIFIED, 19 INFERRED, 1 UNKNOWN sur 193 éléments (90 % vérifiés).

Niveau : **élevé** pour les relations listées ; aucune garantie d'exhaustivité.

## Unknowns

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | 16 élément(s) du site/admin déduits (chemin d'API calculé, méthode dynamique ou mot-clé) : à confirmer | `—` | analyse statique |
| UNKNOWN | SQL brut (sql`…`), contenus du CMS et appels construits à l'exécution peuvent échapper à l'analyse | `—` | limite de l'analyse statique |

## Graph

```mermaid
flowchart LR
  n643a61636164656d79["academy"]
  n723a474554202f6170692f61["GET /api/academy/meta"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n633a776973616c2d66726f6e["site academy/client.ts"]
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site academy/data.ts"]
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n633a776973616c2d61646d69["admin content/content-courses.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n723a474554202f6170692f61["GET /api/academy/courses"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n633a776973616c2d66726f6e["site academy/sessions-panel.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/academy/courses/:slug"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site seo/not-found-proxy.ts"]
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/academy/sitemap"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n723a504f5354202f6170692f["POST /api/academy/sessions/:id/register"]
  n643a61636164656d79 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/academy/courses/:id/enroll"]
  n643a61636164656d79 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/academy/registrations/:id/pay"]
  n643a61636164656d79 --> n723a504f5354202f6170692f
  n633a776973616c2d66726f6e["site academy/page.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/academy/my-registrations"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/academy/registrations/:id/cancel"]
  n643a61636164656d79 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/academy/manage/organizations"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/academy/manage/courses"]
  n643a61636164656d79 --> n723a474554202f6170692f61
  n633a776973616c2d66726f6e["site organisateur/page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site  id /page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61 --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/academy/manage/courses"]
  n643a61636164656d79 --> n723a504f5354202f6170692f
  n633a776973616c2d66726f6e["site nouvelle/page.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
```
