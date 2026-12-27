# Domaine : Immobilier dentaire

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@9e004aa, wisal-front@38a235e, wisal-admin@29e3551, wisal-Deploy@a676db1). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/immo`, `/api/favorites`, `/api/account/listings`, `/api/admin/moderation`, `/api/promotions`, `/api/admin/promotions` ; modules `immo`, `listings`, `moderation`, `promotions`, `geo`. Tout le reste est déduit du code.

## Vue d'ensemble

- 38 routes (11 d'administration), 10 tables propres, 23 pages du site, 7 écrans d'admin, 6 tâches, 123 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : promotion_exposures, listings, notifications, audit_logs, listing_promotions, reports, lead_events, leads, partners, lead_consents, lead_routing_rules, consent_texts, cabinet_project_events, project_forwards, staff_notifications, favorites, listing_photos, access_requests, payment_events, idempotency_keys, promotion_orders, payments.

## Pages du site

- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/candidats` — `wisal-front/src/app/candidats/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/espace/annonces` — `wisal-front/src/app/espace/annonces/page.tsx`
- `/espace/career/candidatures-recues/[id]` — `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx`
- `/espace/career/cvtheque` — `wisal-front/src/app/espace/career/cvtheque/page.tsx`
- `/espace/career/offres/[id]` — `wisal-front/src/app/espace/career/offres/[id]/page.tsx`
- `/espace/career/offres/nouvelle` — `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx`
- `/espace/career/offres` — `wisal-front/src/app/espace/career/offres/page.tsx`
- `/espace/career` — `wisal-front/src/app/espace/career/page.tsx`
- `/espace/cessions/[id]` — `wisal-front/src/app/espace/cessions/[id]/page.tsx`
- `/espace/cessions` — `wisal-front/src/app/espace/cessions/page.tsx`
- `/espace/favoris` — `wisal-front/src/app/espace/favoris/page.tsx`
- `/espace/reventes/[id]` — `wisal-front/src/app/espace/reventes/[id]/page.tsx`
- `/espace/reventes/nouvelle` — `wisal-front/src/app/espace/reventes/nouvelle/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`
- `/immo/annonce/[slug]` — `wisal-front/src/app/immo/annonce/[slug]/page.tsx`
- `/immo` — `wisal-front/src/app/immo/page.tsx`
- `/immo/publier` — `wisal-front/src/app/immo/publier/page.tsx`
- `/immo/type/[slug]` — `wisal-front/src/app/immo/type/[slug]/page.tsx`
- `/immo/ville/[city]` — `wisal-front/src/app/immo/ville/[city]/page.tsx`
- `/` — `wisal-front/src/app/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/annonces/page.tsx`
- `wisal-front/src/app/espace/favoris/page.tsx`
- `wisal-front/src/components/account/renew-banner.tsx`
- `wisal-front/src/components/immo/contact-panel.tsx`
- `wisal-front/src/components/immo/featured-beacons.tsx`
- `wisal-front/src/components/immo/report-button.tsx`
- `wisal-front/src/components/promotions/feature-listing.tsx`
- `wisal-front/src/components/publish/photo-manager.tsx`
- `wisal-front/src/components/publish/publish-wizard.tsx`
- `wisal-front/src/lib/immo/data.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`

## Écrans de l'admin

