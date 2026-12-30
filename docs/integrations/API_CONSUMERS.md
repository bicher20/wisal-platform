# Consommateurs de l'API (site et admin)

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Chaque appel `/api` du code non testé, la route qu'il atteint et la fiabilité du rattachement (VERIFIED : chemin littéral et méthode connue, route choisie selon l'ordre d'Express ; INFERRED : chemin calculé ou méthode dynamique ; NON_APPEL : simple mention).

## wisal-front

349 appels : 267 VERIFIED, 79 INFERRED, 0 UNKNOWN, 3 NON_APPEL.

| Fiabilité | Méthode | Chemin appelé | Route(s) | Source |
|---|---|---|---|---|
| INFERRED | ? | `/api/admin/cms/pages/:p/draft/preview` | GET /api/admin/cms/pages/:id/draft/preview | `wisal-front/src/app/apercu/page.tsx:34` |
| INFERRED | ? | `/api/admin/cms/preview` | GET /api/admin/cms/preview | `wisal-front/src/app/apercu/page.tsx:34` |
| VERIFIED | GET | `/api/academy/manage/courses/:p` | GET /api/academy/manage/courses/:id | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:33` |
| VERIFIED | GET | `/api/academy/manage/courses` | GET /api/academy/manage/courses | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:35` |
| VERIFIED | PATCH | `/api/academy/manage/courses/:p` | PATCH /api/academy/manage/courses/:id | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:43` |
| INFERRED | POST | `/api/academy/manage/courses/:p/:p` | POST /api/academy/manage/courses/:id/submit, POST /api/academy/manage/courses/:id/archive, POST /api/academy/manage/courses/:id/sessions | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:51` |
| INFERRED | ? | `/api/academy/manage/courses/:p` | GET /api/academy/manage/courses/:id, PATCH /api/academy/manage/courses/:id, DELETE /api/academy/manage/courses/:id | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:95` |
| VERIFIED | POST | `/api/academy/manage/courses/:p/sessions` | POST /api/academy/manage/courses/:id/sessions | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:206` |
| VERIFIED | GET | `/api/academy/manage/sessions/:p/registrations` | GET /api/academy/manage/sessions/:id/registrations | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:307` |
| VERIFIED | PATCH | `/api/academy/manage/sessions/:p` | PATCH /api/academy/manage/sessions/:id | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:313` |
| VERIFIED | POST | `/api/academy/manage/sessions/:p/cancel` | POST /api/academy/manage/sessions/:id/cancel | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:321` |
| VERIFIED | POST | `/api/academy/manage/registrations/:p/status` | POST /api/academy/manage/registrations/:id/status | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:329` |
| INFERRED | ? | `/api/academy/manage/sessions/:p/registrations.csv` | GET /api/academy/manage/sessions/:id/registrations.csv | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx:356` |
| VERIFIED | POST | `/api/academy/manage/courses` | POST /api/academy/manage/courses | `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx:21` |
| VERIFIED | GET | `/api/academy/manage/courses` | GET /api/academy/manage/courses | `wisal-front/src/app/espace/academy/organisateur/page.tsx:19` |
| VERIFIED | GET | `/api/academy/my-registrations` | GET /api/academy/my-registrations | `wisal-front/src/app/espace/academy/page.tsx:21` |
| VERIFIED | GET | `/api/academy/manage/organizations` | GET /api/academy/manage/organizations | `wisal-front/src/app/espace/academy/page.tsx:22` |
| VERIFIED | POST | `/api/academy/registrations/:p/cancel` | POST /api/academy/registrations/:id/cancel | `wisal-front/src/app/espace/academy/page.tsx:24` |
| VERIFIED | POST | `/api/academy/registrations/:p/pay` | POST /api/academy/registrations/:id/pay | `wisal-front/src/app/espace/academy/page.tsx:32` |
| VERIFIED | GET | `/api/alerts` | GET /api/alerts | `wisal-front/src/app/espace/alertes/page.tsx:24` |
| VERIFIED | PATCH | `/api/alerts/:p` | PATCH /api/alerts/:id | `wisal-front/src/app/espace/alertes/page.tsx:26` |
| VERIFIED | DELETE | `/api/alerts/:p` | DELETE /api/alerts/:id | `wisal-front/src/app/espace/alertes/page.tsx:30` |
| VERIFIED | GET | `/api/immo/my-listings` | GET /api/immo/my-listings | `wisal-front/src/app/espace/annonces/page.tsx:21` |
| INFERRED | ? | `/api/immo/my-listings` | GET /api/immo/my-listings, POST /api/immo/my-listings | `wisal-front/src/app/espace/annonces/page.tsx:23` |
| VERIFIED | GET | `/api/transfer/my-listings` | GET /api/transfer/my-listings | `wisal-front/src/app/espace/cessions/[id]/page.tsx:48` |
| VERIFIED | GET | `/api/transfer/listings/:p` | GET /api/transfer/listings/:slug | `wisal-front/src/app/espace/cessions/[id]/page.tsx:50` |
| VERIFIED | GET | `/api/transfer/meta` | GET /api/transfer/meta | `wisal-front/src/app/espace/cessions/[id]/page.tsx:77` |
| INFERRED | ? | `/api/transfer/my-listings/:p` | PATCH /api/transfer/my-listings/:id, DELETE /api/transfer/my-listings/:id | `wisal-front/src/app/espace/cessions/[id]/page.tsx:93` |
| VERIFIED | POST | `/api/transfer/my-listings/:p/submit` | POST /api/transfer/my-listings/:id/submit | `wisal-front/src/app/espace/cessions/[id]/page.tsx:108` |
| INFERRED | ? | `/api/transfer/my-listings/:p` | PATCH /api/transfer/my-listings/:id, DELETE /api/transfer/my-listings/:id | `wisal-front/src/app/espace/cessions/[id]/page.tsx:208` |
| VERIFIED | GET | `/api/transfer/my-access-requests` | GET /api/transfer/my-access-requests | `wisal-front/src/app/espace/cessions/demandes/page.tsx:50` |
| VERIFIED | POST | `/api/transfer/my-listings/:p/access-requests/:p` | POST /api/transfer/my-listings/:id/access-requests/:requestId | `wisal-front/src/app/espace/cessions/demandes/page.tsx:53` |
| VERIFIED | GET | `/api/transfer/my-listings` | GET /api/transfer/my-listings | `wisal-front/src/app/espace/cessions/page.tsx:33` |
| VERIFIED | GET | `/api/transfer/meta` | GET /api/transfer/meta | `wisal-front/src/app/espace/cessions/page.tsx:34` |
| INFERRED | ? | `/api/transfer/my-listings` | GET /api/transfer/my-listings, POST /api/transfer/my-listings | `wisal-front/src/app/espace/cessions/page.tsx:35` |
| VERIFIED | GET | `/api/transfer/my-access-requests` | GET /api/transfer/my-access-requests | `wisal-front/src/app/espace/cessions/page.tsx:39` |
| VERIFIED | GET | `/api/supply/orders` | GET /api/supply/orders | `wisal-front/src/app/espace/commandes/page.tsx:37` |
| VERIFIED | GET | `/api/supply/wishlist` | GET /api/supply/wishlist | `wisal-front/src/app/espace/commandes/page.tsx:38` |
| VERIFIED | GET | `/api/supply/quotes` | GET /api/supply/quotes | `wisal-front/src/app/espace/commandes/page.tsx:39` |
| VERIFIED | GET | `/api/credits` | GET /api/credits | `wisal-front/src/app/espace/credits/page.tsx:37` |
| VERIFIED | POST | `/api/payments/credit-packs` | POST /api/payments/credit-packs | `wisal-front/src/app/espace/credits/page.tsx:40` |
| VERIFIED | POST | `/api/credits/request` | POST /api/credits/request | `wisal-front/src/app/espace/credits/page.tsx:45` |
| VERIFIED | GET | `/api/leads/mine/:p` | GET /api/leads/mine/:id | `wisal-front/src/app/espace/demandes/[id]/page.tsx:58` |
| VERIFIED | POST | `/api/finance/requests/:p/documents` | POST /api/finance/requests/:id/documents | `wisal-front/src/app/espace/demandes/[id]/page.tsx:63` |
| VERIFIED | GET | `/api/finance/documents/:p/link` | GET /api/finance/documents/:docId/link | `wisal-front/src/app/espace/demandes/[id]/page.tsx:72` |
| VERIFIED | POST | `/api/leads/mine/:p/consents` | POST /api/leads/mine/:id/consents | `wisal-front/src/app/espace/demandes/[id]/page.tsx:138` |
| VERIFIED | DELETE | `/api/leads/mine/:p/consents` | DELETE /api/leads/mine/:id/consents | `wisal-front/src/app/espace/demandes/[id]/page.tsx:139` |
| VERIFIED | GET | `/api/leads/mine` | GET /api/leads/mine | `wisal-front/src/app/espace/demandes/page.tsx:21` |
| VERIFIED | GET | `/api/transfer/my-requests` | GET /api/transfer/my-requests | `wisal-front/src/app/espace/demandes/page.tsx:22` |
| VERIFIED | GET | `/api/favorites` | GET /api/favorites | `wisal-front/src/app/espace/favoris/page.tsx:27` |
| VERIFIED | DELETE | `/api/immo/listings/:p/favorite` | DELETE /api/immo/listings/:id/favorite | `wisal-front/src/app/espace/favoris/page.tsx:29` |
| VERIFIED | GET | `/api/lab/orders` | GET /api/lab/orders | `wisal-front/src/app/espace/lab/page.tsx:34` |
| INFERRED | GET | `/api/chat/:p` | GET /api/chat/unread, GET /api/chat/:id | `wisal-front/src/app/espace/messages/[id]/thread.tsx:28` |
| INFERRED | ? | `/api/chat/:p/messages` | POST /api/chat/:id/messages | `wisal-front/src/app/espace/messages/[id]/thread.tsx:30` |
| VERIFIED | GET | `/api/chat` | GET /api/chat | `wisal-front/src/app/espace/messages/page.tsx:25` |
| VERIFIED | POST | `/api/chat` | POST /api/chat | `wisal-front/src/app/espace/messages/page.tsx:69` |
| VERIFIED | GET | `/api/leads/mine` | GET /api/leads/mine | `wisal-front/src/app/espace/page.tsx:33` |
| VERIFIED | GET | `/api/chat/unread` | GET /api/chat/unread | `wisal-front/src/app/espace/page.tsx:34` |
| VERIFIED | GET | `/api/pros/me/requests` | GET /api/pros/me/requests | `wisal-front/src/app/espace/page.tsx:35` |
| VERIFIED | GET | `/api/projects/mine` | GET /api/projects/mine | `wisal-front/src/app/espace/page.tsx:36` |
| VERIFIED | GET | `/api/account/sessions` | GET /api/account/sessions | `wisal-front/src/app/espace/profil/page.tsx:50` |
| VERIFIED | PATCH | `/api/account/profile` | PATCH /api/account/profile | `wisal-front/src/app/espace/profil/page.tsx:53` |
| VERIFIED | POST | `/api/account/password` | POST /api/account/password | `wisal-front/src/app/espace/profil/page.tsx:67` |
| VERIFIED | DELETE | `/api/account/sessions/:p` | DELETE /api/account/sessions/:id | `wisal-front/src/app/espace/profil/page.tsx:79` |
| INFERRED | ? | `/api/account/export` | GET /api/account/export | `wisal-front/src/app/espace/profil/page.tsx:190` |
| VERIFIED | DELETE | `/api/account` | DELETE /api/account | `wisal-front/src/app/espace/profil/page.tsx:204` |
| VERIFIED | GET | `/api/equip/my-resales/:p` | GET /api/equip/my-resales/:id | `wisal-front/src/app/espace/reventes/[id]/page.tsx:15` |
| VERIFIED | GET | `/api/equip/my-resales` | GET /api/equip/my-resales | `wisal-front/src/app/espace/reventes/page.tsx:30` |
| INFERRED | ? | `/api/equip/my-resales` | GET /api/equip/my-resales, POST /api/equip/my-resales | `wisal-front/src/app/espace/reventes/page.tsx:31` |
| NON_APPEL | ? | `/api` |  | `wisal-front/src/app/robots.ts:5` |
| VERIFIED | GET | `/api/academy/courses/:p` | GET /api/academy/courses/:slug | `wisal-front/src/components/academy/sessions-panel.tsx:37` |
| INFERRED | ? | `/api/academy/sessions/:p/register` | POST /api/academy/sessions/:id/register | `wisal-front/src/components/academy/sessions-panel.tsx:57` |
| INFERRED | ? | `/api/academy/courses/:p/enroll` | POST /api/academy/courses/:id/enroll | `wisal-front/src/components/academy/sessions-panel.tsx:57` |
| VERIFIED | POST | `/api/academy/registrations/:p/pay` | POST /api/academy/registrations/:id/pay | `wisal-front/src/components/academy/sessions-panel.tsx:77` |
| VERIFIED | POST | `/api/academy/registrations/:p/cancel` | POST /api/academy/registrations/:id/cancel | `wisal-front/src/components/academy/sessions-panel.tsx:82` |
| VERIFIED | GET | `/api/chat/unread` | GET /api/chat/unread | `wisal-front/src/components/account/account-shell.tsx:87` |
| VERIFIED | POST | `/api/invitations/view` | POST /api/invitations/view | `wisal-front/src/components/account/invitation.tsx:40` |
| VERIFIED | POST | `/api/invitations/accept` | POST /api/invitations/accept | `wisal-front/src/components/account/invitation.tsx:53` |
| VERIFIED | GET | `/api/account/notification-preferences` | GET /api/account/notification-preferences | `wisal-front/src/components/account/notification-preferences.tsx:40` |
| VERIFIED | PUT | `/api/account/notification-preferences` | PUT /api/account/notification-preferences | `wisal-front/src/components/account/notification-preferences.tsx:42` |
| VERIFIED | GET | `/api/account/listings/:p` | GET /api/account/listings/:id | `wisal-front/src/components/account/renew-banner.tsx:25` |
| VERIFIED | POST | `/api/account/listings/:p/renew` | POST /api/account/listings/:id/renew | `wisal-front/src/components/account/renew-banner.tsx:27` |
| VERIFIED | PATCH | `/api/account/organizations/:p` | PATCH /api/account/organizations/:id | `wisal-front/src/components/account/structure-identity.tsx:30` |
| INFERRED | ? | `/api/account/organizations/:p` | PATCH /api/account/organizations/:id | `wisal-front/src/components/account/team.tsx:62` |
| VERIFIED | GET | `/api/career/organizations/:p/recruiters` | GET /api/career/organizations/:id/recruiters | `wisal-front/src/components/account/team.tsx:67` |
| VERIFIED | POST | `/api/career/organizations/:p/recruiters` | POST /api/career/organizations/:id/recruiters | `wisal-front/src/components/account/team.tsx:71` |
| VERIFIED | DELETE | `/api/career/organizations/:p/recruiters/:p` | DELETE /api/career/organizations/:id/recruiters/:userId | `wisal-front/src/components/account/team.tsx:71` |
| VERIFIED | POST | `/api/alerts` | POST /api/alerts | `wisal-front/src/components/alerts/create-alert-button.tsx:35` |
| INFERRED | ? | `/api/promotions/events` | POST /api/promotions/events | `wisal-front/src/components/annonces/a-la-une-mesure.tsx:11` |
| VERIFIED | POST | `/api/auth/reset-password` | POST /api/auth/reset-password | `wisal-front/src/components/auth/forgot-flow.tsx:54` |
| VERIFIED | POST | `/api/auth/forgot-password` | POST /api/auth/forgot-password | `wisal-front/src/components/auth/forgot-flow.tsx:73` |
| VERIFIED | POST | `/api/auth/google/complete` | POST /api/auth/google/complete | `wisal-front/src/components/auth/google-complete.tsx:33` |
| VERIFIED | GET | `/api/auth/me` | GET /api/auth/me | `wisal-front/src/components/auth/login-flow.tsx:67` |
| VERIFIED | POST | `/api/auth/resend-verification` | POST /api/auth/resend-verification | `wisal-front/src/components/auth/login-flow.tsx:83` |
| VERIFIED | POST | `/api/auth/verify-email` | POST /api/auth/verify-email | `wisal-front/src/components/auth/login-flow.tsx:95` |
| VERIFIED | POST | `/api/auth/login/code/verify` | POST /api/auth/login/code/verify | `wisal-front/src/components/auth/login-flow.tsx:97` |
| VERIFIED | POST | `/api/auth/login/verify` | POST /api/auth/login/verify | `wisal-front/src/components/auth/login-flow.tsx:104` |
| VERIFIED | POST | `/api/auth/login/code` | POST /api/auth/login/code | `wisal-front/src/components/auth/login-flow.tsx:115` |
| VERIFIED | POST | `/api/auth/google` | POST /api/auth/google | `wisal-front/src/components/auth/login-flow.tsx:123` |
| VERIFIED | POST | `/api/auth/login/code` | POST /api/auth/login/code | `wisal-front/src/components/auth/login-flow.tsx:176` |
| INFERRED | ? | `/api/auth/resend-verification` | POST /api/auth/resend-verification | `wisal-front/src/components/auth/login-flow.tsx:177` |
| INFERRED | ? | `/api/auth/login/resend` | POST /api/auth/login/resend | `wisal-front/src/components/auth/login-flow.tsx:177` |
| VERIFIED | POST | `/api/auth/login` | POST /api/auth/login | `wisal-front/src/components/auth/login-flow.tsx:204` |
| VERIFIED | POST | `/api/auth/verify-email` | POST /api/auth/verify-email | `wisal-front/src/components/auth/register-flow.tsx:140` |
| VERIFIED | POST | `/api/auth/resend-verification` | POST /api/auth/resend-verification | `wisal-front/src/components/auth/register-flow.tsx:154` |
| VERIFIED | POST | `/api/auth/google` | POST /api/auth/google | `wisal-front/src/components/auth/register-flow.tsx:166` |
| VERIFIED | POST | `/api/auth/register` | POST /api/auth/register | `wisal-front/src/components/auth/register-flow.tsx:181` |
| VERIFIED | POST | `/api/auth/accept-terms` | POST /api/auth/accept-terms | `wisal-front/src/components/auth/terms-acceptance.tsx:54` |
| VERIFIED | GET | `/api/projects/mine` | GET /api/projects/mine | `wisal-front/src/components/cabinet/demandes-libres.tsx:19` |
| VERIFIED | GET | `/api/projects/mine/:p` | GET /api/projects/mine/:id | `wisal-front/src/components/cabinet/page-projet.tsx:49` |
| VERIFIED | GET | `/api/cabinet-projects/:p/candidates` | GET /api/cabinet-projects/:id/candidates | `wisal-front/src/components/cabinet/rattacher-demarche.tsx:47` |
| VERIFIED | POST | `/api/career/assist` | POST /api/career/assist | `wisal-front/src/components/career/accompagnement.tsx:26` |
| VERIFIED | GET | `/api/career/jobs/:p/my-application` | GET /api/career/jobs/:id/my-application | `wisal-front/src/components/career/apply-panel.tsx:52` |
| VERIFIED | GET | `/api/career/profile` | GET /api/career/profile | `wisal-front/src/components/career/apply-panel.tsx:53` |
| VERIFIED | POST | `/api/career/jobs/:p/apply` | POST /api/career/jobs/:id/apply | `wisal-front/src/components/career/apply-panel.tsx:63` |
| VERIFIED | POST | `/api/career/jobs/:p/apply` | POST /api/career/jobs/:id/apply | `wisal-front/src/components/career/apply-panel.tsx:65` |
| VERIFIED | GET | `/api/career/candidates` | GET /api/career/candidates | `wisal-front/src/components/career/espace/cvtheque.tsx:41` |
| VERIFIED | GET | `/api/career/candidates/:p` | GET /api/career/candidates/:id | `wisal-front/src/components/career/espace/cvtheque.tsx:141` |
| VERIFIED | POST | `/api/career/candidates/:p/unlock` | POST /api/career/candidates/:id/unlock | `wisal-front/src/components/career/espace/cvtheque.tsx:143` |
| VERIFIED | GET | `/api/career/candidates/:p/cv-link` | GET /api/career/candidates/:id/cv-link | `wisal-front/src/components/career/espace/cvtheque.tsx:194` |
| VERIFIED | GET | `/api/career/profile` | GET /api/career/profile | `wisal-front/src/components/career/espace/hub.tsx:20` |
| VERIFIED | GET | `/api/career/applications` | GET /api/career/applications | `wisal-front/src/components/career/espace/hub.tsx:21` |
| VERIFIED | GET | `/api/career/my-jobs` | GET /api/career/my-jobs | `wisal-front/src/components/career/espace/hub.tsx:22` |
| VERIFIED | PATCH | `/api/career/my-jobs/:p` | PATCH /api/career/my-jobs/:id | `wisal-front/src/components/career/espace/job-form.tsx:138` |
| VERIFIED | POST | `/api/career/my-jobs` | POST /api/career/my-jobs | `wisal-front/src/components/career/espace/job-form.tsx:139` |
| VERIFIED | POST | `/api/cabinet-projects/:p/items` | POST /api/cabinet-projects/:id/items | `wisal-front/src/components/career/espace/job-form.tsx:141` |
| VERIFIED | POST | `/api/career/my-jobs/:p/submit` | POST /api/career/my-jobs/:id/submit | `wisal-front/src/components/career/espace/job-form.tsx:142` |
| VERIFIED | GET | `/api/career/my-jobs/:p/matches` | GET /api/career/my-jobs/:id/matches | `wisal-front/src/components/career/espace/matching.tsx:53` |
| VERIFIED | GET | `/api/career/recommended-jobs` | GET /api/career/recommended-jobs | `wisal-front/src/components/career/espace/matching.tsx:96` |
| VERIFIED | GET | `/api/career/applications` | GET /api/career/applications | `wisal-front/src/components/career/espace/my-applications.tsx:21` |
| VERIFIED | POST | `/api/career/applications/:p/withdraw` | POST /api/career/applications/:id/withdraw | `wisal-front/src/components/career/espace/my-applications.tsx:23` |
| VERIFIED | GET | `/api/career/profile` | GET /api/career/profile | `wisal-front/src/components/career/espace/profile-editor.tsx:61` |
| VERIFIED | POST | `/api/career/profile/cv` | POST /api/career/profile/cv | `wisal-front/src/components/career/espace/profile-editor.tsx:93` |
| VERIFIED | DELETE | `/api/career/profile/cv` | DELETE /api/career/profile/cv | `wisal-front/src/components/career/espace/profile-editor.tsx:102` |
| VERIFIED | GET | `/api/career/profile/cv/link` | GET /api/career/profile/cv/link | `wisal-front/src/components/career/espace/profile-editor.tsx:108` |
| VERIFIED | PUT | `/api/career/profile` | PUT /api/career/profile | `wisal-front/src/components/career/espace/profile-editor.tsx:166` |
| VERIFIED | GET | `/api/career/profile/unlocks` | GET /api/career/profile/unlocks | `wisal-front/src/components/career/espace/profile-editor.tsx:351` |
| VERIFIED | GET | `/api/career/my-jobs` | GET /api/career/my-jobs | `wisal-front/src/components/career/espace/recruiter.tsx:45` |
| VERIFIED | GET | `/api/career/my-jobs` | GET /api/career/my-jobs | `wisal-front/src/components/career/espace/recruiter.tsx:126` |
| VERIFIED | GET | `/api/career/my-jobs/:p` | GET /api/career/my-jobs/:id | `wisal-front/src/components/career/espace/recruiter.tsx:128` |
| VERIFIED | GET | `/api/career/my-jobs/:p/applications` | GET /api/career/my-jobs/:id/applications | `wisal-front/src/components/career/espace/recruiter.tsx:131` |
| INFERRED | POST | `/api/career/my-jobs/:p/:p` | POST /api/career/my-jobs/:id/submit, POST /api/career/my-jobs/:id/renew, POST /api/career/my-jobs/:id/archive, POST /api/career/my-jobs/:id/republish | `wisal-front/src/components/career/espace/recruiter.tsx:134` |
| INFERRED | ? | `/api/career/my-jobs/:p` | GET /api/career/my-jobs/:id, PATCH /api/career/my-jobs/:id, DELETE /api/career/my-jobs/:id | `wisal-front/src/components/career/espace/recruiter.tsx:174` |
| VERIFIED | GET | `/api/career/received/:p` | GET /api/career/received/:id | `wisal-front/src/components/career/espace/recruiter.tsx:267` |
| VERIFIED | POST | `/api/career/received/:p/status` | POST /api/career/received/:id/status | `wisal-front/src/components/career/espace/recruiter.tsx:270` |
| VERIFIED | GET | `/api/career/received/:p/cv-link` | GET /api/career/received/:id/cv-link | `wisal-front/src/components/career/espace/recruiter.tsx:306` |
| VERIFIED | GET | `/api/career/meta` | GET /api/career/meta | `wisal-front/src/components/career/espace/use-meta.ts:8` |
| INFERRED | POST | `/api/consents/link/:p` | POST /api/consents/link/view, POST /api/consents/link/grant, POST /api/consents/link/withdraw | `wisal-front/src/components/consents/lien-accords.tsx:15` |
| VERIFIED | POST | `/api/projects/mine/:p/choose` | POST /api/projects/mine/:id/choose | `wisal-front/src/components/designbuild/espace/devis-compares.tsx:80` |
| VERIFIED | GET | `/api/projects/mine/:p` | GET /api/projects/mine/:id | `wisal-front/src/components/designbuild/espace/my-projects.tsx:34` |
| VERIFIED | POST | `/api/projects/mine/:p/documents` | POST /api/projects/mine/:id/documents | `wisal-front/src/components/designbuild/espace/my-projects.tsx:46` |
| VERIFIED | POST | `/api/projects/mine/:p/cancel` | POST /api/projects/mine/:id/cancel | `wisal-front/src/components/designbuild/espace/my-projects.tsx:55` |
| VERIFIED | POST | `/api/projects/mine/:p/professionals/:p/consent` | POST /api/projects/mine/:id/professionals/:forwardId/consent | `wisal-front/src/components/designbuild/espace/my-projects.tsx:118` |
| VERIFIED | DELETE | `/api/projects/mine/:p/professionals/:p/consent` | DELETE /api/projects/mine/:id/professionals/:forwardId/consent | `wisal-front/src/components/designbuild/espace/my-projects.tsx:119` |
| INFERRED | ? | `/api/projects/mine/:p/documents/:p` | DELETE /api/projects/mine/:id/documents/:docId | `wisal-front/src/components/designbuild/espace/my-projects.tsx:139` |
| VERIFIED | GET | `/api/pros/me/requests` | GET /api/pros/me/requests | `wisal-front/src/components/designbuild/espace/pro-requests.tsx:31` |
| VERIFIED | GET | `/api/pros/me/requests/:p` | GET /api/pros/me/requests/:id | `wisal-front/src/components/designbuild/espace/pro-requests.tsx:77` |
| INFERRED | ? | `/api/pros/me/requests/:p/documents/:p` | DELETE /api/pros/me/requests/:id/documents/:docId | `wisal-front/src/components/designbuild/espace/pro-requests.tsx:133` |
| VERIFIED | POST | `/api/pros/me/requests/:p/quote` | POST /api/pros/me/requests/:id/quote | `wisal-front/src/components/designbuild/espace/pro-requests.tsx:154` |
| VERIFIED | POST | `/api/pros/me/requests/:p/decline` | POST /api/pros/me/requests/:id/decline | `wisal-front/src/components/designbuild/espace/pro-requests.tsx:162` |
| VERIFIED | GET | `/api/pros/me/profiles` | GET /api/pros/me/profiles | `wisal-front/src/components/designbuild/espace/pro-space.tsx:28` |
| VERIFIED | POST | `/api/pros/me/profiles/:p/submit` | POST /api/pros/me/profiles/:id/submit | `wisal-front/src/components/designbuild/espace/pro-space.tsx:59` |
| VERIFIED | POST | `/api/pros/me/profiles/:p/photos` | POST /api/pros/me/profiles/:id/photos | `wisal-front/src/components/designbuild/espace/pro-space.tsx:110` |
| VERIFIED | DELETE | `/api/pros/me/profiles/:p/photos/:p` | DELETE /api/pros/me/profiles/:id/photos/:photoId | `wisal-front/src/components/designbuild/espace/pro-space.tsx:116` |
| VERIFIED | PATCH | `/api/pros/me/profiles/:p` | PATCH /api/pros/me/profiles/:id | `wisal-front/src/components/designbuild/espace/pro-space.tsx:171` |
| VERIFIED | POST | `/api/pros/me/profiles` | POST /api/pros/me/profiles | `wisal-front/src/components/designbuild/espace/pro-space.tsx:171` |
| VERIFIED | GET | `/api/pros/meta` | GET /api/pros/meta | `wisal-front/src/components/designbuild/espace/shared.tsx:15` |
| VERIFIED | GET | `/api/projects/documents/:p/link` | GET /api/projects/documents/:id/link | `wisal-front/src/components/designbuild/espace/shared.tsx:55` |
| VERIFIED | POST | `/api/projects` | POST /api/projects | `wisal-front/src/components/designbuild/project-form.tsx:134` |
| VERIFIED | POST | `/api/equip/compare` | POST /api/equip/compare | `wisal-front/src/components/equip/compare-view.tsx:28` |
| VERIFIED | POST | `/api/equip/requests` | POST /api/equip/requests | `wisal-front/src/components/equip/quote-form.tsx:86` |
| VERIFIED | GET | `/api/equip/meta` | GET /api/equip/meta | `wisal-front/src/components/espace/resale-form.tsx:64` |
| VERIFIED | POST | `/api/equip/my-resales` | POST /api/equip/my-resales | `wisal-front/src/components/espace/resale-form.tsx:85` |
| INFERRED | ? | `/api/equip/my-resales/:p` | GET /api/equip/my-resales/:id, PATCH /api/equip/my-resales/:id, DELETE /api/equip/my-resales/:id | `wisal-front/src/components/espace/resale-form.tsx:86` |
| VERIFIED | POST | `/api/equip/my-resales/:p/submit` | POST /api/equip/my-resales/:id/submit | `wisal-front/src/components/espace/resale-form.tsx:88` |
| INFERRED | ? | `/api/equip/my-resales/:p` | GET /api/equip/my-resales/:id, PATCH /api/equip/my-resales/:id, DELETE /api/equip/my-resales/:id | `wisal-front/src/components/espace/resale-form.tsx:167` |
| VERIFIED | POST | `/api/finance/requests` | POST /api/finance/requests | `wisal-front/src/components/finance/request-flow.tsx:151` |
| VERIFIED | GET | `/api/finance/documents-checklist` | GET /api/finance/documents-checklist | `wisal-front/src/components/finance/request-flow.tsx:274` |
| VERIFIED | POST | `/api/immo/listings/:p/contact` | POST /api/immo/listings/:id/contact | `wisal-front/src/components/immo/contact-panel.tsx:38` |
| VERIFIED | GET | `/api/immo/listings/:p/phone` | GET /api/immo/listings/:id/phone | `wisal-front/src/components/immo/contact-panel.tsx:47` |
| VERIFIED | GET | `/api/favorites` | GET /api/favorites | `wisal-front/src/components/immo/contact-panel.tsx:109` |
| INFERRED | ? | `/api/immo/listings/:p/favorite` | POST /api/immo/listings/:id/favorite, DELETE /api/immo/listings/:id/favorite | `wisal-front/src/components/immo/contact-panel.tsx:113` |
| INFERRED | POST | `/api/immo/listings` | POST /api/immo/listings/:id/report, POST /api/immo/listings/:id/contact, POST /api/immo/listings/:id/favorite | `wisal-front/src/components/immo/contact-panel.tsx:164` |
| VERIFIED | POST | `/api/immo/listings/:p/report` | POST /api/immo/listings/:id/report | `wisal-front/src/components/immo/report-button.tsx:35` |
| INFERRED | ? | `/api/:p/:p` | POST /api/webhooks/resend, POST /api/promotions/events, GET /api/emails/unsubscribe, POST /api/emails/unsubscribe, GET /api/stats/config, POST /api/stats/collect, GET /api/auth/csrf, POST /api/auth/register, POST /api/auth/verify-email, POST /api/auth/resend-verification, POST /api/auth/login, POST /api/auth/google, POST /api/auth/refresh, POST /api/auth/logout, POST /api/auth/logout-all, POST /api/auth/forgot-password, POST /api/auth/reset-password, GET /api/auth/me, POST /api/auth/accept-terms, GET /api/admin/organizations, GET /api/leads/mine, POST /api/notifications/read, GET /api/consents/partners, GET /api/consents/professionals, POST /api/invitations/view, POST /api/invitations/accept, GET /api/admin/partners, POST /api/admin/partners, GET /api/admin/settings, GET /api/immo/meta, GET /api/immo/listings, GET /api/immo/barometer, GET /api/immo/my-listings, POST /api/immo/my-listings, GET /api/search/suggest, GET /api/cabinet-projects/model, GET /api/cabinet-projects/:id, PATCH /api/cabinet-projects/:id, DELETE /api/cabinet-projects/:id, GET /api/transfer/meta, GET /api/transfer/nda, GET /api/transfer/share-consent, GET /api/transfer/pricing, POST /api/transfer/valuation, GET /api/transfer/listings, GET /api/transfer/my-requests, GET /api/transfer/my-listings, POST /api/transfer/my-listings, GET /api/transfer/my-access-requests, GET /api/files/:token, GET /api/finance/meta, GET /api/finance/documents-checklist, POST /api/finance/simulate, POST /api/finance/capacity, POST /api/finance/requests, GET /api/equip/meta, GET /api/equip/products, POST /api/equip/compare, POST /api/equip/requests, GET /api/equip/my-resales, POST /api/equip/my-resales, GET /api/account/notification-preferences, PUT /api/account/notification-preferences, GET /api/account/usages, PATCH /api/account/profile, POST /api/account/password, GET /api/account/sessions, POST /api/account/organizations, POST /api/account/verification, GET /api/account/export, GET /api/admin/verifications, GET /api/cms/city-pages, GET /api/cms/sitemap, GET /api/media/categories, GET /api/media/articles, GET /api/media/sitemap, POST /api/credits/request, GET /api/chat/unread, GET /api/chat/:id, GET /api/admin/chat, PATCH /api/alerts/:id, DELETE /api/alerts/:id, POST /api/newsletter/subscribe, POST /api/newsletter/confirm, POST /api/newsletter/unsubscribe, GET /api/admin/ads, POST /api/admin/ads, GET /api/admin/promotions, POST /api/admin/promotions, GET /api/promotions/offers, GET /api/promotions/mine, GET /api/career/meta, GET /api/career/jobs, GET /api/career/profile, PUT /api/career/profile, GET /api/career/applications, GET /api/career/my-jobs, POST /api/career/my-jobs, GET /api/career/recommended-jobs, GET /api/career/candidates, POST /api/career/assist, GET /api/campus/events, GET /api/admin/demo-data, GET /api/academy/meta, GET /api/academy/courses, GET /api/academy/sitemap, GET /api/academy/my-registrations, GET /api/lab/meta, GET /api/lab/labs, GET /api/lab/my-labs, POST /api/lab/orders, GET /api/lab/orders, GET /api/geo/neighborhoods, GET /api/geo/provider, POST /api/geo/usage, GET /api/geo/autocomplete, GET /api/geo/reverse, GET /api/geo/search, GET /api/pros/meta, GET /api/pros/:slug, GET /api/projects/mine, GET /api/inspirations/:slug, GET /api/supply/meta, GET /api/supply/products, GET /api/supply/cart, POST /api/supply/checkout, GET /api/supply/orders, GET /api/supply/wishlist, GET /api/supply/quotes, POST /api/supply/quotes, POST /api/payments/credit-packs, GET /api/admin/payments, GET /api/seo/sitemap, GET /api/seo/cities, GET /api/seo/categories, GET /api/seo/counts, GET /api/seo/rubrics, GET /api/tags/related, GET /api/tags/sitemap, GET /api/tags/:slug, GET /api/admin/tags, POST /api/admin/tags, GET /api/admin/crm-labels, POST /api/admin/crm-labels, GET /api/taxonomy/:scheme, GET /api/admin/taxonomy, GET /api/content/dictionary, GET /api/admin/mediatheque, POST /api/admin/mediatheque, GET /api/admin/visuels, POST /api/admin/visuels, GET /api/uploads/limits, GET /api/admin/automations, GET /api/admin/journal, GET /api/site/info, GET /api/site/pricing, GET /api/admin/overview, GET /api/admin/staff, POST /api/admin/staff, GET /api/admin/roles, POST /api/admin/roles, GET /api/admin/users, GET /api/admin/audit | `wisal-front/src/components/introuvable.tsx:18` |
| VERIFIED | GET | `/api/lab/orders/:p` | GET /api/lab/orders/:id | `wisal-front/src/components/lab/order-detail.tsx:44` |
| VERIFIED | POST | `/api/lab/orders/:p/status` | POST /api/lab/orders/:id/status | `wisal-front/src/components/lab/order-detail.tsx:56` |
| VERIFIED | POST | `/api/lab/orders/:p/status` | POST /api/lab/orders/:id/status | `wisal-front/src/components/lab/order-detail.tsx:67` |
| VERIFIED | POST | `/api/lab/orders/:p/cancel` | POST /api/lab/orders/:id/cancel | `wisal-front/src/components/lab/order-detail.tsx:68` |
| VERIFIED | GET | `/api/lab/files/:p/link` | GET /api/lab/files/:docId/link | `wisal-front/src/components/lab/order-detail.tsx:78` |
| INFERRED | ? | `/api/lab/orders/:p/pdf` | GET /api/lab/orders/:id/pdf | `wisal-front/src/components/lab/order-detail.tsx:122` |
| INFERRED | ? | `/api/lab/orders/:p/files/:p` | DELETE /api/lab/orders/:id/files/:docId | `wisal-front/src/components/lab/order-detail.tsx:220` |
| VERIFIED | GET | `/api/lab/orders/:p/messages` | GET /api/lab/orders/:id/messages | `wisal-front/src/components/lab/order-detail.tsx:290` |
| INFERRED | ? | `/api/lab/orders/:p/messages` | GET /api/lab/orders/:id/messages, POST /api/lab/orders/:id/messages | `wisal-front/src/components/lab/order-detail.tsx:291` |
| VERIFIED | GET | `/api/lab/labs` | GET /api/lab/labs | `wisal-front/src/components/lab/order-form.tsx:40` |
| VERIFIED | GET | `/api/lab/orders` | GET /api/lab/orders | `wisal-front/src/components/lab/order-form.tsx:52` |
| VERIFIED | POST | `/api/lab/orders` | POST /api/lab/orders | `wisal-front/src/components/lab/order-form.tsx:128` |
| VERIFIED | GET | `/api/lab/my-labs/:p/profile` | GET /api/lab/my-labs/:orgId/profile | `wisal-front/src/components/lab/profile-editor.tsx:100` |
| VERIFIED | PUT | `/api/lab/my-labs/:p/profile` | PUT /api/lab/my-labs/:orgId/profile | `wisal-front/src/components/lab/profile-editor.tsx:122` |
| VERIFIED | POST | `/api/lab/my-labs/:p/photos` | POST /api/lab/my-labs/:orgId/photos | `wisal-front/src/components/lab/profile-editor.tsx:137` |
| VERIFIED | DELETE | `/api/lab/my-labs/:p/photos/:p` | DELETE /api/lab/my-labs/:orgId/photos/:photoId | `wisal-front/src/components/lab/profile-editor.tsx:143` |
| VERIFIED | POST | `/api/newsletter/subscribe` | POST /api/newsletter/subscribe | `wisal-front/src/components/media/newsletter-box.tsx:17` |
| VERIFIED | GET | `/api/promotions/offers` | GET /api/promotions/offers | `wisal-front/src/components/promotions/feature-listing.tsx:22` |
| VERIFIED | GET | `/api/promotions/mine` | GET /api/promotions/mine | `wisal-front/src/components/promotions/feature-listing.tsx:23` |
| VERIFIED | POST | `/api/promotions/listings/:p/buy` | POST /api/promotions/listings/:id/buy | `wisal-front/src/components/promotions/feature-listing.tsx:55` |
| INFERRED | ? | `/api/immo/my-listings/:p` | PATCH /api/immo/my-listings/:id, DELETE /api/immo/my-listings/:id | `wisal-front/src/components/publish/photo-manager.tsx:58` |
| VERIFIED | GET | `/api/immo/meta` | GET /api/immo/meta | `wisal-front/src/components/publish/publish-wizard.tsx:57` |
| VERIFIED | GET | `/api/immo/listings/:p` | GET /api/immo/listings/:slug | `wisal-front/src/components/publish/publish-wizard.tsx:103` |
| INFERRED | ? | `/api/immo/my-listings/:p` | PATCH /api/immo/my-listings/:id, DELETE /api/immo/my-listings/:id | `wisal-front/src/components/publish/publish-wizard.tsx:213` |
| VERIFIED | POST | `/api/immo/my-listings` | POST /api/immo/my-listings | `wisal-front/src/components/publish/publish-wizard.tsx:271` |
| VERIFIED | POST | `/api/immo/my-listings/:p/submit` | POST /api/immo/my-listings/:id/submit | `wisal-front/src/components/publish/publish-wizard.tsx:330` |
| VERIFIED | GET | `/api/supply/products/:p` | GET /api/supply/products/:slug | `wisal-front/src/components/supply/buy-box.tsx:24` |
| INFERRED | ? | `/api/supply/wishlist/:p` | POST /api/supply/wishlist/:productId, DELETE /api/supply/wishlist/:productId | `wisal-front/src/components/supply/buy-box.tsx:140` |
| VERIFIED | POST | `/api/supply/cart/merge` | POST /api/supply/cart/merge | `wisal-front/src/components/supply/cart-context.tsx:49` |
| VERIFIED | GET | `/api/supply/cart` | GET /api/supply/cart | `wisal-front/src/components/supply/cart-context.tsx:64` |
| VERIFIED | POST | `/api/supply/cart/items` | POST /api/supply/cart/items | `wisal-front/src/components/supply/cart-context.tsx:70` |
| VERIFIED | POST | `/api/supply/quotes` | POST /api/supply/quotes | `wisal-front/src/components/supply/checkout.tsx:31` |
| VERIFIED | POST | `/api/supply/checkout/totals` | POST /api/supply/checkout/totals | `wisal-front/src/components/supply/checkout.tsx:100` |
| VERIFIED | POST | `/api/supply/checkout` | POST /api/supply/checkout | `wisal-front/src/components/supply/checkout.tsx:109` |
| VERIFIED | GET | `/api/supply/orders/:p` | GET /api/supply/orders/:code | `wisal-front/src/components/supply/order-view.tsx:43` |
| INFERRED | ? | `/api/supply/orders/:p/recu.pdf` | GET /api/supply/orders/:code/recu.pdf | `wisal-front/src/components/supply/order-view.tsx:71` |
| VERIFIED | GET | `/api/supply/orders/:p` | GET /api/supply/orders/:code | `wisal-front/src/components/supply/order-view.tsx:129` |
| VERIFIED | POST | `/api/supply/orders/:p/cancel` | POST /api/supply/orders/:code/cancel | `wisal-front/src/components/supply/order-view.tsx:132` |
| VERIFIED | POST | `/api/supply/orders/:p/pay` | POST /api/supply/orders/:code/pay | `wisal-front/src/components/supply/order-view.tsx:140` |
| VERIFIED | GET | `/api/payments/status/:p` | GET /api/payments/status/:reference | `wisal-front/src/components/supply/payment-result.tsx:42` |
| INFERRED | ? | `/api/supply/quotes/:p/pdf` | GET /api/supply/quotes/:id/pdf | `wisal-front/src/components/supply/quote.ts:10` |
| VERIFIED | POST | `/api/supply/products/:p/reviews` | POST /api/supply/products/:slug/reviews | `wisal-front/src/components/supply/reviews.tsx:25` |
| VERIFIED | GET | `/api/tags` | GET /api/tags | `wisal-front/src/components/tags/tag-picker.tsx:36` |
| VERIFIED | POST | `/api/transfer/my-listings/:p/documents` | POST /api/transfer/my-listings/:id/documents | `wisal-front/src/components/transfer/data-room-editor.tsx:33` |
| VERIFIED | DELETE | `/api/transfer/my-listings/:p/documents/:p` | DELETE /api/transfer/my-listings/:id/documents/:docId | `wisal-front/src/components/transfer/data-room-editor.tsx:111` |
| VERIFIED | GET | `/api/transfer/listings/:p/documents` | GET /api/transfer/listings/:id/documents | `wisal-front/src/components/transfer/data-room.tsx:41` |
| VERIFIED | GET | `/api/transfer/documents/:p/link` | GET /api/transfer/documents/:id/link | `wisal-front/src/components/transfer/data-room.tsx:44` |
| VERIFIED | GET | `/api/transfer/my-requests` | GET /api/transfer/my-requests | `wisal-front/src/components/transfer/data-room.tsx:55` |
| VERIFIED | GET | `/api/transfer/share-consent` | GET /api/transfer/share-consent | `wisal-front/src/components/transfer/partage-cedant.tsx:21` |
| VERIFIED | POST | `/api/transfer/my-requests/:p/share` | POST /api/transfer/my-requests/:id/share | `wisal-front/src/components/transfer/partage-cedant.tsx:51` |
| VERIFIED | DELETE | `/api/transfer/my-requests/:p/share` | DELETE /api/transfer/my-requests/:id/share | `wisal-front/src/components/transfer/partage-cedant.tsx:66` |
| VERIFIED | GET | `/api/transfer/listings/:p/documents` | GET /api/transfer/listings/:id/documents | `wisal-front/src/components/transfer/request-panel.tsx:44` |
| VERIFIED | GET | `/api/transfer/my-requests` | GET /api/transfer/my-requests | `wisal-front/src/components/transfer/request-panel.tsx:53` |
| VERIFIED | POST | `/api/transfer/listings/:p/access` | POST /api/transfer/listings/:id/access | `wisal-front/src/components/transfer/request-panel.tsx:160` |
| VERIFIED | POST | `/api/transfer/listings/:p/finance` | POST /api/transfer/listings/:id/finance | `wisal-front/src/components/transfer/request-panel.tsx:264` |
| VERIFIED | POST | `/api/leads` | POST /api/leads | `wisal-front/src/components/transfer/sell-form.tsx:57` |
| VERIFIED | POST | `/api/transfer/valuation` | POST /api/transfer/valuation | `wisal-front/src/components/transfer/valuation-form.tsx:27` |
| VERIFIED | GET | `/api/academy/meta` | GET /api/academy/meta | `wisal-front/src/lib/academy/client.ts:10` |
| VERIFIED | GET | `/api/academy/manage/organizations` | GET /api/academy/manage/organizations | `wisal-front/src/lib/academy/client.ts:16` |
| VERIFIED | GET | `/api/academy/courses` | GET /api/academy/courses | `wisal-front/src/lib/academy/data.ts:31` |
| VERIFIED | GET | `/api/academy/courses/:p` | GET /api/academy/courses/:slug | `wisal-front/src/lib/academy/data.ts:52` |
| VERIFIED | GET | `/api/academy/meta` | GET /api/academy/meta | `wisal-front/src/lib/academy/data.ts:64` |
| NON_APPEL | ? | `/api/cabinet-projects` |  | `wisal-front/src/lib/cabinet/api.ts:15` |
| NON_APPEL | ? | `/api/cabinet-projects` |  | `wisal-front/src/lib/cabinet/types.ts:1` |
| VERIFIED | GET | `/api/career/jobs` | GET /api/career/jobs | `wisal-front/src/lib/career/data.ts:32` |
| INFERRED | GET | `/api/career/jobs/:p` | GET /api/career/jobs/for-me, GET /api/career/jobs/:slug | `wisal-front/src/lib/career/data.ts:51` |
| VERIFIED | GET | `/api/career/meta` | GET /api/career/meta | `wisal-front/src/lib/career/data.ts:65` |
| VERIFIED | GET | `/api/campus/events` | GET /api/campus/events | `wisal-front/src/lib/career/data.ts:80` |
| VERIFIED | GET | `/api/campus/events/:p` | GET /api/campus/events/:slug | `wisal-front/src/lib/career/data.ts:96` |
| VERIFIED | GET | `/api/cms/pages/guide` | GET /api/cms/pages/:type | `wisal-front/src/lib/career/data.ts:107` |
| VERIFIED | GET | `/api/consents/partners` | GET /api/consents/partners | `wisal-front/src/lib/consents.ts:40` |
| VERIFIED | GET | `/api/consents/professionals` | GET /api/consents/professionals | `wisal-front/src/lib/consents.ts:46` |
| VERIFIED | GET | `/api/academy/courses/:p/contact-notice` | GET /api/academy/courses/:id/contact-notice | `wisal-front/src/lib/consents.ts:81` |
| VERIFIED | GET | `/api/seo/counts` | GET /api/seo/counts | `wisal-front/src/lib/content/counts.ts:15` |
| VERIFIED | GET | `/api/content/dictionary` | GET /api/content/dictionary | `wisal-front/src/lib/content/dictionary.ts:17` |
| VERIFIED | GET | `/api/cms/menus/:p` | GET /api/cms/menus/:key | `wisal-front/src/lib/content/menus.ts:68` |
| VERIFIED | GET | `/api/cms/pages/page/:p` | GET /api/cms/pages/:type/*slug | `wisal-front/src/lib/content/pages.ts:13` |
| VERIFIED | GET | `/api/content/dictionary` | GET /api/content/dictionary | `wisal-front/src/lib/content/use-dictionary.ts:23` |
| VERIFIED | GET | `/api/pros` | GET /api/pros | `wisal-front/src/lib/designbuild/data.ts:18` |
| INFERRED | GET | `/api/pros/:p` | GET /api/pros/meta, GET /api/pros/:slug | `wisal-front/src/lib/designbuild/data.ts:37` |
| VERIFIED | GET | `/api/pros/meta` | GET /api/pros/meta | `wisal-front/src/lib/designbuild/data.ts:47` |
| VERIFIED | GET | `/api/inspirations` | GET /api/inspirations | `wisal-front/src/lib/designbuild/data.ts:61` |
| INFERRED | ? | `/api/pros/meta` | GET /api/pros/meta, GET /api/pros/:slug | `wisal-front/src/lib/designbuild/mesures.ts:5` |
| VERIFIED | GET | `/api/equip/products` | GET /api/equip/products | `wisal-front/src/lib/equip/data.ts:25` |
| VERIFIED | GET | `/api/equip/products/:p` | GET /api/equip/products/:slug | `wisal-front/src/lib/equip/data.ts:44` |
| VERIFIED | GET | `/api/equip/meta` | GET /api/equip/meta | `wisal-front/src/lib/equip/data.ts:55` |
| VERIFIED | GET | `/api/finance/meta` | GET /api/finance/meta | `wisal-front/src/lib/finance/data.ts:11` |
| INFERRED | ? | `/api/finance/requests/:p/documents` | POST /api/finance/requests/:id/documents, GET /api/finance/requests/:id/documents | `wisal-front/src/lib/finance/upload.ts:8` |
| INFERRED | ? | `/api/geo/autocomplete` | GET /api/geo/autocomplete | `wisal-front/src/lib/geo/client.ts:36` |
| INFERRED | ? | `/api/geo/place/:p` | GET /api/geo/place/:placeId | `wisal-front/src/lib/geo/client.ts:45` |
| INFERRED | ? | `/api/geo/reverse` | GET /api/geo/reverse | `wisal-front/src/lib/geo/client.ts:50` |
| VERIFIED | GET | `/api/immo/listings` | GET /api/immo/listings | `wisal-front/src/lib/immo/data.ts:35` |
| VERIFIED | GET | `/api/immo/listings/:p` | GET /api/immo/listings/:slug | `wisal-front/src/lib/immo/data.ts:54` |
| VERIFIED | GET | `/api/immo/meta` | GET /api/immo/meta | `wisal-front/src/lib/immo/data.ts:65` |
| VERIFIED | GET | `/api/lab/labs` | GET /api/lab/labs | `wisal-front/src/lib/lab/data.ts:14` |
| VERIFIED | GET | `/api/lab/labs/:p` | GET /api/lab/labs/:slug | `wisal-front/src/lib/lab/data.ts:33` |
| VERIFIED | GET | `/api/lab/meta` | GET /api/lab/meta | `wisal-front/src/lib/lab/data.ts:45` |
| VERIFIED | GET | `/api/lab/meta` | GET /api/lab/meta | `wisal-front/src/lib/lab/hooks.ts:8` |
| VERIFIED | GET | `/api/lab/my-labs` | GET /api/lab/my-labs | `wisal-front/src/lib/lab/hooks.ts:12` |
| INFERRED | ? | `/api/lab/orders/:p/files` | POST /api/lab/orders/:id/files | `wisal-front/src/lib/lab/upload.ts:18` |
| VERIFIED | GET | `/api/cms/pages/legal/:p` | GET /api/cms/pages/:type/*slug | `wisal-front/src/lib/legal/data.ts:45` |
| INFERRED | ? | `/api/geo/provider` | GET /api/geo/provider | `wisal-front/src/lib/maps/provider.ts:20` |
| VERIFIED | POST | `/api/geo/usage` | POST /api/geo/usage | `wisal-front/src/lib/maps/provider.ts:37` |
| VERIFIED | GET | `/api/geo/provider` | GET /api/geo/provider | `wisal-front/src/lib/maps/serveur.ts:13` |
| VERIFIED | GET | `/api/media/articles` | GET /api/media/articles | `wisal-front/src/lib/media/data.ts:12` |
| VERIFIED | GET | `/api/media/articles/:p/:p` | GET /api/media/articles/:type/:slug | `wisal-front/src/lib/media/data.ts:31` |
| VERIFIED | GET | `/api/media/categories` | GET /api/media/categories | `wisal-front/src/lib/media/data.ts:42` |
| VERIFIED | GET | `/api/media/categories/:p` | GET /api/media/categories/:slug | `wisal-front/src/lib/media/data.ts:57` |
| VERIFIED | GET | `/api/notifications` | GET /api/notifications | `wisal-front/src/lib/notifications.ts:22` |
| VERIFIED | POST | `/api/notifications/read` | POST /api/notifications/read | `wisal-front/src/lib/notifications.ts:30` |
| INFERRED | ? | `/api/search/suggest` | GET /api/search/suggest | `wisal-front/src/lib/search/suggest.ts:19` |
| VERIFIED | GET | `/api/seo/categories` | GET /api/seo/categories | `wisal-front/src/lib/seo/categories.ts:72` |
| VERIFIED | GET | `/api/seo/cities` | GET /api/seo/cities | `wisal-front/src/lib/seo/cities.ts:18` |
| VERIFIED | GET | `/api/cms/pages/city/:p-` | GET /api/cms/pages/:type/*slug | `wisal-front/src/lib/seo/cities.ts:42` |
| INFERRED | ? | `/api/immo/listings/:p` | GET /api/immo/listings/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:28` |
| INFERRED | ? | `/api/transfer/listings/:p` | GET /api/transfer/listings/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:29` |
| INFERRED | ? | `/api/career/jobs/:p` | GET /api/career/jobs/for-me, GET /api/career/jobs/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:30` |
| INFERRED | ? | `/api/campus/events/:p` | GET /api/campus/events/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:31` |
| INFERRED | ? | `/api/academy/courses/:p` | GET /api/academy/courses/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:32` |
| INFERRED | ? | `/api/pros/:p` | GET /api/pros/meta, GET /api/pros/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:33` |
| INFERRED | ? | `/api/equip/products/:p` | GET /api/equip/products/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:34` |
| INFERRED | ? | `/api/supply/products/:p` | GET /api/supply/products/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:35` |
| INFERRED | ? | `/api/lab/labs/:p` | GET /api/lab/labs/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:36` |
| INFERRED | ? | `/api/media/articles/guide/:p` | GET /api/media/articles/:type/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:37` |
| INFERRED | ? | `/api/media/categories/:p` | GET /api/media/categories/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:38` |
| INFERRED | ? | `/api/media/articles/article/:p` | GET /api/media/articles/:type/:slug | `wisal-front/src/lib/seo/not-found-proxy.ts:39` |
| INFERRED | ? | `/api/seo/categories` | GET /api/seo/categories | `wisal-front/src/lib/seo/not-found-proxy.ts:146` |
| INFERRED | ? | `/api/seo/cities` | GET /api/seo/cities | `wisal-front/src/lib/seo/not-found-proxy.ts:153` |
| INFERRED | ? | `/api/content/dictionary` | GET /api/content/dictionary | `wisal-front/src/lib/seo/not-found-proxy.ts:157` |
| VERIFIED | GET | `/api/seo/rubrics` | GET /api/seo/rubrics | `wisal-front/src/lib/seo/rubric.ts:14` |
| VERIFIED | GET | `/api/seo/sitemap` | GET /api/seo/sitemap | `wisal-front/src/lib/seo/sitemap.ts:32` |
| VERIFIED | GET | `/api/seo/sitemap/:p` | GET /api/seo/sitemap/:section | `wisal-front/src/lib/seo/sitemap.ts:50` |
| VERIFIED | GET | `/api/cms/sitemap` | GET /api/cms/sitemap | `wisal-front/src/lib/seo/sitemap.ts:62` |
| INFERRED | ? | `/api/auth/csrf` | GET /api/auth/csrf | `wisal-front/src/lib/session-refresh.ts:40` |
| INFERRED | ? | `/api/auth/refresh` | POST /api/auth/refresh | `wisal-front/src/lib/session-refresh.ts:135` |
| VERIFIED | GET | `/api/auth/me` | GET /api/auth/me | `wisal-front/src/lib/session.ts:61` |
| INFERRED | ? | `/api/auth/logout-all` | POST /api/auth/logout-all | `wisal-front/src/lib/session.ts:177` |
| INFERRED | ? | `/api/auth/logout` | POST /api/auth/logout | `wisal-front/src/lib/session.ts:177` |
| VERIFIED | GET | `/api/site/info` | GET /api/site/info | `wisal-front/src/lib/site/info.ts:17` |
| VERIFIED | GET | `/api/site/pricing` | GET /api/site/pricing | `wisal-front/src/lib/site/pricing.ts:17` |
| INFERRED | ? | `/api/supply/cart/items` | POST /api/supply/cart/items | `wisal-front/src/lib/stats/auto.ts:174` |
| INFERRED | ? | `/api/transfer/valuation` | POST /api/transfer/valuation | `wisal-front/src/lib/stats/auto.ts:175` |
| INFERRED | ? | `/api/auth/login` | POST /api/auth/login | `wisal-front/src/lib/stats/auto.ts:186` |
| INFERRED | ? | `/api/auth/login/code` | POST /api/auth/login/code | `wisal-front/src/lib/stats/auto.ts:187` |
| INFERRED | ? | `/api/auth/google` | POST /api/auth/google | `wisal-front/src/lib/stats/auto.ts:188` |
| INFERRED | ? | `/api/auth/login` | POST /api/auth/login | `wisal-front/src/lib/stats/auto.ts:190` |
| INFERRED | ? | `/api/auth/login/verify` | POST /api/auth/login/verify | `wisal-front/src/lib/stats/auto.ts:190` |
| INFERRED | ? | `/api/auth/login/code/verify` | POST /api/auth/login/code/verify | `wisal-front/src/lib/stats/auto.ts:190` |
| INFERRED | ? | `/api/auth/google` | POST /api/auth/google | `wisal-front/src/lib/stats/auto.ts:190` |
| VERIFIED | GET | `/api/stats/config` | GET /api/stats/config | `wisal-front/src/lib/stats/config.ts:16` |
| INFERRED | ? | `/api/stats/collect` | POST /api/stats/collect | `wisal-front/src/lib/stats/tracker.ts:72` |
| VERIFIED | GET | `/api/supply/products` | GET /api/supply/products | `wisal-front/src/lib/supply/data.ts:34` |
| VERIFIED | GET | `/api/supply/products/:p` | GET /api/supply/products/:slug | `wisal-front/src/lib/supply/data.ts:54` |
| VERIFIED | GET | `/api/supply/meta` | GET /api/supply/meta | `wisal-front/src/lib/supply/data.ts:66` |
| INFERRED | GET | `/api/tags/:p` | GET /api/tags/related, GET /api/tags/sitemap, GET /api/tags/:slug | `wisal-front/src/lib/tags/data.ts:10` |
| VERIFIED | GET | `/api/tags/related` | GET /api/tags/related | `wisal-front/src/lib/tags/data.ts:26` |
| VERIFIED | GET | `/api/transfer/listings` | GET /api/transfer/listings | `wisal-front/src/lib/transfer/data.ts:16` |
| VERIFIED | GET | `/api/transfer/listings/:p` | GET /api/transfer/listings/:slug | `wisal-front/src/lib/transfer/data.ts:35` |
| VERIFIED | GET | `/api/transfer/meta` | GET /api/transfer/meta | `wisal-front/src/lib/transfer/data.ts:48` |
| VERIFIED | GET | `/api/transfer/nda` | GET /api/transfer/nda | `wisal-front/src/lib/transfer/data.ts:61` |
| VERIFIED | GET | `/api/uploads/limits` | GET /api/uploads/limits | `wisal-front/src/lib/upload/limits.ts:17` |
| VERIFIED | GET | `/api/account/usages` | GET /api/account/usages | `wisal-front/src/lib/usages.ts:13` |
| INFERRED | ? | `/api/media/categories/:p` | GET /api/media/categories/:slug | `wisal-front/src/proxy.ts:44` |
| INFERRED | ? | `/api/seo/categories` | GET /api/seo/categories | `wisal-front/src/proxy.ts:56` |

