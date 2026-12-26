# Domaine : Emploi

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@61544e3, wisal-front@8edc7f8, wisal-admin@1794fd1, wisal-Deploy@9891576). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/career`, `/api/admin/career` ; modules `career`. Tout le reste est déduit du code.

## Vue d'ensemble

- 39 routes (2 d'administration), 6 tables propres, 16 pages du site, 1 écrans d'admin, 4 tâches, 96 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : candidate_profiles, tag_links, audit_logs, documents, job_application_events, job_applications, listings, notifications, access_requests, payment_events, cv_unlocks, organization_recruiters, lead_events, leads, partners, lead_consents, lead_routing_rules, consent_texts, project_forwards, staff_notifications.

## Pages du site

- `/campus/evenements/[slug]` — `wisal-front/src/app/campus/evenements/[slug]/page.tsx`
- `/campus` — `wisal-front/src/app/campus/page.tsx`
- `/candidats` — `wisal-front/src/app/candidats/page.tsx`
- `/career/[slug]` — `wisal-front/src/app/career/[slug]/page.tsx`
- `/career/metier/[slug]` — `wisal-front/src/app/career/metier/[slug]/page.tsx`
- `/career` — `wisal-front/src/app/career/page.tsx`
- `/career/ville/[city]` — `wisal-front/src/app/career/ville/[city]/page.tsx`
- `/espace/career/candidatures` — `wisal-front/src/app/espace/career/candidatures/page.tsx`
- `/espace/career/candidatures-recues/[id]` — `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx`
- `/espace/career/cvtheque` — `wisal-front/src/app/espace/career/cvtheque/page.tsx`
- `/espace/career/offres/[id]` — `wisal-front/src/app/espace/career/offres/[id]/page.tsx`
- `/espace/career/offres/nouvelle` — `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx`
- `/espace/career/offres` — `wisal-front/src/app/espace/career/offres/page.tsx`
- `/espace/career` — `wisal-front/src/app/espace/career/page.tsx`
- `/espace/career/profil` — `wisal-front/src/app/espace/career/profil/page.tsx`
- `/espace/equipe` — `wisal-front/src/app/espace/equipe/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/components/account/team.tsx`
- `wisal-front/src/components/career/apply-panel.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx`
- `wisal-front/src/components/career/espace/hub.tsx`
- `wisal-front/src/components/career/espace/job-form.tsx`
- `wisal-front/src/components/career/espace/matching.tsx`
- `wisal-front/src/components/career/espace/my-applications.tsx`
- `wisal-front/src/components/career/espace/profile-editor.tsx`
- `wisal-front/src/components/career/espace/recruiter.tsx`
- `wisal-front/src/components/career/espace/use-meta.ts`
- `wisal-front/src/lib/career/data.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/career` — `wisal-admin/src/app/(admin)/career/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/career/meta` | aucune |  | `wisal-backend/src/modules/career/career.routes.ts:66` |
| GET | `/api/career/jobs` | aucune |  | `wisal-backend/src/modules/career/career.routes.ts:84` |
| GET | `/api/career/jobs/for-me` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:112` |
| GET | `/api/career/jobs/:slug` | facultative |  | `wisal-backend/src/modules/career/career.routes.ts:117` |
| GET | `/api/career/profile` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:125` |
| PUT | `/api/career/profile` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:130` |
| POST | `/api/career/profile/cv` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:140` |
| DELETE | `/api/career/profile/cv` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:145` |
| GET | `/api/career/profile/cv/link` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:150` |
| GET | `/api/career/profile/unlocks` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:156` |
| POST | `/api/career/jobs/:id/apply` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:160` |
| GET | `/api/career/jobs/:id/my-application` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:165` |
| GET | `/api/career/applications` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:169` |
| POST | `/api/career/applications/:id/withdraw` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:173` |
| GET | `/api/career/my-jobs` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:179` |
| POST | `/api/career/my-jobs` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:183` |
| GET | `/api/career/my-jobs/:id` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:192` |
| PATCH | `/api/career/my-jobs/:id` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:197` |
| POST | `/api/career/my-jobs/:id/submit` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:206` |
| POST | `/api/career/my-jobs/:id/renew` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:212` |
| POST | `/api/career/my-jobs/:id/archive` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:217` |
| POST | `/api/career/my-jobs/:id/republish` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:223` |
| DELETE | `/api/career/my-jobs/:id` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:230` |
| GET | `/api/career/my-jobs/:id/applications` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:238` |
| GET | `/api/career/my-jobs/:id/matches` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:250` |
| GET | `/api/career/recommended-jobs` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:256` |
| GET | `/api/career/received/:id` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:260` |
| POST | `/api/career/received/:id/status` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:264` |
| GET | `/api/career/received/:id/cv-link` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:268` |
| GET | `/api/career/candidates` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:273` |
| GET | `/api/career/candidates/:id` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:277` |
| POST | `/api/career/candidates/:id/unlock` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:281` |
| GET | `/api/career/candidates/:id/cv-link` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:285` |
| GET | `/api/career/organizations/:id/recruiters` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:290` |
| POST | `/api/career/organizations/:id/recruiters` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:294` |
| DELETE | `/api/career/organizations/:id/recruiters/:userId` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:299` |
| POST | `/api/career/assist` | obligatoire |  | `wisal-backend/src/modules/career/career.routes.ts:305` |
| GET | `/api/admin/career/cv-unlocks` | obligatoire | can_supervise_career | `wisal-backend/src/modules/career/career.routes.ts:390` |
| GET | `/api/admin/career/recruiters` | obligatoire | can_supervise_career | `wisal-backend/src/modules/career/career.routes.ts:393` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- getSetting() — `wisal-backend/src/modules/settings/settings.service.ts:575`
- searchListings() — `wisal-backend/src/modules/listings/listings.service.ts:513`
- suggestFor() — `wisal-backend/src/modules/tags/tags.service.ts:278`
- getListingBySlug() — `wisal-backend/src/modules/listings/listings.service.ts:564`
- tagsOfOne() — `wisal-backend/src/modules/tags/tags.service.ts:70`
- isExistenceProbe() — `wisal-backend/src/shared/middlewares/probe.ts:7`
- getProfile() — `wisal-backend/src/modules/career/career.service.ts:61`
- cvMeta() — `wisal-backend/src/modules/career/career.service.ts:105`
- resolveUserTags() — `wisal-backend/src/modules/tags/tags.service.ts:112`
- matchExisting() — `wisal-backend/src/modules/tags/tags.service.ts:266`
- upsertProfile() — `wisal-backend/src/modules/career/career.service.ts:66`
- setContentTags() — `wisal-backend/src/modules/tags/tags.service.ts:164`
- setProfileCv() — `wisal-backend/src/modules/career/career.service.ts:84`
- removeProfileCv() — `wisal-backend/src/modules/career/career.service.ts:98`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:354`
- myUnlocks() — `wisal-backend/src/modules/career/career.service.ts:489`
- apply() — `wisal-backend/src/modules/career/career.service.ts:119`
- myApplicationFor() — `wisal-backend/src/modules/career/career.service.ts:176`
- myApplications() — `wisal-backend/src/modules/career/career.service.ts:159`
- withdraw() — `wisal-backend/src/modules/career/career.service.ts:192`
- manageableJobs() — `wisal-backend/src/modules/career/career.service.ts:500`
- assertRecruiter() — `wisal-backend/src/modules/career/career.service.ts:51`
- createListing() — `wisal-backend/src/modules/listings/listings.service.ts:109`
- updateListing() — `wisal-backend/src/modules/listings/listings.service.ts:187`
- submitListing() — `wisal-backend/src/modules/listings/listings.service.ts:211`
- renewListing() — `wisal-backend/src/modules/listings/listings.service.ts:265`
- archiveListing() — `wisal-backend/src/modules/listings/listings.service.ts:279`
- republishListing() — `wisal-backend/src/modules/listings/listings.delete.ts:277`
- getListingOr404() — `wisal-backend/src/modules/listings/listings.service.ts:55`
- deleteListing() — `wisal-backend/src/modules/listings/listings.delete.ts:172`
- jobApplicationsFor() — `wisal-backend/src/modules/career/career.service.ts:225`
- matchingCandidates() — `wisal-backend/src/modules/career/career.matching.ts:53`
- jobsForCandidate() — `wisal-backend/src/modules/career/career.matching.ts:89`
- applicationForRecruiter() — `wisal-backend/src/modules/career/career.service.ts:264`
- setApplicationStatus() — `wisal-backend/src/modules/career/career.service.ts:288`
- applicationCvLink() — `wisal-backend/src/modules/career/career.service.ts:320`
- searchCandidates() — `wisal-backend/src/modules/career/career.service.ts:373`

## Tables et relations

- candidate_profiles — `wisal-backend/src/db/schema/career.ts:28`
- job_applications — `wisal-backend/src/db/schema/career.ts:61`
- job_application_events — `wisal-backend/src/db/schema/career.ts:90`
- cv_unlocks — `wisal-backend/src/db/schema/career.ts:109`
- organization_recruiters — `wisal-backend/src/db/schema/career.ts:158`
- listings — `wisal-backend/src/db/schema.ts:504`

Clés étrangères :

- candidate_profiles.user_id → users
- job_applications.listing_id → listings
- job_applications.candidate_id → users
- job_application_events.application_id → job_applications
- cv_unlocks.recruiter_id → users
- cv_unlocks.organization_id → organizations
- cv_unlocks.candidate_id → users
- organization_recruiters.organization_id → organizations
- organization_recruiters.user_id → users
- listings.owner_id → users
- listings.organization_id → organizations
- listings.held_organization_id → organizations

## Droits

`can_supervise_career`

## Tâches asynchrones

- `listing-lifecycle` (pattern: '0 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:62`
- `promotions-expire` (every: 60 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:65`
- `career-reminders` (pattern: '0 9 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:66`
- `geo-reassign` (pattern: '30 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:68`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:256`), PostgreSQL, Redis, OpenFGA.
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/accords-preuves.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/account.test.ts`
- API `wisal-backend/tests/admin-content.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/admin.test.ts`
- API `wisal-backend/tests/alertes-isolees.test.ts`
- API `wisal-backend/tests/alerts-newsletter-ads.test.ts`
- API `wisal-backend/tests/annonces-corbeille-une.test.ts`
- API `wisal-backend/tests/annonces-moderation.test.ts`
- API `wisal-backend/tests/annonces-suppression-verrous.test.ts`
- API `wisal-backend/tests/api-contrat.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/attente-suites.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/career-matching.test.ts`
- API `wisal-backend/tests/career.test.ts`
- API `wisal-backend/tests/cession-acces.test.ts`
- API `wisal-backend/tests/cession-prix-masque.test.ts`
- API `wisal-backend/tests/cession-rattachement.test.ts`
- API `wisal-backend/tests/champs-effaces.test.ts`
- API `wisal-backend/tests/compte-supprime.test.ts`
- API `wisal-backend/tests/comptes-suites.test.ts`
- API `wisal-backend/tests/conservation.test.ts`
- API `wisal-backend/tests/content.test.ts`
- API `wisal-backend/tests/correctifs-a.test.ts`
- API `wisal-backend/tests/demandes-suites.test.ts`
- API `wisal-backend/tests/demandes.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/emploi-retrait.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/geo.test.ts`
- API `wisal-backend/tests/guest-contact.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/images-variantes.test.ts`
- API `wisal-backend/tests/immo.test.ts`
- API `wisal-backend/tests/lot-b4-suites.test.ts`
- API `wisal-backend/tests/maps.test.ts`
- API `wisal-backend/tests/notif-featured.test.ts`
- API `wisal-backend/tests/parcours/favoris.test.ts`
- API `wisal-backend/tests/parcours/lead-immo.test.ts`
- API `wisal-backend/tests/parcours/publication-annonce.test.ts`
- API `wisal-backend/tests/projets-labo-comptes.test.ts`
- API `wisal-backend/tests/projets-suites.test.ts`
- API `wisal-backend/tests/promotion-capture.test.ts`
- API `wisal-backend/tests/rate-limit-internal.test.ts`
- API `wisal-backend/tests/recherche.test.ts`
- API `wisal-backend/tests/redis-panne-files.test.ts`
- API `wisal-backend/tests/refonte-visuelle.test.ts`
- API `wisal-backend/tests/requetes-paralleles.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/sauvegardes.test.ts`
- API `wisal-backend/tests/securite.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/seo.test.ts`
- API `wisal-backend/tests/site-revalidate-listings.test.ts`
- API `wisal-backend/tests/stockage/stockage.test.ts`
- API `wisal-backend/tests/structure-simultanee.test.ts`
- API `wisal-backend/tests/structures-depart.test.ts`
- API `wisal-backend/tests/taches-fond.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/taxonomy.test.ts`
- API `wisal-backend/tests/transfer.test.ts`
- API `wisal-backend/tests/unit.test.ts`
- API `wisal-backend/tests/worker-fumee.test.ts`
- e2e `wisal-backend/e2e/audit-axe-juridique.mjs`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-admin.mjs`
- e2e `wisal-backend/e2e/e2e-automatisations.mjs`
- e2e `wisal-backend/e2e/e2e-backlog-final.mjs`
- e2e `wisal-backend/e2e/e2e-backlog.mjs`
- e2e `wisal-backend/e2e/e2e-career.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-espace-annonces.mjs`
- e2e `wisal-backend/e2e/e2e-featured.mjs`
- e2e `wisal-backend/e2e/e2e-juridique.mjs`
- e2e `wisal-backend/e2e/e2e-maps.mjs`
- e2e `wisal-backend/e2e/e2e-reliquats-4-admin.mjs`
- e2e `wisal-backend/e2e/e2e-reliquats-4.mjs`
- e2e `wisal-backend/e2e/e2e-statistiques.mjs`
- e2e `wisal-backend/e2e/e2e-stockage.mjs`
- e2e `wisal-backend/e2e/e2e-tags.mjs`
- e2e `wisal-backend/e2e/e2e-transfer.mjs`
- e2e `wisal-backend/e2e/lcp-statistiques.mjs`
- e2e `wisal-backend/e2e/lib-audit.mjs`
- e2e `wisal-backend/e2e/parcours/2-demande.mjs`
- e2e `wisal-backend/e2e/parcours/3-immobilier.mjs`
- e2e `wisal-backend/e2e/parcours/4-cession.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- e2e `wisal-backend/e2e/parcours/lancer.mjs`
- e2e `wisal-backend/e2e/seed-e2e.mjs`
- e2e `wisal-backend/e2e/seed-transfer.mjs`
- site `wisal-front/src/app/espace/panne-saisie.test.tsx`
- site `wisal-front/src/components/account/team.test.tsx`
- site `wisal-front/src/components/career/apply-panel.test.tsx`
- site `wisal-front/src/components/career/espace/profile-editor.test.tsx`
- site `wisal-front/src/components/career/espace/recruiter.test.tsx`
- site `wisal-front/src/components/career/job-card.test.tsx`
- site `wisal-front/src/components/forms/form.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/publish/publish-as.test.tsx`
- site `wisal-front/src/lib/__tests__/apply-anchor.test.ts`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/career/__tests__/format.test.ts`

## Dépendances envers les autres domaines

- Immobilier dentaire (tables partagées : listings)
- Cession et reprise (tables partagées : listings)

