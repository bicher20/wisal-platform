# Schéma de la base de données

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

116 tables, 64 types énumérés, 72 migrations (Drizzle, PostgreSQL 16 + PostGIS). Pour chaque table : colonnes, clés étrangères, index, fonctions qui la lisent ou l'écrivent, routes qui l'atteignent, écrans qui consomment ces routes, tâches.

## academy_courses

Source : `wisal-backend/src/db/schema/academy.ts:25` · constante Drizzle `academyCourses`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| slug | text | non nul |  |
| created_by_id | uuid | non nul | users.id |
| title | text | non nul |  |
| summary | text | non nul |  |
| objectives | text | non nul, défaut |  |
| theme | text | non nul |  |
| audiences | text | non nul, défaut |  |
| level | text | non nul, défaut |  |
| format | enum academy_format | non nul |  |
| language | text | non nul, défaut |  |
| duration_hours | integer |  |  |
| trainers | text |  |  |
| elearning_url | text |  |  |
| status | enum academy_course_status | non nul, défaut |  |
| rejection_reason | text |  |  |
| submitted_at | timestamp |  |  |
| published_at | timestamp |  |  |
| reviewed_by_id | uuid |  | users.id |

Index et contraintes : uniqueIndex `academy_courses_slug_uq`, index `academy_courses_status_idx`, index `academy_courses_org_idx`