## wisal-admin

465 appels : 390 VERIFIED, 73 INFERRED, 1 UNKNOWN, 1 NON_APPEL.

| Fiabilité | Méthode | Chemin appelé | Route(s) | Source |
|---|---|---|---|---|
| VERIFIED | GET | `/api/admin/academy/sessions` | GET /api/admin/academy/sessions | `wisal-admin/src/app/(admin)/academy/page.tsx:98` |
| VERIFIED | GET | `/api/admin/academy/courses` | GET /api/admin/academy/courses | `wisal-admin/src/app/(admin)/academy/page.tsx:127` |
| VERIFIED | GET | `/api/admin/academy/sessions` | GET /api/admin/academy/sessions | `wisal-admin/src/app/(admin)/academy/page.tsx:154` |
| VERIFIED | GET | `/api/academy/meta` | GET /api/academy/meta | `wisal-admin/src/app/(admin)/academy/page.tsx:198` |
| INFERRED | ? | `/api/admin/academy/courses/:p/decision` | POST /api/admin/academy/courses/:id/decision | `wisal-admin/src/app/(admin)/academy/page.tsx:221` |
| VERIFIED | GET | `/api/admin/academy/courses` | GET /api/admin/academy/courses | `wisal-admin/src/app/(admin)/academy/page.tsx:308` |
| VERIFIED | GET | `/api/admin/academy/courses` | GET /api/admin/academy/courses | `wisal-admin/src/app/(admin)/academy/page.tsx:344` |
| VERIFIED | GET | `/api/admin/journal` | GET /api/admin/journal | `wisal-admin/src/app/(admin)/audit/page.tsx:55` |
| VERIFIED | GET | `/api/admin/audit` | GET /api/admin/audit | `wisal-admin/src/app/(admin)/audit/page.tsx:122` |
| INFERRED | GET | `/api/admin/automations/:p` | GET /api/admin/automations/settings, GET /api/admin/automations/newsletter, GET /api/admin/automations/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:83` |
| INFERRED | GET | `/api/admin/automations/:p` | GET /api/admin/automations/settings, GET /api/admin/automations/newsletter, GET /api/admin/automations/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:94` |
| VERIFIED | PATCH | `/api/admin/automations/:p` | PATCH /api/admin/automations/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:106` |
| INFERRED | PUT | `/api/admin/automations/:p/template` | PUT /api/admin/automations/settings/:key, PUT /api/admin/automations/newsletter/:id, PUT /api/admin/automations/:key/template | `wisal-admin/src/app/(admin)/automatisations/page.tsx:107` |
| VERIFIED | PUT | `/api/admin/automations/:p/template/:p` | PUT /api/admin/automations/:key/template/:variant | `wisal-admin/src/app/(admin)/automatisations/page.tsx:110` |
| VERIFIED | POST | `/api/admin/automations/:p/preview` | POST /api/admin/automations/:key/preview | `wisal-admin/src/app/(admin)/automatisations/page.tsx:121` |
| VERIFIED | DELETE | `/api/admin/automations/:p` | DELETE /api/admin/automations/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:127` |
| VERIFIED | DELETE | `/api/admin/automations/:p/template` | DELETE /api/admin/automations/:key/template | `wisal-admin/src/app/(admin)/automatisations/page.tsx:129` |
| VERIFIED | POST | `/api/admin/automations/:p/run` | POST /api/admin/automations/:key/run | `wisal-admin/src/app/(admin)/automatisations/page.tsx:130` |
| VERIFIED | PATCH | `/api/admin/automations/:p` | PATCH /api/admin/automations/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:311` |
| VERIFIED | GET | `/api/admin/automations/settings` | GET /api/admin/automations/settings | `wisal-admin/src/app/(admin)/automatisations/page.tsx:409` |
| VERIFIED | PUT | `/api/admin/automations/settings/guards` | PUT /api/admin/automations/settings/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:417` |
| VERIFIED | PUT | `/api/admin/automations/settings/welcomeTips` | PUT /api/admin/automations/settings/:key | `wisal-admin/src/app/(admin)/automatisations/page.tsx:425` |
| VERIFIED | GET | `/api/admin/automations/newsletter` | GET /api/admin/automations/newsletter | `wisal-admin/src/app/(admin)/automatisations/page.tsx:493` |
| VERIFIED | GET | `/api/admin/automations/newsletter` | GET /api/admin/automations/newsletter | `wisal-admin/src/app/(admin)/automatisations/page.tsx:501` |
| INFERRED | PUT | `/api/admin/automations/newsletter/:p` | PUT /api/admin/automations/newsletter/:id, PUT /api/admin/automations/:key/template | `wisal-admin/src/app/(admin)/automatisations/page.tsx:503` |
| VERIFIED | GET | `/api/admin/automations/newsletter` | GET /api/admin/automations/newsletter | `wisal-admin/src/app/(admin)/automatisations/page.tsx:521` |
| VERIFIED | POST | `/api/admin/automations/newsletter/:p/:p` | POST /api/admin/automations/newsletter/:id/:decision | `wisal-admin/src/app/(admin)/automatisations/page.tsx:539` |
| VERIFIED | POST | `/api/admin/automations/newsletter_monthly/preview` | POST /api/admin/automations/:key/preview | `wisal-admin/src/app/(admin)/automatisations/page.tsx:547` |
| VERIFIED | GET | `/api/admin/automations` | GET /api/admin/automations | `wisal-admin/src/app/(admin)/automatisations/page.tsx:634` |
| VERIFIED | GET | `/api/admin/campus/events` | GET /api/admin/campus/events | `wisal-admin/src/app/(admin)/career/page.tsx:53` |
| VERIFIED | PATCH | `/api/admin/campus/events/:p` | PATCH /api/admin/campus/events/:id | `wisal-admin/src/app/(admin)/career/page.tsx:56` |
| VERIFIED | POST | `/api/admin/campus/events` | POST /api/admin/campus/events | `wisal-admin/src/app/(admin)/career/page.tsx:58` |
| VERIFIED | DELETE | `/api/admin/campus/events/:p` | DELETE /api/admin/campus/events/:id | `wisal-admin/src/app/(admin)/career/page.tsx:109` |
| VERIFIED | POST | `/api/admin/campus/events/:p/restore` | POST /api/admin/campus/events/:id/restore | `wisal-admin/src/app/(admin)/career/page.tsx:110` |
| VERIFIED | GET | `/api/admin/campus/events` | GET /api/admin/campus/events | `wisal-admin/src/app/(admin)/career/page.tsx:119` |
| VERIFIED | GET | `/api/admin/moderation/listings` | GET /api/admin/moderation/listings | `wisal-admin/src/app/(admin)/career/page.tsx:180` |
| INFERRED | ? | `/api/admin/career/cv-unlocks` | GET /api/admin/career/cv-unlocks | `wisal-admin/src/app/(admin)/career/page.tsx:195` |
| INFERRED | ? | `/api/admin/career/recruiters` | GET /api/admin/career/recruiters | `wisal-admin/src/app/(admin)/career/page.tsx:216` |
| VERIFIED | GET | `/api/admin/chat/:p` | GET /api/admin/chat/:id | `wisal-admin/src/app/(admin)/chat/page.tsx:38` |
| VERIFIED | POST | `/api/admin/chat/:p/messages` | POST /api/admin/chat/:id/messages | `wisal-admin/src/app/(admin)/chat/page.tsx:39` |
| VERIFIED | POST | `/api/admin/chat/:p/assign` | POST /api/admin/chat/:id/assign | `wisal-admin/src/app/(admin)/chat/page.tsx:46` |
| VERIFIED | POST | `/api/admin/chat/:p/close` | POST /api/admin/chat/:id/close | `wisal-admin/src/app/(admin)/chat/page.tsx:47` |
| VERIFIED | GET | `/api/admin/chat` | GET /api/admin/chat | `wisal-admin/src/app/(admin)/chat/page.tsx:120` |
| VERIFIED | GET | `/api/admin/cms/pages` | GET /api/admin/cms/pages | `wisal-admin/src/app/(admin)/cms/blocs/page.tsx:24` |
| VERIFIED | PATCH | `/api/admin/taxonomy/terms/:p` | PATCH /api/admin/taxonomy/terms/:id | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:56` |
| VERIFIED | POST | `/api/admin/taxonomy/schemes/:p/terms` | POST /api/admin/taxonomy/schemes/:scheme/terms | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:56` |
| VERIFIED | GET | `/api/admin/taxonomy/terms/:p/merge-preview` | GET /api/admin/taxonomy/terms/:id/merge-preview | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:104` |
| VERIFIED | POST | `/api/admin/taxonomy/terms/:p/merge` | POST /api/admin/taxonomy/terms/:id/merge | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:105` |
| VERIFIED | GET | `/api/admin/taxonomy/schemes/:p` | GET /api/admin/taxonomy/schemes/:scheme | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:132` |
| VERIFIED | POST | `/api/admin/taxonomy/schemes/:p/reorder` | POST /api/admin/taxonomy/schemes/:scheme/reorder | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:134` |
| VERIFIED | POST | `/api/admin/taxonomy/terms/:p/move` | POST /api/admin/taxonomy/terms/:id/move | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:135` |
| VERIFIED | DELETE | `/api/admin/taxonomy/terms/:p` | DELETE /api/admin/taxonomy/terms/:id | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:136` |
| INFERRED | POST | `/api/admin/taxonomy/terms/:p/:p` | POST /api/admin/taxonomy/terms/:id/move, POST /api/admin/taxonomy/terms/:id/archive, POST /api/admin/taxonomy/terms/:id/restore, POST /api/admin/taxonomy/terms/:id/merge | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:136` |
| VERIFIED | GET | `/api/admin/taxonomy` | GET /api/admin/taxonomy | `wisal-admin/src/app/(admin)/cms/categories/page.tsx:246` |
| VERIFIED | GET | `/api/admin/cms/email-templates` | GET /api/admin/cms/email-templates | `wisal-admin/src/app/(admin)/cms/emails/page.tsx:40` |
| VERIFIED | GET | `/api/admin/cms/email-templates` | GET /api/admin/cms/email-templates | `wisal-admin/src/app/(admin)/cms/emails/page.tsx:148` |
| VERIFIED | PUT | `/api/admin/cms/email-templates/:p` | PUT /api/admin/cms/email-templates/:key | `wisal-admin/src/app/(admin)/cms/emails/page.tsx:149` |
| VERIFIED | DELETE | `/api/admin/cms/email-templates/:p` | DELETE /api/admin/cms/email-templates/:key | `wisal-admin/src/app/(admin)/cms/emails/page.tsx:153` |
| VERIFIED | POST | `/api/admin/emails/previews/template/:p` | POST /api/admin/emails/previews/template/:key | `wisal-admin/src/app/(admin)/cms/emails/page.tsx:154` |
| VERIFIED | GET | `/api/admin/dictionary/groups` | GET /api/admin/dictionary/groups | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:69` |
| VERIFIED | GET | `/api/admin/dictionary/entries` | GET /api/admin/dictionary/entries | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:72` |
| VERIFIED | GET | `/api/admin/dictionary/entries/:p` | GET /api/admin/dictionary/entries/:key | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:153` |
| VERIFIED | GET | `/api/admin/dictionary/entries/:p/versions` | GET /api/admin/dictionary/entries/:key/versions | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:157` |
| VERIFIED | GET | `/api/admin/dictionary/entries/:p` | GET /api/admin/dictionary/entries/:key | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:164` |
| VERIFIED | PUT | `/api/admin/dictionary/entries/:p` | PUT /api/admin/dictionary/entries/:key | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:166` |
| VERIFIED | DELETE | `/api/admin/dictionary/entries/:p` | DELETE /api/admin/dictionary/entries/:key | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:170` |
| VERIFIED | POST | `/api/admin/dictionary/entries/:p/versions/:p/restore` | POST /api/admin/dictionary/entries/:key/versions/:version/restore | `wisal-admin/src/app/(admin)/cms/libelles/page.tsx:171` |
| VERIFIED | POST | `/api/admin/mediatheque/cleanup` | POST /api/admin/mediatheque/cleanup | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:50` |
| VERIFIED | PUT | `/api/admin/mediatheque/:p/captions` | PUT /api/admin/mediatheque/:id/captions | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:179` |
| VERIFIED | DELETE | `/api/admin/mediatheque/:p/captions` | DELETE /api/admin/mediatheque/:id/captions | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:183` |
| VERIFIED | GET | `/api/admin/mediatheque/:p` | GET /api/admin/mediatheque/:id | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:224` |
| VERIFIED | PATCH | `/api/admin/mediatheque/:p` | PATCH /api/admin/mediatheque/:id | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:230` |
| VERIFIED | POST | `/api/admin/mediatheque/:p/replace` | POST /api/admin/mediatheque/:id/replace | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:235` |
| VERIFIED | DELETE | `/api/admin/mediatheque/:p` | DELETE /api/admin/mediatheque/:id | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:239` |
| VERIFIED | GET | `/api/admin/cms/menus/:p` | GET /api/admin/cms/menus/:key | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:203` |
| VERIFIED | GET | `/api/admin/cms/menus/:p/versions` | GET /api/admin/cms/menus/:key/versions | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:205` |
| VERIFIED | PUT | `/api/admin/cms/menus/:p/draft` | PUT /api/admin/cms/menus/:key/draft | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:210` |
| VERIFIED | POST | `/api/admin/cms/menus/:p/draft/publish` | POST /api/admin/cms/menus/:key/draft/publish | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:230` |
| VERIFIED | DELETE | `/api/admin/cms/menus/:p/draft` | DELETE /api/admin/cms/menus/:key/draft | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:234` |
| VERIFIED | DELETE | `/api/admin/cms/menus/:p` | DELETE /api/admin/cms/menus/:key | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:241` |
| VERIFIED | POST | `/api/admin/cms/menus/:p/versions/:p/restore` | POST /api/admin/cms/menus/:key/versions/:version/restore | `wisal-admin/src/app/(admin)/cms/menus/page.tsx:242` |
| VERIFIED | GET | `/api/admin/cms/pages/:p` | GET /api/admin/cms/pages/:id | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:50` |
| VERIFIED | GET | `/api/admin/cms/pages/:p/versions` | GET /api/admin/cms/pages/:id/versions | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:51` |
| INFERRED | ? | `/api/admin/cms/pages/:p/draft` | PUT /api/admin/cms/pages/:id/draft, DELETE /api/admin/cms/pages/:id/draft | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:101` |
| VERIFIED | PATCH | `/api/admin/cms/pages/:p` | PATCH /api/admin/cms/pages/:id | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:104` |
| VERIFIED | DELETE | `/api/admin/cms/pages/:p/draft` | DELETE /api/admin/cms/pages/:id/draft | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:105` |
| VERIFIED | POST | `/api/admin/cms/pages/:p/draft/publish` | POST /api/admin/cms/pages/:id/draft/publish | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:133` |
| VERIFIED | POST | `/api/admin/cms/pages/:p/publication` | POST /api/admin/cms/pages/:id/publication | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:143` |
| VERIFIED | GET | `/api/admin/cms/pages/:p` | GET /api/admin/cms/pages/:id | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:159` |
| VERIFIED | DELETE | `/api/admin/cms/pages/:p/draft` | DELETE /api/admin/cms/pages/:id/draft | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:182` |
| VERIFIED | POST | `/api/admin/cms/pages/:p/publication` | POST /api/admin/cms/pages/:id/publication | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:203` |
| VERIFIED | POST | `/api/admin/cms/pages/:p/versions/:p/restore` | POST /api/admin/cms/pages/:id/versions/:version/restore | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx:208` |
| VERIFIED | DELETE | `/api/admin/content/pages/:p` | DELETE /api/admin/content/pages/:id | `wisal-admin/src/app/(admin)/cms/pages/page.tsx:24` |
| VERIFIED | POST | `/api/admin/cms/pages` | POST /api/admin/cms/pages | `wisal-admin/src/app/(admin)/cms/pages/page.tsx:25` |
| VERIFIED | GET | `/api/admin/cms/pages` | GET /api/admin/cms/pages | `wisal-admin/src/app/(admin)/cms/pages/page.tsx:55` |
| VERIFIED | GET | `/api/admin/seo/missing` | GET /api/admin/seo/missing | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx:43` |
| VERIFIED | GET | `/api/admin/seo/rubrics` | GET /api/admin/seo/rubrics | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx:80` |
| VERIFIED | PUT | `/api/admin/seo/rubrics` | PUT /api/admin/seo/rubrics | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx:94` |
| VERIFIED | GET | `/api/seo/categories` | GET /api/seo/categories | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx:155` |
| VERIFIED | PUT | `/api/admin/settings/seo.categoryMinItems` | PUT /api/admin/settings/:key | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx:157` |
| VERIFIED | PATCH | `/api/admin/tags/:p` | PATCH /api/admin/tags/:id | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:24` |
| VERIFIED | POST | `/api/admin/tags` | POST /api/admin/tags | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:24` |
| VERIFIED | GET | `/api/admin/tags/:p/merge-preview` | GET /api/admin/tags/:id/merge-preview | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:63` |
| VERIFIED | POST | `/api/admin/tags/:p/merge` | POST /api/admin/tags/:id/merge | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:64` |
| VERIFIED | DELETE | `/api/admin/tags/:p` | DELETE /api/admin/tags/:id | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:103` |
| INFERRED | POST | `/api/admin/tags/:p/:p` | POST /api/admin/tags/:id/archive, POST /api/admin/tags/:id/restore, POST /api/admin/tags/:id/merge | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:103` |
| VERIFIED | PATCH | `/api/admin/crm-labels/:p` | PATCH /api/admin/crm-labels/:id | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:196` |
| VERIFIED | POST | `/api/admin/crm-labels` | POST /api/admin/crm-labels | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:196` |
| VERIFIED | PATCH | `/api/admin/crm-labels/:p` | PATCH /api/admin/crm-labels/:id | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:200` |
| VERIFIED | GET | `/api/admin/crm-labels` | GET /api/admin/crm-labels | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:250` |
| VERIFIED | POST | `/api/admin/content/trash/:p/restore` | POST /api/admin/content/trash/:id/restore | `wisal-admin/src/app/(admin)/corbeille/page.tsx:29` |
| VERIFIED | DELETE | `/api/admin/content/trash/:p` | DELETE /api/admin/content/trash/:id | `wisal-admin/src/app/(admin)/corbeille/page.tsx:30` |
| VERIFIED | GET | `/api/admin/content/trash` | GET /api/admin/content/trash | `wisal-admin/src/app/(admin)/corbeille/page.tsx:54` |
| VERIFIED | GET | `/api/admin/credits/:p` | GET /api/admin/credits/:id | `wisal-admin/src/app/(admin)/credits/page.tsx:23` |
| VERIFIED | GET | `/api/admin/settings` | GET /api/admin/settings | `wisal-admin/src/app/(admin)/credits/page.tsx:26` |
| VERIFIED | POST | `/api/admin/credits/:p` | POST /api/admin/credits/:id | `wisal-admin/src/app/(admin)/credits/page.tsx:28` |
| VERIFIED | GET | `/api/admin/users` | GET /api/admin/users | `wisal-admin/src/app/(admin)/credits/page.tsx:107` |
| VERIFIED | GET | `/api/admin/crm/leads/:p` | GET /api/admin/crm/leads/:id | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:68` |
| INFERRED | ? | `/api/admin/crm/leads/:p/assign` | POST /api/admin/crm/leads/:id/assign | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:74` |
| VERIFIED | POST | `/api/admin/crm/leads/:p/invoiced` | POST /api/admin/crm/leads/:id/invoiced | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:81` |
| VERIFIED | POST | `/api/admin/crm/leads/:p/project-reopen` | POST /api/admin/crm/leads/:id/project-reopen | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:83` |
| VERIFIED | GET | `/api/admin/crm/config/stages` | GET /api/admin/crm/config/stages | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:31` |
| VERIFIED | POST | `/api/admin/crm/config/stages` | POST /api/admin/crm/config/stages | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:32` |
| VERIFIED | GET | `/api/admin/crm/config/lost-reasons` | GET /api/admin/crm/config/lost-reasons | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:65` |
| VERIFIED | POST | `/api/admin/crm/config/lost-reasons` | POST /api/admin/crm/config/lost-reasons | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:66` |
| VERIFIED | POST | `/api/admin/crm/config/routing-rules` | POST /api/admin/crm/config/routing-rules | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:98` |
| VERIFIED | GET | `/api/admin/crm/config/routing-rules` | GET /api/admin/crm/config/routing-rules | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:99` |
| VERIFIED | PATCH | `/api/admin/crm/config/routing-rules/:p` | PATCH /api/admin/crm/config/routing-rules/:id | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:100` |
| VERIFIED | GET | `/api/admin/crm/config/routing-rules` | GET /api/admin/crm/config/routing-rules | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:131` |
| VERIFIED | GET | `/api/admin/crm/leads` | GET /api/admin/crm/leads | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:70` |
| INFERRED | ? | `/api/admin/ops/leads/export.csv` | GET /api/admin/ops/leads/export.csv | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:187` |
| INFERRED | ? | `/api/admin/ops/leads/bulk` | POST /api/admin/ops/leads/bulk | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:194` |
| INFERRED | ? | `/api/admin/ops/leads/bulk` | POST /api/admin/ops/leads/bulk | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:201` |
| VERIFIED | GET | `/api/admin/crm/leads` | GET /api/admin/crm/leads | `wisal-admin/src/app/(admin)/crm/page.tsx:113` |
| INFERRED | ? | `/api/admin/partners` | GET /api/admin/partners, POST /api/admin/partners | `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx:18` |
| VERIFIED | GET | `/api/admin/partners/organizations` | GET /api/admin/partners/organizations | `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx:28` |
| VERIFIED | GET | `/api/admin/content/organizations` | GET /api/admin/content/organizations | `wisal-admin/src/app/(admin)/crm/partenaires/page.tsx:30` |
| VERIFIED | GET | `/api/admin/designbuild/projects` | GET /api/admin/designbuild/projects | `wisal-admin/src/app/(admin)/design-build/page.tsx:84` |
| VERIFIED | GET | `/api/admin/designbuild/profiles` | GET /api/admin/designbuild/profiles | `wisal-admin/src/app/(admin)/design-build/page.tsx:121` |
| VERIFIED | GET | `/api/pros/meta` | GET /api/pros/meta | `wisal-admin/src/app/(admin)/design-build/page.tsx:130` |
| INFERRED | ? | `/api/admin/designbuild/profiles/:p/moderate` | POST /api/admin/designbuild/profiles/:id/moderate | `wisal-admin/src/app/(admin)/design-build/page.tsx:151` |
| VERIFIED | GET | `/api/admin/designbuild/profiles` | GET /api/admin/designbuild/profiles | `wisal-admin/src/app/(admin)/design-build/page.tsx:223` |
| VERIFIED | GET | `/api/admin/designbuild/candidates` | GET /api/admin/designbuild/candidates | `wisal-admin/src/app/(admin)/design-build/page.tsx:254` |
| VERIFIED | GET | `/api/admin/designbuild/inspirations` | GET /api/admin/designbuild/inspirations | `wisal-admin/src/app/(admin)/design-build/page.tsx:276` |
| VERIFIED | PATCH | `/api/admin/designbuild/inspirations/:p` | PATCH /api/admin/designbuild/inspirations/:id | `wisal-admin/src/app/(admin)/design-build/page.tsx:279` |
| VERIFIED | POST | `/api/admin/designbuild/inspirations` | POST /api/admin/designbuild/inspirations | `wisal-admin/src/app/(admin)/design-build/page.tsx:279` |
| VERIFIED | DELETE | `/api/admin/designbuild/inspirations/:p` | DELETE /api/admin/designbuild/inspirations/:id | `wisal-admin/src/app/(admin)/design-build/page.tsx:311` |
| VERIFIED | POST | `/api/admin/designbuild/inspirations/:p/image` | POST /api/admin/designbuild/inspirations/:id/image | `wisal-admin/src/app/(admin)/design-build/page.tsx:316` |
| VERIFIED | GET | `/api/admin/designbuild/inspirations` | GET /api/admin/designbuild/inspirations | `wisal-admin/src/app/(admin)/design-build/page.tsx:328` |
| VERIFIED | GET | `/api/admin/demo-data` | GET /api/admin/demo-data | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:36` |
| VERIFIED | POST | `/api/admin/demo-data/purge` | POST /api/admin/demo-data/purge | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:39` |
| VERIFIED | GET | `/api/admin/emails/usage` | GET /api/admin/emails/usage | `wisal-admin/src/app/(admin)/emails/page.tsx:57` |
| VERIFIED | PUT | `/api/admin/emails/quota` | PUT /api/admin/emails/quota | `wisal-admin/src/app/(admin)/emails/page.tsx:59` |
| VERIFIED | GET | `/api/admin/emails/usage` | GET /api/admin/emails/usage | `wisal-admin/src/app/(admin)/emails/page.tsx:122` |
| VERIFIED | GET | `/api/admin/emails/deliveries/:p/content` | GET /api/admin/emails/deliveries/:id/content | `wisal-admin/src/app/(admin)/emails/page.tsx:168` |
| VERIFIED | GET | `/api/admin/cms/email-templates` | GET /api/admin/cms/email-templates | `wisal-admin/src/app/(admin)/emails/page.tsx:180` |
| VERIFIED | POST | `/api/admin/emails/deliveries/:p/resend` | POST /api/admin/emails/deliveries/:id/resend | `wisal-admin/src/app/(admin)/emails/page.tsx:191` |
| VERIFIED | GET | `/api/admin/emails/deliveries` | GET /api/admin/emails/deliveries | `wisal-admin/src/app/(admin)/emails/page.tsx:210` |
| VERIFIED | POST | `/api/admin/emails/suppressions` | POST /api/admin/emails/suppressions | `wisal-admin/src/app/(admin)/emails/page.tsx:300` |
| VERIFIED | POST | `/api/admin/emails/suppressions/remove` | POST /api/admin/emails/suppressions/remove | `wisal-admin/src/app/(admin)/emails/page.tsx:307` |
| VERIFIED | GET | `/api/admin/emails/suppressions` | GET /api/admin/emails/suppressions | `wisal-admin/src/app/(admin)/emails/page.tsx:331` |
| VERIFIED | GET | `/api/admin/emails/previews` | GET /api/admin/emails/previews | `wisal-admin/src/app/(admin)/emails/page.tsx:367` |
| VERIFIED | GET | `/api/admin/emails/previews/:p` | GET /api/admin/emails/previews/:key | `wisal-admin/src/app/(admin)/emails/page.tsx:369` |
| VERIFIED | PATCH | `/api/admin/equip/categories/:p` | PATCH /api/admin/equip/categories/:id | `wisal-admin/src/app/(admin)/equip/categories/page.tsx:19` |
| VERIFIED | POST | `/api/admin/equip/categories` | POST /api/admin/equip/categories | `wisal-admin/src/app/(admin)/equip/categories/page.tsx:19` |
| VERIFIED | GET | `/api/admin/settings` | GET /api/admin/settings | `wisal-admin/src/app/(admin)/equip/categories/page.tsx:46` |
| VERIFIED | POST | `/api/admin/equip/import` | POST /api/admin/equip/import | `wisal-admin/src/app/(admin)/equip/import/page.tsx:22` |
| INFERRED | ? | `/api/admin/equip/import/template.csv` | GET /api/admin/equip/import/template.csv | `wisal-admin/src/app/(admin)/equip/import/page.tsx:38` |
| VERIFIED | DELETE | `/api/admin/equip/products/:p` | DELETE /api/admin/equip/products/:id | `wisal-admin/src/app/(admin)/equip/produits/page.tsx:34` |
| VERIFIED | POST | `/api/admin/equip/products/:p/restore` | POST /api/admin/equip/products/:id/restore | `wisal-admin/src/app/(admin)/equip/produits/page.tsx:35` |
| VERIFIED | POST | `/api/admin/equip/resales/:p/submit` | POST /api/admin/equip/resales/:id/submit | `wisal-admin/src/app/(admin)/equip/produits/page.tsx:36` |
| VERIFIED | POST | `/api/admin/equip/products/:p/status` | POST /api/admin/equip/products/:id/status | `wisal-admin/src/app/(admin)/equip/produits/page.tsx:37` |
| VERIFIED | GET | `/api/admin/equip/products` | GET /api/admin/equip/products | `wisal-admin/src/app/(admin)/equip/produits/page.tsx:59` |
| VERIFIED | GET | `/api/admin/roles` | GET /api/admin/roles | `wisal-admin/src/app/(admin)/equipe/page.tsx:22` |
| VERIFIED | POST | `/api/admin/staff` | POST /api/admin/staff | `wisal-admin/src/app/(admin)/equipe/page.tsx:26` |
| VERIFIED | GET | `/api/admin/staff` | GET /api/admin/staff | `wisal-admin/src/app/(admin)/equipe/page.tsx:60` |
| VERIFIED | PUT | `/api/admin/staff/:p/access` | PUT /api/admin/staff/:id/access | `wisal-admin/src/app/(admin)/equipe/page.tsx:61` |
| VERIFIED | POST | `/api/admin/roles` | POST /api/admin/roles | `wisal-admin/src/app/(admin)/equipe/page.tsx:91` |
| VERIFIED | GET | `/api/admin/roles` | GET /api/admin/roles | `wisal-admin/src/app/(admin)/equipe/page.tsx:93` |
| VERIFIED | PUT | `/api/admin/roles/:p` | PUT /api/admin/roles/:id | `wisal-admin/src/app/(admin)/equipe/page.tsx:94` |
| VERIFIED | GET | `/api/admin/staff` | GET /api/admin/staff | `wisal-admin/src/app/(admin)/equipe/page.tsx:122` |
| VERIFIED | POST | `/api/admin/staff/:p/mfa-reset` | POST /api/admin/staff/:id/mfa-reset | `wisal-admin/src/app/(admin)/equipe/page.tsx:125` |
| VERIFIED | POST | `/api/admin/staff/:p/invite` | POST /api/admin/staff/:id/invite | `wisal-admin/src/app/(admin)/equipe/page.tsx:126` |
| VERIFIED | GET | `/api/admin/crm/leads` | GET /api/admin/crm/leads | `wisal-admin/src/app/(admin)/finance/page.tsx:32` |
| INFERRED | ? | `/api/admin/organizations/:p/decision` | POST /api/admin/organizations/:id/decision | `wisal-admin/src/app/(admin)/lab/page.tsx:40` |
| VERIFIED | GET | `/api/admin/organizations` | GET /api/admin/organizations | `wisal-admin/src/app/(admin)/lab/page.tsx:59` |
| VERIFIED | GET | `/api/lab/labs` | GET /api/lab/labs | `wisal-admin/src/app/(admin)/lab/page.tsx:88` |
| VERIFIED | GET | `/api/admin/organizations` | GET /api/admin/organizations | `wisal-admin/src/app/(admin)/lab/page.tsx:113` |
| VERIFIED | GET | `/api/admin/lab/orders` | GET /api/admin/lab/orders | `wisal-admin/src/app/(admin)/lab/page.tsx:128` |
| VERIFIED | GET | `/api/lab/orders/:p` | GET /api/lab/orders/:id | `wisal-admin/src/app/(admin)/lab/page.tsx:151` |
| VERIFIED | GET | `/api/admin/media/categories` | GET /api/admin/media/categories | `wisal-admin/src/app/(admin)/media/page.tsx:27` |
| VERIFIED | PATCH | `/api/admin/media/categories/:p` | PATCH /api/admin/media/categories/:id | `wisal-admin/src/app/(admin)/media/page.tsx:34` |
| VERIFIED | POST | `/api/admin/media/categories` | POST /api/admin/media/categories | `wisal-admin/src/app/(admin)/media/page.tsx:34` |
| VERIFIED | DELETE | `/api/admin/media/categories/:p` | DELETE /api/admin/media/categories/:id | `wisal-admin/src/app/(admin)/media/page.tsx:61` |
| VERIFIED | GET | `/api/admin/media/articles/:p/meta` | GET /api/admin/media/articles/:id/meta | `wisal-admin/src/app/(admin)/media/page.tsx:102` |
| VERIFIED | GET | `/api/admin/media/articles/:p/meta` | GET /api/admin/media/articles/:id/meta | `wisal-admin/src/app/(admin)/media/page.tsx:107` |
| VERIFIED | PUT | `/api/admin/media/articles/:p/meta` | PUT /api/admin/media/articles/:id/meta | `wisal-admin/src/app/(admin)/media/page.tsx:109` |
| VERIFIED | GET | `/api/admin/cms/pages` | GET /api/admin/cms/pages | `wisal-admin/src/app/(admin)/media/page.tsx:179` |
| INFERRED | ? | `/api/admin/content/listings` | GET /api/admin/content/listings, POST /api/admin/content/listings | `wisal-admin/src/app/(admin)/moderation/a-attribuer/page.tsx:16` |
| INFERRED | GET | `/api/admin/accounts/organizations/:p` | GET /api/admin/accounts/organizations/export.csv, GET /api/admin/accounts/organizations/:id | `wisal-admin/src/app/(admin)/moderation/a-attribuer/page.tsx:37` |
| INFERRED | GET | `/api/:p/listings` | GET /api/immo/listings, GET /api/cabinet-projects/:id, GET /api/transfer/listings, GET /api/files/:token, GET /api/chat/:id, GET /api/pros/:slug, GET /api/inspirations/:slug, GET /api/tags/:slug, GET /api/taxonomy/:scheme | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:40` |
| VERIFIED | GET | `/api/admin/promotions` | GET /api/admin/promotions | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:54` |
| VERIFIED | POST | `/api/admin/promotions` | POST /api/admin/promotions | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:61` |
| INFERRED | ? | `/api/admin/promotions/:p` | PATCH /api/admin/promotions/:id, DELETE /api/admin/promotions/:id | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:68` |
| VERIFIED | PATCH | `/api/admin/promotions/:p` | PATCH /api/admin/promotions/:id | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:113` |
| INFERRED | ? | `/api/admin/promotions/:p` | PATCH /api/admin/promotions/:id, DELETE /api/admin/promotions/:id | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:123` |
| VERIFIED | DELETE | `/api/admin/promotions/:p` | DELETE /api/admin/promotions/:id | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:133` |
| VERIFIED | GET | `/api/admin/promotions` | GET /api/admin/promotions | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:149` |
| VERIFIED | POST | `/api/admin/moderation/reports/:p` | POST /api/admin/moderation/reports/:id | `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx:21` |
| VERIFIED | GET | `/api/admin/moderation/reports` | GET /api/admin/moderation/reports | `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx:35` |
| VERIFIED | GET | `/api/admin/team-notifications/feed` | GET /api/admin/team-notifications/feed | `wisal-admin/src/app/(admin)/notifications/page.tsx:35` |
| VERIFIED | POST | `/api/admin/team-notifications/feed/read` | POST /api/admin/team-notifications/feed/read | `wisal-admin/src/app/(admin)/notifications/page.tsx:37` |
| VERIFIED | GET | `/api/admin/team-notifications/settings` | GET /api/admin/team-notifications/settings | `wisal-admin/src/app/(admin)/notifications/page.tsx:92` |
| VERIFIED | PUT | `/api/admin/team-notifications/settings/:p` | PUT /api/admin/team-notifications/settings/:category | `wisal-admin/src/app/(admin)/notifications/page.tsx:94` |
| VERIFIED | POST | `/api/admin/team-notifications/settings/:p/test` | POST /api/admin/team-notifications/settings/:category/test | `wisal-admin/src/app/(admin)/notifications/page.tsx:98` |
| VERIFIED | GET | `/api/admin/team-notifications/settings` | GET /api/admin/team-notifications/settings | `wisal-admin/src/app/(admin)/notifications/page.tsx:144` |
| VERIFIED | GET | `/api/admin/team-notifications/deliveries` | GET /api/admin/team-notifications/deliveries | `wisal-admin/src/app/(admin)/notifications/page.tsx:174` |
| VERIFIED | GET | `/api/admin/overview` | GET /api/admin/overview | `wisal-admin/src/app/(admin)/page.tsx:21` |
| VERIFIED | GET | `/api/admin/crm/stats` | GET /api/admin/crm/stats | `wisal-admin/src/app/(admin)/page.tsx:22` |
| VERIFIED | GET | `/api/admin/payments/:p/events` | GET /api/admin/payments/:id/events | `wisal-admin/src/app/(admin)/paiements/page.tsx:56` |
| VERIFIED | POST | `/api/admin/payments/:p/refund` | POST /api/admin/payments/:id/refund | `wisal-admin/src/app/(admin)/paiements/page.tsx:57` |
| INFERRED | ? | `/api/admin/ops/payments/export.csv` | GET /api/admin/ops/payments/export.csv | `wisal-admin/src/app/(admin)/paiements/page.tsx:146` |
| VERIFIED | GET | `/api/admin/payments` | GET /api/admin/payments | `wisal-admin/src/app/(admin)/paiements/page.tsx:153` |
| VERIFIED | GET | `/api/admin/settings` | GET /api/admin/settings | `wisal-admin/src/app/(admin)/parametres/page.tsx:361` |
| VERIFIED | POST | `/api/admin/ads` | POST /api/admin/ads | `wisal-admin/src/app/(admin)/publicites/page.tsx:52` |
| VERIFIED | GET | `/api/admin/ads` | GET /api/admin/ads | `wisal-admin/src/app/(admin)/publicites/page.tsx:56` |
| INFERRED | ? | `/api/admin/ads/:p` | PATCH /api/admin/ads/:id | `wisal-admin/src/app/(admin)/publicites/page.tsx:62` |
| VERIFIED | GET | `/api/admin/ads` | GET /api/admin/ads | `wisal-admin/src/app/(admin)/publicites/page.tsx:98` |
| VERIFIED | GET | `/api/admin/geo/neighborhoods/:p` | GET /api/admin/geo/neighborhoods/:id | `wisal-admin/src/app/(admin)/quartiers/page.tsx:26` |
| VERIFIED | PATCH | `/api/admin/geo/neighborhoods/:p` | PATCH /api/admin/geo/neighborhoods/:id | `wisal-admin/src/app/(admin)/quartiers/page.tsx:34` |
| VERIFIED | POST | `/api/admin/geo/neighborhoods` | POST /api/admin/geo/neighborhoods | `wisal-admin/src/app/(admin)/quartiers/page.tsx:34` |
| VERIFIED | DELETE | `/api/admin/geo/neighborhoods/:p` | DELETE /api/admin/geo/neighborhoods/:id | `wisal-admin/src/app/(admin)/quartiers/page.tsx:38` |
| VERIFIED | GET | `/api/geo/neighborhoods` | GET /api/geo/neighborhoods | `wisal-admin/src/app/(admin)/quartiers/page.tsx:115` |
| VERIFIED | POST | `/api/admin/geo/neighborhoods/reassign` | POST /api/admin/geo/neighborhoods/reassign | `wisal-admin/src/app/(admin)/quartiers/page.tsx:117` |
| VERIFIED | GET | `/api/admin/geo/neighborhoods` | GET /api/admin/geo/neighborhoods | `wisal-admin/src/app/(admin)/quartiers/page.tsx:146` |
| VERIFIED | POST | `/api/admin/stats/refresh` | POST /api/admin/stats/refresh | `wisal-admin/src/app/(admin)/statistiques/page.tsx:82` |
| VERIFIED | GET | `/api/admin/stats/export` | GET /api/admin/stats/export | `wisal-admin/src/app/(admin)/statistiques/page.tsx:134` |
| VERIFIED | PATCH | `/api/admin/supply/reviews/:p` | PATCH /api/admin/supply/reviews/:id | `wisal-admin/src/app/(admin)/supply/avis/page.tsx:17` |
| VERIFIED | GET | `/api/admin/supply/reviews` | GET /api/admin/supply/reviews | `wisal-admin/src/app/(admin)/supply/avis/page.tsx:28` |
| VERIFIED | PATCH | `/api/admin/supply/categories/:p` | PATCH /api/admin/supply/categories/:id | `wisal-admin/src/app/(admin)/supply/categories/page.tsx:21` |
| VERIFIED | POST | `/api/admin/supply/categories` | POST /api/admin/supply/categories | `wisal-admin/src/app/(admin)/supply/categories/page.tsx:21` |
| VERIFIED | DELETE | `/api/admin/supply/categories/:p` | DELETE /api/admin/supply/categories/:id | `wisal-admin/src/app/(admin)/supply/categories/page.tsx:50` |
| VERIFIED | GET | `/api/admin/supply/orders/:p` | GET /api/admin/supply/orders/:code | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:47` |
| VERIFIED | POST | `/api/admin/supply/orders/:p/status` | POST /api/admin/supply/orders/:code/status | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:50` |
| VERIFIED | POST | `/api/admin/supply/orders/:p/restock` | POST /api/admin/supply/orders/:code/restock | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:58` |
| INFERRED | ? | `/api/admin/ops/supply-orders/bulk` | POST /api/admin/ops/supply-orders/bulk | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:191` |
| INFERRED | ? | `/api/admin/ops/supply-orders/export.csv` | GET /api/admin/ops/supply-orders/export.csv | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:218` |
| VERIFIED | GET | `/api/admin/supply/orders` | GET /api/admin/supply/orders | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:224` |
| INFERRED | ? | `/api/admin/supply/quotes/:p/pdf` | GET /api/admin/supply/quotes/:id/pdf | `wisal-admin/src/app/(admin)/supply/devis/page.tsx:35` |
| VERIFIED | GET | `/api/admin/supply/quotes/:p` | GET /api/admin/supply/quotes/:id | `wisal-admin/src/app/(admin)/supply/devis/page.tsx:39` |
| VERIFIED | GET | `/api/admin/supply/quotes` | GET /api/admin/supply/quotes | `wisal-admin/src/app/(admin)/supply/devis/page.tsx:103` |
| VERIFIED | POST | `/api/admin/supply/products` | POST /api/admin/supply/products | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:54` |
| VERIFIED | POST | `/api/admin/supply/products/:p/variants` | POST /api/admin/supply/products/:id/variants | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:96` |
| INFERRED | ? | `/api/admin/supply/variants/:p` | PATCH /api/admin/supply/variants/:id | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:99` |
| VERIFIED | GET | `/api/admin/supply/products/:p` | GET /api/admin/supply/products/:id | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:106` |
| VERIFIED | GET | `/api/admin/supply/products/:p` | GET /api/admin/supply/products/:id | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:144` |
| VERIFIED | GET | `/api/admin/supply/products/:p` | GET /api/admin/supply/products/:id | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:156` |
| VERIFIED | PATCH | `/api/admin/supply/products/:p` | PATCH /api/admin/supply/products/:id | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:158` |
| VERIFIED | DELETE | `/api/admin/supply/products/:p` | DELETE /api/admin/supply/products/:id | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:163` |
| VERIFIED | DELETE | `/api/admin/supply/products/:p/images/:p` | DELETE /api/admin/supply/products/:id/images/:imageId | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:165` |
| VERIFIED | POST | `/api/admin/supply/products/:p/images` | POST /api/admin/supply/products/:id/images | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:170` |
| VERIFIED | POST | `/api/admin/supply/products/:p/restore` | POST /api/admin/supply/products/:id/restore | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:282` |
| VERIFIED | GET | `/api/admin/supply/products` | GET /api/admin/supply/products | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:299` |
| VERIFIED | POST | `/api/admin/supply/promos` | POST /api/admin/supply/promos | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:58` |
| VERIFIED | GET | `/api/admin/supply/promos` | GET /api/admin/supply/promos | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:60` |
| INFERRED | ? | `/api/admin/supply/promos/:p` | PUT /api/admin/supply/promos/:id | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:62` |
| VERIFIED | GET | `/api/admin/supply/promos` | GET /api/admin/supply/promos | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:123` |
| VERIFIED | POST | `/api/admin/supply/flash-sales` | POST /api/admin/supply/flash-sales | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:146` |
| VERIFIED | GET | `/api/admin/supply/flash-sales` | GET /api/admin/supply/flash-sales | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:147` |
| INFERRED | ? | `/api/admin/supply/flash-sales/:p` | PUT /api/admin/supply/flash-sales/:id | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:149` |
| VERIFIED | GET | `/api/admin/supply/flash-sales` | GET /api/admin/supply/flash-sales | `wisal-admin/src/app/(admin)/supply/promotions/page.tsx:202` |
| VERIFIED | POST | `/api/admin/supply/shipping-cities` | POST /api/admin/supply/shipping-cities | `wisal-admin/src/app/(admin)/supply/reglages/page.tsx:31` |
| VERIFIED | GET | `/api/admin/supply/shipping-cities` | GET /api/admin/supply/shipping-cities | `wisal-admin/src/app/(admin)/supply/reglages/page.tsx:32` |
| VERIFIED | PUT | `/api/admin/supply/shipping-cities/:p` | PUT /api/admin/supply/shipping-cities/:id | `wisal-admin/src/app/(admin)/supply/reglages/page.tsx:33` |
| VERIFIED | DELETE | `/api/admin/supply/shipping-cities/:p` | DELETE /api/admin/supply/shipping-cities/:id | `wisal-admin/src/app/(admin)/supply/reglages/page.tsx:63` |
| VERIFIED | GET | `/api/admin/supply/shipping-cities` | GET /api/admin/supply/shipping-cities | `wisal-admin/src/app/(admin)/supply/reglages/page.tsx:72` |
| VERIFIED | GET | `/api/admin/settings` | GET /api/admin/settings | `wisal-admin/src/app/(admin)/supply/reglages/page.tsx:97` |
| VERIFIED | POST | `/api/admin/transfer/access-requests/:p` | POST /api/admin/transfer/access-requests/:id | `wisal-admin/src/app/(admin)/transfer/page.tsx:48` |
| VERIFIED | GET | `/api/admin/transfer/access-requests` | GET /api/admin/transfer/access-requests | `wisal-admin/src/app/(admin)/transfer/page.tsx:64` |
| VERIFIED | GET | `/api/admin/moderation/listings` | GET /api/admin/moderation/listings | `wisal-admin/src/app/(admin)/transfer/page.tsx:124` |
| VERIFIED | GET | `/api/admin/users` | GET /api/admin/users | `wisal-admin/src/app/(admin)/utilisateurs/page.tsx:54` |
| VERIFIED | GET | `/api/admin/verifications` | GET /api/admin/verifications | `wisal-admin/src/app/(admin)/verifications/page.tsx:25` |
| INFERRED | ? | `/api/admin/verifications/:p` | POST /api/admin/verifications/:id | `wisal-admin/src/app/(admin)/verifications/page.tsx:28` |
| INFERRED | ? | `/api/admin/organizations/:p/decision` | POST /api/admin/organizations/:id/decision | `wisal-admin/src/app/(admin)/verifications/page.tsx:68` |
| VERIFIED | GET | `/api/admin/organizations` | GET /api/admin/organizations | `wisal-admin/src/app/(admin)/verifications/page.tsx:88` |
| VERIFIED | GET | `/api/auth/me` | GET /api/auth/me | `wisal-admin/src/app/connexion/login-form.tsx:25` |
| VERIFIED | POST | `/api/auth/login/verify` | POST /api/auth/login/verify | `wisal-admin/src/app/connexion/login-form.tsx:62` |
| VERIFIED | POST | `/api/auth/login` | POST /api/auth/login | `wisal-admin/src/app/connexion/login-form.tsx:88` |
| VERIFIED | POST | `/api/auth/mfa/setup` | POST /api/auth/mfa/setup | `wisal-admin/src/app/securite/mfa-setup.tsx:41` |
| VERIFIED | POST | `/api/auth/mfa/enable` | POST /api/auth/mfa/enable | `wisal-admin/src/app/securite/mfa-setup.tsx:88` |
| VERIFIED | GET | `/api/admin/crm/leads` | GET /api/admin/crm/leads | `wisal-admin/src/components/accounts/account-status.tsx:20` |
| VERIFIED | POST | `/api/admin/users/:p/status` | POST /api/admin/users/:id/status | `wisal-admin/src/components/accounts/account-status.tsx:49` |
| VERIFIED | POST | `/api/admin/accounts/users` | POST /api/admin/accounts/users | `wisal-admin/src/components/accounts/accounts.tsx:52` |
| INFERRED | GET | `/api/admin/accounts/users/:p` | GET /api/admin/accounts/users/export.csv, GET /api/admin/accounts/users/:id | `wisal-admin/src/components/accounts/accounts.tsx:97` |
| INFERRED | GET | `/api/admin/accounts/users/:p` | GET /api/admin/accounts/users/export.csv, GET /api/admin/accounts/users/:id | `wisal-admin/src/components/accounts/accounts.tsx:105` |
| VERIFIED | PATCH | `/api/admin/accounts/users/:p` | PATCH /api/admin/accounts/users/:id | `wisal-admin/src/components/accounts/accounts.tsx:109` |
| VERIFIED | POST | `/api/admin/accounts/users/:p/status` | POST /api/admin/accounts/users/:id/status | `wisal-admin/src/components/accounts/accounts.tsx:113` |
| VERIFIED | POST | `/api/admin/accounts/users/:p/invite` | POST /api/admin/accounts/users/:id/invite | `wisal-admin/src/components/accounts/accounts.tsx:114` |
| VERIFIED | POST | `/api/admin/accounts/users/:p/erase` | POST /api/admin/accounts/users/:id/erase | `wisal-admin/src/components/accounts/accounts.tsx:115` |
| INFERRED | ? | `/api/admin/accounts/users/:p/history` | GET /api/admin/accounts/users/:id/history | `wisal-admin/src/components/accounts/accounts.tsx:247` |
| INFERRED | ? | `/api/admin/accounts/users/export.csv` | GET /api/admin/accounts/users/export.csv, GET /api/admin/accounts/users/:id, PATCH /api/admin/accounts/users/:id | `wisal-admin/src/components/accounts/accounts.tsx:275` |
| VERIFIED | GET | `/api/admin/accounts/users` | GET /api/admin/accounts/users | `wisal-admin/src/components/accounts/accounts.tsx:291` |
| INFERRED | GET | `/api/admin/accounts/organizations/:p` | GET /api/admin/accounts/organizations/export.csv, GET /api/admin/accounts/organizations/:id | `wisal-admin/src/components/accounts/accounts.tsx:329` |
| INFERRED | GET | `/api/admin/accounts/organizations/:p` | GET /api/admin/accounts/organizations/export.csv, GET /api/admin/accounts/organizations/:id | `wisal-admin/src/components/accounts/accounts.tsx:339` |
| VERIFIED | PATCH | `/api/admin/accounts/organizations/:p` | PATCH /api/admin/accounts/organizations/:id | `wisal-admin/src/components/accounts/accounts.tsx:344` |
| VERIFIED | PUT | `/api/admin/accounts/organizations/:p/members` | PUT /api/admin/accounts/organizations/:id/members | `wisal-admin/src/components/accounts/accounts.tsx:348` |
| VERIFIED | DELETE | `/api/admin/accounts/organizations/:p/members/:p` | DELETE /api/admin/accounts/organizations/:id/members/:userId | `wisal-admin/src/components/accounts/accounts.tsx:349` |
| VERIFIED | POST | `/api/admin/accounts/organizations/:p/invitations/:p/resend` | POST /api/admin/accounts/organizations/:id/invitations/:invitationId/resend | `wisal-admin/src/components/accounts/accounts.tsx:358` |
| VERIFIED | DELETE | `/api/admin/accounts/organizations/:p/invitations/:p` | DELETE /api/admin/accounts/organizations/:id/invitations/:invitationId | `wisal-admin/src/components/accounts/accounts.tsx:359` |
| VERIFIED | POST | `/api/admin/accounts/organizations` | POST /api/admin/accounts/organizations | `wisal-admin/src/components/accounts/accounts.tsx:484` |
| INFERRED | ? | `/api/admin/accounts/organizations/export.csv` | GET /api/admin/accounts/organizations/export.csv, GET /api/admin/accounts/organizations/:id, PATCH /api/admin/accounts/organizations/:id | `wisal-admin/src/components/accounts/accounts.tsx:504` |
| VERIFIED | GET | `/api/admin/accounts/organizations` | GET /api/admin/accounts/organizations | `wisal-admin/src/components/accounts/accounts.tsx:520` |
| VERIFIED | GET | `/api/admin/chat` | GET /api/admin/chat | `wisal-admin/src/components/admin-shell.tsx:197` |
| VERIFIED | GET | `/api/admin/team-notifications/feed` | GET /api/admin/team-notifications/feed | `wisal-admin/src/components/admin-shell.tsx:200` |
| VERIFIED | GET | `/api/admin/mediatheque` | GET /api/admin/mediatheque | `wisal-admin/src/components/cms/media-input.tsx:21` |
| VERIFIED | POST | `/api/admin/mediatheque` | POST /api/admin/mediatheque | `wisal-admin/src/components/cms/media-library.tsx:46` |
| VERIFIED | GET | `/api/admin/mediatheque` | GET /api/admin/mediatheque | `wisal-admin/src/components/cms/media-library.tsx:57` |
| VERIFIED | GET | `/api/admin/visuels/modeles` | GET /api/admin/visuels/modeles | `wisal-admin/src/components/cms/studio-visuel.tsx:70` |
| VERIFIED | GET | `/api/admin/visuels` | GET /api/admin/visuels | `wisal-admin/src/components/cms/studio-visuel.tsx:73` |
| VERIFIED | POST | `/api/admin/visuels` | POST /api/admin/visuels | `wisal-admin/src/components/cms/studio-visuel.tsx:164` |
| INFERRED | GET | `/api/admin/visuels/:p` | GET /api/admin/visuels/modeles, GET /api/admin/visuels/:id | `wisal-admin/src/components/cms/studio-visuel.tsx:208` |
| VERIFIED | POST | `/api/admin/visuels/:p/valider` | POST /api/admin/visuels/:id/valider | `wisal-admin/src/components/cms/studio-visuel.tsx:213` |
| VERIFIED | POST | `/api/admin/visuels/:p/rejeter` | POST /api/admin/visuels/:id/rejeter | `wisal-admin/src/components/cms/studio-visuel.tsx:217` |
| VERIFIED | GET | `/api/academy/meta` | GET /api/academy/meta | `wisal-admin/src/components/content/content-courses.tsx:60` |
| VERIFIED | GET | `/api/admin/content/organizations` | GET /api/admin/content/organizations | `wisal-admin/src/components/content/content-courses.tsx:80` |
| VERIFIED | POST | `/api/admin/content/courses/:p/sessions` | POST /api/admin/content/courses/:id/sessions | `wisal-admin/src/components/content/content-courses.tsx:148` |
| INFERRED | GET | `/api/admin/content/courses/:p` | GET /api/admin/content/courses/export.csv, GET /api/admin/content/courses/:id | `wisal-admin/src/components/content/content-courses.tsx:149` |
| VERIFIED | PATCH | `/api/admin/content/sessions/:p` | PATCH /api/admin/content/sessions/:id | `wisal-admin/src/components/content/content-courses.tsx:154` |
| VERIFIED | POST | `/api/admin/content/sessions/:p/cancel` | POST /api/admin/content/sessions/:id/cancel | `wisal-admin/src/components/content/content-courses.tsx:201` |
| INFERRED | ? | `/api/admin/content/courses/:p` | GET /api/admin/content/courses/export.csv, GET /api/admin/content/courses/:id, PATCH /api/admin/content/courses/:id, DELETE /api/admin/content/courses/:id, POST /api/admin/content/courses/bulk | `wisal-admin/src/components/content/content-courses.tsx:252` |
| VERIFIED | POST | `/api/admin/content/courses/:p/status` | POST /api/admin/content/courses/:id/status | `wisal-admin/src/components/content/content-courses.tsx:255` |
| VERIFIED | DELETE | `/api/admin/content/courses/:p` | DELETE /api/admin/content/courses/:id | `wisal-admin/src/components/content/content-courses.tsx:257` |
| VERIFIED | POST | `/api/admin/content/courses/:p/restore` | POST /api/admin/content/courses/:id/restore | `wisal-admin/src/components/content/content-courses.tsx:258` |
| INFERRED | GET | `/api/admin/content/courses/:p` | GET /api/admin/content/courses/export.csv, GET /api/admin/content/courses/:id | `wisal-admin/src/components/content/content-courses.tsx:309` |
| INFERRED | GET | `/api/admin/content/courses/:p` | GET /api/admin/content/courses/export.csv, GET /api/admin/content/courses/:id | `wisal-admin/src/components/content/content-courses.tsx:317` |
| VERIFIED | PATCH | `/api/admin/content/courses/:p` | PATCH /api/admin/content/courses/:id | `wisal-admin/src/components/content/content-courses.tsx:322` |
| VERIFIED | POST | `/api/admin/content/courses` | POST /api/admin/content/courses | `wisal-admin/src/components/content/content-courses.tsx:362` |
| INFERRED | ? | `/api/admin/content/courses` | GET /api/admin/content/courses, POST /api/admin/content/courses | `wisal-admin/src/components/content/content-courses.tsx:396` |
| INFERRED | ? | `/api/admin/content/courses/bulk` | GET /api/admin/content/courses/:id, PATCH /api/admin/content/courses/:id, DELETE /api/admin/content/courses/:id, POST /api/admin/content/courses/bulk | `wisal-admin/src/components/content/content-courses.tsx:397` |
| VERIFIED | GET | `/api/admin/content/courses/export.csv` | GET /api/admin/content/courses/export.csv | `wisal-admin/src/components/content/content-courses.tsx:439` |
| VERIFIED | GET | `/api/admin/content/courses` | GET /api/admin/content/courses | `wisal-admin/src/components/content/content-courses.tsx:457` |
| INFERRED | ? | `/api/admin/content/listings` | GET /api/admin/content/listings, POST /api/admin/content/listings | `wisal-admin/src/components/content/content-listings.tsx:69` |
| INFERRED | ? | `/api/admin/content/listings/bulk` | GET /api/admin/content/listings/:id, PATCH /api/admin/content/listings/:id, DELETE /api/admin/content/listings/:id, POST /api/admin/content/listings/bulk | `wisal-admin/src/components/content/content-listings.tsx:70` |
| VERIFIED | GET | `/api/admin/content/listings/export.csv` | GET /api/admin/content/listings/export.csv | `wisal-admin/src/components/content/content-listings.tsx:109` |
| VERIFIED | GET | `/api/admin/content/listings` | GET /api/admin/content/listings | `wisal-admin/src/components/content/content-listings.tsx:118` |
| VERIFIED | GET | `/api/pros/meta` | GET /api/pros/meta | `wisal-admin/src/components/content/content-pros.tsx:61` |
| VERIFIED | POST | `/api/admin/content/pros` | POST /api/admin/content/pros | `wisal-admin/src/components/content/content-pros.tsx:118` |
| VERIFIED | GET | `/api/admin/content/organizations` | GET /api/admin/content/organizations | `wisal-admin/src/components/content/content-pros.tsx:121` |
| VERIFIED | POST | `/api/admin/content/pros/:p/photos` | POST /api/admin/content/pros/:id/photos | `wisal-admin/src/components/content/content-pros.tsx:162` |
| VERIFIED | DELETE | `/api/admin/content/pros/:p/photos/:p` | DELETE /api/admin/content/pros/:id/photos/:photoId | `wisal-admin/src/components/content/content-pros.tsx:172` |
| VERIFIED | POST | `/api/admin/content/pros/:p/photos/order` | POST /api/admin/content/pros/:id/photos/order | `wisal-admin/src/components/content/content-pros.tsx:173` |
| INFERRED | ? | `/api/admin/content/pros/:p` | GET /api/admin/content/pros/export.csv, GET /api/admin/content/pros/:id, PATCH /api/admin/content/pros/:id, DELETE /api/admin/content/pros/:id, POST /api/admin/content/pros/bulk | `wisal-admin/src/components/content/content-pros.tsx:226` |
| VERIFIED | POST | `/api/admin/content/pros/:p/status` | POST /api/admin/content/pros/:id/status | `wisal-admin/src/components/content/content-pros.tsx:229` |
| VERIFIED | DELETE | `/api/admin/content/pros/:p` | DELETE /api/admin/content/pros/:id | `wisal-admin/src/components/content/content-pros.tsx:231` |
| VERIFIED | POST | `/api/admin/content/pros/:p/restore` | POST /api/admin/content/pros/:id/restore | `wisal-admin/src/components/content/content-pros.tsx:232` |
| INFERRED | GET | `/api/admin/content/pros/:p` | GET /api/admin/content/pros/export.csv, GET /api/admin/content/pros/:id | `wisal-admin/src/components/content/content-pros.tsx:294` |
| INFERRED | GET | `/api/admin/content/pros/:p` | GET /api/admin/content/pros/export.csv, GET /api/admin/content/pros/:id | `wisal-admin/src/components/content/content-pros.tsx:302` |
| VERIFIED | PATCH | `/api/admin/content/pros/:p` | PATCH /api/admin/content/pros/:id | `wisal-admin/src/components/content/content-pros.tsx:311` |
| INFERRED | ? | `/api/admin/content/pros` | GET /api/admin/content/pros, POST /api/admin/content/pros | `wisal-admin/src/components/content/content-pros.tsx:376` |
| INFERRED | ? | `/api/admin/content/pros/bulk` | GET /api/admin/content/pros/:id, PATCH /api/admin/content/pros/:id, DELETE /api/admin/content/pros/:id, POST /api/admin/content/pros/bulk | `wisal-admin/src/components/content/content-pros.tsx:376` |
| INFERRED | ? | `/api/admin/content/pros/export.csv` | GET /api/admin/content/pros/export.csv, GET /api/admin/content/pros/:id, PATCH /api/admin/content/pros/:id, DELETE /api/admin/content/pros/:id | `wisal-admin/src/components/content/content-pros.tsx:396` |
| VERIFIED | GET | `/api/admin/content/pros` | GET /api/admin/content/pros | `wisal-admin/src/components/content/content-pros.tsx:412` |
| VERIFIED | GET | `/api/lab/meta` | GET /api/lab/meta | `wisal-admin/src/components/content/lab-profiles.tsx:30` |
| VERIFIED | GET | `/api/lab/my-labs/:p/profile` | GET /api/lab/my-labs/:orgId/profile | `wisal-admin/src/components/content/lab-profiles.tsx:31` |
| VERIFIED | GET | `/api/lab/my-labs/:p/profile` | GET /api/lab/my-labs/:orgId/profile | `wisal-admin/src/components/content/lab-profiles.tsx:39` |
| VERIFIED | PUT | `/api/lab/my-labs/:p/profile` | PUT /api/lab/my-labs/:orgId/profile | `wisal-admin/src/components/content/lab-profiles.tsx:46` |
| VERIFIED | POST | `/api/lab/my-labs/:p/photos` | POST /api/lab/my-labs/:orgId/photos | `wisal-admin/src/components/content/lab-profiles.tsx:54` |
| VERIFIED | DELETE | `/api/lab/my-labs/:p/photos/:p` | DELETE /api/lab/my-labs/:orgId/photos/:photoId | `wisal-admin/src/components/content/lab-profiles.tsx:58` |
| VERIFIED | GET | `/api/admin/content/organizations` | GET /api/admin/content/organizations | `wisal-admin/src/components/content/lab-profiles.tsx:151` |
| VERIFIED | GET | `/api/admin/crm/leads/:p` | GET /api/admin/crm/leads/:id | `wisal-admin/src/components/content/listing-editor.tsx:233` |
| VERIFIED | GET | `/api/admin/content/owners` | GET /api/admin/content/owners | `wisal-admin/src/components/content/listing-editor.tsx:236` |
| VERIFIED | GET | `/api/admin/content/listings` | GET /api/admin/content/listings | `wisal-admin/src/components/content/listing-editor.tsx:240` |
| VERIFIED | POST | `/api/admin/content/listings` | POST /api/admin/content/listings | `wisal-admin/src/components/content/listing-editor.tsx:288` |
| VERIFIED | POST | `/api/admin/content/listings/:p/photos` | POST /api/admin/content/listings/:id/photos | `wisal-admin/src/components/content/listing-editor.tsx:331` |
| VERIFIED | DELETE | `/api/admin/content/listings/:p/photos/:p` | DELETE /api/admin/content/listings/:id/photos/:photoId | `wisal-admin/src/components/content/listing-editor.tsx:335` |
| VERIFIED | POST | `/api/admin/content/listings/:p/photos/order` | POST /api/admin/content/listings/:id/photos/order | `wisal-admin/src/components/content/listing-editor.tsx:336` |
| INFERRED | ? | `/api/admin/content/listings/:p` | GET /api/admin/content/listings/export.csv, GET /api/admin/content/listings/:id, PATCH /api/admin/content/listings/:id, DELETE /api/admin/content/listings/:id, POST /api/admin/content/listings/bulk | `wisal-admin/src/components/content/listing-editor.tsx:386` |
| VERIFIED | POST | `/api/admin/content/listings/:p/status` | POST /api/admin/content/listings/:id/status | `wisal-admin/src/components/content/listing-editor.tsx:389` |
| VERIFIED | DELETE | `/api/admin/content/listings/:p` | DELETE /api/admin/content/listings/:id | `wisal-admin/src/components/content/listing-editor.tsx:391` |
| VERIFIED | POST | `/api/admin/content/listings/:p/restore` | POST /api/admin/content/listings/:id/restore | `wisal-admin/src/components/content/listing-editor.tsx:392` |
| INFERRED | GET | `/api/admin/content/listings/:p` | GET /api/admin/content/listings/export.csv, GET /api/admin/content/listings/:id | `wisal-admin/src/components/content/listing-editor.tsx:471` |
| INFERRED | GET | `/api/admin/content/listings/:p` | GET /api/admin/content/listings/export.csv, GET /api/admin/content/listings/:id | `wisal-admin/src/components/content/listing-editor.tsx:479` |
| VERIFIED | PATCH | `/api/admin/content/listings/:p` | PATCH /api/admin/content/listings/:id | `wisal-admin/src/components/content/listing-editor.tsx:491` |
| VERIFIED | GET | `/api/admin/content/owners` | GET /api/admin/content/owners | `wisal-admin/src/components/content/shared.tsx:47` |
| INFERRED | ? | `/api/admin/content/history` | GET /api/admin/content/history | `wisal-admin/src/components/content/shared.tsx:121` |
| VERIFIED | GET | `/api/admin/content/trash/retention` | GET /api/admin/content/trash/retention | `wisal-admin/src/components/content/shared.tsx:158` |
| VERIFIED | GET | `/api/taxonomy/:p` | GET /api/taxonomy/:scheme | `wisal-admin/src/components/content/use-taxonomy.ts:20` |
| INFERRED | ? | `/api/admin/designbuild/projects/:p/status` | POST /api/admin/designbuild/projects/:id/status | `wisal-admin/src/components/crm/close-modal.tsx:28` |
| VERIFIED | GET | `/api/admin/partners` | GET /api/admin/partners | `wisal-admin/src/components/crm/consents.tsx:19` |
| VERIFIED | GET | `/api/admin/crm/leads/:p` | GET /api/admin/crm/leads/:id | `wisal-admin/src/components/crm/consents.tsx:55` |
| VERIFIED | POST | `/api/admin/crm/leads/:p/consent-requests` | POST /api/admin/crm/leads/:id/consent-requests | `wisal-admin/src/components/crm/consents.tsx:63` |
| VERIFIED | GET | `/api/admin/crm/stats` | GET /api/admin/crm/stats | `wisal-admin/src/components/crm/first-response.tsx:58` |
| INFERRED | ? | `/api/admin/crm/leads/:p/follow-up` | PATCH /api/admin/crm/leads/:id/follow-up | `wisal-admin/src/components/crm/follow-up.tsx:35` |
| VERIFIED | PATCH | `/api/admin/crm/leads/:p/priority` | PATCH /api/admin/crm/leads/:id/priority | `wisal-admin/src/components/crm/follow-up.tsx:95` |
| VERIFIED | POST | `/api/admin/crm/leads/:p/activities` | POST /api/admin/crm/leads/:id/activities | `wisal-admin/src/components/crm/history.tsx:77` |
| INFERRED | ? | `/api/admin/crm/leads/:p/follow-up` | PATCH /api/admin/crm/leads/:id/follow-up | `wisal-admin/src/components/crm/history.tsx:79` |
| VERIFIED | GET | `/api/projects/documents/:p/link` | GET /api/projects/documents/:id/link | `wisal-admin/src/components/crm/project-work.tsx:27` |
| VERIFIED | GET | `/api/admin/settings` | GET /api/admin/settings | `wisal-admin/src/components/crm/project-work.tsx:56` |
| VERIFIED | GET | `/api/admin/designbuild/candidates` | GET /api/admin/designbuild/candidates | `wisal-admin/src/components/crm/project-work.tsx:60` |
| VERIFIED | POST | `/api/admin/designbuild/projects/:p/forward` | POST /api/admin/designbuild/projects/:id/forward | `wisal-admin/src/components/crm/project-work.tsx:61` |
| VERIFIED | POST | `/api/admin/crm/leads/:p/project-choice` | POST /api/admin/crm/leads/:id/project-choice | `wisal-admin/src/components/crm/project-work.tsx:180` |
| VERIFIED | POST | `/api/admin/designbuild/projects/:p/status` | POST /api/admin/designbuild/projects/:id/status | `wisal-admin/src/components/crm/project-work.tsx:222` |
| VERIFIED | GET | `/api/admin/designbuild/projects/:p` | GET /api/admin/designbuild/projects/:id | `wisal-admin/src/components/crm/project.ts:54` |
| VERIFIED | GET | `/api/admin/crm/config/stages` | GET /api/admin/crm/config/stages | `wisal-admin/src/components/crm/use-crm.ts:11` |
| VERIFIED | GET | `/api/admin/crm/config/lost-reasons` | GET /api/admin/crm/config/lost-reasons | `wisal-admin/src/components/crm/use-crm.ts:15` |
| INFERRED | ? | `/api/admin/crm/leads/:p/stage` | POST /api/admin/crm/leads/:id/stage | `wisal-admin/src/components/crm/use-crm.ts:28` |
| VERIFIED | GET | `/api/account/sessions` | GET /api/account/sessions | `wisal-admin/src/components/devices.tsx:23` |
| VERIFIED | DELETE | `/api/account/sessions/:p` | DELETE /api/account/sessions/:id | `wisal-admin/src/components/devices.tsx:24` |
| VERIFIED | GET | `/api/finance/requests/:p/documents` | GET /api/finance/requests/:id/documents | `wisal-admin/src/components/documents-list.tsx:15` |
| VERIFIED | GET | `/api/finance/documents/:p/link` | GET /api/finance/documents/:docId/link | `wisal-admin/src/components/documents-list.tsx:18` |
| VERIFIED | PATCH | `/api/admin/equip/products/:p` | PATCH /api/admin/equip/products/:id | `wisal-admin/src/components/equip/product-form.tsx:45` |
| VERIFIED | POST | `/api/admin/equip/products` | POST /api/admin/equip/products | `wisal-admin/src/components/equip/product-form.tsx:46` |
| VERIFIED | POST | `/api/admin/equip/products/:p/photos` | POST /api/admin/equip/products/:id/photos | `wisal-admin/src/components/equip/product-form.tsx:52` |
| VERIFIED | GET | `/api/equip/products/:p` | GET /api/equip/products/:slug | `wisal-admin/src/components/equip/product-form.tsx:71` |
| VERIFIED | GET | `/api/equip/products/:p` | GET /api/equip/products/:slug | `wisal-admin/src/components/equip/publish-product.tsx:19` |
| INFERRED | ? | `/api/admin/equip/products/:p/status` | POST /api/admin/equip/products/:id/status | `wisal-admin/src/components/equip/publish-product.tsx:31` |
| VERIFIED | POST | `/api/admin/equip/resales` | POST /api/admin/equip/resales | `wisal-admin/src/components/equip/resale-form.tsx:24` |
| VERIFIED | POST | `/api/admin/equip/products/:p/photos` | POST /api/admin/equip/products/:id/photos | `wisal-admin/src/components/equip/resale-form.tsx:31` |
| VERIFIED | POST | `/api/admin/equip/resales/:p/submit` | POST /api/admin/equip/resales/:id/submit | `wisal-admin/src/components/equip/resale-form.tsx:34` |
| VERIFIED | GET | `/api/equip/products/:p` | GET /api/equip/products/:slug | `wisal-admin/src/components/equip/resale-review.tsx:21` |
| INFERRED | ? | `/api/admin/equip/resales/:p/verify` | POST /api/admin/equip/resales/:id/verify | `wisal-admin/src/components/equip/resale-review.tsx:43` |
| VERIFIED | GET | `/api/admin/equip/categories` | GET /api/admin/equip/categories | `wisal-admin/src/components/equip/use-categories.ts:9` |
| VERIFIED | GET | `/api/geo/autocomplete` | GET /api/geo/autocomplete | `wisal-admin/src/components/geo/location-picker.tsx:203` |
| VERIFIED | GET | `/api/geo/place/:p` | GET /api/geo/place/:placeId | `wisal-admin/src/components/geo/location-picker.tsx:218` |
| VERIFIED | GET | `/api/admin/organizations` | GET /api/admin/organizations | `wisal-admin/src/components/identity-decision.tsx:17` |
| UNKNOWN | PATCH | `/api/admin/images/:p/:p` |  | `wisal-admin/src/components/image-origin.tsx:27` |
| VERIFIED | GET | `/api/admin/team-notifications/settings` | GET /api/admin/team-notifications/settings | `wisal-admin/src/components/notification-warnings.tsx:13` |
| INFERRED | ? | `/api/admin/ops/job-applications/export.csv` | GET /api/admin/ops/job-applications/export.csv | `wisal-admin/src/components/ops/ops-tables.tsx:46` |
| VERIFIED | GET | `/api/admin/ops/job-applications` | GET /api/admin/ops/job-applications | `wisal-admin/src/components/ops/ops-tables.tsx:57` |
| INFERRED | ? | `/api/admin/ops/academy-registrations/bulk` | POST /api/admin/ops/academy-registrations/bulk | `wisal-admin/src/components/ops/ops-tables.tsx:110` |
| INFERRED | ? | `/api/admin/ops/academy-registrations/export.csv` | GET /api/admin/ops/academy-registrations/export.csv | `wisal-admin/src/components/ops/ops-tables.tsx:136` |
| VERIFIED | GET | `/api/admin/ops/academy-registrations` | GET /api/admin/ops/academy-registrations | `wisal-admin/src/components/ops/ops-tables.tsx:147` |
| VERIFIED | GET | `/api/admin/stockage/usage` | GET /api/admin/stockage/usage | `wisal-admin/src/components/ops/stockage-tab.tsx:42` |
| VERIFIED | GET | `/api/admin/stockage/usage` | GET /api/admin/stockage/usage | `wisal-admin/src/components/ops/stockage-tab.tsx:43` |
| INFERRED | GET | `/api/admin/content/listings/:p` | GET /api/admin/content/listings/export.csv, GET /api/admin/content/listings/:id | `wisal-admin/src/components/rubrics/listings-moderation.tsx:32` |
| VERIFIED | GET | `/api/admin/moderation/listings` | GET /api/admin/moderation/listings | `wisal-admin/src/components/rubrics/listings-moderation.tsx:37` |
| INFERRED | ? | `/api/admin/moderation/listings/:p/decision` | POST /api/admin/moderation/listings/:id/decision | `wisal-admin/src/components/rubrics/listings-moderation.tsx:61` |
| VERIFIED | POST | `/api/admin/moderation/listings/:p/feature` | POST /api/admin/moderation/listings/:id/feature | `wisal-admin/src/components/rubrics/listings-moderation.tsx:75` |
| VERIFIED | POST | `/api/admin/moderation/listings/:p/contact-mode` | POST /api/admin/moderation/listings/:id/contact-mode | `wisal-admin/src/components/rubrics/listings-moderation.tsx:76` |
| VERIFIED | GET | `/api/admin/moderation/listings` | GET /api/admin/moderation/listings | `wisal-admin/src/components/rubrics/listings-moderation.tsx:209` |
| VERIFIED | GET | `/api/admin/settings` | GET /api/admin/settings | `wisal-admin/src/components/settings/setting-form.tsx:43` |
| VERIFIED | PUT | `/api/admin/settings/:p` | PUT /api/admin/settings/:key | `wisal-admin/src/components/settings/setting-form.tsx:57` |
| INFERRED | GET | `/api/admin/stats/:p` | GET /api/admin/stats/status, GET /api/admin/stats/overview, GET /api/admin/stats/events, GET /api/admin/stats/funnels, GET /api/admin/stats/content, GET /api/admin/stats/search, GET /api/admin/stats/vitals, GET /api/admin/stats/search-console, GET /api/admin/stats/export | `wisal-admin/src/components/stats/api.ts:98` |
| VERIFIED | GET | `/api/admin/stats/status` | GET /api/admin/stats/status | `wisal-admin/src/components/stats/api.ts:103` |
| VERIFIED | GET | `/api/admin/stats/status` | GET /api/admin/stats/status | `wisal-admin/src/components/stats/settings-tab.tsx:40` |
| VERIFIED | PUT | `/api/admin/stats/settings` | PUT /api/admin/stats/settings | `wisal-admin/src/components/stats/settings-tab.tsx:42` |
| VERIFIED | GET | `/api/admin/supply/categories` | GET /api/admin/supply/categories | `wisal-admin/src/components/supply/api.ts:44` |
| VERIFIED | GET | `/api/admin/supply/products` | GET /api/admin/supply/products | `wisal-admin/src/components/supply/api.ts:87` |
| VERIFIED | GET | `/api/admin/supply/products` | GET /api/admin/supply/products | `wisal-admin/src/components/supply/api.ts:107` |
| VERIFIED | GET | `/api/admin/supply/products/:p` | GET /api/admin/supply/products/:id | `wisal-admin/src/components/supply/api.ts:139` |
| VERIFIED | GET | `/api/admin/tags` | GET /api/admin/tags | `wisal-admin/src/components/tags/api.ts:48` |
| VERIFIED | GET | `/api/tags` | GET /api/tags | `wisal-admin/src/components/tags/api.ts:56` |
| VERIFIED | GET | `/api/admin/crm-labels` | GET /api/admin/crm-labels | `wisal-admin/src/components/tags/api.ts:73` |
| VERIFIED | PUT | `/api/admin/crm-labels/:p/:p` | PUT /api/admin/crm-labels/:target/:id | `wisal-admin/src/components/tags/crm-label-select.tsx:14` |
| NON_APPEL | ? | `/api/auth` |  | `wisal-admin/src/lib/api.ts:116` |
| VERIFIED | GET | `/api/content/dictionary` | GET /api/content/dictionary | `wisal-admin/src/lib/display.ts:17` |
| VERIFIED | GET | `/api/geo/provider` | GET /api/geo/provider | `wisal-admin/src/lib/maps/provider.ts:21` |
| VERIFIED | POST | `/api/geo/usage` | POST /api/geo/usage | `wisal-admin/src/lib/maps/provider.ts:36` |
| INFERRED | ? | `/api/auth/csrf` | GET /api/auth/csrf | `wisal-admin/src/lib/session-refresh.ts:42` |
| INFERRED | ? | `/api/auth/refresh` | POST /api/auth/refresh | `wisal-admin/src/lib/session-refresh.ts:142` |
| VERIFIED | GET | `/api/auth/me` | GET /api/auth/me | `wisal-admin/src/lib/session.ts:88` |
| VERIFIED | POST | `/api/auth/logout` | POST /api/auth/logout | `wisal-admin/src/lib/session.ts:123` |
| VERIFIED | POST | `/api/auth/logout-all` | POST /api/auth/logout-all | `wisal-admin/src/lib/session.ts:152` |
| VERIFIED | GET | `/api/admin/staff` | GET /api/admin/staff | `wisal-admin/src/lib/staff.ts:13` |
| VERIFIED | GET | `/api/admin/crm/assignees` | GET /api/admin/crm/assignees | `wisal-admin/src/lib/staff.ts:34` |

