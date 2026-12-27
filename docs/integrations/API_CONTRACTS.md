# Contrats d'API (registre complet)

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@aba6f17, wisal-front@e44e1f1, wisal-admin@1577adf, wisal-Deploy@a9efd8b). Ne pas modifier à la main : relancer `wisal graph`.

695 routes montées. Colonnes : authentification (aucune / facultative / obligatoire), droits OpenFGA au montage (`requireRelation`) et dans le handler (`check`), validation Zod, tables atteintes (lecture/écriture, par les appels du handler), consommateurs. Spécification OpenAPI : **aucune n'existe** dans les dépôts ; voir `docs/integrations/API_CONSUMERS.md` pour la conformité des appels.

## Module academy (27)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/academy/meta` | aucune |  |  | academy_courses (lit), academy_sessions (lit), content_entries (lit) | 3 | 2 | `wisal-backend/src/modules/academy/academy.routes.ts:37` |
| GET | `/api/academy/courses` | aucune |  | query: catalogQuery | academy_courses (lit), organizations (lit), tag_links (lit), tags (lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:43` |
| GET | `/api/academy/courses/:slug` | facultative |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{2,200 | academy_courses (lit), academy_registrations (lit), academy_sessions (lit), organizations (lit), tags (référence), tag_links (lit) | 3 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:50` |
| GET | `/api/academy/courses/:id/contact-notice` | aucune |  | params: idParams | academy_courses (lit), organizations (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:57` |
| GET | `/api/academy/sitemap` | aucune |  |  | academy_courses (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:62` |
| POST | `/api/academy/sessions/:id/register` | obligatoire |  | params: idParams, body: registerSchema | academy_courses (lit), academy_registrations (écrit/lit), academy_sessions (écrit/lit), users (lit), leads (écrit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:69` |
| POST | `/api/academy/courses/:id/enroll` | obligatoire |  | params: idParams, body: registerSchema | academy_registrations (écrit), academy_courses (lit), users (lit), leads (écrit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:74` |
| POST | `/api/academy/registrations/:id/pay` | obligatoire |  | params: idParams | academy_courses (lit), academy_registrations (lit), academy_sessions (lit), payment_events (écrit), payments (écrit/lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:80` |
| GET | `/api/academy/my-registrations` | obligatoire |  |  | academy_courses (lit), academy_registrations (lit), academy_sessions (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:84` |
| POST | `/api/academy/registrations/:id/cancel` | obligatoire |  | params: idParams | academy_registrations (écrit/lit), academy_sessions (écrit/lit), payment_events (écrit), payments (écrit/lit), audit_logs (écrit), staff_notifications (écrit/lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:88` |
| GET | `/api/academy/manage/organizations` | obligatoire |  |  | memberships (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:94` |
| GET | `/api/academy/manage/courses` | obligatoire |  |  | academy_courses (lit), organizations (lit), academy_registrations (lit), payments (lit), memberships (lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:98` |
| POST | `/api/academy/manage/courses` | obligatoire |  | body: createCourseSchema | tags (référence), academy_courses (écrit), organizations (lit), tag_links (écrit), outbox (référence), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:104` |
| GET | `/api/academy/manage/courses/:id` | obligatoire |  | params: idParams | academy_registrations (lit), academy_sessions (lit), tags (référence), tag_links (lit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:112` |
| PATCH | `/api/academy/manage/courses/:id` | obligatoire |  | params: idParams, body: updateCourseSchema | tags (référence), academy_courses (écrit), tag_links (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:117` |
| POST | `/api/academy/manage/courses/:id/submit` | obligatoire |  | params: idParams | academy_courses (écrit), academy_sessions (lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:125` |
| POST | `/api/academy/manage/courses/:id/archive` | obligatoire |  | params: idParams | academy_courses (écrit), audit_logs (écrit), academy_registrations (lit), academy_sessions (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:129` |
| DELETE | `/api/academy/manage/courses/:id` | obligatoire |  | params: idParams | academy_courses (écrit/lit), outbox (référence), audit_logs (écrit), academy_registrations (lit), payments (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:134` |
| POST | `/api/academy/manage/courses/:id/sessions` | obligatoire |  | params: idParams, body: createSessionSchema | academy_sessions (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:139` |
| PATCH | `/api/academy/manage/sessions/:id` | obligatoire |  | params: idParams, body: updateSessionSchema | academy_registrations (lit), academy_sessions (écrit/lit), audit_logs (écrit), staff_notifications (écrit/lit), notifications (référence), academy_courses (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:143` |
| POST | `/api/academy/manage/sessions/:id/cancel` | obligatoire |  | params: idParams, body: cancelSessionSchema | academy_registrations (écrit/lit), academy_sessions (écrit), users (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:147` |
| GET | `/api/academy/manage/sessions/:id/registrations` | obligatoire |  | params: idParams | academy_registrations (lit), users (lit), academy_courses (lit), academy_sessions (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:151` |
| GET | `/api/academy/manage/sessions/:id/registrations.csv` | obligatoire |  | params: idParams | academy_registrations (lit), users (lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:156` |
| POST | `/api/academy/manage/registrations/:id/status` | obligatoire |  | params: idParams, body: registrationStatusSchema | academy_registrations (écrit/lit), academy_sessions (écrit/lit), payment_events (écrit), payments (écrit/lit), audit_logs (écrit), staff_notifications (écrit/lit) | 1 | 0 | `wisal-backend/src/modules/academy/academy.routes.ts:164` |
| GET | `/api/admin/academy/courses` | obligatoire | can_moderate | query: adminCourseQuery | academy_courses (lit), organizations (lit), users (lit) | 0 | 3 | `wisal-backend/src/modules/academy/academy.routes.ts:173` |
| GET | `/api/admin/academy/sessions` | obligatoire | can_moderate | query: adminSessionsQuery | academy_courses (lit), academy_registrations (lit), academy_sessions (lit), organizations (lit) | 0 | 2 | `wisal-backend/src/modules/academy/academy.routes.ts:187` |
| POST | `/api/admin/academy/courses/:id/decision` | obligatoire | can_moderate | params: idParams, body: decisionSchema | academy_courses (écrit/lit), users (lit), audit_logs (écrit), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/academy/academy.routes.ts:191` |

## Module account (18)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/account/usages` | obligatoire |  |  | academy_registrations (référence), candidate_profiles (référence), job_applications (référence), lab_orders (référence), listings (référence), products (référence) | 2 | 0 | `wisal-backend/src/modules/account/account.routes.ts:24` |
| PATCH | `/api/account/profile` | obligatoire |  | body: auMoinsUnChamp(z.strictObject({ firstName: nameEdit, lastName: nameEdit, p | sessions (référence), users (écrit/lit), academy_courses (écrit), products (écrit), pro_profiles (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/account/account.routes.ts:29` |
| POST | `/api/account/password` | obligatoire |  | body: z.strictObject({ currentPassword: z.string().min(1).max(128), newPassword: | sessions (écrit/lit), users (écrit/lit), trusted_devices (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/account/account.routes.ts:33` |
| GET | `/api/account/sessions` | obligatoire |  |  | sessions (lit) | 2 | 1 | `wisal-backend/src/modules/account/account.routes.ts:38` |
| DELETE | `/api/account/sessions/:id` | obligatoire |  | params: idParams | sessions (lit) | 1 | 1 | `wisal-backend/src/modules/account/account.routes.ts:41` |
| POST | `/api/account/organizations` | obligatoire |  | body: z.strictObject({ type: z.enum(['cabinet', 'agency', 'supplier', 'lab', 'tr | memberships (écrit), organizations (écrit), users (lit), idempotency_keys (écrit/lit), outbox (référence), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/account/account.routes.ts:46` |
| PATCH | `/api/account/organizations/:id` | obligatoire |  | params: idParams, body: z.strictObject({ name: nameEdit, city: z.string().trim() | listings (lit), organizations (écrit/lit), users (lit), partners (lit), audit_logs (écrit), academy_courses (écrit) | 2 | 0 | `wisal-backend/src/modules/account/account.routes.ts:47` |
| GET | `/api/account/organizations/:id/members` | obligatoire |  | params: idParams | memberships (lit), users (lit) | 0 | 0 | `wisal-backend/src/modules/account/account.routes.ts:50` |
| POST | `/api/account/organizations/:id/members` | obligatoire |  | params: idParams, body: z.strictObject({ email, role: z.enum(['admin', 'member'] | idempotency_keys (écrit/lit), memberships (lit), organization_invitations (écrit/lit), organizations (lit), users (lit) | 0 | 0 | `wisal-backend/src/modules/account/account.routes.ts:54` |
| GET | `/api/account/organizations/:id/invitations` | obligatoire |  | params: idParams | organization_invitations (lit), memberships (lit) | 0 | 0 | `wisal-backend/src/modules/account/account.routes.ts:58` |
| POST | `/api/account/organizations/:id/invitations/:invitationId/resend` | obligatoire |  | params: invitationParams | idempotency_keys (écrit/lit), memberships (lit), organization_invitations (lit) | 0 | 0 | `wisal-backend/src/modules/account/account.routes.ts:62` |
| DELETE | `/api/account/organizations/:id/invitations/:invitationId` | obligatoire |  | params: invitationParams | organization_invitations (écrit), audit_logs (écrit), memberships (lit) | 0 | 0 | `wisal-backend/src/modules/account/account.routes.ts:66` |
| DELETE | `/api/account/organizations/:id/members/:memberId` | obligatoire |  | params: z.object({ id: z.uuid(), memberId: z.uuid() | listings (référence), memberships (écrit), organization_invitations (écrit), organization_recruiters (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/account/account.routes.ts:70` |
| POST | `/api/account/verification` | obligatoire |  | body: z.strictObject({ professionalNumber: z.string().trim().min(3).max(40) | users (écrit/lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/account/account.routes.ts:75` |
| GET | `/api/account/export` | obligatoire |  |  | academy_registrations (référence), candidate_profiles (lit), conversations (référence), credit_transactions (lit), documents (lit), job_applications (lit) | 2 | 0 | `wisal-backend/src/modules/account/account.routes.ts:80` |
| DELETE | `/api/account` | obligatoire |  | body: z.strictObject({ password: z.string().min(1).max(128), confirm: z.literal( | users (lit), candidate_profiles (écrit), email_deliveries (écrit), lab_profiles (écrit), newsletter_subscribers (écrit), saved_searches (écrit) | 1 | 0 | `wisal-backend/src/modules/account/account.routes.ts:85` |
| GET | `/api/admin/verifications` | obligatoire | can_moderate | query: z.object({ status: z.enum(['pending', 'approved', 'rejected']).default('p | users (lit), staff_notifications (lit) | 1 | 1 | `wisal-backend/src/modules/account/account.routes.ts:95` |
| POST | `/api/admin/verifications/:id` | obligatoire | can_moderate | params: idParams, body: z.strictObject({ decision: z.enum(['approve', 'reject']) | users (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/account/account.routes.ts:98` |

## Module admin (12)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/overview` | obligatoire | can_access_admin |  | access_requests (lit), leads (lit), lead_stages (lit), listings (lit), organizations (lit), products (lit) | 1 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:17` |
| GET | `/api/admin/staff` | obligatoire | can_manage_users |  | staff_grants (lit), staff_role_members (lit), staff_roles (lit), users (lit) | 1 | 3 | `wisal-backend/src/modules/admin/admin.routes.ts:22` |
| POST | `/api/admin/staff` | obligatoire | can_manage_users | body: z.strictObject({ email, firstName: z.string().trim().min(1).max(80), lastN | users (écrit/lit), audit_logs (écrit), staff_grants (écrit/lit) | 1 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:25` |
| POST | `/api/admin/staff/:id/invite` | obligatoire | can_manage_users | params: idParams | users (lit), idempotency_keys (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:29` |
| PUT | `/api/admin/staff/:id/access` | obligatoire | can_manage_users | params: idParams, body: z.strictObject({ relations, roleIds: z.array(z.uuid()).m | staff_role_members (écrit/lit), staff_roles (lit), users (lit), staff_grants (lit), outbox (référence) | 0 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:33` |
| POST | `/api/admin/staff/:id/mfa-reset` | obligatoire | can_manage_users | params: idParams | recovery_codes (écrit), users (écrit), sessions (écrit) | 0 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:37` |
| GET | `/api/admin/roles` | obligatoire | can_manage_users |  | staff_role_members (lit), staff_roles (lit) | 1 | 2 | `wisal-backend/src/modules/admin/admin.routes.ts:44` |
| POST | `/api/admin/roles` | obligatoire | can_manage_users | body: roleBody | staff_role_members (lit), staff_roles (écrit/lit), users (lit), staff_grants (lit), outbox (référence), audit_logs (écrit) | 1 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:47` |
| PUT | `/api/admin/roles/:id` | obligatoire | can_manage_users | params: idParams, body: roleBody | staff_role_members (lit), staff_roles (écrit/lit), users (lit), staff_grants (lit), outbox (référence), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:50` |
| GET | `/api/admin/users` | obligatoire | can_manage_users | query: usersQuery | users (lit) | 1 | 2 | `wisal-backend/src/modules/admin/admin.routes.ts:63` |
| POST | `/api/admin/users/:id/status` | obligatoire | can_manage_users | params: idParams, body: z.strictObject({ status: z.enum(['active', 'disabled']), | users (écrit), sessions (écrit), lead_events (écrit), leads (écrit), organization_invitations (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:66` |
| GET | `/api/admin/audit` | obligatoire | can_manage_users | query: auditQuery | audit_logs (lit), users (lit) | 1 | 1 | `wisal-backend/src/modules/admin/admin.routes.ts:82` |

## Module admin-content (75)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/content/owners` | obligatoire | can_manage_wisal_content, can_manage_content | query: s.ownersQuery | memberships (lit), organizations (lit), users (lit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:53` |
| GET | `/api/admin/content/organizations` | obligatoire | can_manage_wisal_content, can_manage_content | query: s.organizationsQuery | organizations (lit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:57` |
| GET | `/api/admin/content/listings` | obligatoire | can_manage_wisal_content, can_manage_content | query: s.listingQuery | listings (lit), organizations (lit), users (lit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:63` |
| GET | `/api/admin/content/listings/export.csv` | obligatoire | can_manage_wisal_content, can_manage_content, can_manage_content* | query: s.listingQuery | listings (lit), organizations (lit), users (lit), audit_logs (écrit) | 0 | 5 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:66` |
| GET | `/api/admin/content/listings/:id` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams | listing_photos (lit), listings (lit), organizations (lit), users (lit), content_trash (lit), tags (référence) | 0 | 5 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:71` |
| POST | `/api/admin/content/listings` | obligatoire | can_manage_wisal_content, can_manage_content | body: s.createListingBody | listings (écrit), tags (référence), tag_links (écrit), users (lit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:74` |
| PATCH | `/api/admin/content/listings/:id` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: s.updateListingBody | listings (écrit/lit), memberships (lit), outbox (référence), tags (référence), tag_links (écrit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:78` |
| POST | `/api/admin/content/listings/:id/status` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: s.statusBody | listing_photos (lit), listings (écrit/lit), content_trash (lit), access_requests (écrit), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:82` |
| POST | `/api/admin/content/listings/:id/attribution` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: s.attributionBody | content_trash (écrit), listings (écrit/lit), memberships (lit), users (lit) | 0 | 0 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:86` |
| POST | `/api/admin/content/listings/:id/photos` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams | listings (lit), listing_photos (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:90` |
| DELETE | `/api/admin/content/listings/:id/photos/:photoId` | obligatoire | can_manage_wisal_content, can_manage_content | params: z.object({ id: z.uuid(), photoId: z.uuid() | listings (lit), listing_photos (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:98` |
| POST | `/api/admin/content/listings/:id/photos/order` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: z.strictObject({ ids: z.array(z.uuid()).min(1).max(20) | listings (lit), listing_photos (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:104` |
| DELETE | `/api/admin/content/listings/:id` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: s.trashBody | listings (écrit/lit), content_trash (écrit), access_requests (écrit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:111` |
| POST | `/api/admin/content/listings/:id/restore` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams | content_trash (écrit), listings (écrit/lit), users (lit), access_requests (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:115` |
| POST | `/api/admin/content/listings/bulk` | obligatoire | can_manage_wisal_content, can_manage_content | body: s.bulkBody | listings (écrit/lit), content_trash (écrit), listing_photos (lit), access_requests (écrit), users (lit), notifications (écrit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:119` |
| GET | `/api/admin/content/courses` | obligatoire | can_manage_wisal_content, can_manage_content* | query: s.courseQuery | academy_courses (lit), organizations (lit), users (lit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:136` |
| GET | `/api/admin/content/courses/export.csv` | obligatoire | can_manage_wisal_content, can_manage_content* | query: s.courseQuery | academy_courses (lit), organizations (lit), users (lit), audit_logs (écrit) | 0 | 5 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:139` |
| GET | `/api/admin/content/courses/:id` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams | academy_courses (lit), academy_sessions (lit), organizations (lit), users (lit), content_trash (lit), tags (référence) | 0 | 5 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:144` |
| POST | `/api/admin/content/courses` | obligatoire | can_manage_wisal_content, can_manage_content* | body: s.staffCreateCourseBody | academy_courses (écrit), organizations (lit), tags (référence), tag_links (écrit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:148` |
| PATCH | `/api/admin/content/courses/:id` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams, body: s.staffUpdateCourseBody | academy_courses (écrit), organizations (lit), tags (référence), tag_links (écrit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:152` |
| POST | `/api/admin/content/courses/:id/status` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams, body: s.statusBody | academy_courses (écrit), academy_sessions (lit), content_trash (lit), academy_registrations (lit), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:157` |
| DELETE | `/api/admin/content/courses/:id` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams, body: s.trashBody | academy_courses (écrit), academy_registrations (lit), academy_sessions (lit), content_trash (écrit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:161` |
| POST | `/api/admin/content/courses/:id/restore` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams | academy_courses (écrit), content_trash (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:166` |
| POST | `/api/admin/content/courses/bulk` | obligatoire | can_manage_wisal_content, can_manage_content* | body: s.bulkBody | academy_courses (écrit), content_trash (écrit), academy_sessions (lit), academy_registrations (lit), notifications (écrit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:170` |
| POST | `/api/admin/content/courses/:id/sessions` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams, body: createSessionSchema | academy_sessions (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:187` |
| PATCH | `/api/admin/content/sessions/:id` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams, body: updateSessionSchema | academy_sessions (lit), academy_registrations (lit), audit_logs (écrit), staff_notifications (écrit/lit), notifications (référence), academy_courses (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:191` |
| POST | `/api/admin/content/sessions/:id/cancel` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams, body: cancelSessionSchema | academy_sessions (lit), academy_registrations (écrit/lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:195` |
| DELETE | `/api/admin/content/pages/:id` | obligatoire | can_manage_wisal_content | params: idParams, body: s.trashBody | cms_pages (écrit/lit), content_trash (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:201` |
| POST | `/api/admin/content/pages/:id/restore` | obligatoire | can_manage_wisal_content | params: idParams | cms_pages (écrit), content_trash (écrit) | 0 | 0 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:204` |
| GET | `/api/admin/content/trash` | obligatoire | can_manage_wisal_content, can_manage_content* | query: s.trashQuery | content_trash (lit), users (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:209` |
| GET | `/api/admin/content/trash/retention` | obligatoire | can_manage_wisal_content |  |  | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:214` |
| POST | `/api/admin/content/trash/:id/restore` | obligatoire | can_manage_wisal_content, can_manage_content* | params: idParams | content_trash (lit), academy_courses (lit), listings (écrit/lit), cms_pages (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:217` |
| DELETE | `/api/admin/content/trash/:id` | obligatoire | can_manage_wisal_content, can_purge_content | params: idParams | content_trash (lit), listing_photos (lit), listings (écrit/lit), documents (référence), academy_courses (écrit), cms_pages (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:222` |
| GET | `/api/admin/content/history` | obligatoire | can_manage_wisal_content, can_manage_content* | query: s.historyQuery | academy_courses (lit), academy_sessions (lit), users (référence), audit_logs (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:225` |
| GET | `/api/admin/content/pros` | obligatoire | can_manage_wisal_content, can_manage_content | query: pros.proQuery | organizations (lit), pro_profiles (lit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:250` |
| GET | `/api/admin/content/pros/export.csv` | obligatoire | can_manage_wisal_content, can_manage_content, can_manage_content* | query: pros.proQuery | organizations (lit), pro_profiles (lit), audit_logs (écrit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:253` |
| GET | `/api/admin/content/pros/:id` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams | memberships (lit), organizations (lit), pro_photos (lit), pro_profiles (lit), users (lit), content_trash (lit) | 0 | 5 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:266` |
| POST | `/api/admin/content/pros` | obligatoire | can_manage_wisal_content, can_manage_content | body: pros.createProBody | memberships (écrit), organizations (écrit/lit), pro_profiles (écrit/lit), users (lit), outbox (référence), notifications (référence) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:269` |
| PATCH | `/api/admin/content/pros/:id` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: pros.updateProBody | pro_profiles (écrit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:273` |
| POST | `/api/admin/content/pros/:id/status` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: pros.proStatusBody | pro_profiles (écrit), content_trash (lit), notifications (référence), memberships (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:277` |
| POST | `/api/admin/content/pros/:id/photos` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams | pro_photos (écrit/lit), pro_profiles (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:281` |
| DELETE | `/api/admin/content/pros/:id/photos/:photoId` | obligatoire | can_manage_wisal_content, can_manage_content | params: z.object({ id: z.uuid(), photoId: z.uuid() | pro_photos (écrit), pro_profiles (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:288` |
| POST | `/api/admin/content/pros/:id/photos/order` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: z.strictObject({ ids: z.array(z.uuid()).min(1).max(20) | pro_photos (écrit/lit), pro_profiles (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:292` |
| DELETE | `/api/admin/content/pros/:id` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams, body: s.trashBody | organizations (lit), pro_profiles (écrit), content_trash (écrit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:296` |
| POST | `/api/admin/content/pros/:id/restore` | obligatoire | can_manage_wisal_content, can_manage_content | params: idParams | content_trash (écrit), pro_profiles (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:300` |
| POST | `/api/admin/content/pros/bulk` | obligatoire | can_manage_wisal_content, can_manage_content, can_manage_content* | body: pros.proBulkBody | organizations (lit), pro_profiles (écrit), content_trash (écrit), notifications (référence), memberships (lit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:304` |
| GET | `/api/admin/accounts/users` | obligatoire | can_manage_accounts | query: acc.usersQuery | users (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:58` |
| GET | `/api/admin/accounts/users/export.csv` | obligatoire | can_manage_accounts | query: acc.usersQuery | users (lit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:61` |
| GET | `/api/admin/accounts/users/:id` | obligatoire | can_manage_accounts | params: idParams | listings (lit), memberships (lit), organizations (lit), users (lit) | 0 | 3 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:74` |
| GET | `/api/admin/accounts/users/:id/history` | obligatoire | can_manage_accounts | params: idParams | audit_logs (lit), users (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:78` |
| POST | `/api/admin/accounts/users` | obligatoire | can_manage_accounts | body: acc.createUserBody | memberships (écrit), organizations (écrit), users (écrit), outbox (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:81` |
| PATCH | `/api/admin/accounts/users/:id` | obligatoire | can_manage_accounts | params: idParams, body: acc.updateUserBody | otp_codes (écrit), users (écrit), email_deliveries (écrit), trusted_devices (écrit), sessions (écrit), academy_courses (écrit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:85` |
| POST | `/api/admin/accounts/users/:id/status` | obligatoire | can_manage_accounts | params: idParams, body: acc.userStatusBody | users (écrit), sessions (écrit), organization_invitations (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:89` |
| POST | `/api/admin/accounts/users/:id/invite` | obligatoire | can_manage_accounts | params: idParams, body: z.strictObject({ | idempotency_keys (écrit/lit), otp_codes (écrit/lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:93` |
| POST | `/api/admin/accounts/users/:id/erase` | obligatoire | can_manage_accounts, can_erase_accounts | params: idParams, body: acc.eraseBody | candidate_profiles (écrit), email_deliveries (écrit), lab_profiles (écrit), newsletter_subscribers (écrit), saved_searches (écrit), favorites (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:98` |
| GET | `/api/admin/accounts/organizations` | obligatoire | can_manage_accounts | query: acc.orgsQuery | organizations (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:102` |
| GET | `/api/admin/accounts/organizations/export.csv` | obligatoire | can_manage_accounts | query: acc.orgsQuery | organizations (lit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:105` |
| GET | `/api/admin/accounts/organizations/:id` | obligatoire | can_manage_accounts | params: idParams | memberships (lit), organizations (lit), users (lit), organization_invitations (lit) | 0 | 4 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:118` |
| POST | `/api/admin/accounts/organizations` | obligatoire | can_manage_accounts | body: acc.createOrgBody | memberships (écrit), organizations (écrit), users (référence), idempotency_keys (écrit/lit), outbox (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:121` |
| PATCH | `/api/admin/accounts/organizations/:id` | obligatoire | can_manage_accounts | params: idParams, body: acc.updateOrgBody | organizations (écrit/lit), users (lit), partners (lit), lead_consents (lit), academy_courses (écrit), products (écrit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:125` |
| PUT | `/api/admin/accounts/organizations/:id/members` | obligatoire | can_manage_accounts | params: idParams, body: acc.memberBody | memberships (écrit/lit), users (lit), idempotency_keys (écrit/lit), organization_invitations (écrit), outbox (référence), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:129` |
| POST | `/api/admin/accounts/organizations/:id/invitations/:invitationId/resend` | obligatoire | can_manage_accounts | params: invitationParams | idempotency_keys (écrit/lit), memberships (lit), organization_invitations (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:136` |
| DELETE | `/api/admin/accounts/organizations/:id/invitations/:invitationId` | obligatoire | can_manage_accounts | params: invitationParams | organization_invitations (écrit), audit_logs (écrit), memberships (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:140` |
| DELETE | `/api/admin/accounts/organizations/:id/members/:userId` | obligatoire | can_manage_accounts | params: z.object({ id: z.uuid(), userId: z.uuid() | listings (référence), memberships (lit), organization_invitations (écrit), organization_recruiters (écrit), organizations (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:144` |
| GET | `/api/admin/ops/leads/export.csv` | obligatoire | can_access_admin, can_manage_leads | query: ops.leadsExportQuery | leads (lit), lead_stages (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:159` |
| POST | `/api/admin/ops/leads/bulk` | obligatoire | can_access_admin, can_manage_leads | body: ops.leadsBulkBody | lead_events (écrit), leads (écrit/lit), users (lit), lead_stages (lit), outbox (référence), notifications (écrit) | 0 | 2 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:165` |
| GET | `/api/admin/ops/supply-orders/export.csv` | obligatoire | can_access_admin, can_manage_orders | query: ops.ordersExportQuery | supply_orders (lit), leads (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:177` |
| POST | `/api/admin/ops/supply-orders/bulk` | obligatoire | can_access_admin, can_manage_orders | body: ops.ordersBulkBody | supply_order_events (écrit), supply_orders (écrit/lit), staff_notifications (écrit/lit), users (lit), supply_promo_codes (écrit), supply_promo_usages (écrit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:182` |
| GET | `/api/admin/ops/academy-registrations` | obligatoire | can_access_admin, can_moderate | query: ops.registrationsQuery | academy_courses (lit), academy_registrations (lit), users (lit), academy_sessions (lit), organizations (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:188` |
| GET | `/api/admin/ops/academy-registrations/export.csv` | obligatoire | can_access_admin, can_moderate | query: ops.registrationsQuery | academy_registrations (référence), academy_courses (référence), users (référence), academy_sessions (lit), organizations (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:192` |
| POST | `/api/admin/ops/academy-registrations/bulk` | obligatoire | can_access_admin, can_moderate | body: ops.registrationsBulkBody | academy_registrations (écrit/lit), academy_sessions (écrit/lit), payment_events (écrit), payments (écrit/lit), audit_logs (écrit), staff_notifications (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:197` |
| GET | `/api/admin/ops/job-applications` | obligatoire | can_access_admin, can_supervise_career | query: ops.applicationsQuery | job_applications (lit), listings (lit), organizations (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:203` |
| GET | `/api/admin/ops/job-applications/export.csv` | obligatoire | can_access_admin, can_supervise_career | query: ops.applicationsQuery | job_applications (référence), listings (référence), organizations (référence), users (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:207` |
| GET | `/api/admin/ops/payments/export.csv` | obligatoire | can_access_admin, can_manage_orders | query: ops.paymentsExportQuery | payments (lit), leads (référence) | 0 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:214` |
| GET | `/api/admin/journal` | obligatoire | can_view_audit | query: ops.journalQuery | audit_logs (lit), users (référence) | 1 | 1 | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:224` |

## Module ads (5)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/ads` | aucune |  | query: z.object({ placement, rubric: z.enum(RUBRICS).optional() | media_assets (lit), ad_campaigns (écrit/lit) | 0 | 0 | `wisal-backend/src/modules/ads/ads.routes.ts:32` |
| GET | `/api/ads/:id/click` | aucune |  | params: z.object({ id: z.uuid() | ad_campaigns (écrit) | 0 | 0 | `wisal-backend/src/modules/ads/ads.routes.ts:63` |
| GET | `/api/admin/ads` | obligatoire | can_edit_content |  | ad_campaigns (lit) | 1 | 2 | `wisal-backend/src/modules/ads/ads.routes.ts:91` |
| POST | `/api/admin/ads` | obligatoire | can_edit_content | body: createCampaign | idempotency_keys (écrit/lit), audit_logs (lit), media_assets (lit), ad_campaigns (écrit) | 1 | 1 | `wisal-backend/src/modules/ads/ads.routes.ts:94` |
| PATCH | `/api/admin/ads/:id` | obligatoire | can_edit_content | params: z.object({ id: z.uuid() | audit_logs (lit), media_assets (lit), ad_campaigns (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/ads/ads.routes.ts:104` |

## Module alerts (4)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/alerts` | obligatoire |  |  | saved_searches (lit) | 1 | 0 | `wisal-backend/src/modules/alerts/alerts.routes.ts:17` |
| POST | `/api/alerts` | obligatoire |  | body: alertInput | idempotency_keys (écrit/lit), saved_searches (écrit/lit) | 1 | 0 | `wisal-backend/src/modules/alerts/alerts.routes.ts:20` |
| PATCH | `/api/alerts/:id` | obligatoire |  | params: idParams, body: auMoinsUnChamp(z.strictObject({ active: z.boolean(), fre | saved_searches (écrit) | 2 | 0 | `wisal-backend/src/modules/alerts/alerts.routes.ts:21` |
| DELETE | `/api/alerts/:id` | obligatoire |  | params: idParams | saved_searches (écrit) | 2 | 0 | `wisal-backend/src/modules/alerts/alerts.routes.ts:26` |

## Module auth (20)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/auth/csrf` | aucune |  |  |  | 2 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:12` |
| POST | `/api/auth/register` | aucune |  | body: registerSchema |  | 2 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:13` |
| POST | `/api/auth/verify-email` | aucune |  | body: verifyEmailSchema |  | 3 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:14` |
| POST | `/api/auth/resend-verification` | aucune |  | body: resendSchema |  | 4 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:15` |
| POST | `/api/auth/login` | aucune |  | body: loginSchema |  | 4 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:16` |
| POST | `/api/auth/login/verify` | aucune |  | body: secondStepSchema |  | 2 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:17` |
| POST | `/api/auth/login/resend` | aucune |  |  |  | 1 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:18` |
| POST | `/api/auth/login/code` | aucune |  | body: loginCodeRequestSchema |  | 3 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:20` |
| POST | `/api/auth/login/code/verify` | aucune |  | body: loginCodeVerifySchema |  | 2 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:21` |
| POST | `/api/auth/mfa/setup` | obligatoire |  |  |  | 0 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:22` |
| POST | `/api/auth/mfa/enable` | obligatoire |  | body: secondStepSchema |  | 0 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:23` |
| POST | `/api/auth/google` | aucune |  | body: googleSchema |  | 5 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:24` |
| POST | `/api/auth/google/complete` | aucune |  | body: googleCompleteSchema |  | 1 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:25` |
| POST | `/api/auth/refresh` | aucune |  | query: refreshQuery |  | 2 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:26` |
| POST | `/api/auth/logout` | aucune |  |  |  | 2 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:27` |
| POST | `/api/auth/logout-all` | obligatoire |  |  |  | 2 | 1 | `wisal-backend/src/modules/auth/auth.routes.ts:28` |
| POST | `/api/auth/forgot-password` | aucune |  | body: forgotSchema |  | 2 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:29` |
| POST | `/api/auth/reset-password` | aucune |  | body: resetSchema |  | 2 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:30` |
| GET | `/api/auth/me` | obligatoire |  |  |  | 3 | 2 | `wisal-backend/src/modules/auth/auth.routes.ts:31` |
| POST | `/api/auth/accept-terms` | obligatoire |  |  |  | 2 | 0 | `wisal-backend/src/modules/auth/auth.routes.ts:33` |

## Module automations (20)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/account/notification-preferences` | obligatoire |  |  | email_suppressions (lit), newsletter_subscribers (lit), users (lit), notification_preferences (lit) | 2 | 0 | `wisal-backend/src/modules/automations/automations.routes.ts:117` |
| PUT | `/api/account/notification-preferences` | obligatoire |  | body: prefsBody | email_suppressions (écrit), newsletter_subscribers (écrit/lit), notification_preferences (écrit), users (lit) | 2 | 0 | `wisal-backend/src/modules/automations/automations.routes.ts:120` |
| GET | `/api/account/listings/:id` | obligatoire |  | params: idParams | listings (lit) | 1 | 0 | `wisal-backend/src/modules/automations/automations.routes.ts:132` |
| POST | `/api/account/listings/:id/renew` | obligatoire |  | params: idParams | listings (lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/automations/automations.routes.ts:137` |
| GET | `/api/admin/automations` | obligatoire | can_access_admin |  | automation_sends (lit), email_deliveries (lit), settings (lit), automation_rules (lit) | 1 | 1 | `wisal-backend/src/modules/automations/automations.routes.ts:26` |
| GET | `/api/admin/automations/settings` | obligatoire | can_access_admin |  |  | 0 | 3 | `wisal-backend/src/modules/automations/automations.routes.ts:30` |
| PUT | `/api/admin/automations/settings/:key` | obligatoire | can_access_admin, can_manage_notifications | params: z.object({ key: z.enum(['guards', 'welcomeTips']) | automation_settings (écrit), audit_logs (écrit) | 0 | 3 | `wisal-backend/src/modules/automations/automations.routes.ts:33` |
| GET | `/api/admin/automations/newsletter` | obligatoire | can_access_admin |  | newsletter_drafts (lit) | 0 | 5 | `wisal-backend/src/modules/automations/automations.routes.ts:43` |
| PUT | `/api/admin/automations/newsletter/:id` | obligatoire | can_access_admin, can_manage_notifications | params: idParams, body: emailTemplateSchema | newsletter_drafts (écrit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/automations/automations.routes.ts:46` |
| POST | `/api/admin/automations/newsletter/:id/:decision` | obligatoire | can_access_admin, can_manage_notifications | params: z.object({ id: z.uuid(), decision: z.enum(['approve', 'discard', 'send'] | newsletter_drafts (écrit), settings (lit), newsletter_subscribers (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/automations/automations.routes.ts:49` |
| GET | `/api/admin/automations/:key` | obligatoire | can_access_admin | params: keyParams | automation_sends (lit) | 0 | 2 | `wisal-backend/src/modules/automations/automations.routes.ts:53` |
| PATCH | `/api/admin/automations/:key` | obligatoire | can_access_admin, can_manage_notifications | params: keyParams, body: patchBody | automation_rules (écrit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/automations/automations.routes.ts:64` |
| DELETE | `/api/admin/automations/:key` | obligatoire | can_access_admin, can_manage_notifications | params: keyParams | automation_rules (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/automations/automations.routes.ts:67` |
| PUT | `/api/admin/automations/:key/template` | obligatoire | can_access_admin, can_manage_notifications | params: keyParams, body: emailTemplateSchema | email_templates (lit) | 0 | 2 | `wisal-backend/src/modules/automations/automations.routes.ts:71` |
| DELETE | `/api/admin/automations/:key/template` | obligatoire | can_access_admin, can_manage_notifications | params: keyParams | email_templates (écrit) | 0 | 1 | `wisal-backend/src/modules/automations/automations.routes.ts:75` |
| PUT | `/api/admin/automations/:key/template/:variant` | obligatoire | can_access_admin, can_manage_notifications | params: variantParams, body: emailTemplateSchema | email_templates (lit) | 0 | 1 | `wisal-backend/src/modules/automations/automations.routes.ts:81` |
| DELETE | `/api/admin/automations/:key/template/:variant` | obligatoire | can_access_admin, can_manage_notifications | params: variantParams | email_templates (écrit) | 0 | 0 | `wisal-backend/src/modules/automations/automations.routes.ts:85` |
| POST | `/api/admin/automations/:key/preview` | obligatoire | can_access_admin | params: keyParams, body: previewBody | automation_rules (lit) | 0 | 2 | `wisal-backend/src/modules/automations/automations.routes.ts:91` |
| GET | `/api/admin/automations/:key/sends` | obligatoire | can_access_admin | params: keyParams | automation_sends (lit) | 0 | 0 | `wisal-backend/src/modules/automations/automations.routes.ts:95` |
| POST | `/api/admin/automations/:key/run` | obligatoire | can_access_admin, can_manage_notifications | params: keyParams | automation_sends (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/automations/automations.routes.ts:100` |

## Module career (46)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/career/meta` | aucune |  |  | settings (lit), content_entries (lit) | 3 | 0 | `wisal-backend/src/modules/career/career.routes.ts:68` |
| GET | `/api/career/jobs` | aucune |  | query: searchJobsQuery | listings (lit), organizations (lit), listing_promotions (lit), promotion_orders (référence), settings (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:86` |
| GET | `/api/career/jobs/for-me` | obligatoire |  | query: z.object({ limit: z.coerce.number().int().min(1).max(12).default(6) | tag_links (lit), tags (lit), academy_courses (lit), cms_pages (lit), inspirations (lit), listings (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:114` |
| GET | `/api/career/jobs/:slug` | facultative |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{3,120 | listings (lit), organizations (lit), tags (référence), listing_photos (lit), tag_links (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:119` |
| GET | `/api/career/profile` | obligatoire |  |  | candidate_profiles (lit), tags (référence), documents (lit), tag_links (lit) | 4 | 0 | `wisal-backend/src/modules/career/career.routes.ts:129` |
| PUT | `/api/career/profile` | obligatoire |  | body: profileSchema | tags (référence), candidate_profiles (écrit), tag_links (écrit), audit_logs (écrit), documents (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:134` |
| POST | `/api/career/profile/cv` | obligatoire |  |  | candidate_profiles (écrit), documents (écrit), job_applications (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:144` |
| DELETE | `/api/career/profile/cv` | obligatoire |  |  | candidate_profiles (écrit), documents (référence), job_applications (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:149` |
| GET | `/api/career/profile/cv/link` | obligatoire |  |  | candidate_profiles (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:154` |
| GET | `/api/career/profile/unlocks` | obligatoire |  |  | cv_unlocks (lit), organizations (lit), users (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:160` |
| POST | `/api/career/jobs/:id/apply` | obligatoire |  | params: idParams | job_application_events (écrit), job_applications (écrit/lit), listings (écrit), documents (écrit), notifications (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:164` |
| GET | `/api/career/jobs/:id/my-application` | obligatoire |  | params: idParams | job_applications (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:169` |
| GET | `/api/career/applications` | obligatoire |  |  | job_applications (lit), listings (lit), organizations (lit) | 3 | 0 | `wisal-backend/src/modules/career/career.routes.ts:173` |
| POST | `/api/career/applications/:id/withdraw` | obligatoire |  | params: idParams | job_applications (lit), job_application_events (écrit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:177` |
| GET | `/api/career/my-jobs` | obligatoire |  |  | job_applications (lit), listings (lit), memberships (lit), organization_recruiters (lit), access_requests (lit), listing_promotions (lit) | 4 | 0 | `wisal-backend/src/modules/career/career.routes.ts:183` |
| POST | `/api/career/my-jobs` | obligatoire |  | body: createJobSchema | tags (référence), listings (écrit), tag_links (écrit), users (lit), memberships (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:187` |
| GET | `/api/career/my-jobs/:id` | obligatoire |  | params: idParams | listings (écrit/lit), organizations (lit), tags (référence), listing_photos (lit), tag_links (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:196` |
| PATCH | `/api/career/my-jobs/:id` | obligatoire |  | params: idParams, body: updateJobSchema | tags (référence), listings (écrit/lit), tag_links (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:201` |
| POST | `/api/career/my-jobs/:id/submit` | obligatoire |  | params: idParams | listing_photos (lit), listings (écrit), audit_logs (écrit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:210` |
| POST | `/api/career/my-jobs/:id/renew` | obligatoire |  | params: idParams | listings (écrit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:216` |
| POST | `/api/career/my-jobs/:id/archive` | obligatoire |  | params: idParams | listings (écrit), access_requests (écrit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:221` |
| POST | `/api/career/my-jobs/:id/republish` | obligatoire |  | params: idParams | listing_photos (lit), listings (écrit), audit_logs (écrit), organizations (lit), content_trash (lit), access_requests (écrit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:227` |
| DELETE | `/api/career/my-jobs/:id` | obligatoire |  | params: idParams | listings (lit), documents (référence), listing_photos (lit), promotion_orders (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:234` |
| GET | `/api/career/my-jobs/:id/applications` | obligatoire |  | params: idParams, query: z.object({ status: z.enum(Object.keys(APPLICATION_STATU | listings (lit), candidate_profiles (lit), job_applications (lit), users (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:242` |
| GET | `/api/career/my-jobs/:id/matches` | obligatoire |  | params: idParams | listings (lit), candidate_profiles (lit), cv_unlocks (lit), tag_links (référence), users (lit), tags (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:254` |
| GET | `/api/career/recommended-jobs` | obligatoire |  |  | candidate_profiles (lit), job_applications (lit), listings (lit), organizations (lit), tag_links (référence), tags (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:260` |
| GET | `/api/career/received/:id` | obligatoire |  | params: idParams | job_applications (lit), users (lit), candidate_profiles (lit), job_application_events (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:264` |
| POST | `/api/career/received/:id/status` | obligatoire |  | params: idParams, body: applicationStatusSchema | job_applications (lit), audit_logs (écrit), notifications (écrit), users (lit), job_application_events (écrit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:268` |
| GET | `/api/career/received/:id/cv-link` | obligatoire |  | params: idParams | job_applications (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:272` |
| GET | `/api/career/candidates` | obligatoire |  | query: searchCandidatesQuery | candidate_profiles (lit), cv_unlocks (lit), users (lit), tags (référence), settings (lit), tag_links (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:277` |
| GET | `/api/career/candidates/:id` | obligatoire |  | params: idParams | tags (référence), settings (lit), users (lit), candidate_profiles (lit), job_applications (lit), listings (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:281` |
| POST | `/api/career/candidates/:id/unlock` | obligatoire |  | params: idParams | candidate_profiles (lit), cv_unlocks (écrit), memberships (lit), users (lit), credit_transactions (lit), settings (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:285` |
| GET | `/api/career/candidates/:id/cv-link` | obligatoire |  | params: idParams |  | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:289` |
| GET | `/api/career/organizations/:id/recruiters` | obligatoire |  | params: idParams | organization_recruiters (lit), users (lit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:294` |
| POST | `/api/career/organizations/:id/recruiters` | obligatoire |  | params: idParams, body: recruiterGrantSchema | organization_recruiters (écrit), memberships (lit), outbox (référence), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:298` |
| DELETE | `/api/career/organizations/:id/recruiters/:userId` | obligatoire |  | params: z.object({ id: z.uuid(), userId: z.uuid() | organization_recruiters (écrit), outbox (référence), audit_logs (écrit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/career/career.routes.ts:303` |
| POST | `/api/career/assist` | obligatoire |  | body: assistSchema | lead_events (écrit), leads (écrit), users (lit), settings (lit), partners (écrit), notifications (écrit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:309` |
| GET | `/api/campus/events` | aucune |  | query: z.object({ city: z.string().trim().max(80).optional(), past: z.enum(['tru | campus_events (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:325` |
| GET | `/api/campus/events/:slug` | aucune |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{3,140 | campus_events (lit) | 2 | 0 | `wisal-backend/src/modules/career/career.routes.ts:344` |
| GET | `/api/admin/campus/events` | obligatoire | can_edit_content |  | campus_events (lit) | 0 | 2 | `wisal-backend/src/modules/career/career.routes.ts:355` |
| POST | `/api/admin/campus/events` | obligatoire | can_edit_content | body: campusEventSchema | audit_logs (écrit), campus_events (écrit) | 0 | 1 | `wisal-backend/src/modules/career/career.routes.ts:360` |
| PATCH | `/api/admin/campus/events/:id` | obligatoire | can_edit_content | params: idParams, body: campusEventPatch | campus_events (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/career/career.routes.ts:369` |
| DELETE | `/api/admin/campus/events/:id` | obligatoire | can_edit_content | params: idParams, body: z.strictObject({ reason: z.string().trim().min(3).max(50 | campus_events (écrit), content_trash (écrit) | 0 | 1 | `wisal-backend/src/modules/career/career.routes.ts:374` |
| POST | `/api/admin/campus/events/:id/restore` | obligatoire | can_edit_content | params: idParams | campus_events (écrit), content_trash (écrit), products (référence) | 0 | 1 | `wisal-backend/src/modules/career/career.routes.ts:378` |
| GET | `/api/admin/career/cv-unlocks` | obligatoire | can_supervise_career | query: careerAdminQuery | candidate_profiles (lit), cv_unlocks (lit), organizations (lit), users (référence) | 0 | 1 | `wisal-backend/src/modules/career/career.routes.ts:393` |
| GET | `/api/admin/career/recruiters` | obligatoire | can_supervise_career | query: careerAdminQuery | organization_recruiters (lit), organizations (lit), users (référence) | 0 | 1 | `wisal-backend/src/modules/career/career.routes.ts:396` |

## Module chat (10)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/chat` | obligatoire |  |  | conversations (lit) | 1 | 0 | `wisal-backend/src/modules/chat/chat.routes.ts:19` |
| GET | `/api/chat/unread` | obligatoire |  |  | conversations (lit) | 4 | 0 | `wisal-backend/src/modules/chat/chat.routes.ts:22` |
| POST | `/api/chat` | obligatoire |  | body: z.strictObject({ subject: z.string().trim().min(3).max(120), body, leadId: | conversations (écrit/lit), leads (lit), messages (écrit), idempotency_keys (écrit/lit) | 1 | 0 | `wisal-backend/src/modules/chat/chat.routes.ts:25` |
| GET | `/api/chat/:id` | obligatoire |  | params: idParams, query: sinceQuery | conversations (écrit), messages (lit) | 2 | 1 | `wisal-backend/src/modules/chat/chat.routes.ts:29` |
| POST | `/api/chat/:id/messages` | obligatoire |  | params: idParams, body: z.strictObject({ body | conversations (écrit/lit), messages (écrit), users (lit), idempotency_keys (écrit/lit), notifications (écrit) | 1 | 0 | `wisal-backend/src/modules/chat/chat.routes.ts:33` |
| GET | `/api/admin/chat` | obligatoire | can_access_admin, can_manage_leads* | query: listQuery | conversations (lit), users (lit) | 1 | 2 | `wisal-backend/src/modules/chat/chat.routes.ts:58` |
| GET | `/api/admin/chat/:id` | obligatoire | can_access_admin, can_manage_leads* | params: idParams, query: sinceQuery | conversations (écrit), messages (lit) | 0 | 1 | `wisal-backend/src/modules/chat/chat.routes.ts:62` |
| POST | `/api/admin/chat/:id/messages` | obligatoire | can_access_admin, can_manage_leads* | params: idParams, body: z.strictObject({ body | conversations (écrit/lit), messages (écrit), users (lit), idempotency_keys (écrit/lit), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/chat/chat.routes.ts:66` |
| POST | `/api/admin/chat/:id/assign` | obligatoire | can_access_admin, can_manage_leads* | params: idParams, body: z.strictObject({ assigneeId: z.uuid().nullable() | conversations (écrit), users (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/chat/chat.routes.ts:70` |
| POST | `/api/admin/chat/:id/close` | obligatoire | can_access_admin, can_manage_leads* | params: idParams | conversations (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/chat/chat.routes.ts:75` |

## Module cms (29)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/cms/pages/:type` | aucune |  | params: z.object({ type: z.enum(types) | cms_pages (lit) | 1 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:25` |
| GET | `/api/cms/pages/:type/*slug` | facultative | can_edit_content* |  | cms_pages (lit), cms_page_versions (lit), media_assets (lit), outbox (référence) | 3 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:32` |
| GET | `/api/cms/menus/:key` | aucune |  | params: z.object({ key: z.enum(MENU_KEYS) | cms_menus (lit) | 1 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:43` |
| GET | `/api/cms/city-pages` | aucune |  |  | listings (lit) | 1 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:48` |
| GET | `/api/cms/sitemap` | aucune |  |  | cms_pages (lit), listings (lit), products (lit), media_article_meta (lit) | 2 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:52` |
| GET | `/api/admin/cms/pages` | obligatoire | can_edit_content | query: z.object({ type: z.enum(types).optional(), locale: z.enum(LOCALES).option | cms_pages (lit) | 0 | 3 | `wisal-backend/src/modules/cms/cms.routes.ts:63` |
| GET | `/api/admin/cms/pages/:id` | obligatoire | can_edit_content | params: idParams | cms_pages (lit) | 0 | 2 | `wisal-backend/src/modules/cms/cms.routes.ts:67` |
| POST | `/api/admin/cms/pages` | obligatoire | can_edit_content | body: createPageSchema | cms_pages (écrit/lit), audit_logs (lit), media_assets (lit), cms_page_versions (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:70` |
| PATCH | `/api/admin/cms/pages/:id` | obligatoire | can_edit_content | params: idParams, body: updatePageSchema | cms_pages (référence) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:73` |
| POST | `/api/admin/cms/pages/:id/publication` | obligatoire | can_edit_content | params: idParams, body: publishSchema | cms_pages (écrit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/cms/cms.routes.ts:77` |
| GET | `/api/admin/cms/pages/:id/versions` | obligatoire | can_edit_content | params: idParams | cms_page_versions (lit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:80` |
| POST | `/api/admin/cms/pages/:id/versions/:version/restore` | obligatoire | can_edit_content | params: z.object({ id: z.uuid(), version: z.coerce.number().int().min(1) | cms_page_versions (lit), cms_pages (référence) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:83` |
| PUT | `/api/admin/cms/pages/:id/draft` | obligatoire | can_edit_content | params: idParams, body: updatePageSchema | cms_pages (écrit/lit), audit_logs (lit), media_assets (lit), cms_page_versions (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:93` |
| POST | `/api/admin/cms/pages/:id/draft/publish` | obligatoire | can_edit_content | params: idParams, body: publishDraftSchema | cms_pages (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:97` |
| DELETE | `/api/admin/cms/pages/:id/draft` | obligatoire | can_edit_content | params: idParams, query: baseQuerySchema | cms_pages (écrit), audit_logs (écrit) | 0 | 3 | `wisal-backend/src/modules/cms/cms.routes.ts:100` |
| GET | `/api/admin/cms/pages/:id/draft/preview` | obligatoire | can_edit_content | params: idParams | media_assets (lit), cms_pages (lit) | 1 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:103` |
| GET | `/api/admin/cms/preview` | obligatoire | can_edit_content | query: z.object({ d: z.string().regex(/^[A-Za-z0-9_-]+$/).max(16_000) | media_assets (lit) | 1 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:112` |
| GET | `/api/admin/cms/menus/:key` | obligatoire | can_edit_content | params: menuKey | cms_menus (lit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:127` |
| PUT | `/api/admin/cms/menus/:key/draft` | obligatoire | can_edit_content | params: menuKey, body: menuSchema | cms_menus (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:130` |
| POST | `/api/admin/cms/menus/:key/draft/publish` | obligatoire | can_edit_content | params: menuKey | cms_menus (écrit/lit), content_entry_versions (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:133` |
| DELETE | `/api/admin/cms/menus/:key/draft` | obligatoire | can_edit_content | params: menuKey | cms_menus (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:136` |
| PUT | `/api/admin/cms/menus/:key` | obligatoire | can_edit_content | params: z.object({ key: z.enum(MENU_KEYS) | cms_menus (écrit), content_entry_versions (écrit/lit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:139` |
| DELETE | `/api/admin/cms/menus/:key` | obligatoire | can_edit_content | params: menuKey | cms_menus (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:146` |
| GET | `/api/admin/cms/menus/:key/versions` | obligatoire | can_edit_content | params: z.object({ key: z.enum(MENU_KEYS) | content_entry_versions (lit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:149` |
| POST | `/api/admin/cms/menus/:key/versions/:version/restore` | obligatoire | can_edit_content | params: z.object({ key: z.enum(MENU_KEYS), version: z.coerce.number().int().min( | content_entry_versions (lit), cms_menus (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:152` |
| POST | `/api/admin/cms/media` | obligatoire | can_edit_content |  | media_assets (écrit) | 0 | 0 | `wisal-backend/src/modules/cms/cms.routes.ts:156` |
| GET | `/api/admin/cms/email-templates` | obligatoire | can_edit_content |  | email_templates (lit) | 0 | 3 | `wisal-backend/src/modules/cms/cms.routes.ts:163` |
| PUT | `/api/admin/cms/email-templates/:key` | obligatoire | can_edit_content | params: templateKey, body: emailTemplateInputSchema | email_templates (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:166` |
| DELETE | `/api/admin/cms/email-templates/:key` | obligatoire | can_edit_content | params: templateKey | email_templates (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/cms/cms.routes.ts:170` |

## Module consents (9)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/consents/partners` | aucune |  | query: z.object({ rubric: z.enum(LEAD_RUBRICS) | partners (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/consents/consents.routes.ts:20` |
| GET | `/api/consents/professionals` | aucune |  | query: professionalsQuery | pro_profiles (lit) | 2 | 0 | `wisal-backend/src/modules/consents/consents.routes.ts:25` |
| POST | `/api/consents/link/view` | aucune |  | body: linkSchema | lead_consents (lit), partners (lit), leads (lit) | 1 | 0 | `wisal-backend/src/modules/consents/consents.routes.ts:29` |
| POST | `/api/consents/link/grant` | aucune |  | body: linkGrantSchema | leads (référence), partners (référence) | 1 | 0 | `wisal-backend/src/modules/consents/consents.routes.ts:32` |
| POST | `/api/consents/link/withdraw` | aucune |  | body: linkWithdrawSchema | partners (lit), leads (lit) | 1 | 0 | `wisal-backend/src/modules/consents/consents.routes.ts:36` |
| GET | `/api/admin/partners` | obligatoire | can_manage_leads |  | lead_consents (lit), organizations (lit), partners (lit) | 1 | 2 | `wisal-backend/src/modules/consents/consents.routes.ts:43` |
| GET | `/api/admin/partners/organizations` | obligatoire | can_manage_leads | query: partners.partnerOrganizationsQuery | organizations (lit) | 0 | 1 | `wisal-backend/src/modules/consents/consents.routes.ts:46` |
| POST | `/api/admin/partners` | obligatoire | can_manage_leads | body: partners.createPartnerSchema | organizations (lit), partners (écrit/lit), lead_consents (lit), audit_logs (écrit) | 1 | 1 | `wisal-backend/src/modules/consents/consents.routes.ts:49` |
| PATCH | `/api/admin/partners/:id` | obligatoire | can_manage_leads | params: z.object({ id: z.uuid() | organizations (lit), partners (écrit/lit), lead_consents (lit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/consents/consents.routes.ts:52` |

## Module content (8)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/content/dictionary` | aucune |  | query: z.object({ locale: z.enum(svc.CONTENT_LOCALES).default('fr') |  | 4 | 1 | `wisal-backend/src/modules/content/content.routes.ts:25` |
| GET | `/api/admin/dictionary/groups` | obligatoire | can_edit_content |  |  | 0 | 1 | `wisal-backend/src/modules/content/content.routes.ts:35` |
| GET | `/api/admin/dictionary/entries` | obligatoire | can_edit_content | query: z.object({ group: z.enum(Object.keys(GROUPS) as [keyof typeof GROUPS]).op | content_entries (lit) | 0 | 1 | `wisal-backend/src/modules/content/content.routes.ts:39` |
| GET | `/api/admin/dictionary/entries/:key` | obligatoire | can_edit_content | params: z.object({ key: keyParam | content_entries (lit) | 0 | 2 | `wisal-backend/src/modules/content/content.routes.ts:48` |
| PUT | `/api/admin/dictionary/entries/:key` | obligatoire | can_edit_content | params: z.object({ key: keyParam | content_entries (lit), content_entry_versions (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/content/content.routes.ts:53` |
| DELETE | `/api/admin/dictionary/entries/:key` | obligatoire | can_edit_content | params: z.object({ key: keyParam | content_entries (lit), content_entry_versions (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/content/content.routes.ts:57` |
| GET | `/api/admin/dictionary/entries/:key/versions` | obligatoire | can_edit_content | params: z.object({ key: keyParam | content_entry_versions (lit) | 0 | 1 | `wisal-backend/src/modules/content/content.routes.ts:61` |
| POST | `/api/admin/dictionary/entries/:key/versions/:version/restore` | obligatoire | can_edit_content | params: z.object({ key: keyParam, version: z.coerce.number().int().min(1) | content_entry_versions (lit), content_entries (lit) | 0 | 1 | `wisal-backend/src/modules/content/content.routes.ts:65` |

## Module credits (4)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/credits` | obligatoire |  |  | credit_transactions (lit), settings (lit) | 1 | 0 | `wisal-backend/src/modules/credits/credits.routes.ts:22` |
| POST | `/api/credits/request` | obligatoire |  | body: z.strictObject({ packKey: z.string().max(30).optional(), message: z.string | settings (lit), lead_events (écrit), leads (lit), users (lit), credit_transactions (lit), partners (écrit) | 2 | 0 | `wisal-backend/src/modules/credits/credits.routes.ts:34` |
| GET | `/api/admin/credits/:id` | obligatoire | can_manage_leads | params: idParams | credit_transactions (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/credits/credits.routes.ts:64` |
| POST | `/api/admin/credits/:id` | obligatoire | can_manage_leads | params: idParams, body: z.strictObject({ amount: z.number().int().min(-10_000).m | idempotency_keys (écrit/lit), settings (lit), notifications (écrit), audit_logs (écrit), credit_transactions (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/credits/credits.routes.ts:71` |

## Module demo (2)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/demo-data` | obligatoire | can_manage_users |  | academy_courses (lit), campus_events (lit), cms_pages (lit), inspirations (lit), lab_profiles (lit), leads (lit) | 1 | 1 | `wisal-backend/src/modules/demo/demo.routes.ts:13` |
| POST | `/api/admin/demo-data/purge` | obligatoire | can_manage_users | body: z.strictObject({ confirm: z.literal('SUPPRIMER LES EXEMPLES') | academy_courses (écrit), access_requests (écrit), ad_campaigns (écrit), campus_events (écrit), cms_pages (écrit/lit), conversations (écrit) | 0 | 1 | `wisal-backend/src/modules/demo/demo.routes.ts:19` |

## Module designbuild (38)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/pros/meta` | aucune |  |  | content_entries (lit) | 6 | 2 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:43` |
| GET | `/api/pros` | aucune |  | query: s.searchProsQuery | organizations (lit), pro_profiles (lit), pro_photos (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:48` |
| GET | `/api/pros/me/profiles` | obligatoire |  |  | memberships (lit), organizations (lit), pro_profiles (lit), pro_photos (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:53` |
| POST | `/api/pros/me/profiles` | obligatoire |  | body: s.createProfileSchema | memberships (écrit), organizations (écrit/lit), pro_profiles (écrit/lit), users (lit), outbox (référence), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:56` |
| PATCH | `/api/pros/me/profiles/:id` | obligatoire |  | params: idParams, body: s.updateProfileSchema | pro_profiles (écrit), audit_logs (écrit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:59` |
| POST | `/api/pros/me/profiles/:id/submit` | obligatoire |  | params: idParams | pro_profiles (écrit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:62` |
| POST | `/api/pros/me/profiles/:id/photos` | obligatoire |  | params: idParams | pro_photos (écrit/lit), pro_profiles (écrit/lit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:65` |
| DELETE | `/api/pros/me/profiles/:id/photos/:photoId` | obligatoire |  | params: z.object({ id: z.uuid(), photoId: z.uuid() | pro_photos (écrit), pro_profiles (écrit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:72` |
| GET | `/api/pros/me/requests` | obligatoire |  |  | leads (lit), memberships (lit), organizations (lit), pro_profiles (lit), project_forwards (lit), project_quotes (lit) | 2 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:77` |
| GET | `/api/pros/me/requests/:id` | obligatoire |  | params: idParams | documents (lit), project_forwards (écrit), project_quotes (lit), users (lit), lead_consents (lit), lead_events (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:80` |
| POST | `/api/pros/me/requests/:id/quote` | obligatoire |  | params: idParams | lead_events (écrit), project_forwards (écrit/lit), project_quotes (écrit/lit), project_requests (écrit), users (lit), documents (écrit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:84` |
| DELETE | `/api/pros/me/requests/:id/documents/:docId` | obligatoire |  | params: pieceParams | documents (référence), project_quotes (écrit), leads (lit), project_requests (lit), users (lit), memberships (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:100` |
| POST | `/api/pros/me/requests/:id/decline` | obligatoire |  | params: idParams, body: s.declineSchema | lead_events (écrit), project_forwards (écrit/lit), leads (lit), project_requests (lit), memberships (lit), organizations (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:104` |
| GET | `/api/pros/:slug` | aucune |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{3,120 | memberships (référence), organizations (lit), pro_profiles (lit), pro_photos (lit) | 4 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:109` |
| POST | `/api/projects` | facultative |  | body: req.auth ? s.createProjectSchema : s.guestCreateProjectSchema | leads (écrit), listings (lit), pro_profiles (lit), project_requests (écrit/lit), lead_events (écrit), users (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:122` |
| GET | `/api/projects/mine` | obligatoire |  |  | leads (lit), project_requests (lit), organizations (lit), project_forwards (lit), project_quotes (lit), pro_profiles (lit) | 3 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:145` |
| GET | `/api/projects/mine/:id` | obligatoire |  | params: idParams | documents (lit), project_events (lit), organizations (lit), project_forwards (lit), project_quotes (lit), project_requests (lit) | 2 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:148` |
| POST | `/api/projects/mine/:id/cancel` | obligatoire |  | params: idParams | lead_events (écrit), lead_lost_reasons (lit), project_requests (écrit), leads (lit), project_events (écrit), lead_stages (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:151` |
| POST | `/api/projects/mine/:id/choose` | obligatoire |  | params: idParams, body: s.chooseSchema | leads (lit), project_requests (lit), users (lit), documents (lit), project_events (lit), lead_events (écrit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:156` |
| POST | `/api/projects/mine/:id/documents` | obligatoire |  | params: idParams | documents (écrit), leads (lit), project_requests (lit), users (lit), settings (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:159` |
| POST | `/api/projects/mine/:id/professionals/:forwardId/consent` | obligatoire |  | params: consentParams, body: grantSchema.pick({ consentVersion: true | leads (lit), pro_profiles (lit), project_forwards (lit), project_requests (lit), partners (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:167` |
| DELETE | `/api/projects/mine/:id/professionals/:forwardId/consent` | obligatoire |  | params: consentParams | leads (lit), pro_profiles (lit), project_forwards (lit), project_requests (lit), partners (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:171` |
| DELETE | `/api/projects/mine/:id/documents/:docId` | obligatoire |  | params: pieceParams | documents (référence) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:175` |
| GET | `/api/projects/documents/:id/link` | obligatoire | can_manage_leads* | params: idParams | memberships (lit), pro_profiles (lit), project_forwards (lit), documents (lit), lead_consents (lit), lead_events (lit) | 1 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:181` |
| GET | `/api/inspirations` | aucune |  | query: s.listInspirationsQuery | inspirations (lit), tags (référence), tag_links (lit) | 1 | 0 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:192` |
| GET | `/api/inspirations/:slug` | aucune |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{3,120 | inspirations (lit), organizations (lit), pro_profiles (lit), tags (référence) | 1 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:195` |
| GET | `/api/admin/designbuild/projects` | obligatoire | can_access_admin, can_manage_leads | query: listQuery | leads (lit), project_requests (lit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:213` |
| GET | `/api/admin/designbuild/projects/:id` | obligatoire | can_access_admin, can_manage_leads | params: idParams | documents (lit), lead_lost_reasons (lit), project_events (lit), organizations (lit), project_forwards (lit), project_quotes (lit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:216` |
| POST | `/api/admin/designbuild/projects/:id/forward` | obligatoire | can_access_admin, can_manage_leads | params: idParams, body: s.forwardSchema | lead_events (écrit), memberships (lit), organizations (lit), pro_profiles (lit), project_forwards (écrit/lit), project_requests (écrit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:219` |
| POST | `/api/admin/designbuild/projects/:id/status` | obligatoire | can_access_admin, can_manage_leads | params: idParams, body: s.projectStatusSchema | project_requests (écrit), leads (lit), lead_lost_reasons (lit), lead_events (écrit), lead_stages (lit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:223` |
| GET | `/api/admin/designbuild/profiles` | obligatoire | can_access_admin, can_moderate | query: profilesQuery | organizations (lit), pro_profiles (lit), pro_photos (lit) | 0 | 2 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:233` |
| GET | `/api/admin/designbuild/candidates` | obligatoire | can_access_admin, can_manage_leads | query: s.searchProsQuery | organizations (lit), pro_profiles (lit), pro_photos (lit) | 0 | 2 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:238` |
| POST | `/api/admin/designbuild/profiles/:id/moderate` | obligatoire | can_access_admin, can_moderate | params: idParams, body: s.moderateProfileSchema | memberships (lit), pro_profiles (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:241` |
| GET | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content |  | inspirations (lit) | 0 | 2 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:245` |
| POST | `/api/admin/designbuild/inspirations` | obligatoire | can_access_admin, can_edit_content | body: s.inspirationSchema | inspirations (écrit), tags (lit), tag_links (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:248` |
| PATCH | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | params: idParams, body: s.updateInspirationSchema | inspirations (écrit/lit), tags (lit), tag_links (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:251` |
| POST | `/api/admin/designbuild/inspirations/:id/image` | obligatoire | can_access_admin, can_edit_content | params: idParams | inspirations (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:254` |
| DELETE | `/api/admin/designbuild/inspirations/:id` | obligatoire | can_access_admin, can_edit_content | params: idParams | inspirations (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:258` |

## Module documents (1)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/files/:token` | obligatoire |  |  | documents (lit), document_access_logs (écrit), audit_logs (écrit), candidate_profiles (lit), job_applications (lit), listings (lit) | 1 | 1 | `wisal-backend/src/modules/documents/files.routes.ts:12` |

## Module emails (15)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| POST | `/api/webhooks/resend` | aucune |  |  | email_deliveries (écrit), email_suppressions (écrit/lit) | 1 | 0 | `wisal-backend/src/modules/emails/emails.routes.ts:37` |
| GET | `/email-assets/wisal-logo-email-v1.png` | aucune |  |  |  | 0 | 0 | `wisal-backend/src/modules/emails/emails.routes.ts:29` |
| GET | `/api/emails/unsubscribe` | aucune |  |  |  | 1 | 0 | `wisal-backend/src/modules/emails/emails.routes.ts:76` |
| POST | `/api/emails/unsubscribe` | aucune |  |  | email_suppressions (écrit/lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/emails/emails.routes.ts:88` |
| GET | `/api/admin/emails/usage` | obligatoire | can_access_admin, can_manage_notifications |  | email_deliveries (lit), email_usage (lit), settings (lit) | 0 | 2 | `wisal-backend/src/modules/emails/emails.routes.ts:104` |
| PUT | `/api/admin/emails/quota` | obligatoire | can_access_admin, can_manage_settings | body: SETTINGS['emails.quota'].schema.strict() | email_deliveries (lit), email_usage (lit), settings (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:108` |
| GET | `/api/admin/emails/deliveries` | obligatoire | can_access_admin, can_manage_notifications | query: deliveriesQuery | email_deliveries (lit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:126` |
| GET | `/api/admin/emails/deliveries/:id/content` | obligatoire | can_access_admin, can_manage_notifications | params: idParams | email_deliveries (lit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:131` |
| POST | `/api/admin/emails/deliveries/:id/resend` | obligatoire | can_access_admin, can_manage_notifications | params: idParams | email_deliveries (écrit/lit), idempotency_keys (écrit/lit), users (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:145` |
| GET | `/api/admin/emails/suppressions` | obligatoire | can_access_admin, can_manage_notifications | query: suppressionsQuery | email_suppressions (lit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:148` |
| POST | `/api/admin/emails/suppressions` | obligatoire | can_access_admin, can_manage_notifications | body: emailBody | audit_logs (écrit), email_suppressions (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:152` |
| POST | `/api/admin/emails/suppressions/remove` | obligatoire | can_access_admin, can_manage_notifications | body: emailBody | email_suppressions (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:155` |
| GET | `/api/admin/emails/previews` | obligatoire | can_access_admin |  |  | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:161` |
| GET | `/api/admin/emails/previews/:key` | obligatoire | can_access_admin | params: z.object({ key: z.string().regex(/^(template:)?[a-z_]{2,60 |  | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:164` |
| POST | `/api/admin/emails/previews/template/:key` | obligatoire | can_access_admin | params: templateKey, body: emailTemplateInputSchema |  | 0 | 1 | `wisal-backend/src/modules/emails/emails.routes.ts:170` |

## Module equip (31)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/equip/meta` | aucune |  |  | content_entries (lit) | 3 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:42` |
| GET | `/api/equip/products` | aucune |  | query: catalogQuery | products (lit), taxonomy_terms (lit) | 2 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:47` |
| GET | `/api/equip/products/:slug` | facultative |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{2,200 | products (lit), settings (lit), product_photos (lit) | 2 | 3 | `wisal-backend/src/modules/equip/equip.routes.ts:52` |
| POST | `/api/equip/compare` | aucune |  | body: compareSchema | products (lit) | 2 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:58` |
| POST | `/api/equip/requests` | facultative |  | body: req.auth ? quoteSchema : guestQuoteSchema | products (lit), leads (référence), lead_events (écrit), users (lit), settings (lit) | 2 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:68` |
| GET | `/api/equip/my-resales` | obligatoire |  |  | products (lit) | 3 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:92` |
| POST | `/api/equip/my-resales` | obligatoire |  | body: resaleSchema | products (écrit), outbox (référence), audit_logs (écrit) | 3 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:96` |
| POST | `/api/equip/my-resales/:id/photos` | obligatoire |  | params: idParams | product_photos (écrit/lit), products (référence) | 0 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:114` |
| POST | `/api/equip/my-resales/:id/submit` | obligatoire |  | params: idParams | product_photos (lit), products (écrit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:123` |
| GET | `/api/equip/my-resales/:id` | obligatoire |  | params: idParams | product_photos (lit) | 3 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:129` |
| PATCH | `/api/equip/my-resales/:id` | obligatoire |  | params: idParams, body: updateResaleSchema | products (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:133` |
| DELETE | `/api/equip/my-resales/:id/photos/:photoId` | obligatoire |  | params: z.object({ id: z.uuid(), photoId: z.uuid() | product_photos (écrit), products (lit) | 0 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:139` |
| POST | `/api/equip/my-resales/:id/photos/order` | obligatoire |  | params: idParams, body: z.strictObject({ ids: z.array(z.uuid()).min(1).max(20) | product_photos (écrit), products (écrit) | 0 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:145` |
| POST | `/api/equip/my-resales/:id/archive` | obligatoire |  | params: idParams | products (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:151` |
| POST | `/api/equip/my-resales/:id/republish` | obligatoire |  | params: idParams | product_photos (lit), products (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:157` |
| DELETE | `/api/equip/my-resales/:id` | obligatoire |  | params: idParams | product_photos (lit), products (écrit/lit), outbox (référence), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/equip/equip.routes.ts:164` |
| GET | `/api/admin/equip/categories` | obligatoire | can_manage_catalog |  |  | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:174` |
| POST | `/api/admin/equip/categories` | obligatoire | can_manage_catalog | body: categoryInput | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:177` |
| PATCH | `/api/admin/equip/categories/:id` | obligatoire | can_manage_catalog | params: idParams, body: categoryInput | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:180` |
| GET | `/api/admin/equip/products` | obligatoire | can_access_admin | query: adminList | products (lit), users (lit), outbox (référence) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:194` |
| POST | `/api/admin/equip/products` | obligatoire | can_manage_catalog | body: createProductSchema | products (écrit), outbox (référence), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:201` |
| PATCH | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | params: idParams, body: updateProductSchema | products (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:205` |
| POST | `/api/admin/equip/products/:id/status` | obligatoire | can_manage_catalog | params: idParams, body: z.strictObject({ status: z.enum(['draft', 'published', ' | products (lit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/equip/equip.routes.ts:209` |
| POST | `/api/admin/equip/products/:id/photos` | obligatoire | can_manage_catalog | params: idParams | products (lit), product_photos (écrit/lit) | 0 | 2 | `wisal-backend/src/modules/equip/equip.routes.ts:215` |
| GET | `/api/admin/equip/import/template.csv` | obligatoire | can_manage_catalog |  |  | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:222` |
| POST | `/api/admin/equip/import` | obligatoire | can_manage_catalog |  | products (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:226` |
| POST | `/api/admin/equip/resales/:id/verify` | obligatoire | can_moderate | params: idParams, body: z.strictObject({ decision: z.enum(['approve', 'reject']) | products (écrit/lit), notifications (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:233` |
| POST | `/api/admin/equip/resales` | obligatoire | can_manage_catalog | body: resaleSchema.extend({ ownerId: z.uuid() | users (lit), products (écrit), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:246` |
| POST | `/api/admin/equip/resales/:id/submit` | obligatoire | can_manage_catalog | params: idParams | product_photos (lit), products (écrit), content_trash (lit) | 0 | 2 | `wisal-backend/src/modules/equip/equip.routes.ts:250` |
| DELETE | `/api/admin/equip/products/:id` | obligatoire | can_manage_catalog | params: idParams, body: trashReason | products (écrit), content_trash (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:254` |
| POST | `/api/admin/equip/products/:id/restore` | obligatoire | can_manage_catalog | params: idParams | products (écrit), users (lit), content_trash (écrit) | 0 | 1 | `wisal-backend/src/modules/equip/equip.routes.ts:258` |

## Module finance (9)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/finance/meta` | aucune |  |  | settings (lit), content_entries (lit) | 2 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:24` |
| GET | `/api/finance/documents-checklist` | aucune |  | query: z.object({ situation: z.enum(['installed', 'installing', 'student']) | settings (lit) | 2 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:30` |
| POST | `/api/finance/simulate` | aucune |  | body: simulateSchema | settings (lit), content_entries (lit) | 1 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:36` |
| POST | `/api/finance/capacity` | aucune |  | body: capacitySchema | settings (lit) | 1 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:44` |
| POST | `/api/finance/requests` | obligatoire |  | body: financeRequestSchema | lead_events (écrit), leads (écrit), users (lit), settings (lit), partners (écrit), notifications (écrit) | 2 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:50` |
| POST | `/api/finance/requests/:id/documents` | obligatoire |  | params: z.object({ id: z.uuid() | leads (lit), documents (écrit), settings (lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:66` |
| GET | `/api/finance/requests/:id/documents` | obligatoire |  | params: z.object({ id: z.uuid() | leads (lit), documents (lit) | 1 | 1 | `wisal-backend/src/modules/finance/finance.routes.ts:74` |
| DELETE | `/api/finance/requests/:id/documents/:docId` | obligatoire |  | params: z.object({ id: z.uuid(), docId: z.uuid() | leads (lit), documents (lit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/finance/finance.routes.ts:80` |
| GET | `/api/finance/documents/:docId/link` | obligatoire |  | params: z.object({ docId: z.uuid() | documents (lit), leads (lit), audit_logs (écrit) | 1 | 1 | `wisal-backend/src/modules/finance/finance.routes.ts:90` |

## Module geo (17)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/geo/neighborhoods` | aucune |  | query: z.object({ city: z.string().trim().max(80).optional(), q: z.string().trim | listings (référence), neighborhoods (lit) | 1 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:15` |
| GET | `/api/geo/neighborhoods/at` | aucune |  | query: z.object({ lat: z.coerce.number().min(-90).max(90), lng: z.coerce.number( | neighborhoods (lit) | 0 | 0 | `wisal-backend/src/modules/geo/geo.routes.ts:25` |
| GET | `/api/geo/provider` | aucune |  |  |  | 3 | 1 | `wisal-backend/src/modules/geo/geocoding.routes.ts:37` |
| POST | `/api/geo/usage` | aucune |  | body: z.strictObject({ sku: z.literal('dynamic_maps') | geo_usage (écrit), settings (lit) | 2 | 1 | `wisal-backend/src/modules/geo/geocoding.routes.ts:42` |
| GET | `/api/geo/autocomplete` | aucune |  | query: autocompleteQuery | geo_usage (écrit) | 2 | 1 | `wisal-backend/src/modules/geo/geocoding.routes.ts:51` |
| GET | `/api/geo/place/:placeId` | aucune |  | params: placeParams, query: placeQuery | geo_usage (écrit) | 1 | 1 | `wisal-backend/src/modules/geo/geocoding.routes.ts:57` |
| GET | `/api/geo/reverse` | aucune |  | query: reverseQuery | geo_usage (écrit) | 2 | 0 | `wisal-backend/src/modules/geo/geocoding.routes.ts:63` |
| GET | `/api/geo/search` | aucune |  | query: searchQuery |  | 1 | 0 | `wisal-backend/src/modules/geo/geocoding.routes.ts:70` |
| GET | `/api/admin/geo/metrics` | obligatoire | can_access_admin |  |  | 0 | 0 | `wisal-backend/src/modules/geo/geocoding.routes.ts:80` |
| GET | `/api/admin/geo/usage` | obligatoire | can_access_admin |  | settings (lit) | 0 | 0 | `wisal-backend/src/modules/geo/geocoding.routes.ts:84` |
| PUT | `/api/admin/geo/settings` | obligatoire | can_access_admin, can_manage_settings | body: settingsBody | settings (lit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/geo/geocoding.routes.ts:102` |
| GET | `/api/admin/geo/neighborhoods` | obligatoire | can_edit_content | query: z.object({ city: z.string().trim().max(80).optional(), q: z.string().trim | listings (référence), neighborhoods (lit) | 0 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:34` |
| GET | `/api/admin/geo/neighborhoods/:id` | obligatoire | can_edit_content | params: idParams | neighborhoods (lit) | 0 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:38` |
| POST | `/api/admin/geo/neighborhoods` | obligatoire | can_edit_content | body: neighborhoodInput | neighborhoods (écrit/lit), audit_logs (écrit), listings (référence) | 0 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:41` |
| PATCH | `/api/admin/geo/neighborhoods/:id` | obligatoire | can_edit_content | params: idParams, body: neighborhoodUpdate | neighborhoods (écrit), audit_logs (écrit), listings (référence) | 0 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:44` |
| DELETE | `/api/admin/geo/neighborhoods/:id` | obligatoire | can_edit_content | params: idParams | neighborhoods (écrit), audit_logs (écrit), listings (référence) | 0 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:47` |
| POST | `/api/admin/geo/neighborhoods/reassign` | obligatoire | can_edit_content |  | listings (référence) | 0 | 1 | `wisal-backend/src/modules/geo/geo.routes.ts:52` |

## Module immo (20)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/immo/meta` | aucune |  |  | content_entries (lit) | 3 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:46` |
| GET | `/api/immo/listings` | aucune |  | query: searchImmoQuery | listings (lit), organizations (lit), listing_promotions (lit), promotion_orders (référence), settings (lit) | 2 | 1 | `wisal-backend/src/modules/immo/immo.routes.ts:51` |
| GET | `/api/immo/barometer` | aucune |  |  | listings (lit) | 1 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:60` |
| GET | `/api/immo/listings/:slug` | facultative |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{3,120 | listings (écrit/lit), organizations (lit), listing_photos (lit) | 3 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:73` |
| POST | `/api/immo/listings/:id/report` | facultative |  | params: idParams, body: reportSchema | audit_logs (référence), reports (écrit/lit), listings (lit) | 2 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:79` |
| POST | `/api/immo/listings/:id/contact` | facultative |  | params: idParams ; body: req.auth ? contactListingSchema : guestContactListingSc | listings (écrit), leads (référence), lead_events (écrit), users (lit), notifications (écrit), settings (lit) | 2 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:95` |
| GET | `/api/immo/listings/:id/phone` | obligatoire |  | params: idParams | users (lit), audit_logs (écrit), listings (lit) | 1 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:122` |
| POST | `/api/immo/listings/:id/favorite` | obligatoire |  | params: idParams | favorites (écrit), listings (lit) | 2 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:126` |
| DELETE | `/api/immo/listings/:id/favorite` | obligatoire |  | params: idParams | favorites (écrit), listings (lit) | 2 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:130` |
| GET | `/api/immo/my-listings` | obligatoire |  |  | listings (lit), organizations (lit), access_requests (lit), job_applications (lit), listing_promotions (lit), payments (lit) | 3 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:136` |
| POST | `/api/immo/my-listings` | obligatoire |  | body: createImmoSchema | listings (écrit), memberships (lit), organizations (lit), settings (lit), outbox (référence) | 3 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:140` |
| PATCH | `/api/immo/my-listings/:id` | obligatoire |  | params: idParams, body: updateImmoSchema | listings (écrit/lit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:149` |
| POST | `/api/immo/my-listings/:id/photos` | obligatoire |  | params: idParams | listing_photos (écrit/lit), listings (référence) | 0 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:155` |
| DELETE | `/api/immo/my-listings/:id/photos/:photoId` | obligatoire |  | params: z.object({ id: z.uuid(), photoId: z.uuid() | listing_photos (écrit), listings (écrit/lit) | 0 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:163` |
| POST | `/api/immo/my-listings/:id/photos/order` | obligatoire |  | params: idParams, body: z.strictObject({ ids: z.array(z.uuid()).min(1).max(20) | listing_photos (écrit), listings (écrit/lit) | 0 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:169` |
| POST | `/api/immo/my-listings/:id/submit` | obligatoire |  | params: idParams | listing_photos (lit), listings (écrit), audit_logs (écrit), organizations (lit) | 1 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:175` |
| POST | `/api/immo/my-listings/:id/renew` | obligatoire |  | params: idParams | listings (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:181` |
| POST | `/api/immo/my-listings/:id/archive` | obligatoire |  | params: idParams | listings (écrit), access_requests (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:187` |
| POST | `/api/immo/my-listings/:id/republish` | obligatoire |  | params: idParams | listing_photos (lit), listings (écrit), audit_logs (écrit), organizations (lit), content_trash (lit), access_requests (écrit) | 0 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:194` |
| DELETE | `/api/immo/my-listings/:id` | obligatoire |  | params: idParams | listings (lit), documents (référence), listing_photos (lit), promotion_orders (lit) | 2 | 0 | `wisal-backend/src/modules/immo/immo.routes.ts:201` |

## Module lab (20)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/lab/meta` | aucune |  |  | content_entries (lit), settings (lit) | 3 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:68` |
| GET | `/api/lab/labs` | aucune |  | query: directoryQuery | lab_profiles (lit), organizations (lit), lab_profile_photos (lit) | 3 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:84` |
| GET | `/api/lab/labs/:slug` | aucune |  | params: z.object({ slug: z.string().min(1).max(120) | lab_profiles (lit), organizations (lit), lab_profile_photos (lit) | 2 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:88` |
| GET | `/api/lab/my-labs` | obligatoire |  |  | memberships (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:94` |
| GET | `/api/lab/my-labs/:orgId/profile` | obligatoire |  | params: orgParams | lab_profiles (lit), organizations (lit), lab_profile_photos (lit) | 1 | 2 | `wisal-backend/src/modules/lab/lab.routes.ts:98` |
| PUT | `/api/lab/my-labs/:orgId/profile` | obligatoire |  | params: orgParams, body: labProfileSchema | lab_profiles (écrit), audit_logs (écrit), organizations (lit) | 1 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:102` |
| POST | `/api/lab/my-labs/:orgId/photos` | obligatoire |  | params: orgParams | lab_profile_photos (écrit/lit), organizations (lit) | 1 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:106` |
| DELETE | `/api/lab/my-labs/:orgId/photos/:photoId` | obligatoire |  | params: z.object({ orgId: z.uuid(), photoId: z.uuid() | lab_profile_photos (écrit), organizations (lit) | 1 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:111` |
| POST | `/api/lab/orders` | obligatoire |  | body: createOrderSchema | idempotency_keys (écrit/lit), lab_order_events (écrit), lab_orders (écrit), lab_profiles (lit), organizations (lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:119` |
| GET | `/api/lab/orders` | obligatoire |  | query: ordersQuery | lab_orders (lit), organizations (lit), users (lit), memberships (lit), lab_order_messages (lit) | 3 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:124` |
| GET | `/api/lab/orders/:id` | obligatoire |  | params: id | lab_order_events (lit), lab_profiles (lit), organizations (lit), users (lit), documents (lit), lab_orders (lit) | 1 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:128` |
| POST | `/api/lab/orders/:id/status` | obligatoire |  | params: id, body: statusSchema | lab_order_events (écrit), lab_orders (écrit), users (lit), notifications (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:133` |
| POST | `/api/lab/orders/:id/cancel` | obligatoire |  | params: id, body: cancelSchema | lab_order_events (écrit), lab_orders (écrit), notifications (référence), audit_logs (écrit), memberships (lit), users (lit) | 1 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:137` |
| GET | `/api/lab/orders/:id/messages` | obligatoire |  | params: id | lab_order_messages (écrit/lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:141` |
| POST | `/api/lab/orders/:id/messages` | obligatoire |  | params: id, body: messageSchema | idempotency_keys (écrit/lit), lab_order_messages (écrit), lab_orders (écrit/lit), memberships (lit), notifications (référence), users (lit) | 1 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:145` |
| POST | `/api/lab/orders/:id/files` | obligatoire |  | params: id | documents (lit), lab_orders (lit), settings (lit), users (lit) | 1 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:151` |
| DELETE | `/api/lab/orders/:id/files/:docId` | obligatoire |  | params: z.object({ id: z.uuid(), docId: z.uuid() | documents (lit), lab_orders (lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:166` |
| GET | `/api/lab/files/:docId/link` | obligatoire |  | params: z.object({ docId: z.uuid() | documents (lit), audit_logs (écrit), lab_orders (lit) | 1 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:177` |
| GET | `/api/lab/orders/:id/pdf` | obligatoire |  | params: id | lab_order_events (lit), lab_profiles (lit), organizations (lit), users (lit), lab_orders (lit) | 1 | 0 | `wisal-backend/src/modules/lab/lab.routes.ts:185` |
| GET | `/api/admin/lab/orders` | obligatoire | can_supervise_lab | query: staffOrdersQuery | lab_orders (lit), organizations (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/lab/lab.routes.ts:231` |

## Module leads (26)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| POST | `/api/leads` | facultative |  | body: req.auth ? accountLeadSchema : guestLeadSchema | lead_events (écrit), leads (écrit), users (lit), organizations (lit), settings (lit), partners (écrit) | 1 | 0 | `wisal-backend/src/modules/leads/leads.routes.ts:48` |
| GET | `/api/leads/mine` | obligatoire |  |  | leads (lit), lead_consents (lit), lead_events (lit), lead_stages (lit), organizations (lit), partners (lit) | 3 | 0 | `wisal-backend/src/modules/leads/leads.routes.ts:74` |
| GET | `/api/leads/mine/:id` | obligatoire |  | params: idParams | leads (lit), project_requests (lit), documents (lit), lead_consents (lit), partners (lit) | 1 | 0 | `wisal-backend/src/modules/leads/leads.routes.ts:79` |
| POST | `/api/leads/mine/:id/consents` | obligatoire |  | params: idParams, body: grantSchema | leads (référence), partners (référence) | 1 | 0 | `wisal-backend/src/modules/leads/leads.routes.ts:85` |
| DELETE | `/api/leads/mine/:id/consents/:partnerId` | obligatoire |  | params: idParams.extend({ partnerId: z.uuid() | leads (référence), partners (lit) | 0 | 0 | `wisal-backend/src/modules/leads/leads.routes.ts:89` |
| DELETE | `/api/leads/mine/:id/consents` | obligatoire |  | params: idParams | leads (référence), partners (lit) | 1 | 0 | `wisal-backend/src/modules/leads/leads.routes.ts:93` |
| GET | `/api/admin/crm/leads` | obligatoire | can_access_admin, can_manage_leads* | query: adminListQuery | leads (référence), lead_stages (lit), users (lit), crm_label_links (lit), crm_labels (lit), settings (lit) | 0 | 4 | `wisal-backend/src/modules/leads/leads.routes.ts:111` |
| GET | `/api/admin/crm/leads/:id` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams | leads (lit), lead_stages (lit), users (lit), crm_label_links (lit), crm_labels (lit), settings (lit) | 0 | 3 | `wisal-backend/src/modules/leads/leads.routes.ts:122` |
| POST | `/api/admin/crm/leads/:id/stage` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams, body: stageChangeSchema | lead_events (écrit), leads (écrit/lit), lead_stages (lit), lead_lost_reasons (lit), project_requests (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:127` |
| PATCH | `/api/admin/crm/leads/:id/follow-up` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams, body: followUpSchema | lead_events (écrit), leads (écrit) | 0 | 2 | `wisal-backend/src/modules/leads/leads.routes.ts:132` |
| PATCH | `/api/admin/crm/leads/:id/priority` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams, body: prioritySchema | lead_events (écrit), leads (écrit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:136` |
| POST | `/api/admin/crm/leads/:id/project-choice` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams, body: projectChoiceSchema | project_requests (lit), users (lit), leads (lit), audit_logs (écrit), documents (lit), lead_events (écrit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:142` |
| POST | `/api/admin/crm/leads/:id/project-reopen` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams | lead_events (écrit), project_requests (lit), audit_logs (écrit), leads (lit), documents (lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:148` |
| POST | `/api/admin/crm/leads/:id/activities` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams, body: activitySchema | lead_events (écrit), leads (écrit/lit), idempotency_keys (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:153` |
| POST | `/api/admin/crm/leads/:id/consent-requests` | obligatoire | can_access_admin, can_manage*, can_manage_leads* | params: idParams, body: consentRequestSchema | leads (référence), partners (lit), organizations (lit), project_requests (lit), users (lit), lead_events (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:159` |
| POST | `/api/admin/crm/leads/:id/assign` | obligatoire | can_access_admin, can_manage_leads* | params: idParams, body: assignSchema | lead_events (écrit), leads (écrit/lit), users (lit), outbox (référence), notifications (écrit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:165` |
| POST | `/api/admin/crm/leads/:id/invoiced` | obligatoire | can_access_admin, can_manage_leads* | params: idParams | lead_events (écrit), leads (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:170` |
| GET | `/api/admin/crm/assignees` | obligatoire | can_access_admin, can_manage_leads |  | staff_grants (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:176` |
| GET | `/api/admin/crm/stats` | obligatoire | can_access_admin, can_manage_leads | query: statsQuery | lead_lost_reasons (lit), leads (lit), lead_stages (lit), lead_events (lit), settings (lit) | 0 | 2 | `wisal-backend/src/modules/leads/leads.routes.ts:180` |
| GET | `/api/admin/crm/config/stages` | obligatoire | can_access_admin, can_manage_leads* |  | lead_stages (lit) | 0 | 2 | `wisal-backend/src/modules/leads/leads.routes.ts:194` |
| GET | `/api/admin/crm/config/lost-reasons` | obligatoire | can_access_admin, can_manage_leads* |  | lead_lost_reasons (lit) | 0 | 2 | `wisal-backend/src/modules/leads/leads.routes.ts:198` |
| POST | `/api/admin/crm/config/stages` | obligatoire | can_manage_leads, can_access_admin | body: stageUpsertSchema | leads (lit), lead_stages (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:206` |
| POST | `/api/admin/crm/config/lost-reasons` | obligatoire | can_manage_leads, can_access_admin | body: lostReasonUpsertSchema | audit_logs (écrit), lead_lost_reasons (écrit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:210` |
| GET | `/api/admin/crm/config/routing-rules` | obligatoire | can_manage_leads, can_access_admin |  | lead_routing_rules (lit) | 0 | 2 | `wisal-backend/src/modules/leads/leads.routes.ts:220` |
| POST | `/api/admin/crm/config/routing-rules` | obligatoire | can_manage_leads, can_access_admin | body: routingRuleSchema | lead_routing_rules (écrit), audit_logs (écrit), staff_grants (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:223` |
| PATCH | `/api/admin/crm/config/routing-rules/:id` | obligatoire | can_manage_leads, can_access_admin | params: idParams, body: routingRulePatchSchema | lead_routing_rules (écrit/lit), audit_logs (écrit), staff_grants (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/leads/leads.routes.ts:229` |

## Module listings (1)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/favorites` | obligatoire |  |  | favorites (lit), listings (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/listings/favorites.routes.ts:8` |

## Module media (11)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/media/categories` | aucune |  |  | cms_pages (lit), media_article_meta (lit) | 2 | 0 | `wisal-backend/src/modules/media/media.routes.ts:15` |
| GET | `/api/media/categories/:slug` | aucune |  | params: z.object({ slug: slugParam | taxonomy_terms (lit) | 3 | 0 | `wisal-backend/src/modules/media/media.routes.ts:20` |
| GET | `/api/media/articles` | aucune |  | query: listArticlesQuery | cms_pages (lit), media_article_meta (lit), taxonomy_terms (lit), tags (référence) | 2 | 0 | `wisal-backend/src/modules/media/media.routes.ts:25` |
| GET | `/api/media/articles/:type/:slug` | aucune |  | params: z.object({ type: z.enum(ARTICLE_TYPES), slug: slugParam | cms_pages (lit), media_article_meta (lit), users (lit), cms_page_versions (lit), tags (référence) | 3 | 0 | `wisal-backend/src/modules/media/media.routes.ts:30` |
| GET | `/api/media/sitemap` | aucune |  |  | cms_pages (lit), media_article_meta (lit) | 1 | 0 | `wisal-backend/src/modules/media/media.routes.ts:35` |
| GET | `/api/admin/media/categories` | obligatoire | can_edit_content |  | cms_pages (lit), media_article_meta (lit) | 0 | 1 | `wisal-backend/src/modules/media/media.routes.ts:45` |
| POST | `/api/admin/media/categories` | obligatoire | can_edit_content | body: categoryInput | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/media/media.routes.ts:48` |
| PATCH | `/api/admin/media/categories/:id` | obligatoire | can_edit_content | params: idParams, body: categoryUpdate | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/media/media.routes.ts:51` |
| DELETE | `/api/admin/media/categories/:id` | obligatoire | can_edit_content | params: idParams | media_article_meta (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/media/media.routes.ts:54` |
| GET | `/api/admin/media/articles/:id/meta` | obligatoire | can_edit_content | params: idParams | media_article_meta (lit), tags (référence), cms_pages (lit) | 0 | 2 | `wisal-backend/src/modules/media/media.routes.ts:59` |
| PUT | `/api/admin/media/articles/:id/meta` | obligatoire | can_edit_content | params: idParams, body: metaInput | media_article_meta (écrit), tags (lit), tag_links (écrit), audit_logs (écrit), cms_pages (lit) | 0 | 1 | `wisal-backend/src/modules/media/media.routes.ts:62` |

## Module mediatheque (9)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/mediatheque` | obligatoire | can_edit_content | query: z.object({ key: z.string().regex(/^cms\/[a-z0-9-]+$/).optional(), q: z.st | media_assets (lit), ad_campaigns (lit), cms_pages (lit), settings (lit) | 1 | 2 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:33` |
| POST | `/api/admin/mediatheque` | obligatoire | can_edit_content |  | media_assets (écrit), audit_logs (écrit) | 1 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:42` |
| POST | `/api/admin/mediatheque/cleanup` | obligatoire | can_edit_content | body: z.strictObject({ dryRun: z.boolean().default(true) | media_assets (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:48` |
| GET | `/api/admin/mediatheque/:id` | obligatoire | can_edit_content | params: idParams | ad_campaigns (lit), cms_pages (lit), settings (lit), media_assets (lit) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:52` |
| PATCH | `/api/admin/mediatheque/:id` | obligatoire | can_edit_content | params: idParams, body: z.strictObject({ title: text(120).optional(), alt: text( | media_assets (écrit), audit_logs (écrit), settings (référence) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:56` |
| POST | `/api/admin/mediatheque/:id/replace` | obligatoire | can_edit_content | params: idParams | media_assets (écrit/lit), ad_campaigns (lit), cms_pages (lit), settings (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:65` |
| PUT | `/api/admin/mediatheque/:id/captions` | obligatoire | can_edit_content | params: idParams | media_assets (écrit), audit_logs (écrit), settings (référence) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:73` |
| DELETE | `/api/admin/mediatheque/:id/captions` | obligatoire | can_edit_content | params: idParams | media_assets (écrit), audit_logs (écrit), settings (référence) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:78` |
| DELETE | `/api/admin/mediatheque/:id` | obligatoire | can_edit_content | params: idParams | media_assets (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:82` |

## Module moderation (6)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/moderation/listings` | obligatoire | can_moderate | query: listQuery | listing_prescreens (lit), listings (lit) | 0 | 4 | `wisal-backend/src/modules/moderation/moderation.routes.ts:30` |
| POST | `/api/admin/moderation/listings/:id/decision` | obligatoire | can_moderate | params: idParams, body: z.strictObject({ decision: z.enum(['approve', 'reject']) | listings (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/moderation/moderation.routes.ts:50` |
| POST | `/api/admin/moderation/listings/:id/feature` | obligatoire | can_moderate | params: idParams, body: z.strictObject({ days: z.number().int().min(1).max(365). | listing_promotions (écrit), audit_logs (écrit), listings (lit) | 0 | 1 | `wisal-backend/src/modules/moderation/moderation.routes.ts:62` |
| POST | `/api/admin/moderation/listings/:id/contact-mode` | obligatoire | can_moderate | params: idParams, body: z.strictObject({ mode: z.enum(['wisal', 'direct']) | listings (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/moderation/moderation.routes.ts:70` |
| GET | `/api/admin/moderation/reports` | obligatoire | can_moderate | query: z.object({ status: z.enum(['open', 'resolved', 'dismissed']).default('ope | reports (lit) | 0 | 1 | `wisal-backend/src/modules/moderation/moderation.routes.ts:74` |
| POST | `/api/admin/moderation/reports/:id` | obligatoire | can_moderate | params: idParams, body: z.strictObject({ status: z.enum(['resolved', 'dismissed' | audit_logs (écrit), reports (écrit/lit) | 0 | 1 | `wisal-backend/src/modules/moderation/moderation.routes.ts:79` |

## Module newsletter (3)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| POST | `/api/newsletter/subscribe` | aucune |  | body: z.strictObject({ email, source: z.string().max(100).optional() | email_deliveries (référence), email_templates (lit), newsletter_subscribers (écrit/lit) | 2 | 0 | `wisal-backend/src/modules/newsletter/newsletter.routes.ts:24` |
| POST | `/api/newsletter/confirm` | aucune |  | body: z.strictObject({ token: z.string().min(10).max(100) | newsletter_subscribers (écrit) | 1 | 0 | `wisal-backend/src/modules/newsletter/newsletter.routes.ts:43` |
| POST | `/api/newsletter/unsubscribe` | aucune |  | body: z.strictObject({ email, token: z.string().min(10).max(100) | newsletter_subscribers (écrit) | 1 | 0 | `wisal-backend/src/modules/newsletter/newsletter.routes.ts:53` |

## Module notifications (2)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/notifications` | obligatoire |  |  | notifications (lit) | 1 | 0 | `wisal-backend/src/modules/notifications/notifications.routes.ts:11` |
| POST | `/api/notifications/read` | obligatoire |  | body: readBody | notifications (écrit) | 2 | 0 | `wisal-backend/src/modules/notifications/notifications.routes.ts:16` |

## Module organizations (4)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/organizations` | obligatoire | can_moderate | query: listQuery | organizations (lit), staff_notifications (lit) | 1 | 4 | `wisal-backend/src/modules/organizations/organizations.routes.ts:30` |
| POST | `/api/admin/organizations/:id/decision` | obligatoire | can_moderate | params: idParams, body: decisionBody | organizations (écrit/lit), partners (lit), audit_logs (écrit), staff_notifications (lit), lead_consents (lit) | 0 | 2 | `wisal-backend/src/modules/organizations/organizations.routes.ts:35` |
| POST | `/api/invitations/view` | aucune |  | body | organization_invitations (lit), organizations (lit), memberships (lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/organizations/invitations.routes.ts:13` |
| POST | `/api/invitations/accept` | obligatoire |  | body | memberships (écrit/lit), organization_invitations (écrit/lit), users (lit), outbox (référence), notifications (écrit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/organizations/invitations.routes.ts:17` |

## Module payments (8)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| POST | `/api/payments/cmi/callback` | aucune |  |  | payments (écrit/lit), payment_events (écrit) | 0 | 0 | `wisal-backend/src/modules/payments/payments.routes.ts:42` |
| POST | `/api/payments/cmi/ok` | aucune |  |  |  | 0 | 0 | `wisal-backend/src/modules/payments/payments.routes.ts:63` |
| POST | `/api/payments/cmi/fail` | aucune |  |  |  | 0 | 0 | `wisal-backend/src/modules/payments/payments.routes.ts:64` |
| GET | `/api/payments/status/:reference` | facultative |  | params: ref, query: z.object({ email: z.email().max(200).optional() | payments (lit) | 1 | 0 | `wisal-backend/src/modules/payments/payments.routes.ts:70` |
| POST | `/api/payments/credit-packs` | obligatoire |  | body: z.strictObject({ packKey: z.string().regex(/^[a-z0-9_]{2,30 | credit_pack_orders (écrit), users (lit), settings (lit), payment_events (écrit), payments (écrit) | 2 | 0 | `wisal-backend/src/modules/payments/payments.routes.ts:75` |
| GET | `/api/admin/payments` | obligatoire | can_manage_orders | query: z.object({ status: z.enum(['created', 'paid', 'failed', 'expired', 'cance | payments (lit) | 1 | 1 | `wisal-backend/src/modules/payments/payments.routes.ts:82` |
| GET | `/api/admin/payments/:id/events` | obligatoire | can_manage_orders | params: z.object({ id: z.uuid() | payment_events (lit) | 0 | 1 | `wisal-backend/src/modules/payments/payments.routes.ts:98` |
| POST | `/api/admin/payments/:id/refund` | obligatoire | can_manage_payments | params: z.object({ id: z.uuid() | idempotency_keys (écrit/lit), payments (écrit/lit), audit_logs (écrit), payment_events (écrit) | 0 | 1 | `wisal-backend/src/modules/payments/payments.routes.ts:101` |

## Module projets (14)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/cabinet-projects/model` | aucune |  |  |  | 1 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:17` |
| GET | `/api/cabinet-projects` | obligatoire |  |  | cabinet_project_steps (lit), leads (référence), cabinet_projects (lit), organizations (lit), users (lit) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:26` |
| POST | `/api/cabinet-projects` | obligatoire |  | body: s.createProjectSchema | cabinet_projects (écrit), cabinet_project_steps (écrit), idempotency_keys (écrit/lit), cabinet_project_events (écrit), documents (référence), leads (référence) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:29` |
| GET | `/api/cabinet-projects/:id` | obligatoire |  | params: s.idParams | documents (référence), leads (référence), cabinet_project_steps (lit), cabinet_projects (lit), organizations (lit), users (lit) | 1 | 1 | `wisal-backend/src/modules/projets/projets.routes.ts:32` |
| PATCH | `/api/cabinet-projects/:id` | obligatoire |  | params: s.idParams, body: s.patchProjectSchema | cabinet_projects (écrit/lit), cabinet_project_events (écrit), documents (référence), leads (référence), users (lit), cabinet_project_items (lit) | 1 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:35` |
| DELETE | `/api/cabinet-projects/:id` | obligatoire |  | params: s.idParams | cabinet_projects (écrit) | 1 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:38` |
| POST | `/api/cabinet-projects/:id/visits` | obligatoire |  | params: s.idParams | cabinet_projects (écrit) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:42` |
| GET | `/api/cabinet-projects/:id/candidates` | obligatoire |  | params: s.idParams | cabinet_project_items (lit), leads (référence), listings (lit), supply_orders (lit), cabinet_projects (lit), organizations (lit) | 1 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:46` |
| PUT | `/api/cabinet-projects/:id/steps/:step` | obligatoire |  | params: s.stepParams, body: s.stepSchema | cabinet_projects (écrit), cabinet_project_steps (écrit/lit), cabinet_project_events (écrit), documents (référence), leads (référence) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:49` |
| POST | `/api/cabinet-projects/:id/items` | obligatoire |  | params: s.idParams, body: s.itemSchema | cabinet_projects (lit), documents (référence), leads (référence), pro_profiles (lit) | 1 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:53` |
| DELETE | `/api/cabinet-projects/:id/items/:itemId` | obligatoire |  | params: s.itemParams | cabinet_project_items (écrit), cabinet_projects (lit), cabinet_project_events (écrit) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:57` |
| PUT | `/api/cabinet-projects/:id/leads/:leadId` | obligatoire |  | params: s.leadParams | cabinet_projects (lit), leads (écrit), documents (référence) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:61` |
| DELETE | `/api/cabinet-projects/:id/leads/:leadId` | obligatoire |  | params: s.leadParams | leads (écrit), cabinet_projects (lit), cabinet_project_events (écrit) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:64` |
| PUT | `/api/cabinet-projects/:id/share` | obligatoire |  | params: s.idParams, body: s.shareSchema | cabinet_projects (écrit), memberships (lit), cabinet_project_events (écrit), documents (référence), leads (référence) | 0 | 0 | `wisal-backend/src/modules/projets/projets.routes.ts:68` |

## Module promotions (9)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| POST | `/api/promotions/events` | aucune |  |  | listing_promotions (lit), promotion_exposures (écrit) | 2 | 0 | `wisal-backend/src/modules/promotions/promotions.routes.ts:108` |
| GET | `/api/admin/promotions` | obligatoire | can_manage_promotions | query: listQuery | listing_promotions (lit), listings (lit), promotion_exposures (lit) | 1 | 2 | `wisal-backend/src/modules/promotions/promotions.routes.ts:47` |
| POST | `/api/admin/promotions` | obligatoire | can_manage_promotions | body: createBody | listing_promotions (écrit), idempotency_keys (écrit/lit), audit_logs (écrit), listings (lit) | 1 | 1 | `wisal-backend/src/modules/promotions/promotions.routes.ts:59` |
| PATCH | `/api/admin/promotions/:id` | obligatoire | can_manage_promotions | params: idParams, body: patchBody | listing_promotions (écrit/lit), audit_logs (écrit), listings (lit) | 0 | 3 | `wisal-backend/src/modules/promotions/promotions.routes.ts:73` |
| DELETE | `/api/admin/promotions/:id` | obligatoire | can_manage_promotions | params: idParams | listing_promotions (écrit), audit_logs (écrit), listings (lit) | 0 | 3 | `wisal-backend/src/modules/promotions/promotions.routes.ts:76` |
| GET | `/api/admin/promotions/:id/stats` | obligatoire | can_manage_promotions | params: idParams, query: statsQuery | promotion_exposures (lit), listing_promotions (lit) | 0 | 0 | `wisal-backend/src/modules/promotions/promotions.routes.ts:81` |
| GET | `/api/promotions/offers` | obligatoire |  |  | settings (lit) | 2 | 0 | `wisal-backend/src/modules/promotions/promotions.routes.ts:18` |
| GET | `/api/promotions/mine` | obligatoire |  |  | listing_promotions (lit), listings (lit), promotion_orders (lit) | 2 | 0 | `wisal-backend/src/modules/promotions/promotions.routes.ts:21` |
| POST | `/api/promotions/listings/:id/buy` | obligatoire |  | params: z.object({ id: z.uuid() | listings (lit), promotion_orders (écrit), users (lit), settings (lit), payment_events (écrit), payments (écrit) | 1 | 0 | `wisal-backend/src/modules/promotions/promotions.routes.ts:24` |

## Module search (1)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/search/suggest` | aucune |  | query: suggestQuery | listings (lit) | 2 | 0 | `wisal-backend/src/modules/search/search.routes.ts:14` |

## Module seo (9)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/seo/sitemap` | aucune |  |  | products (lit) | 2 | 0 | `wisal-backend/src/modules/seo/seo.routes.ts:20` |
| GET | `/api/seo/sitemap/:section` | aucune |  | params: z.object({ section: z.enum(svc.SITEMAP_SECTIONS) | products (lit), tags (référence), listings (lit), cms_pages (lit) | 1 | 0 | `wisal-backend/src/modules/seo/seo.routes.ts:25` |
| GET | `/api/seo/cities` | aucune |  | query: z.object({ rubric: z.enum(svc.CITY_RUBRICS).optional() | listings (lit) | 3 | 0 | `wisal-backend/src/modules/seo/seo.routes.ts:30` |
| GET | `/api/seo/categories` | aucune |  | query: z.object({ rubric: z.enum(CATEGORY_RUBRICS).optional() | taxonomy_terms (lit), settings (lit), academy_courses (lit), listings (lit), products (lit) | 4 | 1 | `wisal-backend/src/modules/seo/seo.routes.ts:36` |
| GET | `/api/seo/counts` | aucune |  |  | academy_courses (lit), campus_events (lit), cms_pages (lit), lab_profiles (lit), listings (lit), organizations (lit) | 2 | 0 | `wisal-backend/src/modules/seo/seo.routes.ts:44` |
| GET | `/api/seo/rubrics` | aucune |  |  | settings (lit) | 2 | 0 | `wisal-backend/src/modules/seo/seo.routes.ts:49` |
| GET | `/api/admin/seo/missing` | obligatoire | can_edit_content |  | cms_pages (lit) | 0 | 1 | `wisal-backend/src/modules/seo/seo.routes.ts:58` |
| GET | `/api/admin/seo/rubrics` | obligatoire | can_edit_content |  | settings (lit) | 0 | 1 | `wisal-backend/src/modules/seo/seo.routes.ts:62` |
| PUT | `/api/admin/seo/rubrics` | obligatoire | can_edit_content | body: z.strictObject({ value: z.unknown() | audit_logs (lit), media_assets (lit), settings (lit) | 0 | 1 | `wisal-backend/src/modules/seo/seo.routes.ts:66` |

## Module settings (4)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/settings` | obligatoire | can_manage_settings |  | settings (lit) | 1 | 6 | `wisal-backend/src/modules/settings/settings.routes.ts:22` |
| GET | `/api/admin/settings/schema` | obligatoire | can_manage_settings |  |  | 0 | 0 | `wisal-backend/src/modules/settings/settings.routes.ts:40` |
| POST | `/api/admin/settings/privacy.retention/dry-run` | obligatoire | can_manage_settings |  | documents (référence), settings (lit), audit_logs (écrit), conversations (référence), leads (référence) | 0 | 0 | `wisal-backend/src/modules/settings/settings.routes.ts:49` |
| PUT | `/api/admin/settings/:key` | obligatoire | can_manage_settings | params: keyParams, body: z.strictObject({ value: z.unknown() | audit_logs (lit), settings (écrit), email_usage (lit), content_entries (lit) | 0 | 2 | `wisal-backend/src/modules/settings/settings.routes.ts:53` |

## Module site (2)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/site/info` | aucune |  |  |  | 2 | 0 | `wisal-backend/src/modules/site/site.routes.ts:8` |
| GET | `/api/site/pricing` | aucune |  |  | settings (lit) | 2 | 0 | `wisal-backend/src/modules/site/site.routes.ts:14` |

## Module stats (13)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/stats/config` | aucune |  |  |  | 2 | 0 | `wisal-backend/src/modules/stats/stats.routes.ts:35` |
| POST | `/api/stats/collect` | aucune |  |  | sessions (lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/stats/stats.routes.ts:40` |
| GET | `/api/admin/stats/status` | obligatoire | can_view_stats |  |  | 0 | 3 | `wisal-backend/src/modules/stats/stats.routes.ts:77` |
| GET | `/api/admin/stats/overview` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:80` |
| GET | `/api/admin/stats/events` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:83` |
| GET | `/api/admin/stats/funnels` | obligatoire | can_view_stats |  | leads (référence), lead_stages (lit), supply_orders (référence) | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:86` |
| GET | `/api/admin/stats/content` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:89` |
| GET | `/api/admin/stats/search` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:92` |
| GET | `/api/admin/stats/vitals` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:95` |
| GET | `/api/admin/stats/search-console` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:98` |
| GET | `/api/admin/stats/export` | obligatoire | can_view_stats | query: exportQuery | leads (référence), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/stats/stats.routes.ts:103` |
| POST | `/api/admin/stats/refresh` | obligatoire | can_view_stats |  |  | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:117` |
| PUT | `/api/admin/stats/settings` | obligatoire | can_view_stats, can_manage_settings* | body: z.strictObject({ value: z.unknown() | settings (écrit), audit_logs (écrit), outbox (référence) | 0 | 1 | `wisal-backend/src/modules/stats/stats.routes.ts:129` |

## Module stockage (2)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/stockage/usage` | obligatoire | can_manage_settings |  |  | 0 | 2 | `wisal-backend/src/modules/stockage/stockage.routes.ts:64` |
| GET | `/api/uploads/limits` | aucune |  |  | settings (lit) | 2 | 0 | `wisal-backend/src/modules/stockage/stockage.routes.ts:71` |

## Module supply (54)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/supply/meta` | aucune |  |  | supply_products (lit), supply_shipping_cities (lit), settings (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:76` |
| GET | `/api/supply/products` | aucune |  | query: catalogQuery | supply_flash_sale_products (référence), supply_flash_sales (référence), supply_products (lit), supply_reviews (référence), supply_variants (référence), taxonomy_terms (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:80` |
| GET | `/api/supply/products/:slug` | facultative |  | params: productSlug | supply_products (lit), supply_reviews (lit), supply_variants (lit), supply_wishlist (lit), users (lit), tags (référence) | 3 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:85` |
| POST | `/api/supply/products/:slug/reviews` | obligatoire |  | params: productSlug, body: reviewSchema | supply_products (lit), supply_reviews (écrit), supply_order_items (lit), supply_orders (lit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:91` |
| GET | `/api/supply/cart` | facultative |  |  | supply_carts (lit), supply_cart_items (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:96` |
| POST | `/api/supply/cart/items` | facultative |  | body: cartItemSchema | supply_cart_items (écrit), supply_carts (écrit), supply_products (lit), supply_variants (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:99` |
| POST | `/api/supply/cart/merge` | obligatoire |  | body: mergeSchema | supply_cart_items (écrit/lit), supply_carts (écrit), supply_variants (lit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:102` |
| POST | `/api/supply/checkout/totals` | facultative |  | body: quoteTotalsSchema | settings (lit), supply_carts (lit), supply_cart_items (lit), supply_promo_codes (référence), supply_shipping_cities (lit), supply_promo_usages (lit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:106` |
| POST | `/api/supply/checkout` | facultative |  | body: checkoutSchema | supply_cart_items (écrit/lit), supply_carts (lit), supply_order_events (écrit), supply_order_items (écrit), supply_orders (écrit), supply_promo_codes (écrit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:110` |
| GET | `/api/supply/orders` | obligatoire |  |  | supply_order_items (lit), supply_orders (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:116` |
| GET | `/api/supply/orders/:code` | facultative |  | params: code, query: orderAccessQuery | supply_orders (lit), supply_order_events (lit), settings (lit), supply_order_items (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:119` |
| POST | `/api/supply/orders/:code/cancel` | facultative |  | params: code, body: cancelSchema | staff_notifications (écrit), supply_order_events (écrit), supply_orders (écrit), users (lit), supply_promo_codes (écrit), supply_promo_usages (écrit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:124` |
| POST | `/api/supply/orders/:code/pay` | facultative |  | params: code, body: payAgainSchema | supply_orders (écrit), payment_events (écrit), payments (écrit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:127` |
| GET | `/api/supply/orders/:code/recu.pdf` | facultative |  | params: code, query: orderAccessQuery | supply_orders (lit), supply_order_events (lit), settings (lit), supply_order_items (lit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:130` |
| GET | `/api/supply/wishlist` | obligatoire |  |  | supply_products (lit), supply_wishlist (lit), supply_reviews (lit), supply_variants (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:154` |
| POST | `/api/supply/wishlist/:productId` | obligatoire |  | params: z.object({ productId: z.uuid() | supply_products (lit), supply_wishlist (écrit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:157` |
| DELETE | `/api/supply/wishlist/:productId` | obligatoire |  | params: z.object({ productId: z.uuid() | supply_products (lit), supply_wishlist (écrit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:160` |
| GET | `/api/supply/quotes` | obligatoire |  |  | supply_quotes (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:165` |
| POST | `/api/supply/quotes` | obligatoire |  |  | supply_quotes (écrit), settings (lit), supply_carts (écrit), supply_cart_items (lit) | 2 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:168` |
| GET | `/api/supply/quotes/:id/pdf` | obligatoire |  | params: z.object({ id: z.uuid() | supply_quotes (lit) | 1 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:172` |
| GET | `/api/admin/supply/categories` | obligatoire | can_manage_catalog |  |  | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:205` |
| POST | `/api/admin/supply/categories` | obligatoire | can_manage_catalog | body: categoryInput | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:208` |
| PATCH | `/api/admin/supply/categories/:id` | obligatoire | can_manage_catalog | params: id, body: categoryInput.partial() | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:211` |
| DELETE | `/api/admin/supply/categories/:id` | obligatoire | can_manage_catalog | params: id | supply_products (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:214` |
| GET | `/api/admin/supply/products` | obligatoire | can_manage_catalog | query: z.object({ page: z.coerce.number().int().min(1).max(1000).default(1), tra | supply_products (lit), supply_variants (lit) | 0 | 3 | `wisal-backend/src/modules/supply/supply.routes.ts:219` |
| POST | `/api/admin/supply/products` | obligatoire | can_manage_catalog | body: productInput | tags (lit), supply_products (écrit), supply_variants (écrit), tag_links (écrit), settings (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:223` |
| GET | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | params: id | supply_price_tiers (lit), supply_product_images (lit), supply_products (lit), supply_variants (lit), tags (référence), tag_links (lit) | 0 | 4 | `wisal-backend/src/modules/supply/supply.routes.ts:230` |
| PATCH | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | params: id, body: productUpdate | tags (lit), supply_products (écrit/lit), tag_links (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:233` |
| DELETE | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | params: id, body: z.strictObject({ reason: z.string().trim().min(3).max(500).opt | supply_order_items (lit), supply_products (écrit), content_trash (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:241` |
| POST | `/api/admin/supply/products/:id/restore` | obligatoire | can_manage_catalog | params: id | supply_products (écrit), content_trash (écrit), products (référence) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:245` |
| POST | `/api/admin/supply/products/:id/variants` | obligatoire | can_manage_catalog | params: id, body: variantInput | supply_variants (écrit/lit), audit_logs (écrit), supply_price_tiers (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:249` |
| PATCH | `/api/admin/supply/variants/:id` | obligatoire | can_manage_catalog | params: id, body: variantUpdate | supply_variants (écrit/lit), audit_logs (écrit), supply_price_tiers (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:252` |
| POST | `/api/admin/supply/products/:id/images` | obligatoire | can_manage_catalog | params: id | supply_product_images (écrit/lit), supply_products (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:255` |
| PUT | `/api/admin/supply/products/:id/images/order` | obligatoire | can_manage_catalog | params: id, body: z.strictObject({ ids: z.array(z.uuid()).max(10) | supply_product_images (écrit/lit) | 0 | 0 | `wisal-backend/src/modules/supply/supply.routes.ts:260` |
| DELETE | `/api/admin/supply/products/:id/images/:imageId` | obligatoire | can_manage_catalog | params: z.object({ id: z.uuid(), imageId: z.uuid() | supply_product_images (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:264` |
| GET | `/api/admin/supply/promos` | obligatoire | can_manage_catalog |  | supply_promo_codes (lit) | 0 | 2 | `wisal-backend/src/modules/supply/supply.routes.ts:269` |
| POST | `/api/admin/supply/promos` | obligatoire | can_manage_catalog | body: promoInput | supply_promo_codes (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:272` |
| PUT | `/api/admin/supply/promos/:id` | obligatoire | can_manage_catalog | params: id, body: promoUpdate | supply_promo_codes (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:275` |
| GET | `/api/admin/supply/flash-sales` | obligatoire | can_manage_catalog |  | supply_flash_sale_products (lit), supply_flash_sales (lit) | 0 | 2 | `wisal-backend/src/modules/supply/supply.routes.ts:278` |
| POST | `/api/admin/supply/flash-sales` | obligatoire | can_manage_catalog | body: flashInput | supply_flash_sale_products (écrit), supply_flash_sales (écrit/lit), supply_products (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:281` |
| PUT | `/api/admin/supply/flash-sales/:id` | obligatoire | can_manage_catalog | params: id, body: flashUpdate | supply_flash_sale_products (écrit), supply_flash_sales (écrit/lit), supply_products (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:284` |
| GET | `/api/admin/supply/shipping-cities` | obligatoire | can_manage_catalog |  | supply_shipping_cities (lit) | 0 | 2 | `wisal-backend/src/modules/supply/supply.routes.ts:287` |
| POST | `/api/admin/supply/shipping-cities` | obligatoire | can_manage_catalog | body: shippingCityInput | supply_shipping_cities (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:290` |
| PUT | `/api/admin/supply/shipping-cities/:id` | obligatoire | can_manage_catalog | params: id, body: shippingCityInput | supply_shipping_cities (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:293` |
| DELETE | `/api/admin/supply/shipping-cities/:id` | obligatoire | can_manage_catalog | params: id | supply_shipping_cities (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:296` |
| GET | `/api/admin/supply/reviews` | obligatoire | can_manage_catalog |  | supply_products (lit), supply_reviews (lit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:300` |
| PATCH | `/api/admin/supply/reviews/:id` | obligatoire | can_manage_catalog | params: id, body: z.strictObject({ hidden: z.boolean() | supply_reviews (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:303` |
| GET | `/api/admin/supply/quotes` | obligatoire | can_manage_orders | query: adminQuotesQuery | supply_quotes (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:315` |
| GET | `/api/admin/supply/quotes/:id` | obligatoire | can_manage_orders | params: id | supply_quotes (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:318` |
| GET | `/api/admin/supply/quotes/:id/pdf` | obligatoire | can_manage_orders | params: id | supply_quotes (lit), users (lit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:321` |
| GET | `/api/admin/supply/orders` | obligatoire | can_manage_orders | query: adminOrdersQuery | supply_orders (lit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:326` |
| GET | `/api/admin/supply/orders/:code` | obligatoire | can_manage_orders | params: code | supply_orders (lit), supply_order_events (lit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:329` |
| POST | `/api/admin/supply/orders/:code/status` | obligatoire | can_manage_orders | params: code, body: orderStatusInput | supply_order_events (écrit), supply_orders (écrit/lit), staff_notifications (écrit/lit), users (lit), supply_promo_codes (écrit), supply_promo_usages (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:332` |
| POST | `/api/admin/supply/orders/:code/restock` | obligatoire | can_manage_orders | params: code, body: restockInput | supply_order_events (écrit), supply_orders (lit), audit_logs (écrit), supply_promo_codes (écrit), supply_promo_usages (écrit), supply_variants (écrit) | 0 | 1 | `wisal-backend/src/modules/supply/supply.routes.ts:335` |

## Module tags (19)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/tags` | aucune |  | query: autocompleteQuery | tags (lit) | 1 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:32` |
| GET | `/api/tags/related` | aucune |  | query: relatedQuery | tags (référence), tag_links (lit) | 3 | 0 | `wisal-backend/src/modules/tags/tags.routes.ts:37` |
| GET | `/api/tags/sitemap` | aucune |  |  | tags (référence) | 2 | 0 | `wisal-backend/src/modules/tags/tags.routes.ts:42` |
| GET | `/api/tags/:slug` | aucune |  | params: z.object({ slug: tagSlugSchema | tags (lit), tag_links (lit), academy_courses (lit), cms_pages (lit), inspirations (lit), listings (lit) | 2 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:47` |
| GET | `/api/admin/tags` | obligatoire | can_manage_tags | query: adminListQuery | tags (lit) | 1 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:61` |
| POST | `/api/admin/tags` | obligatoire | can_manage_tags | body: createTagInput |  | 1 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:64` |
| POST | `/api/admin/tags/reorder` | obligatoire | can_manage_tags | body: reorderInput | tags (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/tags/tags.routes.ts:67` |
| PATCH | `/api/admin/tags/:id` | obligatoire | can_manage_tags | params: idParams, body: updateTagInput | tag_links (écrit), tags (écrit), audit_logs (écrit), inspirations (référence) | 0 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:71` |
| POST | `/api/admin/tags/:id/archive` | obligatoire | can_manage_tags | params: idParams | tags (écrit), audit_logs (écrit), inspirations (référence) | 0 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:74` |
| POST | `/api/admin/tags/:id/restore` | obligatoire | can_manage_tags | params: idParams | tags (écrit), audit_logs (écrit), inspirations (référence) | 0 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:77` |
| GET | `/api/admin/tags/:id/merge-preview` | obligatoire | can_manage_tags | params: idParams, query: mergeInput | tags (lit) | 0 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:80` |
| POST | `/api/admin/tags/:id/merge` | obligatoire | can_manage_tags | params: idParams, body: mergeInput | tag_links (écrit), tags (écrit), audit_logs (écrit), inspirations (référence) | 0 | 2 | `wisal-backend/src/modules/tags/tags.routes.ts:83` |
| DELETE | `/api/admin/tags/:id` | obligatoire | can_manage_tags | params: idParams | tag_links (lit), tags (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:86` |
| GET | `/api/admin/crm-labels` | obligatoire | can_manage_leads | query: z.object({ archived: z.enum(['true', 'false']).default('false') | crm_labels (lit) | 1 | 2 | `wisal-backend/src/modules/tags/tags.routes.ts:95` |
| POST | `/api/admin/crm-labels` | obligatoire | can_manage_leads | body: crmLabelInput | crm_labels (écrit/lit), audit_logs (écrit) | 1 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:98` |
| PATCH | `/api/admin/crm-labels/:id` | obligatoire | can_manage_leads | params: idParams, body: crmLabelUpdate | crm_labels (écrit/lit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/tags/tags.routes.ts:101` |
| DELETE | `/api/admin/crm-labels/:id` | obligatoire | can_manage_leads | params: idParams | crm_labels (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/tags/tags.routes.ts:104` |
| GET | `/api/admin/crm-labels/:target/:id` | obligatoire | can_manage_leads | params: z.object({ target: z.enum(['leads', 'organizations']), id: z.uuid() | crm_label_links (lit), crm_labels (lit) | 0 | 0 | `wisal-backend/src/modules/tags/tags.routes.ts:108` |
| PUT | `/api/admin/crm-labels/:target/:id` | obligatoire | can_manage_leads | params: z.object({ target: z.enum(['leads', 'organizations']), id: z.uuid() | crm_label_links (écrit), crm_labels (lit), leads (référence), organizations (référence), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/tags/tags.routes.ts:112` |

## Module taxonomy (12)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/taxonomy/:scheme` | aucune |  | params: z.object({ scheme | taxonomy_terms (lit) | 1 | 2 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:34` |
| GET | `/api/admin/taxonomy` | obligatoire | can_manage_taxonomy |  |  | 1 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:43` |
| GET | `/api/admin/taxonomy/schemes/:scheme` | obligatoire | can_manage_taxonomy | params: z.object({ scheme | taxonomy_terms (lit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:46` |
| POST | `/api/admin/taxonomy/schemes/:scheme/terms` | obligatoire | can_manage_taxonomy | params: z.object({ scheme | taxonomy_terms (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:49` |
| POST | `/api/admin/taxonomy/schemes/:scheme/reorder` | obligatoire | can_manage_taxonomy | params: z.object({ scheme | taxonomy_terms (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:52` |
| PATCH | `/api/admin/taxonomy/terms/:id` | obligatoire | can_manage_taxonomy | params: idParams, body: termUpdate | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:56` |
| POST | `/api/admin/taxonomy/terms/:id/move` | obligatoire | can_manage_taxonomy | params: idParams, body: z.strictObject({ parentId: z.uuid().nullable() | taxonomy_terms (écrit/lit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:59` |
| POST | `/api/admin/taxonomy/terms/:id/archive` | obligatoire | can_manage_taxonomy | params: idParams | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:62` |
| POST | `/api/admin/taxonomy/terms/:id/restore` | obligatoire | can_manage_taxonomy | params: idParams | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:65` |
| GET | `/api/admin/taxonomy/terms/:id/merge-preview` | obligatoire | can_manage_taxonomy | params: idParams, query: z.object({ targetId: z.uuid() | taxonomy_terms (lit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:68` |
| POST | `/api/admin/taxonomy/terms/:id/merge` | obligatoire | can_manage_taxonomy | params: idParams, body: z.strictObject({ targetId: z.uuid() | taxonomy_terms (écrit), audit_logs (écrit) | 0 | 2 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:71` |
| DELETE | `/api/admin/taxonomy/terms/:id` | obligatoire | can_manage_taxonomy | params: idParams | taxonomy_terms (écrit/lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/taxonomy/taxonomy.routes.ts:74` |

## Module team-notifications (6)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/team-notifications/settings` | obligatoire | can_access_admin, can_manage_notifications |  | settings (lit) | 0 | 3 | `wisal-backend/src/modules/team-notifications/team-notifications.routes.ts:23` |
| PUT | `/api/admin/team-notifications/settings/:category` | obligatoire | can_access_admin, can_manage_notifications | params: categoryParams, body: categoryBody | settings (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/team-notifications/team-notifications.routes.ts:35` |
| POST | `/api/admin/team-notifications/settings/:category/test` | obligatoire | can_access_admin, can_manage_notifications | params: categoryParams | email_deliveries (lit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/team-notifications/team-notifications.routes.ts:51` |
| GET | `/api/admin/team-notifications/feed` | obligatoire | can_access_admin | query: feedQuery | staff_notification_reads (lit), staff_notifications (lit) | 0 | 2 | `wisal-backend/src/modules/team-notifications/team-notifications.routes.ts:62` |
| POST | `/api/admin/team-notifications/feed/read` | obligatoire | can_access_admin | body: z.strictObject({ ids: z.union([z.literal('all'), z.array(z.uuid()).min(1). | staff_notification_reads (écrit), staff_notifications (lit) | 0 | 1 | `wisal-backend/src/modules/team-notifications/team-notifications.routes.ts:65` |
| GET | `/api/admin/team-notifications/deliveries` | obligatoire | can_access_admin, can_manage_notifications | query: deliveriesQuery | email_deliveries (lit) | 0 | 1 | `wisal-backend/src/modules/team-notifications/team-notifications.routes.ts:79` |

## Module transfer (32)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/transfer/meta` | aucune |  |  | content_entries (lit) | 4 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:49` |
| GET | `/api/transfer/nda` | aucune |  |  |  | 2 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:54` |
| GET | `/api/transfer/share-consent` | aucune |  |  |  | 2 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:59` |
| GET | `/api/transfer/pricing` | aucune |  |  | settings (lit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:64` |
| POST | `/api/transfer/valuation` | aucune |  | body: valuationSchema | settings (lit) | 3 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:69` |
| GET | `/api/transfer/listings` | aucune |  | query: searchTransferQuery | listings (lit), organizations (lit), listing_promotions (lit), promotion_orders (référence), settings (lit) | 2 | 1 | `wisal-backend/src/modules/transfer/transfer.routes.ts:73` |
| GET | `/api/transfer/listings/:slug` | facultative |  | params: z.object({ slug: z.string().regex(/^[a-z0-9-]{3,120 | listings (écrit/lit), organizations (lit), listing_photos (lit) | 3 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:79` |
| GET | `/api/transfer/my-requests` | obligatoire |  |  | access_requests (lit), listings (lit) | 4 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:86` |
| POST | `/api/transfer/my-requests/:id/share` | obligatoire |  | params: idParams, body: shareConsentSchema | access_requests (écrit/lit), audit_logs (écrit), consent_texts (écrit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:92` |
| DELETE | `/api/transfer/my-requests/:id/share` | obligatoire |  | params: idParams | access_requests (écrit/lit), audit_logs (écrit), consent_texts (écrit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:96` |
| POST | `/api/transfer/listings/:id/access` | obligatoire |  | params: idParams, body: accessRequestSchema | access_requests (écrit/lit), lead_events (écrit), leads (écrit), users (lit), audit_logs (écrit), consent_texts (écrit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:101` |
| POST | `/api/transfer/listings/:id/finance` | obligatoire |  | params: idParams, body: financeDealSchema | leads (référence), lead_events (écrit), users (lit), settings (lit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:106` |
| GET | `/api/transfer/listings/:id/documents` | obligatoire |  | params: idParams | listings (lit), access_requests (lit), documents (lit), document_access_logs (lit), users (lit) | 2 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:111` |
| GET | `/api/transfer/documents/:id/link` | obligatoire |  | params: idParams | listings (lit), access_requests (lit), documents (lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:120` |
| GET | `/api/transfer/my-listings` | obligatoire |  |  | listings (lit), organizations (lit), access_requests (lit), job_applications (lit), listing_promotions (lit), payments (lit) | 4 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:130` |
| POST | `/api/transfer/my-listings` | obligatoire |  | body: createTransferSchema | listings (écrit), memberships (lit), organizations (lit), settings (lit), outbox (référence) | 2 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:134` |
| PATCH | `/api/transfer/my-listings/:id` | obligatoire |  | params: idParams, body: updateTransferSchema | listings (écrit/lit), audit_logs (écrit) | 2 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:144` |
| POST | `/api/transfer/my-listings/:id/photos` | obligatoire |  | params: idParams | listing_photos (écrit/lit), listings (référence) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:150` |
| POST | `/api/transfer/my-listings/:id/submit` | obligatoire |  | params: idParams | listing_photos (lit), listings (écrit), audit_logs (écrit), organizations (lit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:158` |
| POST | `/api/transfer/my-listings/:id/renew` | obligatoire |  | params: idParams | listings (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:164` |
| POST | `/api/transfer/my-listings/:id/archive` | obligatoire |  | params: idParams | listings (écrit), access_requests (écrit), audit_logs (écrit) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:170` |
| DELETE | `/api/transfer/my-listings/:id/photos/:photoId` | obligatoire |  | params: z.object({ id: z.uuid(), photoId: z.uuid() | listing_photos (écrit), listings (écrit/lit) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:176` |
| POST | `/api/transfer/my-listings/:id/photos/order` | obligatoire |  | params: idParams, body: z.strictObject({ ids: z.array(z.uuid()).min(1).max(20) | listing_photos (écrit), listings (écrit/lit) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:182` |
| POST | `/api/transfer/my-listings/:id/republish` | obligatoire |  | params: idParams | listing_photos (lit), listings (écrit), audit_logs (écrit), organizations (lit), content_trash (lit), access_requests (écrit) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:189` |
| DELETE | `/api/transfer/my-listings/:id` | obligatoire |  | params: idParams | listings (lit), documents (référence), listing_photos (lit), promotion_orders (lit) | 2 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:196` |
| GET | `/api/transfer/my-access-requests` | obligatoire |  |  | access_requests (lit), listings (lit), users (lit), audit_logs (référence) | 3 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:204` |
| GET | `/api/transfer/my-listings/:id/access-requests` | obligatoire |  | params: idParams | access_requests (lit), listings (lit), users (lit), audit_logs (référence) | 0 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:208` |
| POST | `/api/transfer/my-listings/:id/access-requests/:requestId` | obligatoire |  | params: z.object({ id: z.uuid(), requestId: z.uuid() | access_requests (écrit/lit), listings (lit), outbox (référence), notifications (écrit), audit_logs (écrit), users (lit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:214` |
| POST | `/api/transfer/my-listings/:id/documents` | obligatoire |  | params: idParams | documents (écrit), settings (lit), users (lit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:228` |
| DELETE | `/api/transfer/my-listings/:id/documents/:docId` | obligatoire |  | params: z.object({ id: z.uuid(), docId: z.uuid() | documents (lit), audit_logs (écrit) | 1 | 0 | `wisal-backend/src/modules/transfer/transfer.routes.ts:235` |
| GET | `/api/admin/transfer/access-requests` | obligatoire | can_manage_leads | query: z.object({ status: z.enum(['requested', 'prequalified', 'approved', 'decl | access_requests (lit), listings (lit), users (lit), audit_logs (référence) | 0 | 1 | `wisal-backend/src/modules/transfer/transfer.routes.ts:247` |
| POST | `/api/admin/transfer/access-requests/:id` | obligatoire | can_manage_leads | params: idParams, body: z.strictObject({ decision: z.enum(['prequalify', 'declin | access_requests (écrit/lit), listings (lit), outbox (référence), notifications (écrit), audit_logs (écrit), users (lit) | 0 | 1 | `wisal-backend/src/modules/transfer/transfer.routes.ts:252` |

## Module uploads (1)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| PATCH | `null` | obligatoire | can_manage_catalog*, can_moderate* |  | listing_photos (référence), audit_logs (écrit), listings (lit) | 0 | 0 | `wisal-backend/src/modules/uploads/origine.routes.ts:26` |

## Module visuels (7)

| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |
|---|---|---|---|---|---|---|---|---|
| GET | `/api/admin/visuels/modeles` | obligatoire | can_edit_content |  | visuel_generations (lit) | 0 | 2 | `wisal-backend/src/modules/visuels/visuels.routes.ts:24` |
| GET | `/api/admin/visuels` | obligatoire | can_edit_content | query: z.object({ statut: z.enum(statuts).optional(), page: z.coerce.number().in | visuel_generations (lit), visuel_variantes (lit) | 1 | 1 | `wisal-backend/src/modules/visuels/visuels.routes.ts:28` |
| POST | `/api/admin/visuels` | obligatoire | can_edit_content | body: z.strictObject({ modele: z.enum(MODELE_IDS), format: z.enum(FORMATS), vari | visuel_generations (écrit), settings (lit), audit_logs (écrit) | 1 | 1 | `wisal-backend/src/modules/visuels/visuels.routes.ts:36` |
| GET | `/api/admin/visuels/:id` | obligatoire | can_edit_content | params: idParams | visuel_generations (lit), visuel_variantes (lit) | 0 | 1 | `wisal-backend/src/modules/visuels/visuels.routes.ts:52` |
| GET | `/api/admin/visuels/:id/variantes/:numero/apercu` | obligatoire | can_edit_content | params: z.object({ id: z.uuid(), numero: z.coerce.number().int().min(1).max(svc. | visuel_variantes (lit) | 0 | 0 | `wisal-backend/src/modules/visuels/visuels.routes.ts:57` |
| POST | `/api/admin/visuels/:id/valider` | obligatoire | can_edit_content | params: idParams, body: z.strictObject({ numero: z.number().int().min(1).max(svc | visuel_generations (écrit), media_assets (écrit), audit_logs (écrit), visuel_variantes (lit) | 0 | 1 | `wisal-backend/src/modules/visuels/visuels.routes.ts:67` |
| POST | `/api/admin/visuels/:id/rejeter` | obligatoire | can_edit_content | params: idParams, body: z.strictObject({ motif: z.string().trim().min(3).max(300 | visuel_generations (écrit), audit_logs (écrit) | 0 | 1 | `wisal-backend/src/modules/visuels/visuels.routes.ts:75` |

`*` : contrôle fait dans le handler ou une fonction locale appelée par lui. Tables : profondeur d'appel ≤ 2.