- Écrite par : `wisal-backend/src/modules/academy/academy.service.ts:68` createCourse(), `wisal-backend/src/modules/academy/academy.service.ts:91` updateCourse(), `wisal-backend/src/modules/academy/academy.service.ts:105` submitCourse(), `wisal-backend/src/modules/academy/academy.service.ts:137` archiveCourse(), `wisal-backend/src/modules/academy/academy.service.ts:941` decide(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:553` createCourseForOrganization(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:571` updateCourseByStaff(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:588` setCourseStatus(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:622` trashCourse(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:635` restoreCourse(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:649` purgeCourse(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples() (+2)
- Lue par : `wisal-backend/src/modules/academy/academy.payments.ts:23` reprendreSuites(), `wisal-backend/src/modules/academy/academy.payments.ts:61` messagesManquants(), `wisal-backend/src/modules/academy/academy.payments.ts:135` expireUnpaidRegistrations(), `wisal-backend/src/modules/academy/academy.service.ts:37` courseOr404(), `wisal-backend/src/modules/academy/academy.service.ts:50` managedSession(), `wisal-backend/src/modules/academy/academy.service.ts:125` assertNoAttendees(), `wisal-backend/src/modules/academy/academy.service.ts:149` myCourses(), `wisal-backend/src/modules/academy/academy.service.ts:322` PUBLIC_COURSE(), `wisal-backend/src/modules/academy/academy.service.ts:340` coursVisible(), `wisal-backend/src/modules/academy/academy.service.ts:346` searchCourses(), `wisal-backend/src/modules/academy/academy.service.ts:404` upcomingCities(), `wisal-backend/src/modules/academy/academy.service.ts:417` getCourse() (+26)
- Routes (profondeur ≤ 1) : `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `GET /api/academy/meta`, `GET /api/academy/courses`, `GET /api/academy/courses/:slug`, `GET /api/academy/sitemap`, `POST /api/academy/sessions/:id/register`, `POST /api/academy/registrations/:id/pay`, `GET /api/academy/my-registrations`, `GET /api/academy/manage/courses`, `POST /api/academy/manage/courses`, `PATCH /api/academy/manage/courses/:id`, `POST /api/academy/manage/courses/:id/submit`, `POST /api/academy/manage/courses/:id/archive`, `DELETE /api/academy/manage/courses/:id` (+14)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/academy/client.ts`, `wisal-front/src/lib/academy/data.ts`, `wisal-front/src/components/academy/sessions-panel.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/app/espace/academy/page.tsx`, `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx`, `wisal-front/src/app/espace/academy/organisateur/page.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/academy/page.tsx`, `wisal-admin/src/components/content/content-courses.tsx`, `wisal-admin/src/components/content/shared.tsx`, `wisal-admin/src/components/ops/ops-tables.tsx`
- Tâches : `academy-reminders`, `payments-expire`
- Migrations : 0018_academy.sql, 0040_donnees_exemple.sql, 0048_correctifs_a.sql

## academy_sessions

Source : `wisal-backend/src/db/schema/academy.ts:69` · constante Drizzle `academySessions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| course_id | uuid | non nul | academy_courses.id (onDelete cascade) |
| starts_at | timestamp | non nul |  |
| ends_at | timestamp | non nul |  |
| venue | text |  |  |
| price | integer | non nul, défaut |  |
| registration_deadline | timestamp |  |  |
| status | enum academy_session_status | non nul, défaut |  |
| cancel_reason | text |  |  |
| reminder7_sent_at | timestamp |  |  |
| reminder1_sent_at | timestamp |  |  |

Index et contraintes : index `academy_sessions_course_idx`, index `academy_sessions_upcoming_idx`, check `academy_sessions_dates_ck`, check `academy_sessions_capacity_ck`, check `academy_sessions_price_ck`

- Écrite par : `wisal-backend/src/modules/academy/academy.payments.ts:61` messagesManquants(), `wisal-backend/src/modules/academy/academy.payments.ts:135` expireUnpaidRegistrations(), `wisal-backend/src/modules/academy/academy.service.ts:198` createSession(), `wisal-backend/src/modules/academy/academy.service.ts:208` updateSession(), `wisal-backend/src/modules/academy/academy.service.ts:270` commitSessionCancellation(), `wisal-backend/src/modules/academy/academy.service.ts:559` registerToSession(), `wisal-backend/src/modules/academy/academy.service.ts:719` promoteWaitlist(), `wisal-backend/src/modules/academy/academy.service.ts:796` setRegistrationStatus(), `wisal-backend/src/modules/academy/academy.service.ts:971` runReminders()
- Lue par : `wisal-backend/src/modules/academy/academy.service.ts:50` managedSession(), `wisal-backend/src/modules/academy/academy.service.ts:105` submitCourse(), `wisal-backend/src/modules/academy/academy.service.ts:125` assertNoAttendees(), `wisal-backend/src/modules/academy/academy.service.ts:180` managedCourseDetail(), `wisal-backend/src/modules/academy/academy.service.ts:404` upcomingCities(), `wisal-backend/src/modules/academy/academy.service.ts:417` getCourse(), `wisal-backend/src/modules/academy/academy.service.ts:629` payRegistration(), `wisal-backend/src/modules/academy/academy.service.ts:746` notifyPromoted(), `wisal-backend/src/modules/academy/academy.service.ts:765` notifyRegistrationCancelled(), `wisal-backend/src/modules/academy/academy.service.ts:777` tellOthers(), `wisal-backend/src/modules/academy/academy.service.ts:896` myRegistrations(), `wisal-backend/src/modules/academy/academy.service.ts:1045` listSessionsForAdmin() (+10)
- Routes (profondeur ≤ 1) : `GET /api/academy/meta`, `GET /api/academy/courses/:slug`, `POST /api/academy/sessions/:id/register`, `POST /api/academy/registrations/:id/pay`, `GET /api/academy/my-registrations`, `POST /api/academy/registrations/:id/cancel`, `GET /api/academy/manage/courses/:id`, `POST /api/academy/manage/courses/:id/submit`, `POST /api/academy/manage/courses/:id/sessions`, `PATCH /api/academy/manage/sessions/:id`, `POST /api/academy/manage/registrations/:id/status`, `GET /api/admin/academy/sessions`, `GET /api/admin/content/courses/:id`, `POST /api/admin/content/courses/:id/status`, `POST /api/admin/content/courses/bulk` (+5)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/academy/client.ts`, `wisal-front/src/lib/academy/data.ts`, `wisal-front/src/components/academy/sessions-panel.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/app/espace/academy/page.tsx`, `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx` · Admin : `wisal-admin/src/app/(admin)/academy/page.tsx`, `wisal-admin/src/components/content/content-courses.tsx`, `wisal-admin/src/components/content/shared.tsx`, `wisal-admin/src/components/ops/ops-tables.tsx`
- Tâches : `academy-reminders`, `payments-expire`
- Migrations : 0018_academy.sql

## academy_registrations

Source : `wisal-backend/src/db/schema/academy.ts:105` · constante Drizzle `academyRegistrations`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| course_id | uuid | non nul | academy_courses.id (onDelete cascade) |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| status | enum academy_registration_status | non nul |  |
| message | text |  |  |
| partner_consent | boolean | non nul, défaut |  |
| contact_notice_version | text |  | consent_texts.version |
| promoted_at | timestamp |  |  |
| cancelled_at | timestamp |  |  |

Index et contraintes : uniqueIndex `academy_registrations_active_uq`, index `academy_registrations_session_idx`, index `academy_registrations_user_idx`, index `academy_registrations_due_idx`

- Écrite par : `wisal-backend/src/modules/academy/academy.payments.ts:61` messagesManquants(), `wisal-backend/src/modules/academy/academy.payments.ts:135` expireUnpaidRegistrations(), `wisal-backend/src/modules/academy/academy.service.ts:270` commitSessionCancellation(), `wisal-backend/src/modules/academy/academy.service.ts:559` registerToSession(), `wisal-backend/src/modules/academy/academy.service.ts:597` enrollElearning(), `wisal-backend/src/modules/academy/academy.service.ts:654` afterRegistration(), `wisal-backend/src/modules/academy/academy.service.ts:719` promoteWaitlist(), `wisal-backend/src/modules/academy/academy.service.ts:796` setRegistrationStatus()
- Lue par : `wisal-backend/src/modules/academy/academy.payments.ts:23` reprendreSuites(), `wisal-backend/src/modules/academy/academy.service.ts:125` assertNoAttendees(), `wisal-backend/src/modules/academy/academy.service.ts:180` managedCourseDetail(), `wisal-backend/src/modules/academy/academy.service.ts:208` updateSession(), `wisal-backend/src/modules/academy/academy.service.ts:247` notifySessionChanged(), `wisal-backend/src/modules/academy/academy.service.ts:417` getCourse(), `wisal-backend/src/modules/academy/academy.service.ts:510` startRegistrationPayment(), `wisal-backend/src/modules/academy/academy.service.ts:629` payRegistration(), `wisal-backend/src/modules/academy/academy.service.ts:746` notifyPromoted(), `wisal-backend/src/modules/academy/academy.service.ts:765` notifyRegistrationCancelled(), `wisal-backend/src/modules/academy/academy.service.ts:777` tellOthers(), `wisal-backend/src/modules/academy/academy.service.ts:854` sessionRegistrations() (+14)
- Routes (profondeur ≤ 1) : `GET /api/account/usages`, `GET /api/account/export`, `GET /api/academy/courses/:slug`, `POST /api/academy/sessions/:id/register`, `POST /api/academy/courses/:id/enroll`, `POST /api/academy/registrations/:id/pay`, `GET /api/academy/my-registrations`, `POST /api/academy/registrations/:id/cancel`, `GET /api/academy/manage/courses/:id`, `PATCH /api/academy/manage/sessions/:id`, `GET /api/academy/manage/sessions/:id/registrations`, `POST /api/academy/manage/registrations/:id/status`, `GET /api/admin/academy/sessions`, `PATCH /api/admin/content/sessions/:id`, `GET /api/admin/ops/academy-registrations` (+2)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/usages.ts`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/academy/sessions-panel.tsx`, `wisal-front/src/lib/academy/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/app/espace/academy/page.tsx`, `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx` · Admin : `wisal-admin/src/app/(admin)/academy/page.tsx`, `wisal-admin/src/components/content/content-courses.tsx`, `wisal-admin/src/components/ops/ops-tables.tsx`
- Tâches : `academy-reminders`, `payments-expire`
- Migrations : 0018_academy.sql, 0029_backlog_final.sql, 0060_accords_invitations.sql

## content_trash

Source : `wisal-backend/src/db/schema/admin-content.ts:9` · constante Drizzle `contentTrash`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| target_id | uuid | non nul |  |
| title | text | non nul |  |
| reason | text |  |  |
| deleted_by_id | uuid |  | users.id (onDelete set null) |
| deleted_at | timestamp | non nul, défaut |  |
| purge_after | timestamp | non nul |  |

Index et contraintes : uniqueIndex `content_trash_target_uq`, index `content_trash_purge_idx`

- Écrite par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:38` leaveTrash(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:75` purgeEquipProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:148` purgeSupplyProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:189` purgeCampusEvent(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:274` restorePro(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:288` purgePro(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:417` restoreListing(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:439` purgeListing(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:635` restoreCourse(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:649` purgeCourse(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:674` restorePage(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:688` purgePage() (+2)
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.service.ts:117` listTrash(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:139` restoreFromTrash(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:150` purgeFromTrash(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:162` purgeExpiredTrash(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:491` isWisalTrashItem(), `wisal-backend/src/modules/admin-content/admin-content.trash.ts:15` trashOf()
- Routes (profondeur ≤ 1) : `POST /api/admin/content/listings/:id/restore`, `POST /api/admin/content/listings/bulk`, `POST /api/admin/content/courses/:id/restore`, `POST /api/admin/content/courses/bulk`, `POST /api/admin/content/pages/:id/restore`, `GET /api/admin/content/trash`, `POST /api/admin/content/trash/:id/restore`, `DELETE /api/admin/content/trash/:id`, `POST /api/admin/content/pros/:id/restore`, `POST /api/admin/content/pros/bulk`
- Site : — · Admin : `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/content/content-listings.tsx`, `wisal-admin/src/components/content/content-courses.tsx`, `wisal-admin/src/app/(admin)/corbeille/page.tsx`, `wisal-admin/src/components/content/content-pros.tsx`
- Tâches : `content-trash-purge`
- Migrations : 0036_admin_crud.sql

## automation_rules

Source : `wisal-backend/src/db/schema/automations.ts:19` · constante Drizzle `automationRules`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| key | text | PK |  |
| enabled | boolean | non nul |  |
| bell_body | text |  |  |
| updated_by_id | uuid |  | users.id (onDelete set null) |

Index et contraintes : check `automation_rules_channel_chk`

- Écrite par : `wisal-backend/src/modules/automations/automations.service.ts:151` updateRule(), `wisal-backend/src/modules/automations/automations.service.ts:177` resetRule()
- Lue par : `wisal-backend/src/modules/automations/automations.engine.ts:26` ruleConfig()
- Routes (profondeur ≤ 1) : `PATCH /api/admin/automations/:key`, `DELETE /api/admin/automations/:key`
- Site : — · Admin : `wisal-admin/src/app/(admin)/automatisations/page.tsx`
- Tâches : —
- Migrations : 0041_automatisations.sql, 0055_juridique_contact.sql

## automation_sends

Source : `wisal-backend/src/db/schema/automations.ts:43` · constante Drizzle `automationSends`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| rule_key | text | non nul |  |
| subject_key | text | non nul |  |
| user_id | uuid |  | users.id (onDelete set null) |
| status | text | non nul |  |
| emailed | boolean | non nul, défaut |  |
| belled | boolean | non nul, défaut |  |
| email_delivery_id | uuid |  |  |
| meta | jsonb |  |  |

Index et contraintes : uniqueIndex `automation_sends_rule_subject_uq`, index `automation_sends_rule_created_idx`, index `automation_sends_user_created_idx`, check `automation_sends_status_chk`

- Écrite par : `wisal-backend/src/modules/automations/automations.engine.ts:126` claim(), `wisal-backend/src/modules/automations/automations.engine.ts:167` dispatch(), `wisal-backend/src/modules/automations/automations.engine.ts:246` sweepConversions(), `wisal-backend/src/modules/automations/automations.ops.ts:151` inactiveAccounts()
- Lue par : `wisal-backend/src/modules/automations/automations.engine.ts:135` alreadyHandled(), `wisal-backend/src/modules/automations/automations.engine.ts:265` ruleStats(), `wisal-backend/src/modules/automations/automations.ops.ts:236` weekFigures(), `wisal-backend/src/modules/automations/automations.rules.ts:87` leadUnhandled(), `wisal-backend/src/modules/automations/automations.service.ts:136` getRule(), `wisal-backend/src/modules/automations/automations.service.ts:223` recentSends()
- Routes (profondeur ≤ 1) : `GET /api/admin/automations/:key`, `GET /api/admin/automations/:key/sends`
- Site : — · Admin : `wisal-admin/src/app/(admin)/automatisations/page.tsx`
- Tâches : —
- Migrations : 0041_automatisations.sql

## automation_settings

Source : `wisal-backend/src/db/schema/automations.ts:70` · constante Drizzle `automationSettings`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| key | text | PK |  |
| value | jsonb | non nul |  |
| updated_by_id | uuid |  | users.id (onDelete set null) |

- Écrite par : `wisal-backend/src/modules/automations/automations.service.ts:231` setGlobalSetting()
- Lue par : `wisal-backend/src/modules/automations/automations.engine.ts:43` getAutomationSetting()
- Routes (profondeur ≤ 1) : `PUT /api/admin/automations/settings/:key`
- Site : — · Admin : `wisal-admin/src/app/(admin)/automatisations/page.tsx`
- Tâches : —
- Migrations : 0041_automatisations.sql

## notification_preferences

Source : `wisal-backend/src/db/schema/automations.ts:81` · constante Drizzle `notificationPreferences`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | non nul | users.id (onDelete cascade) |
| category | text | non nul |  |
| email | boolean | non nul |  |
| in_app | boolean | non nul |  |

- Écrite par : `wisal-backend/src/modules/automations/automations.service.ts:315` setPreferences()
- Lue par : `wisal-backend/src/modules/automations/automations.engine.ts:81` userPrefs()
- Routes (profondeur ≤ 1) : `PUT /api/account/notification-preferences`
- Site : `wisal-front/src/components/account/notification-preferences.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : —
- Tâches : —
- Migrations : 0041_automatisations.sql

## listing_prescreens

Source : `wisal-backend/src/db/schema/automations.ts:96` · constante Drizzle `listingPrescreens`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| listing_id | uuid | PK | listings.id (onDelete cascade) |
| score | integer | non nul |  |
| checked_at | timestamp | non nul, défaut |  |

Index et contraintes : index `listing_prescreens_score_idx`

- Écrite par : `wisal-backend/src/modules/automations/automations.ops.ts:71` prescreenListing()
- Lue par : `wisal-backend/src/modules/automations/automations.ops.ts:101` listingPrescreen(), `wisal-backend/src/modules/moderation/moderation.routes.ts:21` listQuery()
- Routes (profondeur ≤ 1) : `GET /api/admin/moderation/listings`
- Site : — · Admin : `wisal-admin/src/app/(admin)/career/page.tsx`, `wisal-admin/src/app/(admin)/transfer/page.tsx`, `wisal-admin/src/components/rubrics/listings-moderation.tsx`
- Tâches : —
- Migrations : 0041_automatisations.sql

## newsletter_drafts

Source : `wisal-backend/src/db/schema/automations.ts:113` · constante Drizzle `newsletterDrafts`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| subject | text | non nul |  |
| body | text | non nul |  |
| approved_by_id | uuid |  | users.id (onDelete set null) |
| approved_at | timestamp |  |  |
| sent_at | timestamp |  |  |
| recipients | integer | non nul, défaut |  |

Index et contraintes : uniqueIndex `newsletter_drafts_period_uq`, check `newsletter_drafts_status_chk`

- Écrite par : `wisal-backend/src/modules/automations/automations.ops.ts:487` sendNewsletterDraft(), `wisal-backend/src/modules/automations/automations.ops.ts:511` newsletterMonthly(), `wisal-backend/src/modules/automations/automations.service.ts:258` updateNewsletterDraft(), `wisal-backend/src/modules/automations/automations.service.ts:266` decideNewsletterDraft()
- Lue par : `wisal-backend/src/modules/automations/automations.service.ts:241` draftView(), `wisal-backend/src/modules/automations/automations.service.ts:243` listNewsletterDrafts(), `wisal-backend/src/modules/automations/automations.service.ts:246` pasCommencee(), `wisal-backend/src/modules/automations/automations.service.ts:252` draftOr404()
- Routes (profondeur ≤ 1) : `GET /api/admin/automations/newsletter`, `PUT /api/admin/automations/newsletter/:id`, `POST /api/admin/automations/newsletter/:id/:decision`
- Site : — · Admin : `wisal-admin/src/app/(admin)/automatisations/page.tsx`
- Tâches : —
- Migrations : 0041_automatisations.sql

## candidate_profiles

Source : `wisal-backend/src/db/schema/career.ts:28` · constante Drizzle `candidateProfiles`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | PK | users.id (onDelete cascade) |
| headline | text | non nul |  |
| profession | text | non nul |  |
| specialties | jsonb | non nul, défaut |  |
| experience_level | text | non nul |  |
| years_experience | integer | non nul, défaut |  |
| city | text | non nul |  |
| mobility_cities | jsonb | non nul, défaut |  |
| contract_types | jsonb | non nul, défaut |  |
| available_from | date |  |  |
| summary | text |  |  |
| skills | jsonb | non nul, défaut |  |
| languages | jsonb | non nul, défaut |  |
| experiences | jsonb | non nul, défaut |  |
| education | jsonb | non nul, défaut |  |
| school | text |  |  |
| graduation_year | integer |  |  |
| visibility | enum candidate_visibility | non nul, défaut |  |
| cv_document_id | uuid |  |  |

Index et contraintes : index `candidate_profiles_search_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/career/career.service.ts:65` upsertProfile(), `wisal-backend/src/modules/career/career.service.ts:83` setProfileCv(), `wisal-backend/src/modules/career/career.service.ts:97` removeProfileCv()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/automations/automations.reactivation.ts:30` newsFor(), `wisal-backend/src/modules/automations/automations.rules.ts:436` candidateDigest(), `wisal-backend/src/modules/automations/automations.rules.ts:521` missingOf(), `wisal-backend/src/modules/automations/automations.rules.ts:531` profileIncomplete(), `wisal-backend/src/modules/career/career.admin.ts:16` listCvUnlocks(), `wisal-backend/src/modules/career/career.matching.ts:53` matchingCandidates(), `wisal-backend/src/modules/career/career.matching.ts:89` jobsForCandidate(), `wisal-backend/src/modules/career/career.service.ts:60` getProfile(), `wisal-backend/src/modules/career/career.service.ts:229` jobApplicationsFor(), `wisal-backend/src/modules/career/career.service.ts:335` assertCanReadCv() (+4)
- Routes (profondeur ≤ 1) : `GET /api/account/usages`, `GET /api/account/export`, `GET /api/career/profile`, `PUT /api/career/profile`, `POST /api/career/profile/cv`, `DELETE /api/career/profile/cv`, `GET /api/career/profile/cv/link`, `GET /api/career/my-jobs/:id/applications`, `GET /api/career/my-jobs/:id/matches`, `GET /api/career/recommended-jobs`, `GET /api/career/candidates`, `POST /api/career/candidates/:id/unlock`, `GET /api/admin/career/cv-unlocks`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/usages.ts`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/career/apply-panel.tsx`, `wisal-front/src/components/career/espace/hub.tsx`, `wisal-front/src/components/career/espace/profile-editor.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx`, `wisal-front/src/components/career/espace/matching.tsx` · Admin : `wisal-admin/src/app/(admin)/career/page.tsx`
- Tâches : —
- Migrations : 0016_career.sql, 0043_rien_en_dur_2_contenu.sql

## job_applications

Source : `wisal-backend/src/db/schema/career.ts:61` · constante Drizzle `jobApplications`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| listing_id | uuid | non nul | listings.id (onDelete cascade) |
| candidate_id | uuid | non nul | users.id (onDelete cascade) |
| cover_letter | text |  |  |
| status | enum application_status | non nul, défaut |  |
| status_changed_at | timestamp | non nul, défaut |  |
| reminder_sent_at | timestamp |  |  |

Index et contraintes : uniqueIndex `job_applications_listing_candidate_uq`, index `job_applications_candidate_idx`, index `job_applications_listing_status_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:76` eraseApplications(), `wisal-backend/src/modules/career/career.service.ts:118` apply(), `wisal-backend/src/modules/career/career.service.ts:204` changeStatus(), `wisal-backend/src/modules/career/career.service.ts:614` runApplicationReminders(), `wisal-backend/src/modules/stockage/stockage.lifecycle.ts:78` expireApplications()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:241` listingImpact(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:226` applicationsWhere(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:238` applicationSelect(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:253` applicationsBase(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:262` listApplications(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:277` applicationsCsv(), `wisal-backend/src/modules/automations/automations.rules.ts:562` actedSince(), `wisal-backend/src/modules/career/career.matching.ts:89` jobsForCandidate(), `wisal-backend/src/modules/career/career.service.ts:92` cvUsedByApplication(), `wisal-backend/src/modules/career/career.service.ts:160` myApplications() (+11)
- Routes (profondeur ≤ 1) : `GET /api/account/usages`, `GET /api/account/export`, `POST /api/career/jobs/:id/apply`, `GET /api/career/jobs/:id/my-application`, `GET /api/career/applications`, `POST /api/career/applications/:id/withdraw`, `GET /api/career/my-jobs`, `GET /api/career/my-jobs/:id/applications`, `GET /api/career/recommended-jobs`, `GET /api/career/received/:id`, `POST /api/career/received/:id/status`, `GET /api/admin/ops/job-applications`, `GET /api/admin/ops/job-applications/export.csv`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/usages.ts`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/career/apply-panel.tsx`, `wisal-front/src/components/career/espace/hub.tsx`, `wisal-front/src/components/career/espace/my-applications.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx`, `wisal-front/src/components/career/espace/matching.tsx` · Admin : `wisal-admin/src/components/ops/ops-tables.tsx`
- Tâches : `career-reminders`
- Migrations : 0016_career.sql

## job_application_events

Source : `wisal-backend/src/db/schema/career.ts:90` · constante Drizzle `jobApplicationEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| application_id | uuid | non nul | job_applications.id (onDelete cascade) |
| actor_id | uuid |  |  |
| from_status | enum application_status |  |  |
| to_status | enum application_status | non nul |  |

Index et contraintes : index `job_application_events_app_idx`

- Écrite par : `wisal-backend/src/modules/career/career.service.ts:118` apply(), `wisal-backend/src/modules/career/career.service.ts:204` changeStatus()
- Lue par : `wisal-backend/src/modules/career/career.service.ts:185` applicationTimeline()
- Routes (profondeur ≤ 1) : `POST /api/career/jobs/:id/apply`
- Site : `wisal-front/src/components/career/apply-panel.tsx` · Admin : —
- Tâches : —
- Migrations : 0016_career.sql

## cv_unlocks

Source : `wisal-backend/src/db/schema/career.ts:109` · constante Drizzle `cvUnlocks`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| recruiter_id | uuid | non nul | users.id (onDelete cascade) |
| organization_id | uuid |  | organizations.id (onDelete set null) |
| candidate_id | uuid | non nul | users.id (onDelete cascade) |
| credits_spent | integer | non nul |  |

Index et contraintes : uniqueIndex `cv_unlocks_recruiter_candidate_uq`, index `cv_unlocks_candidate_idx`

- Écrite par : `wisal-backend/src/modules/career/career.service.ts:480` unlockCandidate()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:436` candidateDigest(), `wisal-backend/src/modules/career/career.admin.ts:16` listCvUnlocks(), `wisal-backend/src/modules/career/career.matching.ts:53` matchingCandidates(), `wisal-backend/src/modules/career/career.service.ts:400` isUnlocked(), `wisal-backend/src/modules/career/career.service.ts:405` searchCandidates(), `wisal-backend/src/modules/career/career.service.ts:515` myUnlocks()
- Routes (profondeur ≤ 1) : `GET /api/career/profile/unlocks`, `GET /api/career/my-jobs/:id/matches`, `GET /api/career/candidates`, `POST /api/career/candidates/:id/unlock`, `GET /api/admin/career/cv-unlocks`
- Site : `wisal-front/src/components/career/espace/profile-editor.tsx`, `wisal-front/src/components/career/espace/matching.tsx`, `wisal-front/src/components/career/espace/cvtheque.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/career/page.tsx`
- Tâches : —
- Migrations : 0016_career.sql

## campus_events

Source : `wisal-backend/src/db/schema/career.ts:129` · constante Drizzle `campusEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| slug | text | non nul |  |
| title | text | non nul |  |
| kind | text | non nul |  |
| description | text | non nul |  |
| city | text | non nul |  |
| venue | text |  |  |
| starts_at | timestamp | non nul |  |
| ends_at | timestamp |  |  |
| organizer | text |  |  |
| external_url | text |  |  |
| status | enum campus_event_status | non nul, défaut |  |
| created_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `campus_events_slug_uq`, index `campus_events_upcoming_idx`, check `campus_events_dates_chk`

- Écrite par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:169` trashCampusEvent(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:179` restoreCampusEvent(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:189` purgeCampusEvent(), `wisal-backend/src/modules/career/career.routes.ts:352` adminCampusRouter(), `wisal-backend/src/modules/career/career.service.ts:667` updateCampusEvent(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:163` eventOr404(), `wisal-backend/src/modules/career/career.routes.ts:323` campusRouter(), `wisal-backend/src/modules/career/career.service.ts:681` evenementAVenir(), `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/seo/seo.service.ts:206` rubricCounts()
- Routes (profondeur ≤ 1) : `GET /api/campus/events`, `GET /api/campus/events/:slug`, `GET /api/admin/campus/events`, `POST /api/admin/campus/events`, `PATCH /api/admin/campus/events/:id`, `DELETE /api/admin/campus/events/:id`, `POST /api/admin/campus/events/:id/restore`, `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `GET /api/seo/counts`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/career/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/lib/content/counts.ts` · Admin : `wisal-admin/src/app/(admin)/career/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : —
- Migrations : 0016_career.sql, 0040_donnees_exemple.sql

## organization_recruiters

Source : `wisal-backend/src/db/schema/career.ts:158` · constante Drizzle `organizationRecruiters`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| organization_id | uuid | non nul | organizations.id (onDelete cascade) |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| granted_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `organization_recruiters_uq`

- Écrite par : `wisal-backend/src/modules/career/career.service.ts:582` grantRecruiter(), `wisal-backend/src/modules/career/career.service.ts:595` revokeRecruiter(), `wisal-backend/src/modules/organizations/organizations.members.ts:156` detachMember(), `wisal-backend/src/modules/organizations/organizations.members.ts:270` repairDepartedMembers()
- Lue par : `wisal-backend/src/modules/career/career.admin.ts:72` listRecruiters(), `wisal-backend/src/modules/career/career.service.ts:526` manageableJobs(), `wisal-backend/src/modules/career/career.service.ts:572` listRecruiters(), `wisal-backend/src/modules/organizations/organizations.members.ts:124` stillActsFor()
- Routes (profondeur ≤ 1) : `GET /api/career/my-jobs`, `GET /api/career/organizations/:id/recruiters`, `POST /api/career/organizations/:id/recruiters`, `DELETE /api/career/organizations/:id/recruiters/:userId`, `GET /api/admin/career/recruiters`
- Site : `wisal-front/src/components/career/espace/hub.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/account/team.tsx` · Admin : `wisal-admin/src/app/(admin)/career/page.tsx`
- Tâches : —
- Migrations : 0016_career.sql

## content_entries

Source : `wisal-backend/src/db/schema/contenu.ts:16` · constante Drizzle `contentEntries`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| key | text | PK |  |
| value | jsonb | non nul |  |
| version | integer | non nul, défaut |  |
| updated_by_id | uuid |  |  |

- Écrite par : `wisal-backend/src/modules/content/content.service.ts:281` write()
- Lue par : `wisal-backend/src/modules/content/content.service.ts:109` load(), `wisal-backend/src/modules/content/content.service.ts:265` adminList(), `wisal-backend/src/modules/content/content.service.ts:274` adminGet()
- Routes (profondeur ≤ 1) : `GET /api/admin/dictionary/entries`, `GET /api/admin/dictionary/entries/:key`
- Site : — · Admin : `wisal-admin/src/app/(admin)/cms/libelles/page.tsx`
- Tâches : —
- Migrations : 0038_contenu_editable.sql

## content_entry_versions

Source : `wisal-backend/src/db/schema/contenu.ts:25` · constante Drizzle `contentEntryVersions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| key | text | non nul |  |
| version | integer | non nul |  |
| value | jsonb |  |  |
| created_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `content_versions_key_version_uq`, index `content_versions_key_idx`

- Écrite par : `wisal-backend/src/modules/cms/cms.service.ts:373` setMenu(), `wisal-backend/src/modules/content/content.service.ts:281` write()
- Lue par : `wisal-backend/src/modules/cms/cms.service.ts:398` listMenuVersions(), `wisal-backend/src/modules/cms/cms.service.ts:403` restoreMenuVersion(), `wisal-backend/src/modules/content/content.service.ts:312` listEntryVersions(), `wisal-backend/src/modules/content/content.service.ts:319` restoreEntryVersion()
- Routes (profondeur ≤ 1) : `PUT /api/admin/cms/menus/:key`, `GET /api/admin/cms/menus/:key/versions`, `POST /api/admin/cms/menus/:key/versions/:version/restore`, `GET /api/admin/dictionary/entries/:key/versions`, `POST /api/admin/dictionary/entries/:key/versions/:version/restore`
- Site : — · Admin : `wisal-admin/src/app/(admin)/cms/menus/page.tsx`, `wisal-admin/src/app/(admin)/cms/libelles/page.tsx`
- Tâches : —
- Migrations : 0038_contenu_editable.sql

## media_assets

Source : `wisal-backend/src/db/schema/contenu.ts:46` · constante Drizzle `mediaAssets`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| key | text | non nul |  |
| kind | enum media_kind | non nul |  |
| title | text | non nul, défaut |  |
| alt | text | non nul, défaut |  |
| focal_y | integer | non nul, défaut |  |
| width | integer |  |  |
| height | integer |  |  |
| bytes | integer | non nul, défaut |  |
| duration_s | integer |  |  |
| modele | text |  |  |
| prompt | text |  |  |
| parametres | jsonb |  |  |
| droits | text |  |  |
| created_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `media_assets_key_uq`, index `media_assets_created_idx`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:81` uploadAsset(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:203` updateAsset(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:219` setCaptions(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:229` removeCaptions(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:245` replaceAsset(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:278` deleteAsset(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:313` cleanupUnused(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:54` majLignePhoto(), `wisal-backend/src/modules/uploads/variantes.reprise.ts:51` repriseVariantes()
- Lue par : `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:70` lireFichier(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:159` retenirMedias(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:173` listAssets(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:184` getAsset(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:333` mediaFor(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:42` lignePhoto()
- Routes (profondeur ≤ 1) : `GET /api/admin/cms/preview`, `GET /api/ads`, `POST /api/admin/ads`, `PATCH /api/admin/ads/:id`, `POST /api/admin/demo-data/purge`, `PUT /api/admin/seo/rubrics`, `GET /api/admin/mediatheque`, `POST /api/admin/mediatheque`, `POST /api/admin/mediatheque/cleanup`, `PATCH /api/admin/mediatheque/:id`, `POST /api/admin/mediatheque/:id/replace`, `PUT /api/admin/mediatheque/:id/captions`, `DELETE /api/admin/mediatheque/:id/captions`, `DELETE /api/admin/mediatheque/:id`
- Site : `wisal-front/src/app/apercu/page.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/publicites/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/cms/referencement/page.tsx`, `wisal-admin/src/components/cms/media-input.tsx`, `wisal-admin/src/components/cms/media-library.tsx`, `wisal-admin/src/app/(admin)/cms/medias/page.tsx`
- Tâches : —
- Migrations : 0038_contenu_editable.sql, 0056_studio_visuel.sql, 0057_sous_titres_videos.sql, 0058_variantes_images.sql

## pro_profiles

Source : `wisal-backend/src/db/schema/designbuild.ts:31` · constante Drizzle `proProfiles`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| organization_id | uuid | non nul | organizations.id (onDelete cascade) |
| slug | text | non nul |  |
| rubrics | enum pro_rubric | non nul |  |
| headline | text | non nul |  |
| description | text | non nul, défaut |  |
| price_min_mad | integer |  |  |
| price_max_mad | integer |  |  |
| price_unit | enum pro_price_unit |  |  |
| years_experience | integer |  |  |
| dental_projects_count | integer |  |  |
| website | text |  |  |
| status | enum pro_profile_status | non nul, défaut |  |
| rejection_reason | text |  |  |
| submitted_at | timestamp |  |  |
| published_at | timestamp |  |  |

Index et contraintes : uniqueIndex `pro_profiles_org_uq`, uniqueIndex `pro_profiles_slug_uq`, index `pro_profiles_status_idx`, check `pro_profiles_rubrics_ck`, check `pro_profiles_price_ck`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:124` createProByStaff(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:167` updateProByStaff(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:181` setProStatus(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:207` touchProfile(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:261` trashPro(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:274` restorePro(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:288` purgePro(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:212` createProfile(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:255` updateProfile(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:273` submitProfile() (+4)
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:63` erasePhotos(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:62` inTrashSql(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:64` proWhere(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:73` proSelect(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:83` listPros(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:92` proOr404(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:98` getPro(), `wisal-backend/src/modules/automations/automations.ops.ts:128` verificationReminder(), `wisal-backend/src/modules/consents/consents.service.ts:114` offeredProfessionals(), `wisal-backend/src/modules/consents/consents.service.ts:264` syncForwards(), `wisal-backend/src/modules/consents/consents.service.ts:285` sentUnder() (+26)
- Routes (profondeur ≤ 1) : `GET /api/consents/professionals`, `GET /api/account/usages`, `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `GET /api/pros`, `GET /api/pros/me/profiles`, `POST /api/pros/me/profiles`, `PATCH /api/pros/me/profiles/:id`, `POST /api/pros/me/profiles/:id/submit`, `POST /api/pros/me/profiles/:id/photos`, `DELETE /api/pros/me/profiles/:id/photos/:photoId`, `GET /api/pros/me/requests`, `GET /api/pros/:slug`, `POST /api/projects`, `POST /api/projects/mine/:id/professionals/:forwardId/consent` (+16)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/consents.ts`, `wisal-front/src/lib/usages.ts`, `wisal-front/src/lib/designbuild/data.ts`, `wisal-front/src/components/designbuild/espace/pro-space.tsx`, `wisal-front/src/app/espace/page.tsx`, `wisal-front/src/components/designbuild/espace/pro-requests.tsx`, `wisal-front/src/lib/designbuild/mesures.ts` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/components/crm/project-work.tsx`, `wisal-admin/src/app/(admin)/design-build/page.tsx`, `wisal-admin/src/components/content/content-pros.tsx`
- Tâches : —
- Migrations : 0025_design_build.sql, 0040_donnees_exemple.sql

## pro_photos

Source : `wisal-backend/src/db/schema/designbuild.ts:71` · constante Drizzle `proPhotos`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| profile_id | uuid | non nul | pro_profiles.id (onDelete cascade) |
| caption | text |  |  |
| storage_key | text | non nul |  |
| width | integer | non nul |  |
| height | integer | non nul |  |
| position | integer | non nul, défaut |  |

Index et contraintes : index `pro_photos_profile_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:63` erasePhotos(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:209` addProPhotosByStaff(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:231` deleteProPhotoByStaff(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:245` reorderProPhotos(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:281` addProPhotos(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:304` deleteProPhoto()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.pros.ts:98` getPro(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:288` purgePro(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:66` photosFor(), `wisal-backend/src/modules/projets/projets.load.ts:117` cardsFor(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:40` TABLES_SIMPLES(), `wisal-backend/src/modules/uploads/origine.ts:21` TABLES()
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `POST /api/pros/me/profiles/:id/photos`, `DELETE /api/pros/me/profiles/:id/photos/:photoId`, `GET /api/admin/content/pros/:id`, `POST /api/admin/content/pros/:id/photos`, `DELETE /api/admin/content/pros/:id/photos/:photoId`, `POST /api/admin/content/pros/:id/photos/order`
- Site : `wisal-front/src/components/designbuild/espace/pro-space.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/components/content/content-pros.tsx`
- Tâches : —
- Migrations : 0025_design_build.sql, 0068_origine_images.sql

## project_requests

Source : `wisal-backend/src/db/schema/designbuild.ts:91` · constante Drizzle `projectRequests`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| lead_id | uuid | non nul | leads.id (onDelete cascade) |
| rubric | enum pro_rubric | non nul |  |
| city | text | non nul |  |
| status | enum project_status | non nul, défaut |  |
| chosen_at | timestamp |  |  |
| completed_at | timestamp |  |  |

Index et contraintes : uniqueIndex `project_requests_lead_uq`, index `project_requests_status_idx`

- Écrite par : `wisal-backend/src/modules/designbuild/designbuild.lien.ts:78` syncProject(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:96` reopen(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:318` createProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:444` cancelMyProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:497` retainQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:650` submitQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:830` forwardProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:906` setProjectStatus()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:327` exportProjects(), `wisal-backend/src/modules/automations/automations.rules.ts:227` quoteFollowupProject(), `wisal-backend/src/modules/consents/consents.service.ts:264` syncForwards(), `wisal-backend/src/modules/consents/consents.service.ts:285` sentUnder(), `wisal-backend/src/modules/consents/consents.service.ts:355` assertOpen(), `wisal-backend/src/modules/consents/consents.service.ts:480` wasConcerned(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:25` lockProject(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:60` closedRequest(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:104` reopenRequest(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:134` quotesFor(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:175` projectForLead(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:370` requestWithLead() (+10)
- Routes (profondeur ≤ 1) : `GET /api/leads/mine/:id`, `POST /api/admin/crm/leads/:id/project-choice`, `POST /api/admin/crm/leads/:id/project-reopen`, `GET /api/pros/me/requests`, `POST /api/pros/me/requests/:id/quote`, `POST /api/projects`, `GET /api/projects/mine`, `POST /api/projects/mine/:id/cancel`, `POST /api/projects/mine/:id/professionals/:forwardId/consent`, `DELETE /api/projects/mine/:id/professionals/:forwardId/consent`, `GET /api/admin/designbuild/projects`, `POST /api/admin/designbuild/projects/:id/forward`, `POST /api/admin/designbuild/projects/:id/status`
- Site : `wisal-front/src/app/espace/demandes/[id]/page.tsx`, `wisal-front/src/app/espace/page.tsx`, `wisal-front/src/components/designbuild/espace/pro-requests.tsx`, `wisal-front/src/components/designbuild/project-form.tsx`, `wisal-front/src/components/cabinet/demandes-libres.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/designbuild/espace/my-projects.tsx` · Admin : `wisal-admin/src/components/crm/project-work.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/app/(admin)/design-build/page.tsx`, `wisal-admin/src/components/crm/close-modal.tsx`
- Tâches : —
- Migrations : 0025_design_build.sql, 0065_projet_cabinet.sql

## project_events

Source : `wisal-backend/src/db/schema/designbuild.ts:118` · constante Drizzle `projectEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| request_id | uuid | non nul | project_requests.id (onDelete cascade) |
| type | text | non nul |  |
| actor_id | uuid |  |  |
| message_vars | jsonb |  |  |

Index et contraintes : index `project_events_request_idx`

- Écrite par : `wisal-backend/src/modules/designbuild/designbuild.lien.ts:20` addEvent()
- Lue par : `wisal-backend/src/modules/designbuild/designbuild.lien.ts:53` cancelledByClient(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:408` getMyProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:808` adminGetProject(), `wisal-backend/src/modules/leads/leads.parcours.ts:103` journeys(), `wisal-backend/src/modules/projets/projets.service.ts:80` ownerDetail()
- Routes (profondeur ≤ 1) : `GET /api/projects/mine/:id`, `GET /api/admin/designbuild/projects/:id`
- Site : `wisal-front/src/components/cabinet/page-projet.tsx`, `wisal-front/src/components/designbuild/espace/my-projects.tsx` · Admin : `wisal-admin/src/components/crm/project.ts`
- Tâches : —
- Migrations : 0025_design_build.sql, 0046_rien_en_dur_4.sql, 0047_rien_en_dur_4_historiques.sql

## project_forwards

Source : `wisal-backend/src/db/schema/designbuild.ts:138` · constante Drizzle `projectForwards`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| request_id | uuid | non nul | project_requests.id (onDelete cascade) |
| profile_id | uuid | non nul | pro_profiles.id (onDelete cascade) |
| forwarded_by_id | uuid | non nul | users.id |
| note_to_pro | text |  |  |
| status | enum project_forward_status | non nul, défaut |  |
| decline_reason | text |  |  |
| viewed_at | timestamp |  |  |
| responded_at | timestamp |  |  |

Index et contraintes : uniqueIndex `project_forwards_uq`, index `project_forwards_profile_idx`

- Écrite par : `wisal-backend/src/modules/consents/consents.service.ts:264` syncForwards(), `wisal-backend/src/modules/consents/consents.service.ts:343` expireProfessionalConsents(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:610` getProRequest(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:650` submitQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:701` declineRequest(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:830` forwardProject()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.pros.ts:288` purgePro(), `wisal-backend/src/modules/automations/automations.rules.ts:227` quoteFollowupProject(), `wisal-backend/src/modules/consents/consents.service.ts:285` sentUnder(), `wisal-backend/src/modules/consents/consents.service.ts:480` wasConcerned(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:34` notifyPros(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:67` resumedStatus(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:134` quotesFor(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:497` retainQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:523` notifyPro(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:536` setProfessionalConsent(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:571` forwardForMember(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:584` listProRequests() (+5)
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `GET /api/pros/me/requests`, `GET /api/pros/me/requests/:id`, `POST /api/pros/me/requests/:id/quote`, `POST /api/pros/me/requests/:id/decline`, `POST /api/projects/mine/:id/professionals/:forwardId/consent`, `DELETE /api/projects/mine/:id/professionals/:forwardId/consent`, `GET /api/projects/documents/:id/link`, `POST /api/admin/designbuild/projects/:id/forward`
- Site : `wisal-front/src/app/espace/page.tsx`, `wisal-front/src/components/designbuild/espace/pro-requests.tsx`, `wisal-front/src/components/designbuild/espace/my-projects.tsx`, `wisal-front/src/components/designbuild/espace/shared.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/components/crm/project-work.tsx`
- Tâches : —
- Migrations : 0025_design_build.sql

## project_quotes

Source : `wisal-backend/src/db/schema/designbuild.ts:164` · constante Drizzle `projectQuotes`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| forward_id | uuid | non nul | project_forwards.id (onDelete cascade) |
| amount_mad | integer |  |  |
| delay_weeks | integer |  |  |
| message | text | non nul |  |
| valid_until | timestamp |  |  |
| document_id | uuid |  |  |
| created_by_id | uuid | non nul | users.id |

Index et contraintes : uniqueIndex `project_quotes_forward_uq`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:650` submitQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:728` removeQuoteDocument()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:227` quoteFollowupProject(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:134` quotesFor(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:497` retainQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:584` listProRequests(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:610` getProRequest(), `wisal-backend/src/modules/leads/leads.parcours.ts:103` journeys(), `wisal-backend/src/modules/projets/projets.load.ts:53` quotesOf(), `wisal-backend/src/modules/projets/projets.load.ts:56` answeredAtOf(), `wisal-backend/src/modules/projets/projets.service.ts:80` ownerDetail()
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `GET /api/pros/me/requests`, `GET /api/pros/me/requests/:id`, `POST /api/pros/me/requests/:id/quote`, `DELETE /api/pros/me/requests/:id/documents/:docId`
- Site : `wisal-front/src/app/espace/page.tsx`, `wisal-front/src/components/designbuild/espace/pro-requests.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : —
- Migrations : 0025_design_build.sql

## inspirations

Source : `wisal-backend/src/db/schema/designbuild.ts:186` · constante Drizzle `inspirations`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| slug | text | non nul |  |
| rubric | enum pro_rubric | non nul |  |
| title | text | non nul |  |
| description | text | non nul, défaut |  |
| tags | text | non nul, défaut |  |
| storage_key | text |  |  |
| width | integer |  |  |
| height | integer |  |  |
| status | enum inspiration_status | non nul, défaut |  |
| position | integer | non nul, défaut |  |
| created_by_id | uuid |  |  |
| published_at | timestamp |  |  |

Index et contraintes : uniqueIndex `inspirations_slug_uq`, index `inspirations_status_idx`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:1001` createInspiration(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:1014` updateInspiration(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:1028` setInspirationImage(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:1044` deleteInspiration()
- Lue par : `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:956` publicInspiration(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:974` listInspirations(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:985` getInspiration(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:996` adminListInspirations(), `wisal-backend/src/modules/tags/tags.service.ts:41` PUBLIC_SOURCES(), `wisal-backend/src/modules/tags/tags.service.ts:228` previews(), `wisal-backend/src/modules/tags/tags.service.ts:523` syncLegacyColumns(), `wisal-backend/src/modules/uploads/origine.ts:21` TABLES()
- Routes (profondeur ≤ 1) : `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `GET /api/inspirations`, `GET /api/inspirations/:slug`, `GET /api/admin/designbuild/inspirations`, `POST /api/admin/designbuild/inspirations`, `PATCH /api/admin/designbuild/inspirations/:id`, `POST /api/admin/designbuild/inspirations/:id/image`, `DELETE /api/admin/designbuild/inspirations/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/designbuild/data.ts` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/design-build/page.tsx`
- Tâches : —
- Migrations : 0025_design_build.sql, 0033_tags_reprise.sql, 0040_donnees_exemple.sql, 0068_origine_images.sql

## email_usage

Source : `wisal-backend/src/db/schema/emails.ts:8` · constante Drizzle `emailUsage`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| kind | text | non nul |  |
| period | text | non nul |  |
| count | integer | non nul, défaut |  |
| updated_at | timestamp | non nul, défaut |  |

Index et contraintes : check `email_usage_kind_chk`

- Écrite par : `wisal-backend/src/modules/emails/emails.service.ts:72` bump(), `wisal-backend/src/modules/emails/emails.service.ts:109` syncQuotaExhausted(), `wisal-backend/src/modules/emails/emails.service.ts:120` maybeAlert()
- Lue par : `wisal-backend/src/modules/emails/emails.service.ts:28` usageCounts(), `wisal-backend/src/modules/emails/emails.service.ts:146` usageReport()
- Routes (profondeur ≤ 1) : `GET /api/admin/emails/usage`, `PUT /api/admin/emails/quota`
- Site : — · Admin : `wisal-admin/src/app/(admin)/emails/page.tsx`
- Tâches : —
- Migrations : 0037_emails.sql

## email_suppressions

Source : `wisal-backend/src/db/schema/emails.ts:27` · constante Drizzle `emailSuppressions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| email | text | PK |  |
| reason | text | non nul |  |
| detail | text |  |  |
| created_at | timestamp | non nul, défaut |  |

Index et contraintes : check `email_suppressions_reason_chk`

- Écrite par : `wisal-backend/src/modules/automations/automations.service.ts:315` setPreferences(), `wisal-backend/src/modules/emails/emails.service.ts:181` suppress(), `wisal-backend/src/modules/emails/emails.service.ts:201` removeSuppression()
- Lue par : `wisal-backend/src/modules/automations/automations.service.ts:293` getPreferences(), `wisal-backend/src/modules/emails/emails.service.ts:175` suppressionFor(), `wisal-backend/src/modules/emails/emails.service.ts:194` listSuppressions()
- Routes (profondeur ≤ 1) : `POST /api/emails/unsubscribe`, `GET /api/account/notification-preferences`, `PUT /api/account/notification-preferences`, `GET /api/admin/emails/suppressions`, `POST /api/admin/emails/suppressions/remove`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/account/notification-preferences.tsx` · Admin : `wisal-admin/src/app/(admin)/emails/page.tsx`
- Tâches : —
- Migrations : 0037_emails.sql

## idempotency_keys

Source : `wisal-backend/src/db/schema/envois.ts:6` · constante Drizzle `idempotencyKeys`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | non nul | users.id (onDelete cascade) |
| key | text | non nul |  |
| status | integer | non nul |  |
| created_at | timestamp | non nul, défaut |  |

Index et contraintes : index `idempotency_keys_created_idx`, check `idempotency_keys_state_ck`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/shared/envoi-unique.ts:55` envoiUnique(), `wisal-backend/src/shared/envoi-unique.ts:117` purgerClesEnvoi()
- Lue par : —
- Routes (profondeur ≤ 1) : `POST /api/admin/crm/leads/:id/activities`, `POST /api/cabinet-projects`, `POST /api/account/organizations`, `POST /api/account/organizations/:id/members`, `POST /api/account/organizations/:id/invitations/:invitationId/resend`, `POST /api/admin/credits/:id`, `POST /api/chat`, `POST /api/chat/:id/messages`, `POST /api/admin/chat/:id/messages`, `POST /api/alerts`, `POST /api/admin/ads`, `POST /api/admin/promotions`, `POST /api/lab/orders`, `POST /api/lab/orders/:id/messages`, `POST /api/admin/payments/:id/refund` (+6)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/messages/page.tsx`, `wisal-front/src/app/espace/messages/[id]/thread.tsx`, `wisal-front/src/components/alerts/create-alert-button.tsx`, `wisal-front/src/components/lab/order-form.tsx`, `wisal-front/src/components/lab/order-detail.tsx` · Admin : `wisal-admin/src/components/crm/history.tsx`, `wisal-admin/src/app/(admin)/credits/page.tsx`, `wisal-admin/src/app/(admin)/chat/page.tsx`, `wisal-admin/src/app/(admin)/publicites/page.tsx`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/paiements/page.tsx`, `wisal-admin/src/app/(admin)/emails/page.tsx`, `wisal-admin/src/components/accounts/accounts.tsx`
- Tâches : `idempotency-purge`
- Migrations : 0061_durcissement_envois.sql

## neighborhoods

Source : `wisal-backend/src/db/schema/geo.ts:9` · constante Drizzle `neighborhoods`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| slug | text | non nul |  |
| name_fr | text | non nul |  |
| name_ar | text |  |  |
| geom | geometryMultiPolygon | non nul |  |
| created_at | timestamp | non nul, défaut |  |
| updated_at | timestamp | non nul, défaut |  |

Index et contraintes : uniqueIndex `neighborhoods_city_slug_uq`, index `neighborhoods_geom_gist`

- Écrite par : `wisal-backend/src/modules/geo/geo.service.ts:115` createNeighborhood(), `wisal-backend/src/modules/geo/geo.service.ts:137` updateNeighborhood(), `wisal-backend/src/modules/geo/geo.service.ts:161` deleteNeighborhood()
- Lue par : `wisal-backend/src/modules/geo/geo.service.ts:32` geoConditions(), `wisal-backend/src/modules/geo/geo.service.ts:63` neighborhoodColumns(), `wisal-backend/src/modules/geo/geo.service.ts:74` listNeighborhoods(), `wisal-backend/src/modules/geo/geo.service.ts:92` getNeighborhood(), `wisal-backend/src/modules/geo/geo.service.ts:172` neighborhoodAt()
- Routes (profondeur ≤ 1) : `GET /api/geo/neighborhoods`, `GET /api/geo/neighborhoods/at`, `GET /api/admin/geo/neighborhoods`, `GET /api/admin/geo/neighborhoods/:id`, `POST /api/admin/geo/neighborhoods`, `PATCH /api/admin/geo/neighborhoods/:id`, `DELETE /api/admin/geo/neighborhoods/:id`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/quartiers/page.tsx`
- Tâches : —
- Migrations : 0022_postgis.sql, 0023_postgis_neighborhood_trigger.sql, 0024_postgis_neighborhood_sync.sql

## lab_profiles

Source : `wisal-backend/src/db/schema/lab.ts:18` · constante Drizzle `labProfiles`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| organization_id | uuid | PK | organizations.id (onDelete cascade) |
| slug | text | non nul |  |
| description | text | non nul, défaut |  |
| work_types | text | non nul, défaut |  |
| materials | text | non nul, défaut |  |
| cities_served | text | non nul, défaut |  |
| turnaround_days | smallint |  |  |
| accepts_digital | boolean | non nul, défaut |  |
| phone | text |  |  |
| website | text |  |  |
| published | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `lab_profiles_slug_uq`, index `lab_profiles_published_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/lab/lab.service.ts:169` upsertProfile()
- Lue par : `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/lab/lab.service.ts:57` photosFor(), `wisal-backend/src/modules/lab/lab.service.ts:92` profileSelect(), `wisal-backend/src/modules/lab/lab.service.ts:116` labVisible(), `wisal-backend/src/modules/lab/lab.service.ts:118` directory(), `wisal-backend/src/modules/lab/lab.service.ts:145` labBySlug(), `wisal-backend/src/modules/lab/lab.service.ts:158` getMyProfile(), `wisal-backend/src/modules/lab/lab.service.ts:231` createOrder(), `wisal-backend/src/modules/lab/lab.service.ts:313` orderDetail(), `wisal-backend/src/modules/seo/seo.service.ts:206` rubricCounts()
- Routes (profondeur ≤ 1) : `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `GET /api/lab/labs`, `GET /api/lab/labs/:slug`, `GET /api/lab/my-labs/:orgId/profile`, `PUT /api/lab/my-labs/:orgId/profile`, `POST /api/lab/orders`, `GET /api/lab/orders/:id`, `GET /api/lab/orders/:id/pdf`, `GET /api/seo/counts`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/lab/order-form.tsx`, `wisal-front/src/lib/lab/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/lab/profile-editor.tsx`, `wisal-front/src/components/lab/order-detail.tsx`, `wisal-front/src/lib/content/counts.ts` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/lab/page.tsx`, `wisal-admin/src/components/content/lab-profiles.tsx`
- Tâches : —
- Migrations : 0021_lab.sql, 0040_donnees_exemple.sql

## lab_profile_photos

Source : `wisal-backend/src/db/schema/lab.ts:42` · constante Drizzle `labProfilePhotos`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| organization_id | uuid | non nul | organizations.id (onDelete cascade) |
| storage_key | text | non nul |  |
| width | integer | non nul |  |
| height | integer | non nul |  |
| position | smallint | non nul, défaut |  |

Index et contraintes : index `lab_profile_photos_org_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:63` erasePhotos(), `wisal-backend/src/modules/lab/lab.service.ts:189` addLabPhoto(), `wisal-backend/src/modules/lab/lab.service.ts:201` deleteLabPhoto()
- Lue par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/lab/lab.service.ts:57` photosFor(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:40` TABLES_SIMPLES(), `wisal-backend/src/modules/uploads/origine.ts:21` TABLES()
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `POST /api/lab/my-labs/:orgId/photos`, `DELETE /api/lab/my-labs/:orgId/photos/:photoId`
- Site : `wisal-front/src/components/lab/profile-editor.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/components/content/lab-profiles.tsx`
- Tâches : —
- Migrations : 0021_lab.sql, 0068_origine_images.sql

## lab_orders

Source : `wisal-backend/src/db/schema/lab.ts:71` · constante Drizzle `labOrders`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| reference | text | non nul |  |
| lab_organization_id | uuid | non nul | organizations.id (onDelete restrict) |
| dentist_id | uuid | non nul | users.id (onDelete restrict) |
| patient_ref | text | non nul |  |
| work_type | text | non nul |  |
| teeth | smallint | non nul, défaut |  |
| material | text |  |  |
| shade_system | text |  |  |
| shade | text |  |  |
| due_date | date |  |  |
| notes | text | non nul, défaut |  |
| status | enum lab_order_status | non nul, défaut |  |
| cancel_reason | text |  |  |

Index et contraintes : uniqueIndex `lab_orders_reference_uq`, index `lab_orders_lab_idx`, index `lab_orders_dentist_idx`, check `lab_orders_patient_ref_len`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/lab/lab.service.ts:231` createOrder(), `wisal-backend/src/modules/lab/lab.service.ts:402` changeStatus(), `wisal-backend/src/modules/lab/lab.service.ts:434` cancelByDentist(), `wisal-backend/src/modules/lab/lab.service.ts:484` postMessage(), `wisal-backend/src/modules/privacy/retention.service.ts:126` purgeBatch()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:318` exportLabOrders(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/lab/lab.service.ts:293` loadOrderFor(), `wisal-backend/src/modules/lab/lab.service.ts:334` orderFiles(), `wisal-backend/src/modules/lab/lab.service.ts:344` publicOrder(), `wisal-backend/src/modules/lab/lab.service.ts:369` listOrders(), `wisal-backend/src/modules/lab/lab.service.ts:507` staffListOrders()
- Routes (profondeur ≤ 1) : `GET /api/account/usages`, `GET /api/account/export`, `POST /api/admin/demo-data/purge`, `POST /api/lab/orders`, `GET /api/lab/orders`, `GET /api/lab/orders/:id`, `POST /api/lab/orders/:id/status`, `POST /api/lab/orders/:id/cancel`, `POST /api/lab/orders/:id/messages`, `GET /api/admin/lab/orders`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/usages.ts`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/lab/order-form.tsx`, `wisal-front/src/app/espace/lab/page.tsx`, `wisal-front/src/components/lab/order-detail.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/lab/page.tsx`
- Tâches : —
- Migrations : 0021_lab.sql

## lab_order_events

Source : `wisal-backend/src/db/schema/lab.ts:105` · constante Drizzle `labOrderEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| order_id | uuid | non nul | lab_orders.id (onDelete cascade) |
| status | enum lab_order_status | non nul |  |
| actor_id | uuid |  | users.id (onDelete set null) |
| note | text |  |  |

Index et contraintes : index `lab_order_events_order_idx`

- Écrite par : `wisal-backend/src/modules/lab/lab.service.ts:231` createOrder(), `wisal-backend/src/modules/lab/lab.service.ts:402` changeStatus(), `wisal-backend/src/modules/lab/lab.service.ts:434` cancelByDentist()
- Lue par : `wisal-backend/src/modules/lab/lab.service.ts:313` orderDetail()
- Routes (profondeur ≤ 1) : `POST /api/lab/orders`, `GET /api/lab/orders/:id`, `POST /api/lab/orders/:id/status`, `POST /api/lab/orders/:id/cancel`, `GET /api/lab/orders/:id/pdf`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/lab/order-form.tsx`, `wisal-front/src/components/lab/order-detail.tsx` · Admin : `wisal-admin/src/app/(admin)/lab/page.tsx`
- Tâches : —
- Migrations : 0021_lab.sql

## lab_order_messages

Source : `wisal-backend/src/db/schema/lab.ts:120` · constante Drizzle `labOrderMessages`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| order_id | uuid | non nul | lab_orders.id (onDelete cascade) |
| author_id | uuid |  | users.id (onDelete set null) |
| from_lab | boolean | non nul |  |
| body | text | non nul |  |
| read_at | timestamp |  |  |

Index et contraintes : index `lab_order_messages_order_idx`

- Écrite par : `wisal-backend/src/modules/lab/lab.service.ts:466` listMessages(), `wisal-backend/src/modules/lab/lab.service.ts:484` postMessage()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:318` exportLabOrders(), `wisal-backend/src/modules/lab/lab.service.ts:454` unreadCounts()
- Routes (profondeur ≤ 1) : `GET /api/lab/orders/:id/messages`, `POST /api/lab/orders/:id/messages`
- Site : `wisal-front/src/components/lab/order-detail.tsx` · Admin : —
- Tâches : —
- Migrations : 0021_lab.sql

## geo_usage

Source : `wisal-backend/src/db/schema/maps.ts:8` · constante Drizzle `geoUsage`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| month | text | non nul |  |
| sku | text | non nul |  |
| count | integer | non nul, défaut |  |
| updated_at | timestamp | non nul, défaut |  |

- Écrite par : `wisal-backend/src/modules/geo/geo.usage.ts:111` recordGoogleUsage()
- Lue par : `wisal-backend/src/modules/geo/geo.usage.ts:58` usageRows()
- Routes (profondeur ≤ 1) : `POST /api/geo/usage`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/maps/provider.ts` · Admin : `wisal-admin/src/lib/maps/provider.ts`
- Tâches : —
- Migrations : 0027_maps.sql

## media_article_meta

Source : `wisal-backend/src/db/schema/media.ts:24` · constante Drizzle `mediaArticleMeta`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| page_id | uuid | PK | cms_pages.id (onDelete cascade) |
| category_id | uuid |  | taxonomy_terms.id (onDelete set null) |
| tags | text | non nul, défaut |  |
| featured | boolean | non nul, défaut |  |
| updated_at | timestamp | non nul, défaut |  |

Index et contraintes : index `media_meta_category_idx`, index `media_meta_tags_idx`

- Écrite par : `wisal-backend/src/modules/media/media.service.ts:228` deleteCategory(), `wisal-backend/src/modules/media/media.service.ts:249` setMeta()
- Lue par : `wisal-backend/src/modules/media/media.service.ts:46` cardColumns(), `wisal-backend/src/modules/media/media.service.ts:83` baseQuery(), `wisal-backend/src/modules/media/media.service.ts:87` listArticles(), `wisal-backend/src/modules/media/media.service.ts:108` getArticle(), `wisal-backend/src/modules/media/media.service.ts:151` relatedArticles(), `wisal-backend/src/modules/media/media.service.ts:160` listCategories(), `wisal-backend/src/modules/media/media.service.ts:243` getMeta()
- Routes (profondeur ≤ 1) : `GET /api/media/categories`, `GET /api/media/articles`, `GET /api/media/articles/:type/:slug`, `GET /api/admin/media/categories`, `DELETE /api/admin/media/categories/:id`, `GET /api/admin/media/articles/:id/meta`, `PUT /api/admin/media/articles/:id/meta`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/media/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts` · Admin : `wisal-admin/src/app/(admin)/media/page.tsx`
- Tâches : —
- Migrations : 0019_media.sql, 0033_tags_reprise.sql, 0042_rien_en_dur_2.sql

## staff_notifications

Source : `wisal-backend/src/db/schema/notif.ts:25` · constante Drizzle `staffNotifications`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| category | enum team_notification_category | non nul |  |
| title | text | non nul |  |
| summary | text |  |  |
| payload | jsonb | non nul, défaut |  |
| email_outcome | enum team_email_outcome | non nul |  |

Index et contraintes : index `staff_notifications_created_idx`, index `staff_notifications_category_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/automations/automations.engine.ts:167` dispatch(), `wisal-backend/src/modules/automations/automations.ops.ts:511` newsletterMonthly(), `wisal-backend/src/modules/emails/emails.invitations.ts:10` signalerInvitation(), `wisal-backend/src/modules/payments/payments.refunds.ts:27` notifyRefundDue(), `wisal-backend/src/modules/supply/supply.service.ts:687` cancelByCustomer(), `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:135` recordTeamEvent()
- Lue par : `wisal-backend/src/modules/organizations/organizations.identity.ts:37` verifiedIdentities(), `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:193` readableEvents(), `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:206` listFeed(), `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:238` markRead()
- Routes (profondeur ≤ 1) : `GET /api/admin/team-notifications/feed`, `POST /api/admin/team-notifications/feed/read`, `POST /api/supply/orders/:code/cancel`
- Site : `wisal-front/src/components/supply/order-view.tsx` · Admin : `wisal-admin/src/app/(admin)/notifications/page.tsx`, `wisal-admin/src/components/admin-shell.tsx`
- Tâches : `sla-check`, `sla-sweep`, `emails-reconcile`
- Migrations : 0014_notif_featured.sql

## staff_notification_reads

Source : `wisal-backend/src/db/schema/notif.ts:42` · constante Drizzle `staffNotificationReads`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| notification_id | uuid | non nul | staff_notifications.id (onDelete cascade) |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| read_at | timestamp | non nul, défaut |  |

- Écrite par : `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:238` markRead()
- Lue par : `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:206` listFeed()
- Routes (profondeur ≤ 1) : `GET /api/admin/team-notifications/feed`, `POST /api/admin/team-notifications/feed/read`
- Site : — · Admin : `wisal-admin/src/app/(admin)/notifications/page.tsx`, `wisal-admin/src/components/admin-shell.tsx`
- Tâches : —
- Migrations : 0014_notif_featured.sql

## email_deliveries

Source : `wisal-backend/src/db/schema/notif.ts:66` · constante Drizzle `emailDeliveries`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| category | enum team_notification_category |  |  |
| recipients | text | non nul |  |
| subject | text | non nul |  |
| status | enum email_delivery_status | non nul, défaut |  |
| attempts | integer | non nul, défaut |  |
| max_attempts | integer | non nul, défaut |  |
| provider_id | text |  |  |
| last_error | text |  |  |
| is_test | boolean | non nul, défaut |  |
| sent_at | timestamp |  |  |
| last_attempt_at | timestamp |  |  |
| deferred_until | timestamp |  |  |
| last_event_at | timestamp |  |  |

Index et contraintes : index `email_deliveries_provider_idx`, index `email_deliveries_created_idx`, index `email_deliveries_status_idx`, index `email_deliveries_category_idx`, index `email_deliveries_user_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/automations/automations.engine.ts:146` queueEmail(), `wisal-backend/src/modules/emails/emails.adresse.ts:65` suivreAdresse(), `wisal-backend/src/modules/emails/emails.adresse.ts:95` effacerAnciennesAdresses(), `wisal-backend/src/modules/emails/emails.adresse.ts:114` effacerContenusCitant(), `wisal-backend/src/modules/emails/emails.reprise.ts:39` retirerAnnules(), `wisal-backend/src/modules/emails/emails.reprise.ts:70` reconcilierEmails(), `wisal-backend/src/modules/emails/emails.service.ts:272` resendDelivery(), `wisal-backend/src/modules/emails/emails.service.ts:308` purgeOldPayloads(), `wisal-backend/src/modules/emails/emails.service.ts:321` purgeExpiredDeliveries(), `wisal-backend/src/modules/emails/emails.service.ts:350` handleResendEvent(), `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:82` sendLogged()
- Lue par : `wisal-backend/src/modules/academy/academy.payments.ts:51` dejaPrevenue(), `wisal-backend/src/modules/academy/academy.payments.ts:61` messagesManquants(), `wisal-backend/src/modules/automations/automations.engine.ts:265` ruleStats(), `wisal-backend/src/modules/automations/automations.ops.ts:236` weekFigures(), `wisal-backend/src/modules/emails/emails.adresse.ts:41` duCompteAvant(), `wisal-backend/src/modules/emails/emails.adresse.ts:52` duCompte(), `wisal-backend/src/modules/emails/emails.adresse.ts:55` aAdresse(), `wisal-backend/src/modules/emails/emails.adresse.ts:56` pourClient(), `wisal-backend/src/modules/emails/emails.adresse.ts:122` compteAvant(), `wisal-backend/src/modules/emails/emails.adresse.ts:139` adresseDeRenvoi(), `wisal-backend/src/modules/emails/emails.reprise.ts:17` PAGE(), `wisal-backend/src/modules/emails/emails.service.ts:146` usageReport() (+8)
- Routes (profondeur ≤ 1) : `POST /api/webhooks/resend`, `POST /api/admin/team-notifications/settings/:category/test`, `GET /api/admin/team-notifications/deliveries`, `GET /api/admin/emails/usage`, `PUT /api/admin/emails/quota`, `GET /api/admin/emails/deliveries`, `GET /api/admin/emails/deliveries/:id/content`, `POST /api/admin/emails/deliveries/:id/resend`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/notifications/page.tsx`, `wisal-admin/src/app/(admin)/emails/page.tsx`
- Tâches : `emails-maintenance`, `emails-reconcile`, `send (e-mails)`
- Migrations : 0014_notif_featured.sql, 0037_emails.sql, 0061_durcissement_envois.sql

## listing_promotions

Source : `wisal-backend/src/db/schema/notif.ts:109` · constante Drizzle `listingPromotions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| listing_id | uuid | non nul | listings.id (onDelete cascade) |
| kind | enum promotion_kind | non nul |  |
| starts_at | timestamp | non nul, défaut |  |
| ends_at | timestamp | non nul |  |
| status | enum promotion_status | non nul, défaut |  |
| note | text |  |  |
| created_by_id | uuid |  | users.id (onDelete set null) |

Index et contraintes : index `listing_promotions_listing_idx`, index `listing_promotions_live_idx`, check `listing_promotions_priority_check`, check `listing_promotions_dates_check`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/promotions/promotions.payments.ts:113` signalerRefusees(), `wisal-backend/src/modules/promotions/promotions.service.ts:81` createPromotion(), `wisal-backend/src/modules/promotions/promotions.service.ts:100` updatePromotion(), `wisal-backend/src/modules/promotions/promotions.service.ts:133` deletePromotion(), `wisal-backend/src/modules/promotions/promotions.service.ts:195` featureFromModeration(), `wisal-backend/src/modules/promotions/promotions.service.ts:247` endStalePromotions()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.service.ts:241` listingImpact(), `wisal-backend/src/modules/automations/automations.rules.ts:399` promotionEnding(), `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/listings/listings.delete.ts:71` listingDeletability(), `wisal-backend/src/modules/promotions/promotions.payments.ts:32` nextStart(), `wisal-backend/src/modules/promotions/promotions.payments.ts:69` myPromotionOrders(), `wisal-backend/src/modules/promotions/promotions.service.ts:21` isPromotionLive(), `wisal-backend/src/modules/promotions/promotions.service.ts:57` pickFeatured(), `wisal-backend/src/modules/promotions/promotions.service.ts:94` getPromotionOr404(), `wisal-backend/src/modules/promotions/promotions.service.ts:140` listPromotions(), `wisal-backend/src/modules/promotions/promotions.service.ts:217` recordExposures()
- Routes (profondeur ≤ 1) : `POST /api/promotions/events`, `POST /api/admin/moderation/listings/:id/feature`, `GET /api/admin/promotions`, `POST /api/admin/promotions`, `PATCH /api/admin/promotions/:id`, `DELETE /api/admin/promotions/:id`, `GET /api/promotions/mine`, `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`
- Site : `wisal-front/src/components/annonces/a-la-une-mesure.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/promotions/feature-listing.tsx` · Admin : `wisal-admin/src/components/rubrics/listings-moderation.tsx`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : `promotions-expire`
- Migrations : 0014_notif_featured.sql, 0015_notif_featured_data.sql, 0040_donnees_exemple.sql

## promotion_exposures

Source : `wisal-backend/src/db/schema/notif.ts:140` · constante Drizzle `promotionExposures`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| promotion_id | uuid | non nul | listing_promotions.id (onDelete cascade) |
| day | date | non nul |  |
| impressions | integer | non nul, défaut |  |
| clicks | integer | non nul, défaut |  |

- Écrite par : `wisal-backend/src/modules/promotions/promotions.service.ts:217` recordExposures()
- Lue par : `wisal-backend/src/modules/promotions/promotions.service.ts:140` listPromotions(), `wisal-backend/src/modules/promotions/promotions.service.ts:185` promotionStats()
- Routes (profondeur ≤ 1) : `POST /api/promotions/events`, `GET /api/admin/promotions`, `GET /api/admin/promotions/:id/stats`
- Site : `wisal-front/src/components/annonces/a-la-une-mesure.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`
- Tâches : —
- Migrations : 0014_notif_featured.sql

## promotion_orders

Source : `wisal-backend/src/db/schema/notif.ts:158` · constante Drizzle `promotionOrders`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| listing_id | uuid | non nul | listings.id (onDelete cascade) |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| offer_key | text | non nul |  |
| label | text | non nul |  |
| days | integer | non nul |  |
| priority | integer | non nul |  |
| price_cents | integer | non nul |  |
| status | text | non nul, défaut |  |

Index et contraintes : index `promotion_orders_user_idx`, index `promotion_orders_listing_idx`, check `promotion_orders_price_pos`, check `promotion_orders_days_pos`

- Écrite par : `wisal-backend/src/modules/listings/listings.delete.ts:140` cancelUnpaidPromotionOrders(), `wisal-backend/src/modules/promotions/promotions.payments.ts:41` buyPromotion(), `wisal-backend/src/modules/promotions/promotions.payments.ts:113` signalerRefusees()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.service.ts:241` listingImpact(), `wisal-backend/src/modules/automations/automations.rules.ts:298` paymentFailed(), `wisal-backend/src/modules/automations/automations.rules.ts:399` promotionEnding(), `wisal-backend/src/modules/listings/listings.delete.ts:71` listingDeletability(), `wisal-backend/src/modules/listings/listings.delete.ts:186` deleteListingOnce(), `wisal-backend/src/modules/promotions/promotions.payments.ts:69` myPromotionOrders(), `wisal-backend/src/modules/promotions/promotions.service.ts:57` pickFeatured()
- Routes (profondeur ≤ 1) : `GET /api/promotions/mine`, `POST /api/promotions/listings/:id/buy`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/promotions/feature-listing.tsx` · Admin : —
- Tâches : —
- Migrations : 0029_backlog_final.sql

## payments

Source : `wisal-backend/src/db/schema/payments.ts:27` · constante Drizzle `payments`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| provider | enum payment_provider | non nul, défaut |  |
| payable_type | enum payable_type | non nul |  |
| payable_id | text | non nul |  |
| user_id | uuid |  | users.id (onDelete set null) |
| amount_cents | integer | non nul |  |
| currency | text | non nul, défaut |  |
| status | enum payment_status | non nul, défaut |  |
| provider_trans_id | text |  |  |
| proc_return_code | text |  |  |
| failure_reason | text |  |  |
| callback_count | integer | non nul, défaut |  |
| paid_at | timestamp |  |  |
| expires_at | timestamp | non nul |  |
| refunded_at | timestamp |  |  |
| refund_note | text |  |  |
| refunded_by_id | uuid |  | users.id (onDelete set null) |

Index et contraintes : uniqueIndex `payments_reference_uq`, index `payments_payable_idx`, index `payments_status_expires_idx`, check `payments_amount_positive`

- Écrite par : `wisal-backend/src/modules/payments/payments.service.ts:58` createPayment(), `wisal-backend/src/modules/payments/payments.service.ts:111` handleCallback(), `wisal-backend/src/modules/payments/payments.service.ts:212` handleReturn(), `wisal-backend/src/modules/payments/payments.service.ts:254` expireAbandonedPayments(), `wisal-backend/src/modules/payments/payments.service.ts:272` markRefunded(), `wisal-backend/src/modules/payments/payments.service.ts:321` cancelPendingPayments()
- Lue par : `wisal-backend/src/modules/academy/academy.payments.ts:23` reprendreSuites(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:296` paymentsCsv(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:334` RESTRICTED_PREFIXES(), `wisal-backend/src/modules/automations/automations.ops.ts:236` weekFigures(), `wisal-backend/src/modules/automations/automations.rules.ts:298` paymentFailed(), `wisal-backend/src/modules/listings/listings.delete.ts:51` BLOCKER_TEXT(), `wisal-backend/src/modules/listings/listings.delete.ts:71` listingDeletability(), `wisal-backend/src/modules/listings/listings.delete.ts:113` courseDeletability(), `wisal-backend/src/modules/payments/payments.service.ts:232` findForViewer(), `wisal-backend/src/modules/payments/payments.service.ts:291` listPayments(), `wisal-backend/src/modules/payments/payments.service.ts:304` hasLivePayment(), `wisal-backend/src/modules/payments/payments.service.ts:339` paidPaymentsFor() (+2)
- Routes (profondeur ≤ 1) : `POST /api/payments/cmi/callback`, `GET /api/admin/payments`, `POST /api/admin/payments/:id/refund`, `GET /api/admin/ops/payments/export.csv`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/paiements/page.tsx`
- Tâches : `payments-expire`
- Migrations : 0026_supply_payments.sql, 0061_durcissement_envois.sql

## payment_events

Source : `wisal-backend/src/db/schema/payments.ts:64` · constante Drizzle `paymentEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | bigserial | PK |  |
| payment_id | uuid |  | payments.id (onDelete cascade) |
| reference | text |  |  |
| source | text | non nul |  |
| outcome | text | non nul |  |
| payload | jsonb |  |  |

Index et contraintes : index `payment_events_payment_idx`

- Écrite par : `wisal-backend/src/modules/payments/payments.service.ts:58` createPayment(), `wisal-backend/src/modules/payments/payments.service.ts:92` logEvent(), `wisal-backend/src/modules/payments/payments.service.ts:321` cancelPendingPayments()
- Lue par : `wisal-backend/src/modules/payments/payments.service.ts:347` paymentEventsFor()
- Routes (profondeur ≤ 1) : `GET /api/admin/payments/:id/events`
- Site : — · Admin : `wisal-admin/src/app/(admin)/paiements/page.tsx`
- Tâches : `payments-expire`
- Migrations : 0026_supply_payments.sql

## credit_pack_orders

Source : `wisal-backend/src/db/schema/payments.ts:80` · constante Drizzle `creditPackOrders`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| pack_key | text | non nul |  |
| label | text | non nul |  |
| credits | integer | non nul |  |
| price_cents | integer | non nul |  |
| status | text | non nul, défaut |  |

Index et contraintes : index `credit_pack_orders_user_idx`

- Écrite par : `wisal-backend/src/modules/payments/credit-packs.ts:46` buyCreditPack()
- Lue par : —
- Routes (profondeur ≤ 1) : `POST /api/payments/credit-packs`
- Site : `wisal-front/src/app/espace/credits/page.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : —
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0061_durcissement_envois.sql

## cabinet_projects

Source : `wisal-backend/src/db/schema/projets.ts:18` · constante Drizzle `cabinetProjects`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| owner_id | uuid | non nul | users.id (onDelete cascade) |
| name | text | non nul |  |
| kind | text | non nul |  |
| status | text | non nul, défaut |  |
| city | text |  |  |
| chairs | integer |  |  |
| surface_m2 | integer |  |  |
| budget_mad | bigint |  |  |
| previous_visit_at | timestamp |  |  |

Index et contraintes : index `cabinet_projects_owner_idx`, index `cabinet_projects_shared_idx`, check `cabinet_projects_kind_ck`, check `cabinet_projects_status_ck`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/projets/projets.attach.ts:29` logProject(), `wisal-backend/src/modules/projets/projets.attach.ts:58` dropShares(), `wisal-backend/src/modules/projets/projets.service.ts:283` createProject(), `wisal-backend/src/modules/projets/projets.service.ts:323` patchProject(), `wisal-backend/src/modules/projets/projets.service.ts:344` deleteProject(), `wisal-backend/src/modules/projets/projets.service.ts:351` setStep(), `wisal-backend/src/modules/projets/projets.service.ts:388` recordVisit(), `wisal-backend/src/modules/projets/projets.service.ts:445` shareProject()
- Lue par : `wisal-backend/src/modules/projets/projets.attach.ts:15` lockProject(), `wisal-backend/src/modules/projets/projets.load.ts:30` readableBy(), `wisal-backend/src/modules/projets/projets.load.ts:37` readable(), `wisal-backend/src/modules/projets/projets.load.ts:63` leadsWhere(), `wisal-backend/src/modules/projets/projets.load.ts:105` leadsOf(), `wisal-backend/src/modules/projets/projets.service.ts:192` projectForStaff(), `wisal-backend/src/modules/projets/projets.service.ts:245` assertRoom(), `wisal-backend/src/modules/projets/projets.service.ts:460` exportCabinetProjects()
- Routes (profondeur ≤ 1) : `POST /api/cabinet-projects`, `PATCH /api/cabinet-projects/:id`, `DELETE /api/cabinet-projects/:id`, `POST /api/cabinet-projects/:id/visits`, `PUT /api/cabinet-projects/:id/steps/:step`, `PUT /api/cabinet-projects/:id/share`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : —
- Tâches : —
- Migrations : 0065_projet_cabinet.sql, 0067_projet_etats.sql

## cabinet_project_steps

Source : `wisal-backend/src/db/schema/projets.ts:51` · constante Drizzle `cabinetProjectSteps`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| project_id | uuid | non nul | cabinet_projects.id (onDelete cascade) |
| step | text | non nul |  |
| block_motive | text |  |  |
| block_reason | text |  |  |
| planned_mad | bigint |  |  |
| due_date | date |  |  |
| note | text |  |  |

Index et contraintes : check `cabinet_project_steps_step_ck`, check `cabinet_project_steps_mark_ck`

- Écrite par : `wisal-backend/src/modules/projets/projets.service.ts:283` createProject(), `wisal-backend/src/modules/projets/projets.service.ts:305` changeKind(), `wisal-backend/src/modules/projets/projets.service.ts:351` setStep()
- Lue par : `wisal-backend/src/modules/projets/projets.load.ts:162` itemsOf(), `wisal-backend/src/modules/projets/projets.load.ts:201` loadProjects(), `wisal-backend/src/modules/projets/projets.service.ts:460` exportCabinetProjects()
- Routes (profondeur ≤ 1) : `POST /api/cabinet-projects`, `PUT /api/cabinet-projects/:id/steps/:step`
- Site : — · Admin : —
- Tâches : —
- Migrations : 0065_projet_cabinet.sql, 0067_projet_etats.sql

## cabinet_project_items

Source : `wisal-backend/src/db/schema/projets.ts:77` · constante Drizzle `cabinetProjectItems`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| project_id | uuid | non nul | cabinet_projects.id (onDelete cascade) |
| step | text | non nul |  |
| kind | text | non nul |  |
| ref_id | uuid |  |  |

Index et contraintes : uniqueIndex `cabinet_project_items_ref_uq`, index `cabinet_project_items_project_idx`, check `cabinet_project_items_kind_ck`, check `cabinet_project_items_ref_ck`

- Écrite par : `wisal-backend/src/modules/projets/projets.attach.ts:45` keepItem(), `wisal-backend/src/modules/projets/projets.service.ts:408` removeItem()
- Lue par : `wisal-backend/src/modules/projets/projets.load.ts:117` cardsFor(), `wisal-backend/src/modules/projets/projets.load.ts:162` itemsOf(), `wisal-backend/src/modules/projets/projets.service.ts:210` candidates(), `wisal-backend/src/modules/projets/projets.service.ts:305` changeKind(), `wisal-backend/src/modules/projets/projets.service.ts:460` exportCabinetProjects()
- Routes (profondeur ≤ 1) : `GET /api/cabinet-projects/:id/candidates`, `DELETE /api/cabinet-projects/:id/items/:itemId`
- Site : `wisal-front/src/components/cabinet/rattacher-demarche.tsx` · Admin : —
- Tâches : —
- Migrations : 0065_projet_cabinet.sql

## cabinet_project_events

Source : `wisal-backend/src/db/schema/projets.ts:100` · constante Drizzle `cabinetProjectEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| project_id | uuid | non nul | cabinet_projects.id (onDelete cascade) |
| type | text | non nul |  |
| step | text |  |  |
| actor_id | uuid |  |  |
| meta | jsonb | non nul, défaut |  |

Index et contraintes : index `cabinet_project_events_project_idx`

- Écrite par : `wisal-backend/src/modules/projets/projets.attach.ts:29` logProject(), `wisal-backend/src/modules/projets/projets.attach.ts:58` dropShares()
- Lue par : `wisal-backend/src/modules/projets/projets.service.ts:80` ownerDetail(), `wisal-backend/src/modules/projets/projets.service.ts:460` exportCabinetProjects()
- Routes (profondeur ≤ 1) : —
- Site : — · Admin : —
- Tâches : —
- Migrations : 0065_projet_cabinet.sql

## supply_products

Source : `wisal-backend/src/db/schema/supply.ts:34` · constante Drizzle `supplyProducts`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| slug | text | non nul |  |
| name | text | non nul |  |
| brand | text |  |  |
| description | text | non nul, défaut |  |
| status | enum supply_product_status | non nul, défaut |  |
| featured | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `supply_products_slug_uq`, index `supply_products_cat_status_idx`, index `supply_products_search_text_trgm`, check `supply_products_vat_rate`

- Écrite par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:127` trashSupplyProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:138` restoreSupplyProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:148` purgeSupplyProduct(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/supply/supply.admin.ts:64` createProduct(), `wisal-backend/src/modules/supply/supply.admin.ts:88` updateProduct(), `wisal-backend/src/modules/supply/supply.admin.ts:225` deleteProduct()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:121` supplyOr404(), `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/seo/seo.service.ts:206` rubricCounts(), `wisal-backend/src/modules/supply/supply.admin.ts:48` deleteCategory(), `wisal-backend/src/modules/supply/supply.admin.ts:144` adminListProducts(), `wisal-backend/src/modules/supply/supply.admin.ts:165` adminGetProduct(), `wisal-backend/src/modules/supply/supply.admin.ts:189` addImages(), `wisal-backend/src/modules/supply/supply.admin.ts:301` upsertFlashSale(), `wisal-backend/src/modules/supply/supply.admin.ts:352` adminListReviews(), `wisal-backend/src/modules/supply/supply.service.ts:110` shopMeta(), `wisal-backend/src/modules/supply/supply.service.ts:172` fournitureVisible(), `wisal-backend/src/modules/supply/supply.service.ts:174` searchCatalog() (+7)
- Routes (profondeur ≤ 1) : `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `GET /api/supply/meta`, `GET /api/supply/products`, `GET /api/supply/products/:slug`, `POST /api/supply/products/:slug/reviews`, `POST /api/supply/cart/items`, `GET /api/supply/wishlist`, `POST /api/supply/wishlist/:productId`, `DELETE /api/supply/wishlist/:productId`, `DELETE /api/admin/supply/categories/:id`, `GET /api/admin/supply/products`, `POST /api/admin/supply/products`, `GET /api/admin/supply/products/:id`, `PATCH /api/admin/supply/products/:id` (+7)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/supply/data.ts`, `wisal-front/src/components/supply/buy-box.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/supply/reviews.tsx`, `wisal-front/src/components/supply/cart-context.tsx`, `wisal-front/src/lib/stats/auto.ts`, `wisal-front/src/app/espace/commandes/page.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/supply/categories/page.tsx`, `wisal-admin/src/app/(admin)/supply/produits/page.tsx`, `wisal-admin/src/components/supply/api.ts`, `wisal-admin/src/app/(admin)/supply/promotions/page.tsx`, `wisal-admin/src/app/(admin)/supply/avis/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0029_backlog_final.sql, 0040_donnees_exemple.sql, 0042_rien_en_dur_2.sql, 0054_recherche_postgres.sql

## supply_product_images

Source : `wisal-backend/src/db/schema/supply.ts:62` · constante Drizzle `supplyProductImages`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| product_id | uuid | non nul | supply_products.id (onDelete cascade) |
| storage_key | text | non nul |  |
| width | integer | non nul |  |
| height | integer | non nul |  |
| position | integer | non nul, défaut |  |

Index et contraintes : index `supply_product_images_product_idx`

- Écrite par : `wisal-backend/src/modules/supply/supply.admin.ts:189` addImages(), `wisal-backend/src/modules/supply/supply.admin.ts:208` deleteImage(), `wisal-backend/src/modules/supply/supply.admin.ts:216` reorderImages()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:148` purgeSupplyProduct(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:40` TABLES_SIMPLES(), `wisal-backend/src/modules/supply/supply.admin.ts:165` adminGetProduct(), `wisal-backend/src/modules/supply/supply.admin.ts:225` deleteProduct(), `wisal-backend/src/modules/supply/supply.service.ts:70` imagesFor(), `wisal-backend/src/modules/uploads/origine.ts:21` TABLES()
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `GET /api/admin/supply/products/:id`, `POST /api/admin/supply/products/:id/images`, `PUT /api/admin/supply/products/:id/images/order`, `DELETE /api/admin/supply/products/:id/images/:imageId`
- Site : — · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/supply/produits/page.tsx`, `wisal-admin/src/components/supply/api.ts`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0068_origine_images.sql

## supply_variants

Source : `wisal-backend/src/db/schema/supply.ts:81` · constante Drizzle `supplyVariants`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| product_id | uuid | non nul | supply_products.id (onDelete cascade) |
| sku | text | non nul |  |
| label | text | non nul |  |
| price_cents | integer | non nul |  |
| compare_at_cents | integer |  |  |
| stock | integer | non nul, défaut |  |
| active | boolean | non nul, défaut |  |
| position | integer | non nul, défaut |  |

Index et contraintes : uniqueIndex `supply_variants_sku_uq`, index `supply_variants_product_idx`, index `supply_variants_sku_trgm`, check `supply_variants_stock_nonneg`, check `supply_variants_price_pos`

- Écrite par : `wisal-backend/src/modules/supply/supply.admin.ts:64` createProduct(), `wisal-backend/src/modules/supply/supply.admin.ts:104` addVariant(), `wisal-backend/src/modules/supply/supply.admin.ts:123` updateVariant(), `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder(), `wisal-backend/src/modules/supply/supply.service.ts:654` releaseStock()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:264` cartAbandoned(), `wisal-backend/src/modules/supply/supply.admin.ts:144` adminListProducts(), `wisal-backend/src/modules/supply/supply.admin.ts:165` adminGetProduct(), `wisal-backend/src/modules/supply/supply.service.ts:131` cardCtx(), `wisal-backend/src/modules/supply/supply.service.ts:174` searchCatalog(), `wisal-backend/src/modules/supply/supply.service.ts:228` getProduct(), `wisal-backend/src/modules/supply/supply.service.ts:299` linesFor(), `wisal-backend/src/modules/supply/supply.service.ts:376` setCartItem(), `wisal-backend/src/modules/supply/supply.service.ts:395` mergeCart()
- Routes (profondeur ≤ 1) : `GET /api/supply/products`, `GET /api/supply/products/:slug`, `POST /api/supply/cart/items`, `POST /api/supply/cart/merge`, `POST /api/supply/checkout`, `GET /api/admin/supply/products`, `POST /api/admin/supply/products`, `GET /api/admin/supply/products/:id`, `POST /api/admin/supply/products/:id/variants`, `PATCH /api/admin/supply/variants/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/supply/data.ts`, `wisal-front/src/components/supply/buy-box.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/supply/cart-context.tsx`, `wisal-front/src/lib/stats/auto.ts`, `wisal-front/src/components/supply/checkout.tsx` · Admin : `wisal-admin/src/app/(admin)/supply/produits/page.tsx`, `wisal-admin/src/components/supply/api.ts`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0054_recherche_postgres.sql

## supply_price_tiers

Source : `wisal-backend/src/db/schema/supply.ts:109` · constante Drizzle `supplyPriceTiers`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| variant_id | uuid | non nul | supply_variants.id (onDelete cascade) |
| min_qty | integer | non nul |  |
| unit_price_cents | integer | non nul |  |

Index et contraintes : check `supply_tiers_min_qty`, check `supply_tiers_price_pos`

- Écrite par : `wisal-backend/src/modules/supply/supply.admin.ts:56` writeTiers()
- Lue par : `wisal-backend/src/modules/supply/supply.admin.ts:165` adminGetProduct(), `wisal-backend/src/modules/supply/supply.service.ts:96` tiersFor()
- Routes (profondeur ≤ 1) : `GET /api/admin/supply/products/:id`
- Site : — · Admin : `wisal-admin/src/app/(admin)/supply/produits/page.tsx`, `wisal-admin/src/components/supply/api.ts`
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_promo_codes

Source : `wisal-backend/src/db/schema/supply.ts:123` · constante Drizzle `supplyPromoCodes`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| code | text | non nul |  |
| min_subtotal_cents | integer | non nul, défaut |  |
| max_uses | integer |  |  |
| used_count | integer | non nul, défaut |  |
| once_per_customer | boolean | non nul, défaut |  |
| starts_at | timestamp |  |  |
| expires_at | timestamp |  |  |
| active | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `supply_promo_codes_code_uq`, check `supply_promo_used_le_max`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/supply/supply.admin.ts:248` upsertPromo(), `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder(), `wisal-backend/src/modules/supply/supply.service.ts:654` releaseStock()
- Lue par : `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/supply/supply.admin.ts:244` listPromos(), `wisal-backend/src/modules/supply/supply.service.ts:415` cityFee(), `wisal-backend/src/modules/supply/supply.service.ts:427` checkPromo()
- Routes (profondeur ≤ 1) : `GET /api/admin/demo-data`, `POST /api/admin/demo-data/purge`, `POST /api/supply/checkout`, `GET /api/admin/supply/promos`, `POST /api/admin/supply/promos`, `PUT /api/admin/supply/promos/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/supply/promotions/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0040_donnees_exemple.sql, 0060_accords_invitations.sql, 0061_durcissement_envois.sql

## supply_flash_sales

Source : `wisal-backend/src/db/schema/supply.ts:148` · constante Drizzle `supplyFlashSales`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| name | text | non nul |  |
| discount_percent | integer | non nul |  |
| starts_at | timestamp | non nul |  |
| ends_at | timestamp | non nul |  |
| active | boolean | non nul, défaut |  |

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/supply/supply.admin.ts:301` upsertFlashSale()
- Lue par : `wisal-backend/src/modules/supply/supply.admin.ts:285` listFlashSales(), `wisal-backend/src/modules/supply/supply.service.ts:83` activeFlash(), `wisal-backend/src/modules/supply/supply.service.ts:174` searchCatalog()
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `GET /api/supply/products`, `GET /api/admin/supply/flash-sales`, `POST /api/admin/supply/flash-sales`, `PUT /api/admin/supply/flash-sales/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/supply/data.ts` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/supply/promotions/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0040_donnees_exemple.sql, 0060_accords_invitations.sql, 0061_durcissement_envois.sql

## supply_flash_sale_products

Source : `wisal-backend/src/db/schema/supply.ts:162` · constante Drizzle `supplyFlashSaleProducts`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| flash_sale_id | uuid | non nul | supply_flash_sales.id (onDelete cascade) |
| product_id | uuid | non nul | supply_products.id (onDelete cascade) |

- Écrite par : `wisal-backend/src/modules/supply/supply.admin.ts:301` upsertFlashSale()
- Lue par : `wisal-backend/src/modules/supply/supply.admin.ts:285` listFlashSales(), `wisal-backend/src/modules/supply/supply.service.ts:83` activeFlash(), `wisal-backend/src/modules/supply/supply.service.ts:174` searchCatalog()
- Routes (profondeur ≤ 1) : `GET /api/supply/products`, `GET /api/admin/supply/flash-sales`, `POST /api/admin/supply/flash-sales`, `PUT /api/admin/supply/flash-sales/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/supply/data.ts` · Admin : `wisal-admin/src/app/(admin)/supply/promotions/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_shipping_cities

Source : `wisal-backend/src/db/schema/supply.ts:176` · constante Drizzle `supplyShippingCities`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| city | text | non nul |  |
| fee_cents | integer | non nul |  |
| active | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `supply_shipping_cities_city_uq`

- Écrite par : `wisal-backend/src/modules/supply/supply.admin.ts:327` upsertShippingCity(), `wisal-backend/src/modules/supply/supply.admin.ts:340` deleteShippingCity()
- Lue par : `wisal-backend/src/modules/supply/supply.admin.ts:323` listShippingCities(), `wisal-backend/src/modules/supply/supply.service.ts:110` shopMeta(), `wisal-backend/src/modules/supply/supply.service.ts:415` cityFee()
- Routes (profondeur ≤ 1) : `GET /api/supply/meta`, `GET /api/admin/supply/shipping-cities`, `POST /api/admin/supply/shipping-cities`, `PUT /api/admin/supply/shipping-cities/:id`, `DELETE /api/admin/supply/shipping-cities/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/supply/data.ts` · Admin : `wisal-admin/src/app/(admin)/supply/reglages/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_carts

Source : `wisal-backend/src/db/schema/supply.ts:188` · constante Drizzle `supplyCarts`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid |  | users.id (onDelete cascade) |
| token_hash | text |  |  |

Index et contraintes : uniqueIndex `supply_carts_user_uq`, uniqueIndex `supply_carts_token_uq`

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:283` ensureCart(), `wisal-backend/src/modules/supply/supply.service.ts:376` setCartItem(), `wisal-backend/src/modules/supply/supply.service.ts:395` mergeCart()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:264` cartAbandoned(), `wisal-backend/src/modules/supply/supply.service.ts:277` findCart(), `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder()
- Routes (profondeur ≤ 1) : `POST /api/supply/cart/items`, `POST /api/supply/cart/merge`, `POST /api/supply/checkout`
- Site : `wisal-front/src/components/supply/cart-context.tsx`, `wisal-front/src/lib/stats/auto.ts`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx` · Admin : —
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_cart_items

Source : `wisal-backend/src/db/schema/supply.ts:200` · constante Drizzle `supplyCartItems`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| cart_id | uuid | non nul | supply_carts.id (onDelete cascade) |
| variant_id | uuid | non nul | supply_variants.id (onDelete cascade) |
| qty | integer | non nul |  |

Index et contraintes : check `supply_cart_qty`

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:376` setCartItem(), `wisal-backend/src/modules/supply/supply.service.ts:395` mergeCart(), `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:264` cartAbandoned(), `wisal-backend/src/modules/supply/supply.service.ts:342` cartView()
- Routes (profondeur ≤ 1) : `POST /api/supply/cart/items`, `POST /api/supply/cart/merge`, `POST /api/supply/checkout`
- Site : `wisal-front/src/components/supply/cart-context.tsx`, `wisal-front/src/lib/stats/auto.ts`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx` · Admin : —
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_orders

Source : `wisal-backend/src/db/schema/supply.ts:219` · constante Drizzle `supplyOrders`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| code | text | non nul |  |
| user_id | uuid |  | users.id (onDelete set null) |
| first_name | text | non nul |  |
| last_name | text | non nul |  |
| email | text | non nul |  |
| phone | text | non nul |  |
| address | text | non nul |  |
| city | text | non nul |  |
| postal_code | text |  |  |
| note | text |  |  |
| subtotal_cents | integer | non nul |  |
| discount_cents | integer | non nul, défaut |  |
| shipping_cents | integer | non nul, défaut |  |
| total_cents | integer | non nul |  |
| promo_code_id | uuid |  | supply_promo_codes.id (onDelete set null) |
| promo_code | text |  |  |
| payment_method | enum supply_payment_method | non nul |  |
| payment_state | enum supply_payment_state | non nul, défaut |  |
| status | enum supply_order_status | non nul, défaut |  |
| seller_name | text | non nul |  |
| cancel_reason | text |  |  |
| tracking_number | text |  |  |

Index et contraintes : uniqueIndex `supply_orders_code_uq`, index `supply_orders_user_idx`, index `supply_orders_status_idx`, check `supply_orders_total`

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder(), `wisal-backend/src/modules/supply/supply.service.ts:654` releaseStock(), `wisal-backend/src/modules/supply/supply.service.ts:687` cancelByCustomer(), `wisal-backend/src/modules/supply/supply.service.ts:709` payAgain(), `wisal-backend/src/modules/supply/supply.service.ts:734` abandonOrder(), `wisal-backend/src/modules/supply/supply.service.ts:778` reprendreSuites(), `wisal-backend/src/modules/supply/supply.service.ts:885` adminSetStatus()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:343` exportOrders(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:107` ordersCsv(), `wisal-backend/src/modules/automations/automations.ops.ts:236` weekFigures(), `wisal-backend/src/modules/automations/automations.rules.ts:189` quoteFollowupSupply(), `wisal-backend/src/modules/automations/automations.rules.ts:264` cartAbandoned(), `wisal-backend/src/modules/automations/automations.rules.ts:298` paymentFailed(), `wisal-backend/src/modules/automations/automations.rules.ts:562` actedSince(), `wisal-backend/src/modules/automations/automations.rules.ts:598` reviewRequest(), `wisal-backend/src/modules/projets/projets.load.ts:117` cardsFor(), `wisal-backend/src/modules/projets/projets.service.ts:210` candidates() (+9)
- Routes (profondeur ≤ 1) : `GET /api/cabinet-projects/:id/candidates`, `GET /api/account/usages`, `GET /api/account/export`, `POST /api/supply/checkout`, `GET /api/supply/orders`, `GET /api/supply/orders/:code`, `POST /api/supply/orders/:code/cancel`, `POST /api/supply/orders/:code/pay`, `GET /api/supply/orders/:code/recu.pdf`, `GET /api/admin/supply/orders`, `GET /api/admin/supply/orders/:code`, `POST /api/admin/supply/orders/:code/status`, `POST /api/admin/supply/orders/:code/restock`, `GET /api/admin/ops/supply-orders/export.csv`, `POST /api/admin/ops/supply-orders/bulk`
- Site : `wisal-front/src/components/cabinet/rattacher-demarche.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/usages.ts`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/supply/checkout.tsx`, `wisal-front/src/app/espace/commandes/page.tsx`, `wisal-front/src/components/supply/order-view.tsx` · Admin : `wisal-admin/src/app/(admin)/supply/commandes/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_order_items

Source : `wisal-backend/src/db/schema/supply.ts:258` · constante Drizzle `supplyOrderItems`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| order_id | uuid | non nul | supply_orders.id (onDelete cascade) |
| product_id | uuid |  | supply_products.id (onDelete set null) |
| variant_id | uuid |  | supply_variants.id (onDelete set null) |
| product_name | text | non nul |  |
| variant_label | text | non nul |  |
| sku | text | non nul |  |
| unit_price_cents | integer | non nul |  |
| qty | integer | non nul |  |
| line_total_cents | integer | non nul |  |

Index et contraintes : index `supply_order_items_order_idx`

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:127` trashSupplyProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:148` purgeSupplyProduct(), `wisal-backend/src/modules/supply/supply.admin.ts:225` deleteProduct(), `wisal-backend/src/modules/supply/supply.service.ts:597` orderItems(), `wisal-backend/src/modules/supply/supply.service.ts:635` myOrders(), `wisal-backend/src/modules/supply/supply.service.ts:938` hasDeliveredProduct()
- Routes (profondeur ≤ 1) : `POST /api/supply/checkout`, `GET /api/supply/orders`, `DELETE /api/admin/supply/products/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx`, `wisal-front/src/app/espace/commandes/page.tsx` · Admin : `wisal-admin/src/app/(admin)/supply/produits/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0029_backlog_final.sql

## supply_order_events

Source : `wisal-backend/src/db/schema/supply.ts:279` · constante Drizzle `supplyOrderEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | bigserial | PK |  |
| order_id | uuid | non nul | supply_orders.id (onDelete cascade) |
| status | text | non nul |  |
| note | text |  |  |
| actor_id | uuid |  | users.id (onDelete set null) |
| message_vars | jsonb |  |  |

Index et contraintes : index `supply_order_events_order_idx`

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder(), `wisal-backend/src/modules/supply/supply.service.ts:687` cancelByCustomer(), `wisal-backend/src/modules/supply/supply.service.ts:734` abandonOrder(), `wisal-backend/src/modules/supply/supply.service.ts:778` reprendreSuites(), `wisal-backend/src/modules/supply/supply.service.ts:885` adminSetStatus(), `wisal-backend/src/modules/supply/supply.service.ts:924` restockOrder()
- Lue par : `wisal-backend/src/modules/supply/supply.service.ts:601` orderView()
- Routes (profondeur ≤ 1) : `POST /api/supply/checkout`, `GET /api/supply/orders/:code`, `POST /api/supply/orders/:code/cancel`, `GET /api/supply/orders/:code/recu.pdf`, `POST /api/admin/supply/orders/:code/status`, `POST /api/admin/supply/orders/:code/restock`, `POST /api/admin/ops/supply-orders/bulk`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx`, `wisal-front/src/components/supply/order-view.tsx` · Admin : `wisal-admin/src/app/(admin)/supply/commandes/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0046_rien_en_dur_4.sql, 0047_rien_en_dur_4_historiques.sql

## supply_promo_usages

Source : `wisal-backend/src/db/schema/supply.ts:298` · constante Drizzle `supplyPromoUsages`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| promo_code_id | uuid | non nul | supply_promo_codes.id (onDelete cascade) |
| customer_key | text | non nul |  |

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:474` placeOrder(), `wisal-backend/src/modules/supply/supply.service.ts:654` releaseStock()
- Lue par : `wisal-backend/src/modules/supply/supply.service.ts:427` checkPromo()
- Routes (profondeur ≤ 1) : `POST /api/supply/checkout`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx` · Admin : —
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_reviews

Source : `wisal-backend/src/db/schema/supply.ts:314` · constante Drizzle `supplyReviews`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| product_id | uuid | non nul | supply_products.id (onDelete cascade) |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| rating | integer | non nul |  |
| comment | text |  |  |
| hidden | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `supply_reviews_user_product_uq`, check `supply_reviews_rating`

- Écrite par : `wisal-backend/src/modules/supply/supply.admin.ts:345` hideReview(), `wisal-backend/src/modules/supply/supply.service.ts:948` addReview()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:598` reviewRequest(), `wisal-backend/src/modules/supply/supply.admin.ts:352` adminListReviews(), `wisal-backend/src/modules/supply/supply.service.ts:131` cardCtx(), `wisal-backend/src/modules/supply/supply.service.ts:174` searchCatalog(), `wisal-backend/src/modules/supply/supply.service.ts:228` getProduct()
- Routes (profondeur ≤ 1) : `GET /api/supply/products`, `GET /api/supply/products/:slug`, `POST /api/supply/products/:slug/reviews`, `GET /api/admin/supply/reviews`, `PATCH /api/admin/supply/reviews/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/supply/data.ts`, `wisal-front/src/components/supply/buy-box.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/supply/reviews.tsx` · Admin : `wisal-admin/src/app/(admin)/supply/avis/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_wishlist

Source : `wisal-backend/src/db/schema/supply.ts:332` · constante Drizzle `supplyWishlist`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | non nul | users.id (onDelete cascade) |
| product_id | uuid | non nul | supply_products.id (onDelete cascade) |

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:971` toggleWish()
- Lue par : `wisal-backend/src/modules/supply/supply.service.ts:228` getProduct(), `wisal-backend/src/modules/supply/supply.service.ts:957` wishlist()
- Routes (profondeur ≤ 1) : `GET /api/supply/products/:slug`, `GET /api/supply/wishlist`, `POST /api/supply/wishlist/:productId`, `DELETE /api/supply/wishlist/:productId`
- Site : `wisal-front/src/components/supply/buy-box.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/lib/supply/data.ts`, `wisal-front/src/app/espace/commandes/page.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : —
- Tâches : —
- Migrations : 0026_supply_payments.sql

## supply_quotes

Source : `wisal-backend/src/db/schema/supply.ts:350` · constante Drizzle `supplyQuotes`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| number | text | non nul |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| lines | jsonb | non nul |  |
| subtotal_cents | integer | non nul |  |
| valid_until | timestamp | non nul |  |

Index et contraintes : uniqueIndex `supply_quotes_number_uq`, index `supply_quotes_user_idx`, index `supply_quotes_created_idx`

- Écrite par : `wisal-backend/src/modules/supply/supply.service.ts:981` createQuote()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:189` quoteFollowupSupply(), `wisal-backend/src/modules/supply/supply.service.ts:996` getQuote(), `wisal-backend/src/modules/supply/supply.service.ts:1003` adminListQuotes(), `wisal-backend/src/modules/supply/supply.service.ts:1043` adminGetQuote(), `wisal-backend/src/modules/supply/supply.service.ts:1050` myQuotes()
- Routes (profondeur ≤ 1) : `GET /api/supply/quotes`, `POST /api/supply/quotes`, `GET /api/supply/quotes/:id/pdf`, `GET /api/admin/supply/quotes`, `GET /api/admin/supply/quotes/:id`, `GET /api/admin/supply/quotes/:id/pdf`
- Site : `wisal-front/src/app/espace/commandes/page.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/supply/checkout.tsx`, `wisal-front/src/components/supply/quote.ts` · Admin : `wisal-admin/src/app/(admin)/supply/devis/page.tsx`
- Tâches : —
- Migrations : 0026_supply_payments.sql, 0029_backlog_final.sql

## tags

Source : `wisal-backend/src/db/schema/tags.ts:28` · constante Drizzle `tags`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| slug | text | non nul |  |
| facet | enum tag_facet | non nul |  |
| label_fr | text | non nul |  |
| label_ar | text |  |  |
| description | text |  |  |
| status | enum tag_status | non nul, défaut |  |
| sort_order | integer | non nul, défaut |  |
| created_by_id | uuid |  | users.id (onDelete set null) |

Index et contraintes : uniqueIndex `tags_slug_uq`, uniqueIndex `tags_facet_norm_uq`, index `tags_facet_status_idx`, index `tags_synonyms_idx`, index `tags_source_keys_idx`, check `tags_label_not_empty`, check `tags_not_merged_into_self`

- Écrite par : `wisal-backend/src/modules/tags/tags.service.ts:370` insertTag(), `wisal-backend/src/modules/tags/tags.service.ts:419` updateTag(), `wisal-backend/src/modules/tags/tags.service.ts:446` setStatus(), `wisal-backend/src/modules/tags/tags.service.ts:457` deleteTag(), `wisal-backend/src/modules/tags/tags.service.ts:466` reorder(), `wisal-backend/src/modules/tags/tags.service.ts:498` merge()
- Lue par : `wisal-backend/src/modules/tags/tags.service.ts:54` tagsOf(), `wisal-backend/src/modules/tags/tags.service.ts:73` tagsOfOne(), `wisal-backend/src/modules/tags/tags.service.ts:78` resolveSlugs(), `wisal-backend/src/modules/tags/tags.service.ts:97` tagFilterConditions(), `wisal-backend/src/modules/tags/tags.service.ts:115` resolveUserTags(), `wisal-backend/src/modules/tags/tags.service.ts:133` resolveStaffTags(), `wisal-backend/src/modules/tags/tags.service.ts:167` setContentTags(), `wisal-backend/src/modules/tags/tags.service.ts:193` colKey(), `wisal-backend/src/modules/tags/tags.service.ts:196` currentDerivedKeys(), `wisal-backend/src/modules/tags/tags.service.ts:207` autocomplete(), `wisal-backend/src/modules/tags/tags.service.ts:228` previews(), `wisal-backend/src/modules/tags/tags.service.ts:262` isPublished() (+10)
- Routes (profondeur ≤ 1) : `GET /api/career/jobs/for-me`, `GET /api/career/jobs/:slug`, `GET /api/career/profile`, `PUT /api/career/profile`, `POST /api/career/my-jobs`, `GET /api/career/my-jobs/:id`, `PATCH /api/career/my-jobs/:id`, `GET /api/academy/courses`, `GET /api/academy/courses/:slug`, `POST /api/academy/manage/courses`, `GET /api/academy/manage/courses/:id`, `PATCH /api/academy/manage/courses/:id`, `GET /api/supply/products/:slug`, `POST /api/admin/supply/products`, `GET /api/admin/supply/products/:id` (+11)
- Site : `wisal-front/src/lib/career/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/career/apply-panel.tsx`, `wisal-front/src/components/career/espace/hub.tsx`, `wisal-front/src/components/career/espace/profile-editor.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/career/espace/job-form.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx` · Admin : `wisal-admin/src/app/(admin)/supply/produits/page.tsx`, `wisal-admin/src/components/supply/api.ts`, `wisal-admin/src/components/tags/api.ts`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/cms/tags/page.tsx`
- Tâches : —
- Migrations : 0032_tags.sql, 0033_tags_reprise.sql

## tag_links

Source : `wisal-backend/src/db/schema/tags.ts:66` · constante Drizzle `tagLinks`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| tag_id | uuid | non nul | tags.id (onDelete cascade) |
| target | enum tag_target | non nul |  |
| listing_id | uuid |  | listings.id (onDelete cascade) |
| candidate_id | uuid |  | candidate_profiles.userId (onDelete cascade) |
| course_id | uuid |  | academy_courses.id (onDelete cascade) |
| page_id | uuid |  | cms_pages.id (onDelete cascade) |
| product_id | uuid |  | supply_products.id (onDelete cascade) |
| inspiration_id | uuid |  | inspirations.id (onDelete cascade) |
| origin | enum tag_link_origin | non nul, défaut |  |

Index et contraintes : check `tag_links_one_target`, check `tag_links_target_matches`, uniqueIndex `tag_links_listing_uq`, uniqueIndex `tag_links_candidate_uq`, uniqueIndex `tag_links_course_uq`, uniqueIndex `tag_links_page_uq`, uniqueIndex `tag_links_product_uq`, uniqueIndex `tag_links_inspiration_uq`, index `tag_links_tag_target_idx`

- Écrite par : `wisal-backend/src/modules/tags/tags.service.ts:167` setContentTags(), `wisal-backend/src/modules/tags/tags.service.ts:419` updateTag(), `wisal-backend/src/modules/tags/tags.service.ts:498` merge()
- Lue par : `wisal-backend/src/modules/automations/automations.reactivation.ts:30` newsFor(), `wisal-backend/src/modules/automations/automations.rules.ts:436` candidateDigest(), `wisal-backend/src/modules/career/career.matching.ts:53` matchingCandidates(), `wisal-backend/src/modules/career/career.matching.ts:89` jobsForCandidate(), `wisal-backend/src/modules/tags/tags.service.ts:23` LINK_COLUMN(), `wisal-backend/src/modules/tags/tags.service.ts:54` tagsOf(), `wisal-backend/src/modules/tags/tags.service.ts:196` currentDerivedKeys(), `wisal-backend/src/modules/tags/tags.service.ts:281` suggestFor(), `wisal-backend/src/modules/tags/tags.service.ts:457` deleteTag()
- Routes (profondeur ≤ 1) : `GET /api/career/jobs/for-me`, `PUT /api/career/profile`, `POST /api/career/my-jobs`, `PATCH /api/career/my-jobs/:id`, `GET /api/career/my-jobs/:id/matches`, `GET /api/career/recommended-jobs`, `GET /api/academy/courses`, `POST /api/academy/manage/courses`, `PATCH /api/academy/manage/courses/:id`, `POST /api/admin/supply/products`, `PATCH /api/admin/supply/products/:id`, `PATCH /api/admin/tags/:id`, `POST /api/admin/tags/:id/merge`, `DELETE /api/admin/tags/:id`
- Site : `wisal-front/src/lib/career/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/career/espace/profile-editor.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/career/espace/job-form.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx`, `wisal-front/src/components/career/espace/matching.tsx`, `wisal-front/src/lib/academy/data.ts` · Admin : `wisal-admin/src/app/(admin)/supply/produits/page.tsx`, `wisal-admin/src/app/(admin)/cms/tags/page.tsx`
- Tâches : —
- Migrations : 0032_tags.sql, 0033_tags_reprise.sql

## crm_labels

Source : `wisal-backend/src/db/schema/tags.ts:103` · constante Drizzle `crmLabels`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| name | text | non nul |  |
| color | enum crm_label_color | non nul, défaut |  |
| archived | boolean | non nul, défaut |  |
| sort_order | integer | non nul, défaut |  |

Index et contraintes : uniqueIndex `crm_labels_name_uq`

- Écrite par : `wisal-backend/src/modules/tags/crm-labels.service.ts:20` createLabel(), `wisal-backend/src/modules/tags/crm-labels.service.ts:28` updateLabel(), `wisal-backend/src/modules/tags/crm-labels.service.ts:39` deleteLabel()
- Lue par : `wisal-backend/src/modules/tags/crm-labels.service.ts:12` listLabels(), `wisal-backend/src/modules/tags/crm-labels.service.ts:45` labelsOf(), `wisal-backend/src/modules/tags/crm-labels.service.ts:60` assignLabels()
- Routes (profondeur ≤ 1) : `GET /api/admin/crm/leads`, `GET /api/admin/crm/leads/:id`, `GET /api/admin/crm-labels`, `POST /api/admin/crm-labels`, `PATCH /api/admin/crm-labels/:id`, `DELETE /api/admin/crm-labels/:id`, `GET /api/admin/crm-labels/:target/:id`, `PUT /api/admin/crm-labels/:target/:id`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/crm/liste/page.tsx`, `wisal-admin/src/app/(admin)/crm/page.tsx`, `wisal-admin/src/app/(admin)/finance/page.tsx`, `wisal-admin/src/components/accounts/account-status.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/app/(admin)/cms/tags/page.tsx`
- Tâches : —
- Migrations : 0032_tags.sql

## crm_label_links

Source : `wisal-backend/src/db/schema/tags.ts:117` · constante Drizzle `crmLabelLinks`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| label_id | uuid | non nul | crm_labels.id (onDelete cascade) |
| lead_id | uuid |  | leads.id (onDelete cascade) |
| organization_id | uuid |  | organizations.id (onDelete cascade) |
| created_by_id | uuid |  | users.id (onDelete set null) |

Index et contraintes : check `crm_label_links_one_target`, uniqueIndex `crm_label_links_lead_uq`, uniqueIndex `crm_label_links_org_uq`, index `crm_label_links_label_idx`

- Écrite par : `wisal-backend/src/modules/tags/crm-labels.service.ts:60` assignLabels()
- Lue par : `wisal-backend/src/modules/tags/crm-labels.service.ts:10` COL(), `wisal-backend/src/modules/tags/crm-labels.service.ts:45` labelsOf()
- Routes (profondeur ≤ 1) : `GET /api/admin/crm/leads`, `GET /api/admin/crm/leads/:id`, `GET /api/admin/crm-labels/:target/:id`, `PUT /api/admin/crm-labels/:target/:id`
- Site : — · Admin : `wisal-admin/src/app/(admin)/crm/liste/page.tsx`, `wisal-admin/src/app/(admin)/crm/page.tsx`, `wisal-admin/src/app/(admin)/finance/page.tsx`, `wisal-admin/src/components/accounts/account-status.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/components/tags/crm-label-select.tsx`
- Tâches : —
- Migrations : 0032_tags.sql

## taxonomy_terms

Source : `wisal-backend/src/db/schema/taxonomy.ts:12` · constante Drizzle `taxonomyTerms`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| parent_id | uuid |  | taxonomy_terms.id (onDelete restrict) |
| slug | text | non nul |  |
| label_fr | text | non nul |  |
| label_ar | text |  |  |
| description | text |  |  |
| sort_order | integer | non nul, défaut |  |
| status | enum taxonomy_status | non nul, défaut |  |
| seo_title | text |  |  |
| seo_description | text |  |  |
| merged_into_id | uuid |  | taxonomy_terms.id (onDelete set null) |
| created_by_id | uuid |  | users.id (onDelete set null) |
| created_at | timestamp | non nul, défaut |  |
| updated_at | timestamp | non nul, défaut |  |

Index et contraintes : uniqueIndex `taxonomy_scheme_code_uq`, uniqueIndex `taxonomy_scheme_slug_uq`, index `taxonomy_scheme_parent_idx`, check `taxonomy_code_format`, check `taxonomy_not_own_parent`, check `taxonomy_label_not_empty`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/taxonomy/catalog.ts:40` createCatalogCategory(), `wisal-backend/src/modules/taxonomy/catalog.ts:61` updateCatalogCategory(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:191` createTerm(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:230` updateTerm(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:246` reorder(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:262` move(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:280` setStatus(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:291` deleteTerm(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:338` merge()
- Lue par : `wisal-backend/src/modules/seo/seo.categories.ts:77` categoryPages(), `wisal-backend/src/modules/seo/seo.categories.ts:117` categoryRedirects(), `wisal-backend/src/modules/taxonomy/catalog.ts:18` term(), `wisal-backend/src/modules/taxonomy/catalog.ts:24` slugTaken(), `wisal-backend/src/modules/taxonomy/catalog.ts:92` resolveCatalogSlug(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:26` ordered(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:141` termOr404(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:148` uniqueSlug(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:158` checkParent(), `wisal-backend/src/modules/taxonomy/taxonomy.service.ts:325` mergePreview()
- Routes (profondeur ≤ 1) : `POST /api/admin/demo-data/purge`, `GET /api/seo/categories`, `POST /api/admin/taxonomy/schemes/:scheme/terms`, `POST /api/admin/taxonomy/schemes/:scheme/reorder`, `PATCH /api/admin/taxonomy/terms/:id`, `POST /api/admin/taxonomy/terms/:id/move`, `POST /api/admin/taxonomy/terms/:id/archive`, `POST /api/admin/taxonomy/terms/:id/restore`, `GET /api/admin/taxonomy/terms/:id/merge-preview`, `POST /api/admin/taxonomy/terms/:id/merge`, `DELETE /api/admin/taxonomy/terms/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/seo/categories.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/proxy.ts` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/cms/referencement/page.tsx`, `wisal-admin/src/app/(admin)/cms/categories/page.tsx`
- Tâches : —
- Migrations : 0034_taxonomy.sql, 0035_taxonomy_reprise.sql, 0042_rien_en_dur_2.sql, 0043_rien_en_dur_2_contenu.sql

## visuel_generations

Source : `wisal-backend/src/db/schema/visuels.ts:18` · constante Drizzle `visuelGenerations`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| demandeur_id | uuid |  | users.id (onDelete set null) |
| fournisseur | text | non nul |  |
| prompt_final | text | non nul |  |
| parametres | jsonb |  |  |
| format | text | non nul |  |
| nb_variantes | integer | non nul |  |
| statut | enum visuel_statut | non nul, défaut |  |
| cout_estime | doublePrecision |  |  |
| variante_validee | integer |  |  |

Index et contraintes : index `visuel_generations_created_idx`, index `visuel_generations_statut_idx`

- Écrite par : `wisal-backend/src/modules/visuels/visuels.reprise.ts:47` balayerGenerations(), `wisal-backend/src/modules/visuels/visuels.service.ts:133` lancerGeneration(), `wisal-backend/src/modules/visuels/visuels.service.ts:247` reserverEssai(), `wisal-backend/src/modules/visuels/visuels.service.ts:270` rendreNonFacturees(), `wisal-backend/src/modules/visuels/visuels.service.ts:285` executerGeneration(), `wisal-backend/src/modules/visuels/visuels.service.ts:327` produire(), `wisal-backend/src/modules/visuels/visuels.service.ts:378` validerGeneration(), `wisal-backend/src/modules/visuels/visuels.service.ts:411` rejeterGeneration()
- Lue par : `wisal-backend/src/modules/visuels/visuels.service.ts:65` getGeneration(), `wisal-backend/src/modules/visuels/visuels.service.ts:81` listerGenerations(), `wisal-backend/src/modules/visuels/visuels.service.ts:102` budgetDuMois(), `wisal-backend/src/modules/visuels/visuels.service.ts:240` COUT_SANS_ESSAI()
- Routes (profondeur ≤ 1) : `GET /api/admin/visuels`, `POST /api/admin/visuels`, `POST /api/admin/visuels/:id/valider`, `POST /api/admin/visuels/:id/rejeter`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/components/cms/studio-visuel.tsx`
- Tâches : `visuels-balayage`, `generer (studio visuel)`
- Migrations : 0056_studio_visuel.sql

## visuel_variantes

Source : `wisal-backend/src/db/schema/visuels.ts:46` · constante Drizzle `visuelVariantes`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| generation_id | uuid | non nul | visuel_generations.id (onDelete cascade) |
| numero | integer | non nul |  |
| cle_stockage | text | non nul |  |
| largeur | integer | non nul |  |
| hauteur | integer | non nul |  |
| octets | integer | non nul |  |

Index et contraintes : uniqueIndex `visuel_variantes_gen_numero_uq`

- Écrite par : `wisal-backend/src/modules/visuels/visuels.service.ts:327` produire()
- Lue par : `wisal-backend/src/modules/visuels/visuels.service.ts:71` variantesDe(), `wisal-backend/src/modules/visuels/visuels.service.ts:361` getVariante()
- Routes (profondeur ≤ 1) : —
- Site : — · Admin : —
- Tâches : `generer (studio visuel)`
- Migrations : 0056_studio_visuel.sql

## users

Source : `wisal-backend/src/db/schema.ts:57` · constante Drizzle `users`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| email | text | non nul |  |
| password_hash | text | non nul |  |
| first_name | text | non nul |  |
| last_name | text | non nul |  |
| phone | text | non nul |  |
| kind | enum user_kind | non nul, défaut |  |
| account_type | enum account_type | non nul |  |
| status | enum user_status | non nul, défaut |  |
| email_verified_at | timestamp |  |  |
| referral_code | text | non nul |  |
| referred_by_id | uuid |  |  |
| last_login_at | timestamp |  |  |
| totp_enabled_at | timestamp |  |  |
| totp_last_counter | integer |  |  |
| professional_number | text |  |  |
| professional_verified_at | timestamp |  |  |
| deletion_requested_at | timestamp |  |  |

Index et contraintes : uniqueIndex `users_email_uq`, uniqueIndex `users_referral_code_uq`, uniqueIndex `users_google_sub_uq`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:68` updateProfile(), `wisal-backend/src/modules/account/account.service.ts:88` changePassword(), `wisal-backend/src/modules/account/account.service.ts:226` requestProfessionalVerification(), `wisal-backend/src/modules/account/account.service.ts:254` decideVerificationTx(), `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/admin/admin.service.ts:48` inviteStaff(), `wisal-backend/src/modules/admin/admin.service.ts:214` setUserStatus(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:199` createUser(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:252` updateUser(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:293` setUserStatus(), `wisal-backend/src/modules/auth/auth.service.ts:82` insertUserWithOrg(), `wisal-backend/src/modules/auth/auth.service.ts:136` register() (+12)
- Lue par : `wisal-backend/src/modules/academy/academy.payments.ts:23` reprendreSuites(), `wisal-backend/src/modules/academy/academy.service.ts:247` notifySessionChanged(), `wisal-backend/src/modules/academy/academy.service.ts:270` commitSessionCancellation(), `wisal-backend/src/modules/academy/academy.service.ts:510` startRegistrationPayment(), `wisal-backend/src/modules/academy/academy.service.ts:548` assertNotOwnCourse(), `wisal-backend/src/modules/academy/academy.service.ts:654` afterRegistration(), `wisal-backend/src/modules/academy/academy.service.ts:704` courseManagers(), `wisal-backend/src/modules/academy/academy.service.ts:746` notifyPromoted(), `wisal-backend/src/modules/academy/academy.service.ts:765` notifyRegistrationCancelled(), `wisal-backend/src/modules/academy/academy.service.ts:777` tellOthers(), `wisal-backend/src/modules/academy/academy.service.ts:854` sessionRegistrations(), `wisal-backend/src/modules/academy/academy.service.ts:927` listForReview() (+168)
- Routes (profondeur ≤ 1) : `POST /api/leads`, `GET /api/admin/crm/leads`, `GET /api/admin/crm/leads/:id`, `POST /api/admin/crm/leads/:id/project-choice`, `POST /api/admin/crm/leads/:id/assign`, `GET /api/admin/crm/assignees`, `POST /api/invitations/accept`, `GET /api/immo/listings/:id/phone`, `GET /api/transfer/my-access-requests`, `GET /api/transfer/my-listings/:id/access-requests`, `GET /api/admin/transfer/access-requests`, `POST /api/finance/requests`, `GET /api/admin/equip/products`, `POST /api/admin/equip/resales`, `GET /api/account/notification-preferences` (+83)
- Site : `wisal-front/src/components/transfer/sell-form.tsx`, `wisal-front/src/components/account/invitation.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/immo/contact-panel.tsx`, `wisal-front/src/app/espace/cessions/demandes/page.tsx`, `wisal-front/src/app/espace/cessions/page.tsx`, `wisal-front/src/components/finance/request-flow.tsx`, `wisal-front/src/components/account/notification-preferences.tsx` · Admin : `wisal-admin/src/app/(admin)/crm/liste/page.tsx`, `wisal-admin/src/app/(admin)/crm/page.tsx`, `wisal-admin/src/app/(admin)/finance/page.tsx`, `wisal-admin/src/components/accounts/account-status.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/components/crm/project-work.tsx`
- Tâches : `leads-recontact`, `search-alerts`, `career-reminders`, `academy-reminders`, `content-trash-purge`, `emails-reconcile`, `payments-expire`
- Migrations : 0000_init.sql, 0007_accounts_security.sql, 0011_chat_google.sql, 0030_ux_2.sql, 0040_donnees_exemple.sql

## sessions

Source : `wisal-backend/src/db/schema.ts:100` · constante Drizzle `sessions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| family_id | uuid | non nul |  |
| refresh_token_hash | text | non nul |  |
| user_agent | text |  |  |
| ip | text |  |  |
| last_used_at | timestamp | non nul, défaut |  |
| expires_at | timestamp | non nul |  |
| revoked_at | timestamp |  |  |
| replaced_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `sessions_refresh_hash_uq`, index `sessions_user_idx`, index `sessions_family_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:88` changePassword(), `wisal-backend/src/modules/auth/session.service.ts:49` createSession(), `wisal-backend/src/modules/auth/session.service.ts:115` rotateSession(), `wisal-backend/src/modules/auth/session.service.ts:192` markSessionMfa(), `wisal-backend/src/modules/auth/session.service.ts:219` revokeSession(), `wisal-backend/src/modules/auth/session.service.ts:232` revokeFamily(), `wisal-backend/src/modules/auth/session.service.ts:239` revokeAllSessions()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:68` updateProfile(), `wisal-backend/src/modules/account/account.service.ts:104` listSessions(), `wisal-backend/src/modules/account/account.service.ts:113` revokeOwnSession(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/auth/session.service.ts:82` lockByToken(), `wisal-backend/src/modules/auth/session.service.ts:102` renewedAlready(), `wisal-backend/src/modules/auth/session.service.ts:156` replayed(), `wisal-backend/src/modules/auth/session.service.ts:183` getActiveSession()
- Routes (profondeur ≤ 1) : `PATCH /api/account/profile`, `POST /api/account/password`, `GET /api/account/sessions`, `DELETE /api/account/sessions/:id`, `GET /api/account/export`
- Site : `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/components/devices.tsx`
- Tâches : —
- Migrations : 0000_init.sql, 0007_accounts_security.sql

## trusted_devices

Source : `wisal-backend/src/db/schema.ts:127` · constante Drizzle `trustedDevices`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| token_hash | text | non nul |  |
| user_agent | text |  |  |
| last_seen_at | timestamp | non nul, défaut |  |
| expires_at | timestamp | non nul |  |

Index et contraintes : uniqueIndex `trusted_devices_token_uq`, index `trusted_devices_user_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/auth/devices.service.ts:7` trustDevice(), `wisal-backend/src/modules/auth/devices.service.ts:18` isTrustedDevice(), `wisal-backend/src/modules/auth/devices.service.ts:28` forgetDevices()
- Lue par : —
- Routes (profondeur ≤ 1) : —
- Site : — · Admin : —
- Tâches : —
- Migrations : 0007_accounts_security.sql

## recovery_codes

Source : `wisal-backend/src/db/schema.ts:144` · constante Drizzle `recoveryCodes`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| code_hash | text | non nul |  |
| used_at | timestamp |  |  |

Index et contraintes : index `recovery_codes_user_idx`

- Écrite par : `wisal-backend/src/modules/mfa/mfa.service.ts:43` checkSecondFactor(), `wisal-backend/src/modules/mfa/mfa.service.ts:68` enableTotp(), `wisal-backend/src/modules/mfa/mfa.service.ts:84` resetTotp()
- Lue par : —
- Routes (profondeur ≤ 1) : —
- Site : — · Admin : —
- Tâches : —
- Migrations : 0007_accounts_security.sql

## otp_codes

Source : `wisal-backend/src/db/schema.ts:160` · constante Drizzle `otpCodes`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| purpose | enum otp_purpose | non nul |  |
| code_hash | text | non nul |  |
| attempts | integer | non nul, défaut |  |
| expires_at | timestamp | non nul |  |
| consumed_at | timestamp |  |  |

Index et contraintes : index `otp_user_purpose_idx`

- Écrite par : `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:252` updateUser(), `wisal-backend/src/modules/auth/otp.service.ts:24` issueOtp(), `wisal-backend/src/modules/auth/otp.service.ts:63` consumeOtp()
- Lue par : `wisal-backend/src/modules/auth/otp.service.ts:51` failedToday()
- Routes (profondeur ≤ 1) : `PATCH /api/admin/accounts/users/:id`
- Site : — · Admin : `wisal-admin/src/components/accounts/accounts.tsx`
- Tâches : —
- Migrations : 0000_init.sql

## organizations

Source : `wisal-backend/src/db/schema.ts:191` · constante Drizzle `organizations`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| type | enum organization_type | non nul |  |
| name | text | non nul |  |
| city | text |  |  |
| verification_status | enum verification_status | non nul, défaut |  |
| verified_at | timestamp |  |  |
| verified_by_id | uuid |  |  |
| rejection_reason | text |  |  |

Index et contraintes : index `organizations_verification_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:143` createOrganization(), `wisal-backend/src/modules/account/account.service.ts:164` updateOrganization(), `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:199` createUser(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:380` createOrg(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:401` updateOrg(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:124` createProByStaff(), `wisal-backend/src/modules/auth/auth.service.ts:82` insertUserWithOrg(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:212` createProfile(), `wisal-backend/src/modules/organizations/organizations.service.ts:24` decide()
- Lue par : `wisal-backend/src/modules/academy/academy.service.ts:57` myTrainingOrganizations(), `wisal-backend/src/modules/academy/academy.service.ts:68` createCourse(), `wisal-backend/src/modules/academy/academy.service.ts:149` myCourses(), `wisal-backend/src/modules/academy/academy.service.ts:346` searchCourses(), `wisal-backend/src/modules/academy/academy.service.ts:417` getCourse(), `wisal-backend/src/modules/academy/academy.service.ts:528` organizerName(), `wisal-backend/src/modules/academy/academy.service.ts:896` myRegistrations(), `wisal-backend/src/modules/academy/academy.service.ts:927` listForReview(), `wisal-backend/src/modules/academy/academy.service.ts:1045` listSessionsForAdmin(), `wisal-backend/src/modules/account/account.service.ts:318` exportLabOrders(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/admin/admin.service.ts:254` overview() (+86)
- Routes (profondeur ≤ 1) : `GET /api/admin/organizations`, `POST /api/admin/organizations/:id/decision`, `POST /api/leads`, `POST /api/invitations/view`, `GET /api/admin/partners`, `GET /api/admin/partners/organizations`, `POST /api/admin/partners`, `PATCH /api/admin/partners/:id`, `GET /api/immo/listings`, `GET /api/immo/listings/:slug`, `GET /api/immo/my-listings`, `GET /api/favorites`, `GET /api/transfer/listings`, `GET /api/transfer/listings/:slug`, `GET /api/transfer/my-listings` (+63)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/transfer/sell-form.tsx`, `wisal-front/src/components/account/invitation.tsx`, `wisal-front/src/lib/immo/data.ts`, `wisal-front/src/components/publish/publish-wizard.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/app/espace/annonces/page.tsx`, `wisal-front/src/app/espace/favoris/page.tsx` · Admin : `wisal-admin/src/app/(admin)/lab/page.tsx`, `wisal-admin/src/app/(admin)/verifications/page.tsx`, `wisal-admin/src/components/identity-decision.tsx`, `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx`, `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/career/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : —
- Migrations : 0000_init.sql, 0040_donnees_exemple.sql

## memberships

Source : `wisal-backend/src/db/schema.ts:210` · constante Drizzle `memberships`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | non nul | users.id (onDelete cascade) |
| organization_id | uuid | non nul | organizations.id (onDelete cascade) |
| role | enum member_role | non nul |  |

Index et contraintes : index `memberships_organization_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:143` createOrganization(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:199` createUser(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:380` createOrg(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:429` setMember(), `wisal-backend/src/modules/admin-content/admin-content.pros.ts:124` createProByStaff(), `wisal-backend/src/modules/auth/auth.service.ts:82` insertUserWithOrg(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:212` createProfile(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:167` acceptInvitation(), `wisal-backend/src/modules/organizations/organizations.members.ts:156` detachMember()
- Lue par : `wisal-backend/src/modules/academy/academy.service.ts:57` myTrainingOrganizations(), `wisal-backend/src/modules/academy/academy.service.ts:704` courseManagers(), `wisal-backend/src/modules/account/account.erasure.ts:39` seulMembre(), `wisal-backend/src/modules/account/account.erasure.ts:49` aDecider(), `wisal-backend/src/modules/account/account.erasure.ts:153` resumeErasures(), `wisal-backend/src/modules/account/account.service.ts:131` membership(), `wisal-backend/src/modules/account/account.service.ts:199` listMembers(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:128` userColumns(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:163` getUser(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:339` orgColumns() (+37)
- Routes (profondeur ≤ 1) : `POST /api/invitations/accept`, `POST /api/account/organizations`, `GET /api/account/organizations/:id/members`, `GET /api/account/export`, `GET /api/career/my-jobs`, `POST /api/career/candidates/:id/unlock`, `GET /api/academy/manage/organizations`, `GET /api/lab/my-labs`, `POST /api/lab/orders/:id/messages`, `GET /api/pros/me/profiles`, `POST /api/pros/me/profiles`, `GET /api/pros/me/requests`, `GET /api/pros/:slug`, `GET /api/projects/documents/:id/link`, `POST /api/admin/designbuild/projects/:id/forward` (+9)
- Site : `wisal-front/src/components/account/invitation.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/career/espace/hub.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx`, `wisal-front/src/components/career/espace/cvtheque.tsx`, `wisal-front/src/app/espace/academy/page.tsx`, `wisal-front/src/lib/academy/client.ts` · Admin : `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/components/crm/project-work.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/content/shared.tsx`, `wisal-admin/src/components/content/content-pros.tsx`, `wisal-admin/src/components/accounts/accounts.tsx`, `wisal-admin/src/app/(admin)/moderation/a-attribuer/page.tsx`
- Tâches : `content-trash-purge`
- Migrations : 0000_init.sql, 0062_index_structure_ville.sql

## credit_transactions

Source : `wisal-backend/src/db/schema.ts:239` · constante Drizzle `creditTransactions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| amount | integer | non nul |  |
| reason | enum credit_reason | non nul |  |
| reference_id | text |  |  |
| note | text |  |  |
| created_by_id | uuid |  |  |

Index et contraintes : index `credit_tx_user_idx`, uniqueIndex `credit_tx_idempotency_uq`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/credits/credits.service.ts:23` addCredits()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/credits/credits.service.ts:11` getBalance(), `wisal-backend/src/modules/credits/credits.service.ts:60` spentOn(), `wisal-backend/src/modules/credits/credits.service.ts:111` ledger()
- Routes (profondeur ≤ 1) : `GET /api/account/export`, `GET /api/credits`, `POST /api/credits/request`, `GET /api/admin/credits/:id`
- Site : `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/credits/page.tsx` · Admin : `wisal-admin/src/app/(admin)/credits/page.tsx`
- Tâches : —
- Migrations : 0000_init.sql, 0010_credits_channel.sql

## settings

Source : `wisal-backend/src/db/schema.ts:267` · constante Drizzle `settings`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| key | text | PK |  |
| value | jsonb | non nul |  |
| updated_by_id | uuid |  |  |

- Écrite par : `wisal-backend/src/modules/settings/settings.service.ts:617` setSetting()
- Lue par : `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:108` usagesOf(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:125` usageCounts(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:196` revalidateUsers(), `wisal-backend/src/modules/settings/settings.service.ts:609` getSetting(), `wisal-backend/src/modules/settings/settings.service.ts:632` isSettingStored()
- Routes (profondeur ≤ 1) : `GET /api/admin/settings`, `PUT /api/admin/settings/:key`, `GET /api/transfer/pricing`, `GET /api/finance/meta`, `GET /api/finance/documents-checklist`, `POST /api/finance/simulate`, `POST /api/finance/capacity`, `GET /api/credits`, `POST /api/credits/request`, `POST /api/admin/credits/:id`, `GET /api/career/meta`, `GET /api/admin/geo/usage`, `PUT /api/admin/geo/settings`, `GET /api/supply/orders/:code/recu.pdf`, `PUT /api/admin/seo/rubrics` (+3)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/finance/data.ts`, `wisal-front/src/components/finance/request-flow.tsx`, `wisal-front/src/app/espace/credits/page.tsx`, `wisal-front/src/components/career/espace/use-meta.ts`, `wisal-front/src/lib/career/data.ts`, `wisal-front/src/components/supply/order-view.tsx`, `wisal-front/src/lib/upload/limits.ts` · Admin : `wisal-admin/src/app/(admin)/credits/page.tsx`, `wisal-admin/src/app/(admin)/equip/categories/page.tsx`, `wisal-admin/src/app/(admin)/parametres/page.tsx`, `wisal-admin/src/app/(admin)/supply/reglages/page.tsx`, `wisal-admin/src/components/crm/project-work.tsx`, `wisal-admin/src/components/settings/setting-form.tsx`, `wisal-admin/src/app/(admin)/cms/referencement/page.tsx`, `wisal-admin/src/app/(admin)/emails/page.tsx`
- Tâches : `career-reminders`, `stats-retention`
- Migrations : 0000_init.sql, 0015_notif_featured_data.sql, 0055_juridique_contact.sql

## audit_logs

Source : `wisal-backend/src/db/schema.ts:274` · constante Drizzle `auditLogs`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| actor_id | uuid |  |  |
| action | text | non nul |  |
| target_type | text |  |  |
| target_id | text |  |  |
| meta | jsonb |  |  |
| ip | text |  |  |

Index et contraintes : index `audit_actor_idx`, index `audit_target_idx`, index `audit_created_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/audit/audit.service.ts:14` audit()
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:153` resumeErasures(), `wisal-backend/src/modules/admin/admin.service.ts:235` searchAudit(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:316` userHistory(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:183` history(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:362` journal(), `wisal-backend/src/modules/auth/session.service.ts:156` replayed(), `wisal-backend/src/modules/emails/emails.adresse.ts:78` avantChangement(), `wisal-backend/src/modules/emails/emails.adresse.ts:81` anciennesAdresses(), `wisal-backend/src/modules/emails/emails.adresse.ts:122` compteAvant(), `wisal-backend/src/modules/listings/listings.service.ts:761` reportListing(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:159` retenirMedias(), `wisal-backend/src/modules/mfa/mfa.service.ts:30` verifySecondFactor() (+5)
- Routes (profondeur ≤ 1) : `POST /api/emails/unsubscribe`, `PUT /api/admin/settings/:key`, `POST /api/admin/moderation/reports/:id`, `POST /api/immo/listings/:id/report`, `POST /api/admin/credits/:id`, `POST /api/admin/ads`, `PATCH /api/admin/ads/:id`, `POST /api/admin/campus/events`, `PUT /api/admin/geo/settings`, `PUT /api/admin/seo/rubrics`, `GET /api/admin/content/history`, `PUT /api/admin/emails/quota`, `GET /api/admin/accounts/users/:id/history`, `GET /api/admin/journal`, `GET /api/admin/stats/export` (+5)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/immo/contact-panel.tsx`, `wisal-front/src/components/immo/report-button.tsx` · Admin : `wisal-admin/src/app/(admin)/cms/referencement/page.tsx`, `wisal-admin/src/components/settings/setting-form.tsx`, `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx`, `wisal-admin/src/app/(admin)/credits/page.tsx`, `wisal-admin/src/app/(admin)/publicites/page.tsx`, `wisal-admin/src/app/(admin)/career/page.tsx`, `wisal-admin/src/components/content/shared.tsx`, `wisal-admin/src/app/(admin)/emails/page.tsx`
- Tâches : `cms-publish`, `content-trash-purge`, `audit-retention`, `visuels-balayage`, `generer (studio visuel)`
- Migrations : 0000_init.sql, 0050_audit_append_only.sql

## outbox

Source : `wisal-backend/src/db/schema.ts:296` · constante Drizzle `outbox`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | bigserial | PK |  |
| topic | text | non nul |  |
| payload | jsonb | non nul |  |
| status | enum outbox_status | non nul, défaut |  |
| attempts | integer | non nul, défaut |  |
| available_at | timestamp | non nul, défaut |  |
| last_error | text |  |  |
| processed_at | timestamp |  |  |
| acknowledged_at | timestamp |  |  |
| acknowledged_by_id | uuid |  | users.id (onDelete set null) |

Index et contraintes : index `outbox_pending_idx`, index `outbox_payload_gin`

- Écrite par : `wisal-backend/src/modules/outbox/outbox.processor.ts:87` traiterSuivant(), `wisal-backend/src/modules/outbox/outbox.service.ts:41` signalerEchecs(), `wisal-backend/src/modules/outbox/outbox.service.ts:77` rejouer(), `wisal-backend/src/modules/outbox/outbox.service.ts:90` acquitter()
- Lue par : `wisal-backend/src/modules/authz/authz.service.ts:65` staffWithoutMfa(), `wisal-backend/src/modules/authz/authz.service.ts:79` enqueueTuples(), `wisal-backend/src/modules/health/health.service.ts:40` defaultProbes(), `wisal-backend/src/modules/health/health.service.ts:82` runOutbox(), `wisal-backend/src/modules/health/health.service.ts:97` informer(), `wisal-backend/src/modules/health/health.service.ts:107` checkHealth(), `wisal-backend/src/modules/outbox/outbox.processor.ts:14` VERROU_PASSE(), `wisal-backend/src/modules/outbox/outbox.processor.ts:27` tuplesDepasses(), `wisal-backend/src/modules/outbox/outbox.service.ts:19` aTraiter(), `wisal-backend/src/modules/outbox/outbox.service.ts:27` compterEchecs(), `wisal-backend/src/modules/outbox/outbox.service.ts:32` listerEchecs(), `wisal-backend/src/modules/outbox/outbox.service.ts:66` echecOu404()
- Routes (profondeur ≤ 1) : —
- Site : — · Admin : —
- Tâches : `outbox (droits OpenFGA)`
- Migrations : 0000_init.sql, 0044_espace_annonces_droits.sql, 0059_outbox_echecs.sql, 0062_index_structure_ville.sql

## lead_stages

Source : `wisal-backend/src/db/schema.ts:349` · constante Drizzle `leadStages`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| key | text | non nul |  |
| label | text | non nul |  |
| position | integer | non nul |  |
| kind | enum stage_kind | non nul, défaut |  |
| is_system | boolean | non nul, défaut |  |
| active | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `lead_stages_key_uq`

- Écrite par : `wisal-backend/src/modules/leads/leads.service.ts:452` upsertStage()
- Lue par : `wisal-backend/src/modules/admin/admin.service.ts:254` overview(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:53` leadsCsv(), `wisal-backend/src/modules/automations/automations.ops.ts:236` weekFigures(), `wisal-backend/src/modules/automations/automations.rules.ts:154` quoteFollowupCrm(), `wisal-backend/src/modules/credits/credits.routes.ts:21` creditsRouter(), `wisal-backend/src/modules/leads/leads.jobs.ts:64` sendDailyDigest(), `wisal-backend/src/modules/leads/leads.parcours.ts:103` journeys(), `wisal-backend/src/modules/leads/leads.routes.ts:189` assertReadsStages(), `wisal-backend/src/modules/leads/leads.service.ts:46` firstStage(), `wisal-backend/src/modules/leads/leads.service.ts:52` stageByKey(), `wisal-backend/src/modules/leads/leads.service.ts:475` changeStage(), `wisal-backend/src/modules/leads/leads.service.ts:599` leadColumns() (+8)
- Routes (profondeur ≤ 1) : `GET /api/admin/crm/leads`, `GET /api/admin/crm/leads/:id`, `POST /api/admin/crm/leads/:id/stage`, `GET /api/admin/crm/stats`, `GET /api/admin/crm/config/stages`, `POST /api/credits/request`, `GET /api/admin/ops/leads/export.csv`, `POST /api/admin/ops/leads/bulk`, `GET /api/admin/overview`, `POST /api/admin/crm/config/stages`
- Site : `wisal-front/src/app/espace/credits/page.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/crm/liste/page.tsx`, `wisal-admin/src/app/(admin)/crm/page.tsx`, `wisal-admin/src/app/(admin)/finance/page.tsx`, `wisal-admin/src/components/accounts/account-status.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/components/crm/use-crm.ts`
- Tâches : `leads-recontact`, `daily-digest`
- Migrations : 0001_leads_crm.sql, 0002_leads_crm_defaults.sql, 0071_qualifie_sans_contact.sql

## lead_lost_reasons

Source : `wisal-backend/src/db/schema.ts:367` · constante Drizzle `leadLostReasons`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| key | text | non nul |  |
| label | text | non nul |  |
| is_system | boolean | non nul, défaut |  |
| active | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `lead_lost_reasons_key_uq`

- Écrite par : `wisal-backend/src/modules/leads/leads.routes.ts:203` config()
- Lue par : `wisal-backend/src/modules/designbuild/designbuild.service.ts:444` cancelMyProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:808` adminGetProject(), `wisal-backend/src/modules/leads/leads.routes.ts:189` assertReadsStages(), `wisal-backend/src/modules/leads/leads.service.ts:839` leadStats(), `wisal-backend/src/modules/leads/leads.service.ts:982` recontactLead(), `wisal-backend/src/modules/leads/leads.suivi.ts:25` closingReason()
- Routes (profondeur ≤ 1) : `GET /api/admin/crm/stats`, `GET /api/admin/crm/config/lost-reasons`, `POST /api/projects/mine/:id/cancel`, `GET /api/admin/designbuild/projects/:id`, `POST /api/admin/crm/config/lost-reasons`
- Site : `wisal-front/src/components/designbuild/espace/my-projects.tsx` · Admin : `wisal-admin/src/app/(admin)/page.tsx`, `wisal-admin/src/components/crm/first-response.tsx`, `wisal-admin/src/app/(admin)/crm/configuration/page.tsx`, `wisal-admin/src/components/crm/use-crm.ts`, `wisal-admin/src/components/crm/project.ts`
- Tâches : `leads-recontact`
- Migrations : 0001_leads_crm.sql, 0002_leads_crm_defaults.sql

## lead_routing_rules

Source : `wisal-backend/src/db/schema.ts:385` · constante Drizzle `leadRoutingRules`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| rubric | enum rubric | non nul |  |
| city | text |  |  |
| assignee_ids | uuid | non nul |  |
| cursor | integer | non nul, défaut |  |
| priority | integer | non nul, défaut |  |
| active | boolean | non nul, défaut |  |

- Écrite par : `wisal-backend/src/modules/leads/leads.routes.ts:203` config(), `wisal-backend/src/modules/leads/leads.service.ts:84` routeAssignee()
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:121` leadRouting(), `wisal-backend/src/modules/leads/leads.service.ts:1080` assertRoutingRule()
- Routes (profondeur ≤ 1) : `GET /api/admin/crm/config/routing-rules`, `POST /api/admin/crm/config/routing-rules`, `PATCH /api/admin/crm/config/routing-rules/:id`
- Site : — · Admin : `wisal-admin/src/app/(admin)/crm/configuration/page.tsx`
- Tâches : —
- Migrations : 0001_leads_crm.sql, 0031_lead_rubric_account.sql

## leads

Source : `wisal-backend/src/db/schema.ts:397` · constante Drizzle `leads`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| reference | text | non nul |  |
| rubric | enum rubric | non nul |  |
| guest_email | text |  |  |
| guest_phone | text |  |  |
| subject_type | text |  |  |
| subject_id | text |  |  |
| city | text |  |  |
| message | text |  |  |
| data | jsonb | non nul, défaut |  |
| stage_id | uuid | non nul | lead_stages.id |
| lost_reason_id | uuid |  | lead_lost_reasons.id |
| assignee_id | uuid |  | users.id |
| source | jsonb | non nul, défaut |  |
| partner_consent_at | timestamp |  |  |
| sla_due_at | timestamp | non nul |  |
| first_contact_at | timestamp |  |  |
| escalated_at | timestamp |  |  |
| closed_at | timestamp |  |  |
| invoiced_at | timestamp |  |  |
| follow_up_note | text |  |  |
| follow_up_notified_at | timestamp |  |  |

Index et contraintes : index `leads_cabinet_project_idx`, index `leads_follow_up_idx`, index `leads_recontact_idx`, uniqueIndex `leads_reference_uq`, index `leads_stage_idx`, index `leads_assignee_idx`, index `leads_requester_idx`, index `leads_guest_email_idx`, check `leads_requester_or_guest_ck`, index `leads_rubric_created_idx`, index `leads_sla_idx`

- Écrite par : `wisal-backend/src/modules/academy/academy.service.ts:654` afterRegistration(), `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/consents/consents.service.ts:311` withdrawConsents(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:318` createProject(), `wisal-backend/src/modules/leads/leads.service.ts:110` releaseLeads(), `wisal-backend/src/modules/leads/leads.service.ts:185` joinRepeated(), `wisal-backend/src/modules/leads/leads.service.ts:267` createLead(), `wisal-backend/src/modules/leads/leads.service.ts:435` attachGuestLeads(), `wisal-backend/src/modules/leads/leads.service.ts:475` changeStage(), `wisal-backend/src/modules/leads/leads.service.ts:529` assignLead(), `wisal-backend/src/modules/leads/leads.service.ts:558` autoAssignLead() (+11)
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:29` dossierOwner(), `wisal-backend/src/modules/account/account.erasure.ts:153` resumeErasures(), `wisal-backend/src/modules/account/account.service.ts:290` exportRequests(), `wisal-backend/src/modules/account/account.service.ts:327` exportProjects(), `wisal-backend/src/modules/admin/admin.service.ts:254` overview(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:37` cents(), `wisal-backend/src/modules/admin-content/admin-ops.service.ts:53` leadsCsv(), `wisal-backend/src/modules/automations/automations.ops.ts:236` weekFigures(), `wisal-backend/src/modules/automations/automations.ops.ts:268` weeklyReport(), `wisal-backend/src/modules/automations/automations.reactivation.ts:30` newsFor(), `wisal-backend/src/modules/automations/automations.rules.ts:87` leadUnhandled(), `wisal-backend/src/modules/automations/automations.rules.ts:121` leadRouting() (+74)
- Routes (profondeur ≤ 1) : `POST /api/leads`, `GET /api/leads/mine`, `GET /api/leads/mine/:id`, `GET /api/admin/crm/leads`, `GET /api/admin/crm/leads/:id`, `POST /api/admin/crm/leads/:id/stage`, `PATCH /api/admin/crm/leads/:id/follow-up`, `PATCH /api/admin/crm/leads/:id/priority`, `POST /api/admin/crm/leads/:id/activities`, `POST /api/admin/crm/leads/:id/consent-requests`, `POST /api/admin/crm/leads/:id/assign`, `POST /api/admin/crm/leads/:id/invoiced`, `GET /api/admin/crm/stats`, `POST /api/immo/listings/:id/contact`, `GET /api/cabinet-projects/:id` (+27)
- Site : `wisal-front/src/components/transfer/sell-form.tsx`, `wisal-front/src/app/espace/demandes/page.tsx`, `wisal-front/src/app/espace/page.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/demandes/[id]/page.tsx`, `wisal-front/src/components/immo/contact-panel.tsx`, `wisal-front/src/components/cabinet/rattacher-demarche.tsx`, `wisal-front/src/components/transfer/request-panel.tsx` · Admin : `wisal-admin/src/app/(admin)/crm/liste/page.tsx`, `wisal-admin/src/app/(admin)/crm/page.tsx`, `wisal-admin/src/app/(admin)/finance/page.tsx`, `wisal-admin/src/components/accounts/account-status.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/components/crm/use-crm.ts`
- Tâches : `sla-check`, `sla-sweep`, `leads-recontact`, `leads-follow-up`, `daily-digest`, `content-trash-purge`, `emails-reconcile`
- Migrations : 0001_leads_crm.sql, 0013_guest_leads.sql, 0031_lead_rubric_account.sql, 0040_donnees_exemple.sql, 0053_crm_relances.sql, 0065_projet_cabinet.sql

## lead_events

Source : `wisal-backend/src/db/schema.ts:477` · constante Drizzle `leadEvents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| lead_id | uuid | non nul | leads.id (onDelete cascade) |
| type | enum lead_event_type | non nul |  |
| actor_id | uuid |  |  |
| body | text |  |  |
| meta | jsonb |  |  |

Index et contraintes : index `lead_events_lead_idx`

- Écrite par : `wisal-backend/src/modules/consents/consents.service.ts:239` grantConsents(), `wisal-backend/src/modules/consents/consents.service.ts:257` askHolder(), `wisal-backend/src/modules/consents/consents.service.ts:311` withdrawConsents(), `wisal-backend/src/modules/consents/consents.service.ts:343` expireProfessionalConsents(), `wisal-backend/src/modules/consents/consents.service.ts:404` requestConsents(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:104` reopenRequest(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:444` cancelMyProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:497` retainQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:650` submitQuote(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:701` declineRequest(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:830` forwardProject(), `wisal-backend/src/modules/leads/leads.service.ts:110` releaseLeads() (+12)
- Lue par : `wisal-backend/src/modules/automations/automations.rules.ts:154` quoteFollowupCrm(), `wisal-backend/src/modules/consents/consents.service.ts:226` acceptedOrganizations(), `wisal-backend/src/modules/consents/consents.service.ts:285` sentUnder(), `wisal-backend/src/modules/consents/consents.service.ts:379` pendingRequests(), `wisal-backend/src/modules/leads/leads.parcours.ts:103` journeys(), `wisal-backend/src/modules/leads/leads.response.ts:27` firstResponses(), `wisal-backend/src/modules/leads/leads.service.ts:180` envoyes(), `wisal-backend/src/modules/leads/leads.service.ts:468` sameStageChange(), `wisal-backend/src/modules/leads/leads.suivi.ts:172` leadHistory()
- Routes (profondeur ≤ 1) : `POST /api/leads`, `POST /api/admin/crm/leads/:id/stage`, `PATCH /api/admin/crm/leads/:id/follow-up`, `PATCH /api/admin/crm/leads/:id/priority`, `POST /api/admin/crm/leads/:id/project-reopen`, `POST /api/admin/crm/leads/:id/activities`, `POST /api/admin/crm/leads/:id/assign`, `POST /api/admin/crm/leads/:id/invoiced`, `POST /api/finance/requests`, `POST /api/credits/request`, `POST /api/career/assist`, `POST /api/pros/me/requests/:id/quote`, `POST /api/pros/me/requests/:id/decline`, `POST /api/projects/mine/:id/cancel`, `POST /api/admin/designbuild/projects/:id/forward` (+1)
- Site : `wisal-front/src/components/transfer/sell-form.tsx`, `wisal-front/src/components/finance/request-flow.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/credits/page.tsx`, `wisal-front/src/components/career/accompagnement.tsx`, `wisal-front/src/components/designbuild/espace/pro-requests.tsx`, `wisal-front/src/components/designbuild/espace/my-projects.tsx` · Admin : `wisal-admin/src/components/crm/use-crm.ts`, `wisal-admin/src/components/crm/follow-up.tsx`, `wisal-admin/src/components/crm/history.tsx`, `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`, `wisal-admin/src/components/crm/project-work.tsx`, `wisal-admin/src/app/(admin)/crm/liste/page.tsx`
- Tâches : `sla-check`, `sla-sweep`, `leads-recontact`
- Migrations : 0001_leads_crm.sql

## notifications

Source : `wisal-backend/src/db/schema.ts:496` · constante Drizzle `notifications`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| type | text | non nul |  |
| title | text | non nul |  |
| body | text |  |  |
| link | text |  |  |
| read_at | timestamp |  |  |

Index et contraintes : index `notifications_user_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/notifications/notifications.service.ts:27` notify(), `wisal-backend/src/modules/notifications/notifications.service.ts:47` markRead()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/notifications/notifications.service.ts:14` notifText(), `wisal-backend/src/modules/notifications/notifications.service.ts:33` listNotifications()
- Routes (profondeur ≤ 1) : `GET /api/notifications`, `POST /api/notifications/read`, `GET /api/account/export`, `POST /api/admin/credits/:id`
- Site : `wisal-front/src/lib/notifications.ts`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/profil/page.tsx` · Admin : `wisal-admin/src/app/(admin)/credits/page.tsx`
- Tâches : `sla-check`, `sla-sweep`, `payments-expire`
- Migrations : 0001_leads_crm.sql

## listings

Source : `wisal-backend/src/db/schema.ts:524` · constante Drizzle `listings`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| rubric | enum rubric | non nul |  |
| status | enum listing_status | non nul, défaut |  |
| title | text | non nul |  |
| slug | text | non nul |  |
| description | text | non nul |  |
| city | text | non nul |  |
| district | text |  |  |
| lng | doublePrecision |  |  |
| location_public | geographyPoint |  |  |
| address_private | text |  |  |
| price | bigint |  |  |
| price_unit | text |  |  |
| surface_m2 | integer |  |  |
| details | jsonb | non nul, défaut |  |
| owner_id | uuid | non nul | users.id |
| organization_id | uuid |  | organizations.id |
| held_organization_id | uuid |  | organizations.id (onDelete set null) |
| contact_mode | enum contact_mode | non nul, défaut |  |
| featured_until | timestamp |  |  |
| published_at | timestamp |  |  |
| expires_at | timestamp |  |  |
| expiry_reminder_at | timestamp |  |  |
| rejection_reason | text |  |  |
| moderated_by_id | uuid |  |  |
| views_count | integer | non nul, défaut |  |
| contacts_count | integer | non nul, défaut |  |
| search_text | searchText |  |  |

Index et contraintes : uniqueIndex `listings_slug_uq`, index `listings_search_vector_gin`, index `listings_search_text_trgm`, index `listings_search_idx`, index `listings_ville_idx`, index `listings_owner_idx`, index `listings_published_idx`, index `listings_price_idx`, index `listings_location_gist`, index `listings_location_public_gist`, index `listings_neighborhood_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:308` updateListingByStaff(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:357` setListingStatus(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:401` trashListing(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:417` restoreListing(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:439` purgeListing(), `wisal-backend/src/modules/automations/automations.rules.ts:371` listingExpiring(), `wisal-backend/src/modules/career/career.service.ts:118` apply(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/listings/listings.delete.ts:186` deleteListingOnce(), `wisal-backend/src/modules/listings/listings.delete.ts:281` republishListing(), `wisal-backend/src/modules/listings/listings.hold.ts:48` holdListings() (+15)
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:29` dossierOwner(), `wisal-backend/src/modules/account/account.erasure.ts:49` aDecider(), `wisal-backend/src/modules/account/account.erasure.ts:55` sesAnnonces(), `wisal-backend/src/modules/account/account.erasure.ts:76` eraseApplications(), `wisal-backend/src/modules/account/account.erasure.ts:153` resumeErasures(), `wisal-backend/src/modules/account/account.service.ts:164` updateOrganization(), `wisal-backend/src/modules/account/account.service.ts:208` removeMember(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/admin/admin.service.ts:254` overview(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:128` userColumns(), `wisal-backend/src/modules/admin-content/admin-accounts.service.ts:163` getUser() (+85)
- Routes (profondeur ≤ 1) : `GET /api/admin/moderation/listings`, `POST /api/admin/moderation/listings/:id/contact-mode`, `GET /api/immo/listings`, `GET /api/immo/barometer`, `GET /api/immo/listings/:slug`, `POST /api/immo/listings/:id/contact`, `GET /api/immo/my-listings`, `POST /api/immo/my-listings`, `PATCH /api/immo/my-listings/:id`, `POST /api/immo/my-listings/:id/photos`, `POST /api/immo/my-listings/:id/submit`, `POST /api/immo/my-listings/:id/renew`, `POST /api/immo/my-listings/:id/archive`, `POST /api/immo/my-listings/:id/republish`, `DELETE /api/immo/my-listings/:id` (+70)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/immo/data.ts`, `wisal-front/src/components/publish/publish-wizard.tsx`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/immo/contact-panel.tsx`, `wisal-front/src/app/espace/annonces/page.tsx`, `wisal-front/src/components/publish/photo-manager.tsx`, `wisal-front/src/app/espace/favoris/page.tsx` · Admin : `wisal-admin/src/app/(admin)/career/page.tsx`, `wisal-admin/src/app/(admin)/transfer/page.tsx`, `wisal-admin/src/components/rubrics/listings-moderation.tsx`, `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/quartiers/page.tsx`, `wisal-admin/src/app/(admin)/moderation/a-attribuer/page.tsx`, `wisal-admin/src/components/content/content-listings.tsx`
- Tâches : `listing-lifecycle`, `promotions-expire`, `career-reminders`, `geo-reassign`, `content-trash-purge`
- Migrations : 0003_listings.sql, 0022_postgis.sql, 0023_postgis_neighborhood_trigger.sql, 0024_postgis_neighborhood_sync.sql, 0027_maps.sql, 0031_lead_rubric_account.sql, 0040_donnees_exemple.sql, 0043_rien_en_dur_2_contenu.sql, 0054_recherche_postgres.sql, 0060_accords_invitations.sql, 0061_durcissement_envois.sql, 0062_index_structure_ville.sql

## listing_photos

Source : `wisal-backend/src/db/schema.ts:616` · constante Drizzle `listingPhotos`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| listing_id | uuid | non nul | listings.id (onDelete cascade) |
| width | integer | non nul |  |
| height | integer | non nul |  |
| position | integer | non nul, défaut |  |

Index et contraintes : index `listing_photos_listing_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:63` erasePhotos(), `wisal-backend/src/modules/listings/listings.service.ts:323` addPhotos(), `wisal-backend/src/modules/listings/listings.service.ts:342` deletePhoto(), `wisal-backend/src/modules/listings/listings.service.ts:354` reorderPhotos(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:54` majLignePhoto(), `wisal-backend/src/modules/uploads/variantes.reprise.ts:51` repriseVariantes()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.service.ts:241` listingImpact(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:253` getListing(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:357` setListingStatus(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:439` purgeListing(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/listings/listings.delete.ts:186` deleteListingOnce(), `wisal-backend/src/modules/listings/listings.service.ts:220` submitListing(), `wisal-backend/src/modules/listings/listings.service.ts:368` imagesFor(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:42` lignePhoto(), `wisal-backend/src/modules/uploads/origine.ts:21` TABLES(), `wisal-backend/src/modules/uploads/origine.ts:42` corrigerOrigine()
- Routes (profondeur ≤ 1) : `POST /api/immo/my-listings/:id/photos`, `DELETE /api/immo/my-listings/:id/photos/:photoId`, `POST /api/immo/my-listings/:id/photos/order`, `POST /api/immo/my-listings/:id/submit`, `POST /api/immo/my-listings/:id/republish`, `POST /api/transfer/my-listings/:id/photos`, `POST /api/transfer/my-listings/:id/submit`, `DELETE /api/transfer/my-listings/:id/photos/:photoId`, `POST /api/transfer/my-listings/:id/photos/order`, `POST /api/transfer/my-listings/:id/republish`, `POST /api/career/my-jobs/:id/submit`, `POST /api/career/my-jobs/:id/republish`, `POST /api/admin/demo-data/purge`, `GET /api/admin/content/listings/:id`, `POST /api/admin/content/listings/:id/status` (+5)
- Site : `wisal-front/src/components/publish/publish-wizard.tsx`, `wisal-front/src/app/espace/cessions/[id]/page.tsx`, `wisal-front/src/components/career/espace/job-form.tsx`, `wisal-front/src/components/career/espace/recruiter.tsx` · Admin : `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/components/content/content-listings.tsx`, `wisal-admin/src/components/content/listing-editor.tsx`, `wisal-admin/src/components/rubrics/listings-moderation.tsx`
- Tâches : —
- Migrations : 0003_listings.sql, 0058_variantes_images.sql, 0068_origine_images.sql

## favorites

Source : `wisal-backend/src/db/schema.ts:640` · constante Drizzle `favorites`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | non nul | users.id (onDelete cascade) |
| listing_id | uuid | non nul | listings.id (onDelete cascade) |

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/listings/listings.service.ts:736` toggleFavorite()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:241` listingImpact(), `wisal-backend/src/modules/listings/listings.service.ts:745` listFavorites()
- Routes (profondeur ≤ 1) : `POST /api/immo/listings/:id/favorite`, `DELETE /api/immo/listings/:id/favorite`, `GET /api/favorites`, `GET /api/account/export`
- Site : `wisal-front/src/components/immo/contact-panel.tsx`, `wisal-front/src/app/espace/favoris/page.tsx`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : —
- Tâches : —
- Migrations : 0003_listings.sql

## reports

Source : `wisal-backend/src/db/schema.ts:657` · constante Drizzle `reports`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| target_type | text | non nul |  |
| target_id | uuid | non nul |  |
| reporter_id | uuid |  | users.id (onDelete set null) |
| reason | text | non nul |  |
| details | text |  |  |
| status | enum report_status | non nul, défaut |  |
| resolved_by_id | uuid |  |  |

Index et contraintes : index `reports_status_idx`

- Écrite par : `wisal-backend/src/modules/listings/listings.service.ts:761` reportListing(), `wisal-backend/src/modules/moderation/moderation.routes.ts:21` listQuery()
- Lue par : `wisal-backend/src/modules/admin/admin.service.ts:254` overview()
- Routes (profondeur ≤ 1) : `GET /api/admin/moderation/reports`, `POST /api/admin/moderation/reports/:id`, `POST /api/immo/listings/:id/report`, `GET /api/admin/overview`
- Site : `wisal-front/src/components/immo/contact-panel.tsx`, `wisal-front/src/components/immo/report-button.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx`, `wisal-admin/src/app/(admin)/page.tsx`
- Tâches : —
- Migrations : 0003_listings.sql

## access_requests

Source : `wisal-backend/src/db/schema.ts:680` · constante Drizzle `accessRequests`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| listing_id | uuid | non nul | listings.id (onDelete cascade) |
| buyer_id | uuid | non nul | users.id (onDelete cascade) |
| status | enum access_request_status | non nul, défaut |  |
| message | text |  |  |
| nda_version | text | non nul |  |
| nda_accepted_at | timestamp | non nul |  |
| nda_ip | text |  |  |
| nda_user_agent | text |  |  |
| lead_id | uuid |  | leads.id |
| decided_by_id | uuid |  |  |
| decided_at | timestamp |  |  |
| share_consent_version | text |  |  |
| share_withdrawn_at | timestamp |  |  |

Index et contraintes : uniqueIndex `access_requests_listing_buyer_uq`, index `access_requests_status_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/privacy/retention.service.ts:126` purgeBatch(), `wisal-backend/src/modules/transfer/transfer.access.ts:68` closeAllAccess(), `wisal-backend/src/modules/transfer/transfer.service.ts:34` acceptedShare(), `wisal-backend/src/modules/transfer/transfer.service.ts:43` setShareConsent(), `wisal-backend/src/modules/transfer/transfer.service.ts:56` requestAccess(), `wisal-backend/src/modules/transfer/transfer.service.ts:111` staffReview(), `wisal-backend/src/modules/transfer/transfer.service.ts:135` sellerDecide(), `wisal-backend/src/modules/transfer/transfer.service.ts:171` revokeAccess(), `wisal-backend/src/modules/transfer/transfer.service.ts:193` reopenAccess()
- Lue par : `wisal-backend/src/modules/admin/admin.service.ts:254` overview(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:241` listingImpact(), `wisal-backend/src/modules/listings/listings.delete.ts:71` listingDeletability(), `wisal-backend/src/modules/transfer/transfer.service.ts:225` assertRoomAccess(), `wisal-backend/src/modules/transfer/transfer.service.ts:250` myRequests(), `wisal-backend/src/modules/transfer/transfer.service.ts:280` visibleToSeller(), `wisal-backend/src/modules/transfer/transfer.service.ts:291` listRequests(), `wisal-backend/src/modules/transfer/transfer.service.ts:335` roomLog()
- Routes (profondeur ≤ 1) : `GET /api/transfer/my-requests`, `POST /api/transfer/my-requests/:id/share`, `DELETE /api/transfer/my-requests/:id/share`, `POST /api/transfer/listings/:id/access`, `GET /api/transfer/listings/:id/documents`, `GET /api/transfer/documents/:id/link`, `GET /api/transfer/my-access-requests`, `GET /api/transfer/my-listings/:id/access-requests`, `POST /api/transfer/my-listings/:id/access-requests/:requestId`, `GET /api/admin/transfer/access-requests`, `POST /api/admin/transfer/access-requests/:id`, `POST /api/admin/demo-data/purge`, `GET /api/admin/overview`
- Site : `wisal-front/src/app/espace/demandes/page.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/transfer/data-room.tsx`, `wisal-front/src/components/transfer/request-panel.tsx`, `wisal-front/src/components/transfer/partage-cedant.tsx`, `wisal-front/src/app/espace/cessions/demandes/page.tsx`, `wisal-front/src/app/espace/cessions/page.tsx` · Admin : `wisal-admin/src/app/(admin)/transfer/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/page.tsx`
- Tâches : —
- Migrations : 0004_transfer.sql, 0060_accords_invitations.sql, 0064_accord_repreneur.sql

## documents

Source : `wisal-backend/src/db/schema.ts:719` · constante Drizzle `documents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| context_id | uuid | non nul |  |
| storage_key | text | non nul |  |
| filename | text | non nul |  |
| mime | text | non nul |  |
| size_bytes | integer | non nul |  |
| scan_status | enum scan_status | non nul, défaut |  |
| uploaded_by_id | uuid | non nul |  |

Index et contraintes : index `documents_context_idx`, index `documents_sha256_idx`, index `documents_storage_key_idx`, index `documents_uploader_idx`

- Écrite par : `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/documents/documents.service.ts:132` storeDocument(), `wisal-backend/src/modules/documents/documents.service.ts:279` supprimerDocuments(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:68` reprise()
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:29` dossierOwner(), `wisal-backend/src/modules/account/account.erasure.ts:153` resumeErasures(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:439` purgeListing(), `wisal-backend/src/modules/automations/automations.ops.ts:386` scanOrphans(), `wisal-backend/src/modules/automations/automations.ops.ts:412` orphanFiles(), `wisal-backend/src/modules/designbuild/designbuild.lien.ts:175` projectForLead(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:408` getMyProject(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:610` getProRequest(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:728` removeQuoteDocument(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:742` documentOf(), `wisal-backend/src/modules/designbuild/designbuild.service.ts:808` adminGetProject() (+24)
- Routes (profondeur ≤ 1) : `POST /api/admin/settings/privacy.retention/dry-run`, `GET /api/cabinet-projects/:id`, `GET /api/transfer/listings/:id/documents`, `GET /api/transfer/documents/:id/link`, `POST /api/transfer/my-listings/:id/documents`, `DELETE /api/transfer/my-listings/:id/documents/:docId`, `GET /api/files/:token`, `POST /api/finance/requests/:id/documents`, `GET /api/finance/requests/:id/documents`, `DELETE /api/finance/requests/:id/documents/:docId`, `GET /api/finance/documents/:docId/link`, `GET /api/account/export`, `POST /api/admin/demo-data/purge`, `GET /api/lab/orders/:id`, `POST /api/lab/orders/:id/files` (+9)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/transfer/data-room.tsx`, `wisal-front/src/components/transfer/request-panel.tsx`, `wisal-front/src/components/transfer/data-room-editor.tsx`, `wisal-front/src/app/espace/demandes/[id]/page.tsx`, `wisal-front/src/lib/finance/upload.ts`, `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/lab/order-detail.tsx` · Admin : `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/components/documents-list.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/lab/page.tsx`, `wisal-admin/src/components/crm/project-work.tsx`, `wisal-admin/src/components/crm/project.ts`
- Tâches : `content-trash-purge`
- Migrations : 0004_transfer.sql, 0049_stockage_leger.sql, 0060_accords_invitations.sql

## document_access_logs

Source : `wisal-backend/src/db/schema.ts:746` · constante Drizzle `documentAccessLogs`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| document_id | uuid | non nul | documents.id (onDelete cascade) |
| user_id | uuid | non nul |  |
| ip | text |  |  |

Index et contraintes : index `document_access_document_idx`

- Écrite par : `wisal-backend/src/modules/documents/documents.service.ts:374` logAccess()
- Lue par : `wisal-backend/src/modules/documents/documents.service.ts:249` journaliserRetrait(), `wisal-backend/src/modules/documents/documents.service.ts:378` accessLog()
- Routes (profondeur ≤ 1) : `GET /api/files/:token`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`
- Tâches : —
- Migrations : 0004_transfer.sql

## products

Source : `wisal-backend/src/db/schema.ts:787` · constante Drizzle `products`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| sku | text |  |  |
| category_id | uuid | non nul | taxonomy_terms.id |
| slug | text | non nul |  |
| name | text | non nul |  |
| brand | text |  |  |
| model | text |  |  |
| description | text | non nul, défaut |  |
| condition | enum product_condition | non nul, défaut |  |
| warranty_months | integer |  |  |
| price_mode | enum price_mode | non nul, défaut |  |
| coefficient | doublePrecision |  |  |
| services | text | non nul, défaut |  |
| status | enum product_status | non nul, défaut |  |
| seller_type | enum seller_type | non nul, défaut |  |
| seller_id | uuid |  | users.id |
| verified_by_wisal | boolean | non nul, défaut |  |
| rejection_reason | text |  |  |
| source | enum product_source | non nul, défaut |  |
| external_id | text |  |  |
| featured | boolean | non nul, défaut |  |

Index et contraintes : uniqueIndex `products_slug_uq`, index `products_search_text_trgm`, uniqueIndex `products_sku_uq`, index `products_catalog_idx`, index `products_seller_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:63` erasePhotos(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:53` trashEquipProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:63` restoreEquipProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:75` purgeEquipProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:107` submitResaleByStaff(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/equip/equip.import.ts:45` importCatalog(), `wisal-backend/src/modules/equip/equip.service.ts:287` createProduct(), `wisal-backend/src/modules/equip/equip.service.ts:299` updateProduct(), `wisal-backend/src/modules/equip/equip.service.ts:334` touchProduct(), `wisal-backend/src/modules/equip/equip.service.ts:399` updateResale(), `wisal-backend/src/modules/equip/equip.service.ts:441` submitResale() (+5)
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:56` sesReventes(), `wisal-backend/src/modules/account/account.erasure.ts:153` resumeErasures(), `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/account/usages.ts:14` accountUsages(), `wisal-backend/src/modules/admin/admin.service.ts:254` overview(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:38` leaveTrash(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:47` equipOr404(), `wisal-backend/src/modules/cms/cms.service.ts:431` sitemapEntries(), `wisal-backend/src/modules/demo/demo.service.ts:70` exampleCounts(), `wisal-backend/src/modules/demo/demo.service.ts:99` TRASH_TABLES(), `wisal-backend/src/modules/equip/equip.service.ts:48` displayPriceSql(), `wisal-backend/src/modules/equip/equip.service.ts:112` ligne() (+15)
- Routes (profondeur ≤ 1) : `GET /api/equip/products`, `GET /api/equip/products/:slug`, `POST /api/equip/compare`, `POST /api/equip/requests`, `GET /api/equip/my-resales`, `POST /api/equip/my-resales`, `POST /api/equip/my-resales/:id/photos`, `POST /api/equip/my-resales/:id/submit`, `PATCH /api/equip/my-resales/:id`, `POST /api/equip/my-resales/:id/archive`, `POST /api/equip/my-resales/:id/republish`, `DELETE /api/equip/my-resales/:id`, `GET /api/admin/equip/products`, `POST /api/admin/equip/products`, `PATCH /api/admin/equip/products/:id` (+14)
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/equip/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts`, `wisal-front/src/components/equip/compare-view.tsx`, `wisal-front/src/components/equip/quote-form.tsx`, `wisal-front/src/app/espace/reventes/page.tsx`, `wisal-front/src/components/espace/resale-form.tsx`, `wisal-front/src/lib/usages.ts` · Admin : `wisal-admin/src/components/equip/product-form.tsx`, `wisal-admin/src/components/equip/publish-product.tsx`, `wisal-admin/src/components/equip/resale-review.tsx`, `wisal-admin/src/app/(admin)/equip/produits/page.tsx`, `wisal-admin/src/components/equip/resale-form.tsx`, `wisal-admin/src/app/(admin)/equip/import/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/page.tsx`
- Tâches : `content-trash-purge`
- Migrations : 0005_equip.sql, 0040_donnees_exemple.sql, 0042_rien_en_dur_2.sql, 0054_recherche_postgres.sql

## product_photos

Source : `wisal-backend/src/db/schema.ts:835` · constante Drizzle `productPhotos`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| product_id | uuid | non nul | products.id (onDelete cascade) |
| storage_key | text | non nul |  |
| width | integer | non nul |  |
| height | integer | non nul |  |
| position | integer | non nul, défaut |  |

Index et contraintes : index `product_photos_product_idx`

- Écrite par : `wisal-backend/src/modules/account/account.erasure.ts:63` erasePhotos(), `wisal-backend/src/modules/equip/equip.service.ts:338` addProductPhotos(), `wisal-backend/src/modules/equip/equip.service.ts:423` deleteProductPhoto(), `wisal-backend/src/modules/equip/equip.service.ts:434` reorderProductPhotos()
- Lue par : `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:75` purgeEquipProduct(), `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:107` submitResaleByStaff(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/equip/equip.service.ts:95` imagesFor(), `wisal-backend/src/modules/equip/equip.service.ts:441` submitResale(), `wisal-backend/src/modules/listings/listings.delete.ts:239` deleteProduct(), `wisal-backend/src/modules/stockage/stockage.reprise.ts:40` TABLES_SIMPLES(), `wisal-backend/src/modules/uploads/origine.routes.ts:19` assertProduit(), `wisal-backend/src/modules/uploads/origine.ts:21` TABLES()
- Routes (profondeur ≤ 1) : `POST /api/equip/my-resales/:id/photos`, `POST /api/equip/my-resales/:id/submit`, `DELETE /api/equip/my-resales/:id/photos/:photoId`, `POST /api/equip/my-resales/:id/photos/order`, `POST /api/equip/my-resales/:id/republish`, `DELETE /api/equip/my-resales/:id`, `POST /api/admin/equip/products/:id/photos`, `POST /api/admin/equip/resales/:id/submit`, `POST /api/admin/demo-data/purge`
- Site : `wisal-front/src/components/espace/resale-form.tsx` · Admin : `wisal-admin/src/components/equip/product-form.tsx`, `wisal-admin/src/components/equip/resale-form.tsx`, `wisal-admin/src/app/(admin)/equip/produits/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : —
- Migrations : 0005_equip.sql, 0068_origine_images.sql

## cms_pages

Source : `wisal-backend/src/db/schema.ts:863` · constante Drizzle `cmsPages`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| type | enum cms_page_type | non nul |  |
| slug | text | non nul |  |
| locale | enum cms_locale | non nul, défaut |  |
| title | text | non nul |  |
| excerpt | text |  |  |
| cover_key | text |  |  |
| rubric | enum rubric |  |  |
| city | text |  |  |
| blocks | jsonb | non nul, défaut |  |
| seo | jsonb | non nul, défaut |  |
| status | enum cms_status | non nul, défaut |  |
| publish_at | timestamp |  |  |
| published_at | timestamp |  |  |
| version | integer | non nul, défaut |  |
| draft_updated_at | timestamp |  |  |
| draft_updated_by_id | uuid |  |  |
| author_id | uuid |  |  |
| updated_by_id | uuid |  |  |
| search_text | searchText |  |  |

Index et contraintes : uniqueIndex `cms_pages_type_slug_locale_uq`, index `cms_pages_status_idx`, index `cms_pages_search_vector_gin`, index `cms_pages_search_text_trgm`

- Écrite par : `wisal-backend/src/modules/admin-content/admin-content.service.ts:661` trashPage(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:674` restorePage(), `wisal-backend/src/modules/admin-content/admin-content.service.ts:688` purgePage(), `wisal-backend/src/modules/cms/cms.service.ts:49` createPage(), `wisal-backend/src/modules/cms/cms.service.ts:85` appliquer(), `wisal-backend/src/modules/cms/cms.service.ts:140` saveDraft(), `wisal-backend/src/modules/cms/cms.service.ts:168` publishDraft(), `wisal-backend/src/modules/cms/cms.service.ts:183` discardDraft(), `wisal-backend/src/modules/cms/cms.service.ts:200` setPublication(), `wisal-backend/src/modules/cms/cms.service.ts:226` publishScheduled(), `wisal-backend/src/modules/cms/legal/seed.ts:41` seedLegalDrafts(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples() (+1)
- Lue par : `wisal-backend/src/modules/auth/terms.ts:14` currentTermsVersion(), `wisal-backend/src/modules/automations/automations.ops.ts:336` cmsScheduleLate(), `wisal-backend/src/modules/automations/automations.ops.ts:452` buildNewsletterDraft(), `wisal-backend/src/modules/cms/cms.adresses.ts:12` nouvelleAdresse(), `wisal-backend/src/modules/cms/cms.service.ts:16` MAX_VERSIONS(), `wisal-backend/src/modules/cms/cms.service.ts:78` verrouillerPage(), `wisal-backend/src/modules/cms/cms.service.ts:101` updatePage(), `wisal-backend/src/modules/cms/cms.service.ts:162` premierePublication(), `wisal-backend/src/modules/cms/cms.service.ts:285` getPublishedPage(), `wisal-backend/src/modules/cms/cms.service.ts:309` listPublished(), `wisal-backend/src/modules/cms/cms.service.ts:317` adminListPages(), `wisal-backend/src/modules/cms/cms.service.ts:324` getPageForAdmin() (+17)
- Routes (profondeur ≤ 1) : `GET /api/cms/pages/:type`, `GET /api/cms/pages/:type/*slug`, `GET /api/cms/sitemap`, `GET /api/admin/cms/pages`, `GET /api/admin/cms/pages/:id`, `POST /api/admin/cms/pages`, `PATCH /api/admin/cms/pages/:id`, `POST /api/admin/cms/pages/:id/publication`, `PUT /api/admin/cms/pages/:id/draft`, `POST /api/admin/cms/pages/:id/draft/publish`, `DELETE /api/admin/cms/pages/:id/draft`, `GET /api/media/categories`, `GET /api/media/articles`, `GET /api/media/articles/:type/:slug`, `GET /api/media/sitemap` (+7)
- Site : `wisal-front/src/lib/career/data.ts`, `wisal-front/src/lib/content/pages.ts`, `wisal-front/src/lib/legal/data.ts`, `wisal-front/src/lib/seo/cities.ts`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/seo/sitemap.ts`, `wisal-front/src/lib/media/data.ts`, `wisal-front/src/lib/seo/not-found-proxy.ts` · Admin : `wisal-admin/src/app/(admin)/cms/blocs/page.tsx`, `wisal-admin/src/app/(admin)/cms/pages/page.tsx`, `wisal-admin/src/app/(admin)/media/page.tsx`, `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`, `wisal-admin/src/app/(admin)/cms/referencement/page.tsx`
- Tâches : `cms-publish`
- Migrations : 0008_cms.sql, 0017_cms_locale.sql, 0031_lead_rubric_account.sql, 0039_contenu_seed.sql, 0040_donnees_exemple.sql, 0042_rien_en_dur_2.sql, 0043_rien_en_dur_2_contenu.sql, 0052_refonte_accueil.sql, 0054_recherche_postgres.sql, 0063_accueil_par_projet.sql, 0066_navigation_par_besoin.sql, 0069_delai_rappel_accueil.sql, 0070_ux_navigation.sql

## cms_page_versions

Source : `wisal-backend/src/db/schema.ts:909` · constante Drizzle `cmsPageVersions`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| page_id | uuid | non nul | cms_pages.id (onDelete cascade) |
| version | integer | non nul |  |
| snapshot | jsonb | non nul |  |
| created_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `cms_versions_page_version_uq`, index `cms_versions_slug_idx`

- Écrite par : `wisal-backend/src/modules/cms/cms.service.ts:23` saveVersion(), `wisal-backend/src/modules/cms/legal/seed.ts:41` seedLegalDrafts()
- Lue par : `wisal-backend/src/modules/cms/cms.adresses.ts:12` nouvelleAdresse(), `wisal-backend/src/modules/cms/cms.service.ts:34` nextVersion(), `wisal-backend/src/modules/cms/cms.service.ts:112` listVersions(), `wisal-backend/src/modules/cms/cms.service.ts:124` restoreVersion()
- Routes (profondeur ≤ 1) : `GET /api/admin/cms/pages/:id/versions`, `POST /api/admin/cms/pages/:id/versions/:version/restore`
- Site : — · Admin : `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx`
- Tâches : —
- Migrations : 0008_cms.sql, 0039_contenu_seed.sql, 0042_rien_en_dur_2.sql, 0043_rien_en_dur_2_contenu.sql, 0052_refonte_accueil.sql, 0060_accords_invitations.sql, 0063_accueil_par_projet.sql, 0066_navigation_par_besoin.sql, 0069_delai_rappel_accueil.sql, 0070_ux_navigation.sql

## cms_menus

Source : `wisal-backend/src/db/schema.ts:927` · constante Drizzle `cmsMenus`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| key | text | PK |  |
| items | jsonb | non nul, défaut |  |
| draft_updated_at | timestamp |  |  |
| draft_updated_by_id | uuid |  |  |
| updated_by_id | uuid |  |  |

- Écrite par : `wisal-backend/src/modules/cms/cms.service.ts:346` saveMenuDraft(), `wisal-backend/src/modules/cms/cms.service.ts:356` publishMenuDraft(), `wisal-backend/src/modules/cms/cms.service.ts:364` discardMenuDraft(), `wisal-backend/src/modules/cms/cms.service.ts:373` setMenu(), `wisal-backend/src/modules/cms/cms.service.ts:388` resetMenu()
- Lue par : `wisal-backend/src/modules/cms/cms.service.ts:333` getMenu(), `wisal-backend/src/modules/cms/cms.service.ts:340` getMenuForAdmin()
- Routes (profondeur ≤ 1) : `GET /api/cms/menus/:key`, `GET /api/admin/cms/menus/:key`, `PUT /api/admin/cms/menus/:key/draft`, `POST /api/admin/cms/menus/:key/draft/publish`, `DELETE /api/admin/cms/menus/:key/draft`, `PUT /api/admin/cms/menus/:key`, `DELETE /api/admin/cms/menus/:key`
- Site : `wisal-front/src/lib/content/menus.ts` · Admin : `wisal-admin/src/app/(admin)/cms/menus/page.tsx`
- Tâches : —
- Migrations : 0008_cms.sql, 0039_contenu_seed.sql, 0042_rien_en_dur_2.sql

## email_templates

Source : `wisal-backend/src/db/schema.ts:940` · constante Drizzle `emailTemplates`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| key | text | PK |  |
| subject | text | non nul |  |
| body | text | non nul |  |
| updated_by_id | uuid |  |  |

- Écrite par : `wisal-backend/src/modules/emails/emails.templates.ts:70` saveTemplate(), `wisal-backend/src/modules/emails/emails.templates.ts:82` resetTemplate()
- Lue par : `wisal-backend/src/modules/emails/emails.templates.ts:30` effectiveTemplate(), `wisal-backend/src/modules/emails/emails.templates.ts:106` adminTemplates()
- Routes (profondeur ≤ 1) : `GET /api/admin/cms/email-templates`, `PUT /api/admin/cms/email-templates/:key`, `DELETE /api/admin/cms/email-templates/:key`
- Site : — · Admin : `wisal-admin/src/app/(admin)/cms/emails/page.tsx`, `wisal-admin/src/app/(admin)/emails/page.tsx`
- Tâches : —
- Migrations : 0008_cms.sql, 0041_automatisations.sql, 0045_rien_en_dur_3.sql

## staff_roles

Source : `wisal-backend/src/db/schema.ts:955` · constante Drizzle `staffRoles`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| key | text | non nul |  |
| name | text | non nul |  |
| description | text |  |  |
| relations | text | non nul |  |
| created_by_id | uuid |  |  |

Index et contraintes : uniqueIndex `staff_roles_key_uq`

- Écrite par : `wisal-backend/src/modules/admin/admin.service.ts:156` upsertRole()
- Lue par : `wisal-backend/src/modules/admin/admin.service.ts:111` updateStaffAccess(), `wisal-backend/src/modules/admin/admin.service.ts:141` listStaff(), `wisal-backend/src/modules/admin/admin.service.ts:188` listRoles(), `wisal-backend/src/modules/leads/leads.service.ts:67` activeSales()
- Routes (profondeur ≤ 1) : `GET /api/admin/staff`, `PUT /api/admin/staff/:id/access`, `GET /api/admin/roles`, `POST /api/admin/roles`, `PUT /api/admin/roles/:id`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/equipe/page.tsx`, `wisal-admin/src/lib/staff.ts`
- Tâches : —
- Migrations : 0009_staff_roles.sql

## staff_role_members

Source : `wisal-backend/src/db/schema.ts:970` · constante Drizzle `staffRoleMembers`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| role_id | uuid | non nul | staff_roles.id (onDelete cascade) |
| user_id | uuid | non nul | users.id (onDelete cascade) |

- Écrite par : `wisal-backend/src/modules/admin/admin.service.ts:111` updateStaffAccess()
- Lue par : `wisal-backend/src/modules/admin/admin.service.ts:141` listStaff(), `wisal-backend/src/modules/admin/admin.service.ts:156` upsertRole(), `wisal-backend/src/modules/admin/admin.service.ts:188` listRoles(), `wisal-backend/src/modules/leads/leads.service.ts:67` activeSales()
- Routes (profondeur ≤ 1) : `GET /api/admin/staff`, `PUT /api/admin/staff/:id/access`, `GET /api/admin/roles`, `POST /api/admin/roles`, `PUT /api/admin/roles/:id`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/equipe/page.tsx`, `wisal-admin/src/lib/staff.ts`
- Tâches : —
- Migrations : 0009_staff_roles.sql

## staff_grants

Source : `wisal-backend/src/db/schema.ts:985` · constante Drizzle `staffGrants`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| user_id | uuid | non nul | users.id (onDelete cascade) |
| relation | text | non nul |  |

- Écrite par : `wisal-backend/src/modules/admin/admin.service.ts:97` setGrants()
- Lue par : `wisal-backend/src/modules/admin/admin.service.ts:141` listStaff(), `wisal-backend/src/modules/leads/leads.service.ts:67` activeSales(), `wisal-backend/src/modules/leads/leads.service.ts:1066` salesAssignees(), `wisal-backend/src/modules/team-notifications/team-notifications.service.ts:108` envoiEquipe()
- Routes (profondeur ≤ 1) : `GET /api/admin/crm/assignees`, `GET /api/admin/staff`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/lib/staff.ts`, `wisal-admin/src/app/(admin)/equipe/page.tsx`
- Tâches : —
- Migrations : 0009_staff_roles.sql

## conversations

Source : `wisal-backend/src/db/schema.ts:1001` · constante Drizzle `conversations`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| subject | text | non nul |  |
| status | enum conversation_status | non nul, défaut |  |
| assignee_id | uuid |  | users.id |
| lead_id | uuid |  | leads.id |
| user_unread | integer | non nul, défaut |  |
| staff_unread | integer | non nul, défaut |  |
| last_message_at | timestamp | non nul, défaut |  |

Index et contraintes : index `conversations_user_idx`, index `conversations_staff_idx`

- Écrite par : `wisal-backend/src/modules/chat/chat.service.ts:42` startConversation(), `wisal-backend/src/modules/chat/chat.service.ts:61` postMessage(), `wisal-backend/src/modules/chat/chat.service.ts:92` readConversation(), `wisal-backend/src/modules/chat/chat.service.ts:125` assignConversation(), `wisal-backend/src/modules/chat/chat.service.ts:134` closeConversation(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples(), `wisal-backend/src/modules/privacy/retention.service.ts:126` purgeBatch()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:335` exportConversations(), `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/chat/chat.service.ts:14` getOr404(), `wisal-backend/src/modules/chat/chat.service.ts:100` listForUser(), `wisal-backend/src/modules/chat/chat.service.ts:104` unreadForUser(), `wisal-backend/src/modules/chat/chat.service.ts:109` listForStaff(), `wisal-backend/src/modules/privacy/retention.service.ts:20` FAMILIES(), `wisal-backend/src/modules/privacy/retention.service.ts:37` due(), `wisal-backend/src/modules/privacy/retention.service.ts:87` docsOf(), `wisal-backend/src/modules/privacy/retention.service.ts:168` purgeRetention()
- Routes (profondeur ≤ 1) : `GET /api/account/export`, `GET /api/chat`, `GET /api/chat/unread`, `POST /api/chat`, `GET /api/chat/:id`, `POST /api/chat/:id/messages`, `GET /api/admin/chat`, `GET /api/admin/chat/:id`, `POST /api/admin/chat/:id/messages`, `POST /api/admin/chat/:id/assign`, `POST /api/admin/chat/:id/close`, `POST /api/admin/demo-data/purge`
- Site : `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/messages/page.tsx`, `wisal-front/src/app/espace/messages/[id]/thread.tsx`, `wisal-front/src/app/espace/page.tsx`, `wisal-front/src/components/account/account-shell.tsx` · Admin : `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/chat/page.tsx`, `wisal-admin/src/components/admin-shell.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : `content-trash-purge`
- Migrations : 0011_chat_google.sql

## messages

Source : `wisal-backend/src/db/schema.ts:1020` · constante Drizzle `messages`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| conversation_id | uuid | non nul | conversations.id (onDelete cascade) |
| author_id | uuid | non nul |  |
| from_staff | boolean | non nul |  |
| body | text | non nul |  |

Index et contraintes : index `messages_conversation_idx`

- Écrite par : `wisal-backend/src/modules/chat/chat.service.ts:42` startConversation(), `wisal-backend/src/modules/chat/chat.service.ts:61` postMessage()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:318` exportLabOrders(), `wisal-backend/src/modules/account/account.service.ts:335` exportConversations(), `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/chat/chat.service.ts:92` readConversation()
- Routes (profondeur ≤ 1) : `POST /api/chat`, `GET /api/chat/:id`, `POST /api/chat/:id/messages`, `GET /api/admin/chat/:id`, `POST /api/admin/chat/:id/messages`
- Site : `wisal-front/src/app/espace/messages/page.tsx`, `wisal-front/src/app/espace/messages/[id]/thread.tsx`, `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`, `wisal-admin/src/app/(admin)/chat/page.tsx`
- Tâches : —
- Migrations : 0011_chat_google.sql

## saved_searches

Source : `wisal-backend/src/db/schema.ts:1040` · constante Drizzle `savedSearches`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| user_id | uuid | non nul | users.id (onDelete cascade) |
| rubric | enum rubric | non nul |  |
| name | text | non nul |  |
| filters | jsonb | non nul, défaut |  |
| frequency | enum alert_frequency | non nul, défaut |  |
| active | boolean | non nul, défaut |  |
| last_notified_at | timestamp | non nul, défaut |  |

Index et contraintes : index `saved_searches_user_idx`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/alerts/alerts.routes.ts:15` idParams(), `wisal-backend/src/modules/alerts/alerts.service.ts:48` createAlert(), `wisal-backend/src/modules/alerts/alerts.service.ts:82` sendAlert()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/alerts/alerts.service.ts:61` runAlerts()
- Routes (profondeur ≤ 1) : `GET /api/account/export`, `GET /api/alerts`, `POST /api/alerts`, `PATCH /api/alerts/:id`, `DELETE /api/alerts/:id`
- Site : `wisal-front/src/app/espace/profil/page.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/alertes/page.tsx`, `wisal-front/src/components/alerts/create-alert-button.tsx` · Admin : —
- Tâches : `search-alerts`
- Migrations : 0012_alerts_newsletter_ads.sql, 0031_lead_rubric_account.sql, 0043_rien_en_dur_2_contenu.sql

## newsletter_subscribers

Source : `wisal-backend/src/db/schema.ts:1061` · constante Drizzle `newsletterSubscribers`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| email | text | non nul |  |
| status | enum subscriber_status | non nul, défaut |  |
| confirm_token_hash | text |  |  |
| source | text |  |  |
| confirmed_at | timestamp |  |  |
| unsubscribed_at | timestamp |  |  |

Index et contraintes : uniqueIndex `newsletter_email_uq`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/automations/automations.service.ts:315` setPreferences(), `wisal-backend/src/modules/newsletter/newsletter.routes.ts:22` unsubscribeLink()
- Lue par : `wisal-backend/src/modules/automations/automations.ops.ts:487` sendNewsletterDraft(), `wisal-backend/src/modules/automations/automations.service.ts:293` getPreferences()
- Routes (profondeur ≤ 1) : `GET /api/account/notification-preferences`, `PUT /api/account/notification-preferences`, `POST /api/newsletter/subscribe`, `POST /api/newsletter/confirm`, `POST /api/newsletter/unsubscribe`
- Site : `wisal-front/src/components/account/notification-preferences.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/components/media/newsletter-box.tsx` · Admin : —
- Tâches : —
- Migrations : 0012_alerts_newsletter_ads.sql

## consent_texts

Source : `wisal-backend/src/db/schema.ts:1079` · constante Drizzle `consentTexts`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| kind | text | non nul |  |
| locale | text | non nul, défaut |  |
| body | text | non nul |  |

Index et contraintes : check `consent_texts_kind_ck`

- Écrite par : `wisal-backend/src/modules/consents/consents.service.ts:38` keepText(), `wisal-backend/src/modules/transfer/transfer.service.ts:34` acceptedShare()
- Lue par : —
- Routes (profondeur ≤ 1) : —
- Site : — · Admin : —
- Tâches : —
- Migrations : 0060_accords_invitations.sql

## partners

Source : `wisal-backend/src/db/schema.ts:1093` · constante Drizzle `partners`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| organization_id | uuid |  | organizations.id (onDelete set null) |
| active | boolean | non nul, défaut |  |
| updated_at | timestamp | non nul, défaut |  |

Index et contraintes : uniqueIndex `partners_organization_active_uq`, uniqueIndex `partners_name_uq`

- Écrite par : `wisal-backend/src/modules/consents/consents.service.ts:129` ensurePartner(), `wisal-backend/src/modules/consents/consents.service.ts:163` followRename(), `wisal-backend/src/modules/consents/partners.service.ts:47` savePartner()
- Lue par : `wisal-backend/src/modules/consents/consents.service.ts:70` offeredPartners(), `wisal-backend/src/modules/consents/consents.service.ts:84` freeName(), `wisal-backend/src/modules/consents/consents.service.ts:99` nameFor(), `wisal-backend/src/modules/consents/consents.service.ts:147` lockPartnersOf(), `wisal-backend/src/modules/consents/consents.service.ts:189` lockPartners(), `wisal-backend/src/modules/consents/consents.service.ts:197` resolveShare(), `wisal-backend/src/modules/consents/consents.service.ts:222` acceptedAtSql(), `wisal-backend/src/modules/consents/consents.service.ts:226` acceptedOrganizations(), `wisal-backend/src/modules/consents/consents.service.ts:239` grantConsents(), `wisal-backend/src/modules/consents/consents.service.ts:257` askHolder(), `wisal-backend/src/modules/consents/consents.service.ts:285` sentUnder(), `wisal-backend/src/modules/consents/consents.service.ts:311` withdrawConsents() (+12)
- Routes (profondeur ≤ 1) : `POST /api/admin/crm/leads/:id/consent-requests`, `GET /api/consents/partners`, `GET /api/admin/partners`, `POST /api/admin/partners`, `PATCH /api/admin/partners/:id`
- Site : `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/lib/consents.ts` · Admin : `wisal-admin/src/components/crm/consents.tsx`, `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx`
- Tâches : —
- Migrations : 0060_accords_invitations.sql, 0061_durcissement_envois.sql

## lead_consents

Source : `wisal-backend/src/db/schema.ts:1114` · constante Drizzle `leadConsents`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| lead_id | uuid | non nul | leads.id (onDelete cascade) |
| partner_id | uuid | non nul | partners.id (onDelete restrict) |
| text_version | text | non nul | consent_texts.version (onDelete restrict) |
| origin | text | non nul |  |
| granted_at | timestamp | non nul, défaut |  |
| withdrawn_at | timestamp |  |  |

Index et contraintes : uniqueIndex `lead_consents_active_uq`, index `lead_consents_partner_idx`, check `lead_consents_origin_ck`, check `lead_consents_dates_ck`

- Écrite par : `wisal-backend/src/modules/consents/consents.service.ts:239` grantConsents(), `wisal-backend/src/modules/consents/consents.service.ts:311` withdrawConsents(), `wisal-backend/src/modules/consents/consents.service.ts:343` expireProfessionalConsents()
- Lue par : `wisal-backend/src/modules/account/account.erasure.ts:94` eraseAccountData(), `wisal-backend/src/modules/account/account.service.ts:290` exportRequests(), `wisal-backend/src/modules/consents/consents.service.ts:81` everAccepted(), `wisal-backend/src/modules/consents/consents.service.ts:163` followRename(), `wisal-backend/src/modules/consents/consents.service.ts:215` active(), `wisal-backend/src/modules/consents/consents.service.ts:216` activeConsents(), `wisal-backend/src/modules/consents/consents.service.ts:226` acceptedOrganizations(), `wisal-backend/src/modules/consents/consents.service.ts:448` consentsOf(), `wisal-backend/src/modules/consents/consents.service.ts:480` wasConcerned(), `wisal-backend/src/modules/consents/partners.service.ts:22` listPartners(), `wisal-backend/src/modules/leads/leads.parcours.ts:103` journeys(), `wisal-backend/src/modules/projets/projets.service.ts:80` ownerDetail()
- Routes (profondeur ≤ 1) : `GET /api/admin/partners`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx`, `wisal-admin/src/components/crm/consents.tsx`
- Tâches : —
- Migrations : 0060_accords_invitations.sql

## organization_invitations

Source : `wisal-backend/src/db/schema.ts:1144` · constante Drizzle `organizationInvitations`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| organization_id | uuid | non nul | organizations.id (onDelete cascade) |
| email | text | non nul |  |
| role | enum member_role | non nul |  |
| token_hash | text | non nul |  |
| invited_by_id | uuid |  | users.id (onDelete set null) |
| expires_at | timestamp | non nul |  |
| last_sent_at | timestamp | non nul, défaut |  |
| send_count | integer | non nul, défaut |  |
| accepted_at | timestamp |  |  |
| cancelled_at | timestamp |  |  |

Index et contraintes : uniqueIndex `organization_invitations_token_uq`, uniqueIndex `organization_invitations_open_uq`, index `organization_invitations_email_idx`, check `organization_invitations_email_ck`, check `organization_invitations_role_ck`, check `organization_invitations_sends_ck`, check `organization_invitations_end_ck`

- Écrite par : `wisal-backend/src/modules/account/account.service.ts:439` anonymizeAccount(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:64` issue(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:122` cancelInvitation(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:167` acceptInvitation(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:197` cancelInvitationsBy(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:202` cancelInvitationsFrom(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:207` cancelAdminInvitationsBy(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:212` purgeEndedInvitations(), `wisal-backend/src/modules/organizations/organizations.members.ts:156` detachMember()
- Lue par : `wisal-backend/src/modules/account/account.service.ts:350` exportData(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:32` open(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:109` ofOrg(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:133` listInvitations(), `wisal-backend/src/modules/organizations/organizations.invitations.ts:156` viewInvitation()
- Routes (profondeur ≤ 1) : `POST /api/invitations/view`, `POST /api/invitations/accept`, `GET /api/account/organizations/:id/invitations`, `DELETE /api/account/organizations/:id/invitations/:invitationId`, `GET /api/account/export`, `DELETE /api/admin/accounts/organizations/:id/invitations/:invitationId`
- Site : `wisal-front/src/components/account/invitation.tsx`, `wisal-front/src/components/introuvable.tsx`, `wisal-front/src/app/espace/profil/page.tsx` · Admin : `wisal-admin/src/components/accounts/accounts.tsx`
- Tâches : `content-trash-purge`
- Migrations : 0060_accords_invitations.sql

## ad_campaigns

Source : `wisal-backend/src/db/schema.ts:1179` · constante Drizzle `adCampaigns`

| Colonne | Type | Contraintes | Référence |
|---|---|---|---|
| id | uuid | PK, défaut |  |
| advertiser_name | text | non nul |  |
| organization_id | uuid |  | organizations.id |
| placement | text | non nul |  |
| title | text | non nul |  |
| text | text |  |  |
| image_key | text |  |  |
| href | text | non nul |  |
| rubric | enum rubric |  |  |
| starts_at | timestamp | non nul |  |
| ends_at | timestamp | non nul |  |
| priority | integer | non nul, défaut |  |
| active | boolean | non nul, défaut |  |
| impressions | integer | non nul, défaut |  |
| clicks | integer | non nul, défaut |  |
| created_by_id | uuid |  |  |

Index et contraintes : index `ad_campaigns_serving_idx`

- Écrite par : `wisal-backend/src/modules/ads/ads.routes.ts:29` adsRouter(), `wisal-backend/src/modules/ads/ads.routes.ts:87` createCampaign(), `wisal-backend/src/modules/ads/ads.routes.ts:103` updateCampaign(), `wisal-backend/src/modules/demo/demo.service.ts:133` purgeExamples()
- Lue par : `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:108` usagesOf(), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:125` usageCounts()
- Routes (profondeur ≤ 1) : `GET /api/ads`, `GET /api/ads/:id/click`, `GET /api/admin/ads`, `POST /api/admin/ads`, `PATCH /api/admin/ads/:id`, `POST /api/admin/demo-data/purge`
- Site : `wisal-front/src/components/introuvable.tsx` · Admin : `wisal-admin/src/app/(admin)/publicites/page.tsx`, `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx`
- Tâches : —
- Migrations : 0012_alerts_newsletter_ads.sql, 0031_lead_rubric_account.sql

## Types énumérés

- `academy_course_status` : draft, pending_review, published, rejected, archived — `wisal-backend/src/db/schema/academy.ts:19`
- `academy_format` : in_person, live_online, elearning — `wisal-backend/src/db/schema/academy.ts:20`
- `academy_session_status` : scheduled, cancelled — `wisal-backend/src/db/schema/academy.ts:21`
- `academy_registration_status` : confirmed, waitlisted, cancelled, attended, no_show, pending_payment — `wisal-backend/src/db/schema/academy.ts:23`
- `candidate_visibility` : applications_only, searchable, hidden — `wisal-backend/src/db/schema/career.ts:23`
- `application_status` : submitted, viewed, shortlisted, interview, offer, hired, rejected, withdrawn — `wisal-backend/src/db/schema/career.ts:25`
- `campus_event_status` : draft, published, archived — `wisal-backend/src/db/schema/career.ts:126`
- `media_kind` : image, video — `wisal-backend/src/db/schema/contenu.ts:43`
- `media_origine` : televerse, ia, capture — `wisal-backend/src/db/schema/contenu.ts:45`
- `pro_rubric` : design, build — `wisal-backend/src/db/schema/designbuild.ts:20`
- `pro_profile_status` : draft, pending, published, rejected, suspended — `wisal-backend/src/db/schema/designbuild.ts:22`
- `pro_price_unit` : per_m2, per_project, per_day — `wisal-backend/src/db/schema/designbuild.ts:24`
- `project_status` : received, forwarded, quoted, in_progress, completed, cancelled — `wisal-backend/src/db/schema/designbuild.ts:26`
- `project_forward_status` : sent, viewed, quoted, declined — `wisal-backend/src/db/schema/designbuild.ts:28`
- `inspiration_status` : draft, published — `wisal-backend/src/db/schema/designbuild.ts:185`
- `lab_order_status` : sent, received, in_production, try_in, shipped, delivered, cancelled — `wisal-backend/src/db/schema/lab.ts:60`
- `team_notification_category` : new_lead, overdue_callback, chat_message, daily_summary, map_quota, email_quota, weekly_report, backup_alert, moderation_queue, system_alert, payment_refund — `wisal-backend/src/db/schema/notif.ts:19`
- `team_email_outcome` : sent, skipped_disabled, skipped_no_recipients — `wisal-backend/src/db/schema/notif.ts:22`
- `email_delivery_status` : queued, sent, failed, deferred, delivered, bounced, complained, delivery_failed, suppressed — `wisal-backend/src/db/schema/notif.ts:60`
- `promotion_kind` : sponsored, editorial — `wisal-backend/src/db/schema/notif.ts:106`
- `promotion_status` : active, paused, ended — `wisal-backend/src/db/schema/notif.ts:107`
- `payment_provider` : cmi — `wisal-backend/src/db/schema/payments.ts:18`
- `payable_type` : supply_order, credit_pack, promotion, academy_registration — `wisal-backend/src/db/schema/payments.ts:19`
- `payment_status` : created, paid, failed, expired, cancelled, refunded — `wisal-backend/src/db/schema/payments.ts:25`
- `supply_product_status` : draft, active, archived — `wisal-backend/src/db/schema/supply.ts:32`
- `supply_promo_kind` : percent, fixed — `wisal-backend/src/db/schema/supply.ts:121`
- `supply_order_status` : pending, confirmed, shipped, delivered, cancelled — `wisal-backend/src/db/schema/supply.ts:215`
- `supply_payment_method` : cod, cmi — `wisal-backend/src/db/schema/supply.ts:216`
- `supply_payment_state` : unpaid, pending, paid, failed, refunded — `wisal-backend/src/db/schema/supply.ts:217`
- `tag_facet` : specialty, skill, theme, clinical_use, space — `wisal-backend/src/db/schema/tags.ts:21`
- `tag_status` : active, archived — `wisal-backend/src/db/schema/tags.ts:22`
- `tag_target` : listing, candidate, course, page, product, inspiration — `wisal-backend/src/db/schema/tags.ts:24`
- `tag_link_origin` : manual, derived — `wisal-backend/src/db/schema/tags.ts:26`
- `crm_label_color` : blue, green, orange, red, purple, gray — `wisal-backend/src/db/schema/tags.ts:100`
- `taxonomy_status` : active, archived — `wisal-backend/src/db/schema/taxonomy.ts:10`
- `visuel_statut` : en_attente, en_cours, proposee, validee, rejetee, echec — `wisal-backend/src/db/schema/visuels.ts:15`
- `account_type` : practitioner, agency, owner, un local
  , , // repreneur
  , , // fournisseur
  , , // laboratoire de prothèse
  , , // organisme de formation
  , , // annonceur
  , , // candidat (Career)
  , , // étudiant (Campus)
  , , // architecte / entreprise de travaux (Aménagement, Travaux) : profil pro créé après l — `wisal-backend/src/db/schema.ts:39`
- `verification_status` : pending, approved, rejected — `wisal-backend/src/db/schema.ts:53`
- `user_kind` : customer, staff — `wisal-backend/src/db/schema.ts:54`
- `user_status` : pending_email, active, disabled — `wisal-backend/src/db/schema.ts:55`
- `otp_purpose` : verify_email, reset_password, login, login_code — `wisal-backend/src/db/schema.ts:158`
- `organization_type` : cabinet, agency, supplier, lab, training_org, advertiser, design_firm, contractor — `wisal-backend/src/db/schema.ts:179`
- `member_role` : owner, admin, member — `wisal-backend/src/db/schema.ts:189`
- `credit_reason` : welcome, referral_sponsor, referral_referee, purchase, admin_adjustment, spend, refund — `wisal-backend/src/db/schema.ts:228`
- `outbox_status` : pending, done, failed — `wisal-backend/src/db/schema.ts:293`
- `rubric` : immo, transfer, finance, equip, career, academy, design, build, supply, campus, lab, media, account — `wisal-backend/src/db/schema.ts:329`
- `stage_kind` : open, won, lost — `wisal-backend/src/db/schema.ts:346`
- `lead_event_type` : created, stage_changed, assigned, note, call, email, whatsapp, transferred_to_partner, sla_escalated, invoiced, un lead perdu arrivée à échéance : le lead revient à l, recontact_due — `wisal-backend/src/db/schema.ts:461`
- `listing_status` : draft, pending_review, published, rejected, expired, archived — `wisal-backend/src/db/schema.ts:517`
- `contact_mode` : wisal, direct — `wisal-backend/src/db/schema.ts:518`
- `report_status` : open, resolved, dismissed — `wisal-backend/src/db/schema.ts:654`
- `access_request_status` : requested, prequalified, approved, declined — `wisal-backend/src/db/schema.ts:677`
- `scan_status` : pending, clean, infected, skipped — `wisal-backend/src/db/schema.ts:716`
- `product_condition` : new, demo, refurbished, used — `wisal-backend/src/db/schema.ts:781`
- `price_mode` : shown, from, quote — `wisal-backend/src/db/schema.ts:782`
- `product_status` : draft, pending_review, published, rejected, archived — `wisal-backend/src/db/schema.ts:783`
- `seller_type` : wisal, practitioner — `wisal-backend/src/db/schema.ts:784`
- `product_source` : wisal, all_medical_dental — `wisal-backend/src/db/schema.ts:785`
- `cms_page_type` : page, article, guide, faq, city, legal — `wisal-backend/src/db/schema.ts:857`
- `cms_status` : draft, scheduled, published, archived — `wisal-backend/src/db/schema.ts:858`
- `cms_locale` : fr, ar, en — `wisal-backend/src/db/schema.ts:860`
- `conversation_status` : open, closed — `wisal-backend/src/db/schema.ts:999`
- `alert_frequency` : daily, weekly — `wisal-backend/src/db/schema.ts:1037`
- `subscriber_status` : pending, confirmed, unsubscribed — `wisal-backend/src/db/schema.ts:1058`