## Routes sans consommateur trouvé dans le site ni l'admin (58)

Appelées par d'autres moyens (webhooks, banque, e-mails, robots, scripts e2e) ou par un chemin que l'analyse statique ne reconstitue pas : à vérifier avant toute suppression.

- `POST /api/payments/cmi/callback` — `wisal-backend/src/modules/payments/payments.routes.ts:42`
- `POST /api/payments/cmi/ok` — `wisal-backend/src/modules/payments/payments.routes.ts:63`
- `POST /api/payments/cmi/fail` — `wisal-backend/src/modules/payments/payments.routes.ts:64`
- `DELETE /api/leads/mine/:id/consents/:partnerId` — `wisal-backend/src/modules/leads/leads.routes.ts:89`
- `PATCH /api/admin/partners/:id` — `wisal-backend/src/modules/consents/consents.routes.ts:52`
- `GET /api/admin/settings/schema` — `wisal-backend/src/modules/settings/settings.routes.ts:40`
- `POST /api/admin/settings/privacy.retention/dry-run` — `wisal-backend/src/modules/settings/settings.routes.ts:49`
- `POST /api/immo/my-listings/:id/photos` — `wisal-backend/src/modules/immo/immo.routes.ts:155`
- `DELETE /api/immo/my-listings/:id/photos/:photoId` — `wisal-backend/src/modules/immo/immo.routes.ts:163`
- `POST /api/immo/my-listings/:id/photos/order` — `wisal-backend/src/modules/immo/immo.routes.ts:169`
- `POST /api/immo/my-listings/:id/renew` — `wisal-backend/src/modules/immo/immo.routes.ts:181`
- `POST /api/immo/my-listings/:id/archive` — `wisal-backend/src/modules/immo/immo.routes.ts:187`
- `POST /api/immo/my-listings/:id/republish` — `wisal-backend/src/modules/immo/immo.routes.ts:194`
- `GET /api/cabinet-projects` — `wisal-backend/src/modules/projets/projets.routes.ts:26`
- `POST /api/cabinet-projects` — `wisal-backend/src/modules/projets/projets.routes.ts:29`
- `POST /api/cabinet-projects/:id/visits` — `wisal-backend/src/modules/projets/projets.routes.ts:42`
- `PUT /api/cabinet-projects/:id/steps/:step` — `wisal-backend/src/modules/projets/projets.routes.ts:49`
- `DELETE /api/cabinet-projects/:id/items/:itemId` — `wisal-backend/src/modules/projets/projets.routes.ts:57`
- `PUT /api/cabinet-projects/:id/leads/:leadId` — `wisal-backend/src/modules/projets/projets.routes.ts:61`
- `DELETE /api/cabinet-projects/:id/leads/:leadId` — `wisal-backend/src/modules/projets/projets.routes.ts:64`
- `PUT /api/cabinet-projects/:id/share` — `wisal-backend/src/modules/projets/projets.routes.ts:68`
- `POST /api/transfer/my-listings/:id/photos` — `wisal-backend/src/modules/transfer/transfer.routes.ts:150`
- `POST /api/transfer/my-listings/:id/renew` — `wisal-backend/src/modules/transfer/transfer.routes.ts:164`
- `POST /api/transfer/my-listings/:id/archive` — `wisal-backend/src/modules/transfer/transfer.routes.ts:170`
- `DELETE /api/transfer/my-listings/:id/photos/:photoId` — `wisal-backend/src/modules/transfer/transfer.routes.ts:176`
- `POST /api/transfer/my-listings/:id/photos/order` — `wisal-backend/src/modules/transfer/transfer.routes.ts:182`
- `POST /api/transfer/my-listings/:id/republish` — `wisal-backend/src/modules/transfer/transfer.routes.ts:189`
- `GET /api/transfer/my-listings/:id/access-requests` — `wisal-backend/src/modules/transfer/transfer.routes.ts:208`
- `DELETE /api/finance/requests/:id/documents/:docId` — `wisal-backend/src/modules/finance/finance.routes.ts:80`
- `POST /api/equip/my-resales/:id/photos` — `wisal-backend/src/modules/equip/equip.routes.ts:114`
- `DELETE /api/equip/my-resales/:id/photos/:photoId` — `wisal-backend/src/modules/equip/equip.routes.ts:139`
- `POST /api/equip/my-resales/:id/photos/order` — `wisal-backend/src/modules/equip/equip.routes.ts:145`
- `POST /api/equip/my-resales/:id/archive` — `wisal-backend/src/modules/equip/equip.routes.ts:151`
- `POST /api/equip/my-resales/:id/republish` — `wisal-backend/src/modules/equip/equip.routes.ts:157`
- `GET /api/account/organizations/:id/members` — `wisal-backend/src/modules/account/account.routes.ts:50`
- `POST /api/account/organizations/:id/members` — `wisal-backend/src/modules/account/account.routes.ts:54`
- `GET /api/account/organizations/:id/invitations` — `wisal-backend/src/modules/account/account.routes.ts:58`
- `POST /api/account/organizations/:id/invitations/:invitationId/resend` — `wisal-backend/src/modules/account/account.routes.ts:62`
- `DELETE /api/account/organizations/:id/invitations/:invitationId` — `wisal-backend/src/modules/account/account.routes.ts:66`
- `DELETE /api/account/organizations/:id/members/:memberId` — `wisal-backend/src/modules/account/account.routes.ts:70`
- `PUT /api/admin/cms/menus/:key` — `wisal-backend/src/modules/cms/cms.routes.ts:139`
- `POST /api/admin/cms/media` — `wisal-backend/src/modules/cms/cms.routes.ts:156`
- `GET /api/ads` — `wisal-backend/src/modules/ads/ads.routes.ts:32`
- `GET /api/ads/:id/click` — `wisal-backend/src/modules/ads/ads.routes.ts:63`
- `GET /api/admin/promotions/:id/stats` — `wisal-backend/src/modules/promotions/promotions.routes.ts:81`
- `GET /api/geo/neighborhoods/at` — `wisal-backend/src/modules/geo/geo.routes.ts:25`
- `GET /api/admin/geo/metrics` — `wisal-backend/src/modules/geo/geocoding.routes.ts:80`
- `GET /api/admin/geo/usage` — `wisal-backend/src/modules/geo/geocoding.routes.ts:84`
- `PUT /api/admin/geo/settings` — `wisal-backend/src/modules/geo/geocoding.routes.ts:102`
- `PUT /api/admin/supply/products/:id/images/order` — `wisal-backend/src/modules/supply/supply.routes.ts:260`
- `POST /api/admin/tags/reorder` — `wisal-backend/src/modules/tags/tags.routes.ts:67`
- `DELETE /api/admin/crm-labels/:id` — `wisal-backend/src/modules/tags/tags.routes.ts:104`
- `GET /api/admin/crm-labels/:target/:id` — `wisal-backend/src/modules/tags/tags.routes.ts:108`
- `POST /api/admin/content/listings/:id/attribution` — `wisal-backend/src/modules/admin-content/admin-content.routes.ts:86`
- `POST /api/admin/content/pages/:id/restore` — `wisal-backend/src/modules/admin-content/admin-content.routes.ts:204`
- `GET /api/admin/visuels/:id/variantes/:numero/apercu` — `wisal-backend/src/modules/visuels/visuels.routes.ts:57`
- `DELETE /api/admin/automations/:key/template/:variant` — `wisal-backend/src/modules/automations/automations.routes.ts:85`
- `GET /api/admin/automations/:key/sends` — `wisal-backend/src/modules/automations/automations.routes.ts:95`