- `/career` — `wisal-admin/src/app/(admin)/career/page.tsx`
- `/immo` — `wisal-admin/src/app/(admin)/immo/page.tsx`
- `/moderation/a-attribuer` — `wisal-admin/src/app/(admin)/moderation/a-attribuer/page.tsx`
- `/moderation/a-la-une` — `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx`
- `/moderation/annonces` — `wisal-admin/src/app/(admin)/moderation/annonces/page.tsx`
- `/moderation/signalements` — `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx`
- `/transfer` — `wisal-admin/src/app/(admin)/transfer/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| POST | `/api/promotions/events` | aucune |  | `wisal-backend/src/modules/promotions/promotions.routes.ts:108` |
| GET | `/api/admin/moderation/listings` | obligatoire | can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:30` |
| POST | `/api/admin/moderation/listings/:id/decision` | obligatoire | can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:50` |
| POST | `/api/admin/moderation/listings/:id/feature` | obligatoire | can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:62` |
| POST | `/api/admin/moderation/listings/:id/contact-mode` | obligatoire | can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:70` |
| GET | `/api/admin/moderation/reports` | obligatoire | can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:74` |
| POST | `/api/admin/moderation/reports/:id` | obligatoire | can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:79` |
| GET | `/api/immo/meta` | aucune |  | `wisal-backend/src/modules/immo/immo.routes.ts:47` |
| GET | `/api/immo/listings` | aucune |  | `wisal-backend/src/modules/immo/immo.routes.ts:52` |
| GET | `/api/immo/barometer` | aucune |  | `wisal-backend/src/modules/immo/immo.routes.ts:61` |
| GET | `/api/immo/listings/:slug` | facultative |  | `wisal-backend/src/modules/immo/immo.routes.ts:74` |
| POST | `/api/immo/listings/:id/report` | facultative |  | `wisal-backend/src/modules/immo/immo.routes.ts:78` |
| POST | `/api/immo/listings/:id/contact` | facultative |  | `wisal-backend/src/modules/immo/immo.routes.ts:94` |
| GET | `/api/immo/listings/:id/phone` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:121` |
| POST | `/api/immo/listings/:id/favorite` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:125` |
| DELETE | `/api/immo/listings/:id/favorite` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:129` |
| GET | `/api/immo/my-listings` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:135` |
| POST | `/api/immo/my-listings` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:139` |
| PATCH | `/api/immo/my-listings/:id` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:148` |
| POST | `/api/immo/my-listings/:id/photos` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:154` |
| DELETE | `/api/immo/my-listings/:id/photos/:photoId` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:162` |
| POST | `/api/immo/my-listings/:id/photos/order` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:168` |
| POST | `/api/immo/my-listings/:id/submit` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:174` |
| POST | `/api/immo/my-listings/:id/renew` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:180` |
| POST | `/api/immo/my-listings/:id/archive` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:186` |
| POST | `/api/immo/my-listings/:id/republish` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:193` |
| DELETE | `/api/immo/my-listings/:id` | obligatoire |  | `wisal-backend/src/modules/immo/immo.routes.ts:200` |
| GET | `/api/favorites` | obligatoire |  | `wisal-backend/src/modules/listings/favorites.routes.ts:8` |
| GET | `/api/account/listings/:id` | obligatoire |  | `wisal-backend/src/modules/automations/automations.routes.ts:132` |
| POST | `/api/account/listings/:id/renew` | obligatoire |  | `wisal-backend/src/modules/automations/automations.routes.ts:137` |
| GET | `/api/admin/promotions` | obligatoire | can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:47` |
| POST | `/api/admin/promotions` | obligatoire | can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:59` |
| PATCH | `/api/admin/promotions/:id` | obligatoire | can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:73` |
| DELETE | `/api/admin/promotions/:id` | obligatoire | can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:76` |
| GET | `/api/admin/promotions/:id/stats` | obligatoire | can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:81` |
| GET | `/api/promotions/offers` | obligatoire |  | `wisal-backend/src/modules/promotions/promotions.routes.ts:18` |
| GET | `/api/promotions/mine` | obligatoire |  | `wisal-backend/src/modules/promotions/promotions.routes.ts:21` |
| POST | `/api/promotions/listings/:id/buy` | obligatoire |  | `wisal-backend/src/modules/promotions/promotions.routes.ts:24` |

## Services backend (fonctions appelées par les routes)

- recordExposures() — `wisal-backend/src/modules/promotions/promotions.service.ts:216`
- likeEscape() — `wisal-backend/src/modules/search/search.sql.ts:13`
- moderateListing() — `wisal-backend/src/modules/listings/listings.service.ts:241`
- featureFromModeration() — `wisal-backend/src/modules/promotions/promotions.service.ts:194`
- setContactMode() — `wisal-backend/src/modules/listings/listings.service.ts:702`
- audit() — `wisal-backend/src/modules/audit/audit.service.ts:14`
- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:111`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:135`
- searchListings() — `wisal-backend/src/modules/listings/listings.service.ts:518`
- toGeoFilters() — `wisal-backend/src/modules/geo/geo.schema.ts:158`
- priceBarometer() — `wisal-backend/src/modules/listings/listings.service.ts:754`
- getListingBySlug() — `wisal-backend/src/modules/listings/listings.service.ts:610`
- isExistenceProbe() — `wisal-backend/src/shared/middlewares/probe.ts:7`
- reportListing() — `wisal-backend/src/modules/listings/listings.service.ts:735`
- textOf() — `wisal-backend/src/modules/content/content.service.ts:147`
- contactListing() — `wisal-backend/src/modules/listings/listings.service.ts:660`
- revealPhone() — `wisal-backend/src/modules/listings/listings.service.ts:693`
- toggleFavorite() — `wisal-backend/src/modules/listings/listings.service.ts:711`
- myListings() — `wisal-backend/src/modules/listings/listings.service.ts:638`
- createListing() — `wisal-backend/src/modules/listings/listings.service.ts:113`
- updateListing() — `wisal-backend/src/modules/listings/listings.service.ts:194`
- addPhotos() — `wisal-backend/src/modules/listings/listings.service.ts:321`
- getListingOr404() — `wisal-backend/src/modules/listings/listings.service.ts:57`
- deletePhoto() — `wisal-backend/src/modules/listings/listings.service.ts:340`
- reorderPhotos() — `wisal-backend/src/modules/listings/listings.service.ts:352`
- submitListing() — `wisal-backend/src/modules/listings/listings.service.ts:218`
- renewListing() — `wisal-backend/src/modules/listings/listings.service.ts:272`
- archiveListing() — `wisal-backend/src/modules/listings/listings.service.ts:286`
- republishListing() — `wisal-backend/src/modules/listings/listings.delete.ts:281`
- deleteListing() — `wisal-backend/src/modules/listings/listings.delete.ts:174`
- listFavorites() — `wisal-backend/src/modules/listings/listings.service.ts:720`
- assertCanEdit() — `wisal-backend/src/modules/listings/listings.service.ts:67`
- listPromotions() — `wisal-backend/src/modules/promotions/promotions.service.ts:139`
- createPromotion() — `wisal-backend/src/modules/promotions/promotions.service.ts:80`
- envoiUnique() — `wisal-backend/src/shared/envoi-unique.ts:55`
- updatePromotion() — `wisal-backend/src/modules/promotions/promotions.service.ts:99`
- deletePromotion() — `wisal-backend/src/modules/promotions/promotions.service.ts:132`
- promotionStats() — `wisal-backend/src/modules/promotions/promotions.service.ts:184`
- onlineOffers() — `wisal-backend/src/modules/promotions/promotions.payments.ts:26`

## Tables et relations

- listings — `wisal-backend/src/db/schema.ts:523`
- listing_photos — `wisal-backend/src/db/schema.ts:615`
- favorites — `wisal-backend/src/db/schema.ts:637`
- reports — `wisal-backend/src/db/schema.ts:654`
- saved_searches — `wisal-backend/src/db/schema.ts:1035`
- listing_promotions — `wisal-backend/src/db/schema/notif.ts:109`
- promotion_exposures — `wisal-backend/src/db/schema/notif.ts:140`
- promotion_orders — `wisal-backend/src/db/schema/notif.ts:158`
- listing_prescreens — `wisal-backend/src/db/schema/automations.ts:96`
- neighborhoods — `wisal-backend/src/db/schema/geo.ts:9`

Clés étrangères :

- listing_prescreens.listing_id → listings
- listing_promotions.listing_id → listings
- listing_promotions.created_by_id → users
- promotion_exposures.promotion_id → listing_promotions
- promotion_orders.listing_id → listings
- promotion_orders.user_id → users
- listings.owner_id → users
- listings.organization_id → organizations
- listings.held_organization_id → organizations
- listing_photos.listing_id → listings
- favorites.user_id → users
- favorites.listing_id → listings
- reports.reporter_id → users
- saved_searches.user_id → users

## Droits

`can_moderate`, `can_manage_promotions`

## Tâches asynchrones

- `listing-lifecycle` (pattern: '0 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:65`
- `search-alerts` (pattern: '0 7 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:67`
- `promotions-expire` (every: 60 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:68`
- `career-reminders` (pattern: '0 9 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:69`
- `geo-reassign` (pattern: '30 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:71`
- `content-trash-purge` (pattern: '30 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:72`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/acces-croise.test.ts`
- API `wisal-backend/tests/accords-preuves.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/account.test.ts`
- API `wisal-backend/tests/admin-content.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/admin.test.ts`
- API `wisal-backend/tests/alertes-isolees.test.ts`
- API `wisal-backend/tests/alerts-newsletter-ads.test.ts`
- API `wisal-backend/tests/annonce-au-nom-de.test.ts`
- API `wisal-backend/tests/annonces-corbeille-une.test.ts`
- API `wisal-backend/tests/annonces-moderation.test.ts`
- API `wisal-backend/tests/annonces-suppression-verrous.test.ts`
- API `wisal-backend/tests/api-contrat.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/argent-paiements.test.ts`
- API `wisal-backend/tests/arret-api.test.ts`
- API `wisal-backend/tests/attente-suites.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/career-matching.test.ts`
- API `wisal-backend/tests/career.test.ts`
- API `wisal-backend/tests/cession-acces.test.ts`
- API `wisal-backend/tests/cession-prix-fuites.test.ts`
- API `wisal-backend/tests/cession-prix-masque.test.ts`
- API `wisal-backend/tests/cession-rattachement.test.ts`
- API `wisal-backend/tests/champs-effaces.test.ts`
- API `wisal-backend/tests/compte-photos.test.ts`
- API `wisal-backend/tests/compte-supprime.test.ts`
- API `wisal-backend/tests/compte-traces.test.ts`
- API `wisal-backend/tests/comptes-suites.test.ts`
- API `wisal-backend/tests/conservation.test.ts`
- API `wisal-backend/tests/content.test.ts`
- API `wisal-backend/tests/correctifs-a.test.ts`
- API `wisal-backend/tests/cv-acces-coupe.test.ts`
- API `wisal-backend/tests/demandes-suites.test.ts`
- API `wisal-backend/tests/demandes.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/documents-acces-relu.test.ts`
- API `wisal-backend/tests/envoi-suites.test.ts`
- API `wisal-backend/tests/envoi-unique.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/geo.test.ts`
- API `wisal-backend/tests/guest-contact.test.ts`
- API `wisal-backend/tests/identite-suites.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/images-variantes.test.ts`
- API `wisal-backend/tests/immo.test.ts`
- API `wisal-backend/tests/juridique-contact.test.ts`
- API `wisal-backend/tests/lot-b4-suites.test.ts`
- API `wisal-backend/tests/maps.test.ts`
- API `wisal-backend/tests/migrations-retour.test.ts`
- API `wisal-backend/tests/notif-featured.test.ts`
- API `wisal-backend/tests/pannes-services.test.ts`
- API `wisal-backend/tests/parcours/favoris.test.ts`
- API `wisal-backend/tests/parcours/lead-immo.test.ts`
- API `wisal-backend/tests/parcours/publication-annonce.test.ts`
- API `wisal-backend/tests/projet-cabinet.test.ts`
- API `wisal-backend/tests/projets-labo-comptes.test.ts`
- API `wisal-backend/tests/projets-suites.test.ts`
- API `wisal-backend/tests/promotion-capture.test.ts`
- API `wisal-backend/tests/rate-limit-internal.test.ts`
- API `wisal-backend/tests/recherche-equivalence.test.ts`
- API `wisal-backend/tests/recherche.test.ts`
- API `wisal-backend/tests/redis-panne-files.test.ts`
- API `wisal-backend/tests/refonte-visuelle.test.ts`
- API `wisal-backend/tests/requetes-paralleles.test.ts`
- API `wisal-backend/tests/reunion-lots.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/sauvegardes.test.ts`
- API `wisal-backend/tests/securite-accords.test.ts`
- API `wisal-backend/tests/securite.test.ts`
- API `wisal-backend/tests/seo-categories.test.ts`
- API `wisal-backend/tests/seo.test.ts`
- API `wisal-backend/tests/site-revalidate-listings.test.ts`
- API `wisal-backend/tests/stockage/indisponible.test.ts`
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
- e2e `wisal-backend/e2e/mesures/api.mjs`
- e2e `wisal-backend/e2e/mesures/comparer.mjs`
- e2e `wisal-backend/e2e/mesures/plans.mts`
- e2e `wisal-backend/e2e/mesures/recherche.mjs`
- e2e `wisal-backend/e2e/mesures/routes.mjs`
- e2e `wisal-backend/e2e/pannes/migrations.mjs`
- e2e `wisal-backend/e2e/pannes/pannes.mjs`
- e2e `wisal-backend/e2e/pannes/pdf.mjs`
- e2e `wisal-backend/e2e/parcours/2-demande.mjs`
- e2e `wisal-backend/e2e/parcours/3-immobilier.mjs`
- e2e `wisal-backend/e2e/parcours/4-cession.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- e2e `wisal-backend/e2e/parcours/lancer.mjs`
- e2e `wisal-backend/e2e/seed-e2e.mjs`
- e2e `wisal-backend/e2e/seed-transfer.mjs`
- site `wisal-front/src/app/espace/chargement-en-erreur.test.tsx`
- site `wisal-front/src/app/espace/favoris/page.test.tsx`
- site `wisal-front/src/app/espace/relecture.test.tsx`
- site `wisal-front/src/components/clavier.test.tsx`
- site `wisal-front/src/components/consents/accords.test.tsx`
- site `wisal-front/src/components/deconnexion.test.tsx`
- site `wisal-front/src/components/forms/form.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/immo/contact-panel.test.tsx`
- site `wisal-front/src/components/publish/envoi-photo.test.tsx`
- site `wisal-front/src/components/publish/photo-manager.test.tsx`
- site `wisal-front/src/components/publish/publish-as.test.tsx`
- site `wisal-front/src/lib/__tests__/cle-envoi.test.tsx`
- site `wisal-front/src/lib/__tests__/filtre-invalide.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/page-deplacee.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/__tests__/visiteur-panne.test.tsx`
- site `wisal-front/src/lib/publish/__tests__/clear.test.ts`
- site `wisal-front/src/lib/publish/__tests__/form.test.ts`
- site `wisal-front/src/lib/publish/__tests__/merge-draft.test.ts`

## Dépendances envers les autres domaines

- Cession et reprise (tables partagées : listings, listing_photos)
- Emploi (tables partagées : listings)

