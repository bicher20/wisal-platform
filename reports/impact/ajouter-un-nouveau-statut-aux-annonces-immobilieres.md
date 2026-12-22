# CHANGE IMPACT REPORT

Généré le 2026-12-22 sur les commits : wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c.

> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.

## Requested change

« Ajouter un nouveau statut aux annonces immobilières »

Domaines reconnus : immobilier · notions : statut.

## Business domains involved

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | Immobilier dentaire | `config/domaines.json` | mot-clé « immobili » dans la demande |

## Directly affected files

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | geo.service.ts | `wisal-backend/src/modules/geo/geo.service.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | listings.delete.ts | `wisal-backend/src/modules/listings/listings.delete.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | listings.revalidate.ts | `wisal-backend/src/modules/listings/listings.revalidate.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | listings.service.ts | `wisal-backend/src/modules/listings/listings.service.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | moderation.routes.ts | `wisal-backend/src/modules/moderation/moderation.routes.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | promotions.payments.ts | `wisal-backend/src/modules/promotions/promotions.payments.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | promotions.service.ts | `wisal-backend/src/modules/promotions/promotions.service.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | geo.schema.ts | `wisal-backend/src/modules/geo/geo.schema.ts` | service métier d'une route du domaine |
| VERIFIED | promotions.routes.ts | `wisal-backend/src/modules/promotions/promotions.routes.ts` | routes du domaine concernées |
| VERIFIED | immo.routes.ts | `wisal-backend/src/modules/immo/immo.routes.ts` | routes du domaine concernées |
| VERIFIED | favorites.routes.ts | `wisal-backend/src/modules/listings/favorites.routes.ts` | routes du domaine concernées |
| VERIFIED | geo.routes.ts | `wisal-backend/src/modules/geo/geo.routes.ts` | routes du domaine concernées |
| VERIFIED | leads.schema.ts | `wisal-backend/src/modules/leads/leads.schema.ts` | validation Zod des routes du domaine (promotions.routes.ts) |
| VERIFIED | immo.schema.ts | `wisal-backend/src/modules/immo/immo.schema.ts` | validation Zod des routes du domaine (immo.routes.ts) |
| VERIFIED | schéma Drizzle de listings | `wisal-backend/src/db/schema.ts:486` | déclaration pgTable |
| VERIFIED | schéma Drizzle de reports | `wisal-backend/src/db/schema.ts:593` | déclaration pgTable |
| VERIFIED | schéma Drizzle de listing_promotions | `wisal-backend/src/db/schema/notif.ts:107` | déclaration pgTable |
| VERIFIED | schéma Drizzle de promotion_orders | `wisal-backend/src/db/schema/notif.ts:156` | déclaration pgTable |

## Indirectly affected components

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | account.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/account/account.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | admin-content.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/admin-content/admin-content.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | automations.rules.ts écrit la table (autre domaine) | `wisal-backend/src/modules/automations/automations.rules.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | career.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/career/career.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | demo.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/demo/demo.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | page /career/[slug] | `wisal-front/src/app/career/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/cvtheque | `wisal-front/src/app/espace/career/cvtheque/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career | `wisal-front/src/app/espace/career/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/candidatures | `wisal-front/src/app/espace/career/candidatures/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/candidatures-recues/[id] | `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/nouvelle | `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres | `wisal-front/src/app/espace/career/offres/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/[id] | `wisal-front/src/app/espace/career/offres/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/annonce/[slug] | `wisal-front/src/app/immo/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/dossier/[id] | `wisal-front/src/app/transfer/dossier/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/annonce/[slug] | `wisal-front/src/app/transfer/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /campus/evenements/[slug] | `wisal-front/src/app/campus/evenements/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /campus | `wisal-front/src/app/campus/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career/metier/[slug] | `wisal-front/src/app/career/metier/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career | `wisal-front/src/app/career/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career/ville/[city] | `wisal-front/src/app/career/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-front/src/app/immo/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/type/[slug] | `wisal-front/src/app/immo/type/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/ville/[city] | `wisal-front/src/app/immo/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy/theme/[slug] | `wisal-front/src/app/academy/theme/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /equip/categorie/[slug] | `wisal-front/src/app/equip/categorie/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ville/[city] | `wisal-front/src/app/transfer/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /villes | `wisal-front/src/app/villes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /tags/[slug] | `wisal-front/src/app/tags/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ceder | `wisal-front/src/app/transfer/ceder/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer | `wisal-front/src/app/transfer/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /build/devis | `wisal-front/src/app/build/devis/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /design/projet | `wisal-front/src/app/design/projet/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/reventes/nouvelle | `wisal-front/src/app/espace/reventes/nouvelle/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/reventes/[id] | `wisal-front/src/app/espace/reventes/[id]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo/publier | `wisal-front/src/app/immo/publier/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /apercu | `wisal-front/src/app/apercu/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /finance | `wisal-front/src/app/finance/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page / | `wisal-front/src/app/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /lab | `wisal-front/src/app/lab/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /supply | `wisal-front/src/app/supply/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /academy/[slug] | `wisal-front/src/app/academy/[slug]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /candidats | `wisal-front/src/app/candidats/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /build | `wisal-front/src/app/build/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /design | `wisal-front/src/app/design/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /media/guides/[slug] | `wisal-front/src/app/media/guides/[slug]/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /media/[slug] | `wisal-front/src/app/media/[slug]/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /utilisateurs | `wisal-admin/src/app/(admin)/utilisateurs/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-admin/src/app/(admin)/immo/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy | `wisal-admin/src/app/(admin)/academy/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /moderation/annonces | `wisal-admin/src/app/(admin)/moderation/annonces/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | admin.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/admin/admin.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | admin-accounts.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/admin-content/admin-accounts.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | admin-ops.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/admin-content/admin-ops.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | automations.ops.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/automations/automations.ops.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | automations.reactivation.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/automations/automations.reactivation.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | career.matching.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/career/career.matching.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | career.routes.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/career/career.routes.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | cms.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/cms/cms.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | designbuild.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/designbuild/designbuild.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |

… et 4 autre(s) (voir le JSON : `reports/impact/*.json`).

## Frontend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/immo/my-listings | `wisal-front/src/app/espace/annonces/page.tsx:20` | appel clientFetch → GET /api/immo/my-listings |
| VERIFIED | GET /api/favorites | `wisal-front/src/app/espace/favoris/page.tsx:24` | appel clientFetch → GET /api/favorites |
| VERIFIED | GET /api/favorites | `wisal-front/src/app/espace/page.tsx:18` | appel clientFetch → GET /api/favorites |
| VERIFIED | GET /api/account/listings/:p | `wisal-front/src/components/account/renew-banner.tsx:24` | appel clientFetch → GET /api/account/listings/:id |
| VERIFIED | POST /api/account/listings/:p/renew | `wisal-front/src/components/account/renew-banner.tsx:26` | appel clientFetch → POST /api/account/listings/:id/renew |
| VERIFIED | POST /api/immo/listings/:p/contact | `wisal-front/src/components/immo/contact-panel.tsx:30` | appel clientFetch → POST /api/immo/listings/:id/contact |
| VERIFIED | GET /api/favorites | `wisal-front/src/components/immo/contact-panel.tsx:96` | appel clientFetch → GET /api/favorites |
| VERIFIED | POST /api/immo/listings/:p/report | `wisal-front/src/components/immo/report-button.tsx:30` | appel clientFetch → POST /api/immo/listings/:id/report |
| VERIFIED | GET /api/promotions/mine | `wisal-front/src/components/promotions/feature-listing.tsx:22` | appel clientFetch → GET /api/promotions/mine |
| VERIFIED | POST /api/promotions/listings/:p/buy | `wisal-front/src/components/promotions/feature-listing.tsx:54` | appel clientFetch → POST /api/promotions/listings/:id/buy |
| VERIFIED | GET /api/immo/listings/:p | `wisal-front/src/components/publish/publish-wizard.tsx:92` | appel clientFetch → GET /api/immo/listings/:slug |
| VERIFIED | PATCH /api/immo/my-listings/:p | `wisal-front/src/components/publish/publish-wizard.tsx:176` | appel clientFetch → PATCH /api/immo/my-listings/:id |
| VERIFIED | POST /api/immo/my-listings | `wisal-front/src/components/publish/publish-wizard.tsx:219` | appel clientFetch → POST /api/immo/my-listings |
| VERIFIED | POST /api/immo/my-listings/:p/submit | `wisal-front/src/components/publish/publish-wizard.tsx:273` | appel clientFetch → POST /api/immo/my-listings/:id/submit |
| VERIFIED | GET /api/immo/listings | `wisal-front/src/lib/immo/data.ts:33` | appel serverGet → GET /api/immo/listings |
| VERIFIED | GET /api/immo/listings/:p | `wisal-front/src/lib/immo/data.ts:48` | appel serverGet → GET /api/immo/listings/:slug |
| INFERRED | ? /api/immo/my-listings | `wisal-front/src/app/espace/annonces/page.tsx:22` | appel useAdActions → GET /api/immo/my-listings, POST /api/immo/my-listings |
| INFERRED | DELETE /api/immo/listings/:p/favorite | `wisal-front/src/app/espace/favoris/page.tsx:26` | appel clientFetch → DELETE /api/immo/listings/:id/favorite |
| INFERRED | GET /api/immo/listings/:p/phone | `wisal-front/src/components/immo/contact-panel.tsx:36` | appel clientFetch → GET /api/immo/listings/:id/phone |
| INFERRED | ? /api/immo/listings/:p/favorite | `wisal-front/src/components/immo/contact-panel.tsx:100` | appel clientFetch → POST /api/immo/listings/:id/favorite, DELETE /api/immo/listings/:id/favorite |
| INFERRED | POST /api/immo/listings | `wisal-front/src/components/immo/contact-panel.tsx:151` | appel clientFetch → POST /api/immo/listings/:id/report, POST /api/immo/listings/:id/contact, POST /api/immo/listings/:id/favorite |
| INFERRED | ? /api/promotions/events | `wisal-front/src/components/immo/featured-beacons.tsx:11` | appel littéral → POST /api/promotions/events |
| INFERRED | ? /api/immo/my-listings/:p | `wisal-front/src/components/publish/photo-manager.tsx:33` | appel littéral → PATCH /api/immo/my-listings/:id, DELETE /api/immo/my-listings/:id |
| INFERRED | ? /api/immo/listings/:p | `wisal-front/src/lib/seo/not-found-proxy.ts:28` | appel littéral → GET /api/immo/listings/:slug |
| VERIFIED | page /espace/annonces | `wisal-front/src/app/espace/annonces/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/cessions/demandes | `wisal-front/src/app/espace/cessions/demandes/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/cessions | `wisal-front/src/app/espace/cessions/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/cessions/[id] | `wisal-front/src/app/espace/cessions/[id]/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/demandes | `wisal-front/src/app/espace/demandes/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/favoris | `wisal-front/src/app/espace/favoris/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace | `wisal-front/src/app/espace/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/profil | `wisal-front/src/app/espace/profil/page.tsx` | appelle l'API directement |
| VERIFIED | page /career/[slug] | `wisal-front/src/app/career/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/cvtheque | `wisal-front/src/app/espace/career/cvtheque/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career | `wisal-front/src/app/espace/career/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/candidatures | `wisal-front/src/app/espace/career/candidatures/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/candidatures-recues/[id] | `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/nouvelle | `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres | `wisal-front/src/app/espace/career/offres/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/[id] | `wisal-front/src/app/espace/career/offres/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/annonce/[slug] | `wisal-front/src/app/immo/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/dossier/[id] | `wisal-front/src/app/transfer/dossier/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/annonce/[slug] | `wisal-front/src/app/transfer/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /campus/evenements/[slug] | `wisal-front/src/app/campus/evenements/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /campus | `wisal-front/src/app/campus/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career/metier/[slug] | `wisal-front/src/app/career/metier/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career | `wisal-front/src/app/career/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career/ville/[city] | `wisal-front/src/app/career/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-front/src/app/immo/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/type/[slug] | `wisal-front/src/app/immo/type/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/ville/[city] | `wisal-front/src/app/immo/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy/theme/[slug] | `wisal-front/src/app/academy/theme/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /equip/categorie/[slug] | `wisal-front/src/app/equip/categorie/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ville/[city] | `wisal-front/src/app/transfer/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /villes | `wisal-front/src/app/villes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /tags/[slug] | `wisal-front/src/app/tags/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ceder | `wisal-front/src/app/transfer/ceder/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer | `wisal-front/src/app/transfer/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /build/devis | `wisal-front/src/app/build/devis/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /design/projet | `wisal-front/src/app/design/projet/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |

… et 90 autre(s) (voir le JSON : `reports/impact/*.json`).

## Backend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | geoConditions() — référence listings | `wisal-backend/src/modules/geo/geo.service.ts:31` | référence directe à la table (module du domaine) |
| VERIFIED | distanceOrder() — référence listings | `wisal-backend/src/modules/geo/geo.service.ts:55` | référence directe à la table (module du domaine) |
| VERIFIED | listNeighborhoods() — référence listings | `wisal-backend/src/modules/geo/geo.service.ts:73` | référence directe à la table (module du domaine) |
| VERIFIED | reassignNeighborhoods() — référence listings | `wisal-backend/src/modules/geo/geo.service.ts:101` | référence directe à la table (module du domaine) |
| VERIFIED | listingDeletability() — lit listingPromotions | `wisal-backend/src/modules/listings/listings.delete.ts:67` | référence directe à la table (module du domaine) |
| VERIFIED | listingDeletability() — lit promotionOrders | `wisal-backend/src/modules/listings/listings.delete.ts:67` | référence directe à la table (module du domaine) |
| VERIFIED | cancelUnpaidPromotionOrders() — écrit/lit promotionOrders | `wisal-backend/src/modules/listings/listings.delete.ts:137` | référence directe à la table (module du domaine) |
| VERIFIED | deleteListing() — écrit/lit listings | `wisal-backend/src/modules/listings/listings.delete.ts:165` | référence directe à la table (module du domaine) |
| VERIFIED | republishListing() — écrit listings | `wisal-backend/src/modules/listings/listings.delete.ts:258` | référence directe à la table (module du domaine) |
| VERIFIED | revalidateListingIds() — lit listings | `wisal-backend/src/modules/listings/listings.revalidate.ts:17` | référence directe à la table (module du domaine) |
| VERIFIED | getListingOr404() — lit listings | `wisal-backend/src/modules/listings/listings.service.ts:47` | référence directe à la table (module du domaine) |
| VERIFIED | createListing() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:95` | référence directe à la table (module du domaine) |
| VERIFIED | updateListing() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:155` | référence directe à la table (module du domaine) |
| VERIFIED | submitListing() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:171` | référence directe à la table (module du domaine) |
| VERIFIED | moderateListingTx() — écrit/lit listings | `wisal-backend/src/modules/listings/listings.service.ts:195` | référence directe à la table (module du domaine) |
| VERIFIED | renewListing() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:218` | référence directe à la table (module du domaine) |
| VERIFIED | archiveListing() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:226` | référence directe à la table (module du domaine) |
| VERIFIED | addPhotos() — référence listings | `wisal-backend/src/modules/listings/listings.service.ts:235` | référence directe à la table (module du domaine) |
| VERIFIED | isLive() — référence listings | `wisal-backend/src/modules/listings/listings.service.ts:279` | référence directe à la table (module du domaine) |
| VERIFIED | searchConditions() — référence listings | `wisal-backend/src/modules/listings/listings.service.ts:357` | référence directe à la table (module du domaine) |
| VERIFIED | searchListings() — lit listings | `wisal-backend/src/modules/listings/listings.service.ts:392` | référence directe à la table (module du domaine) |
| VERIFIED | getListingBySlug() — écrit/lit listings | `wisal-backend/src/modules/listings/listings.service.ts:440` | référence directe à la table (module du domaine) |
| VERIFIED | myListings() — lit listings | `wisal-backend/src/modules/listings/listings.service.ts:467` | référence directe à la table (module du domaine) |
| VERIFIED | contactListing() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:489` | référence directe à la table (module du domaine) |
| VERIFIED | setContactMode() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:523` | référence directe à la table (module du domaine) |
| VERIFIED | listFavorites() — lit listings | `wisal-backend/src/modules/listings/listings.service.ts:536` | référence directe à la table (module du domaine) |
| VERIFIED | reportListing() — écrit reports | `wisal-backend/src/modules/listings/listings.service.ts:547` | référence directe à la table (module du domaine) |
| VERIFIED | priceBarometer() — lit listings | `wisal-backend/src/modules/listings/listings.service.ts:556` | référence directe à la table (module du domaine) |
| VERIFIED | runListingLifecycle() — écrit listings | `wisal-backend/src/modules/listings/listings.service.ts:576` | référence directe à la table (module du domaine) |
| VERIFIED | listQuery() — lit listings | `wisal-backend/src/modules/moderation/moderation.routes.ts:20` | référence directe à la table (module du domaine) |
| VERIFIED | listQuery() — écrit/lit reports | `wisal-backend/src/modules/moderation/moderation.routes.ts:20` | référence directe à la table (module du domaine) |
| VERIFIED | nextStart() — lit listingPromotions | `wisal-backend/src/modules/promotions/promotions.payments.ts:30` | référence directe à la table (module du domaine) |
| VERIFIED | buyPromotion() — lit listings | `wisal-backend/src/modules/promotions/promotions.payments.ts:39` | référence directe à la table (module du domaine) |
| VERIFIED | buyPromotion() — écrit promotionOrders | `wisal-backend/src/modules/promotions/promotions.payments.ts:39` | référence directe à la table (module du domaine) |
| VERIFIED | myPromotionOrders() — écrit/lit listingPromotions | `wisal-backend/src/modules/promotions/promotions.payments.ts:67` | référence directe à la table (module du domaine) |
| VERIFIED | myPromotionOrders() — lit listings | `wisal-backend/src/modules/promotions/promotions.payments.ts:67` | référence directe à la table (module du domaine) |
| VERIFIED | myPromotionOrders() — écrit/lit promotionOrders | `wisal-backend/src/modules/promotions/promotions.payments.ts:67` | référence directe à la table (module du domaine) |
| VERIFIED | isPromotionLive() — référence listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:19` | référence directe à la table (module du domaine) |
| VERIFIED | isPromotionLive() — référence listings | `wisal-backend/src/modules/promotions/promotions.service.ts:19` | référence directe à la table (module du domaine) |
| VERIFIED | pickFeatured() — lit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:55` | référence directe à la table (module du domaine) |
| VERIFIED | pickFeatured() — lit listings | `wisal-backend/src/modules/promotions/promotions.service.ts:55` | référence directe à la table (module du domaine) |
| VERIFIED | assertEligible() — lit listings | `wisal-backend/src/modules/promotions/promotions.service.ts:71` | référence directe à la table (module du domaine) |
| VERIFIED | createPromotion() — écrit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:79` | référence directe à la table (module du domaine) |
| VERIFIED | getPromotionOr404() — lit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:92` | référence directe à la table (module du domaine) |
| VERIFIED | updatePromotion() — écrit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:98` | référence directe à la table (module du domaine) |
| VERIFIED | deletePromotion() — écrit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:126` | référence directe à la table (module du domaine) |
| VERIFIED | listPromotions() — lit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:133` | référence directe à la table (module du domaine) |
| VERIFIED | listPromotions() — lit listings | `wisal-backend/src/modules/promotions/promotions.service.ts:133` | référence directe à la table (module du domaine) |
| VERIFIED | featureFromModeration() — écrit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:188` | référence directe à la table (module du domaine) |
| VERIFIED | recordExposures() — lit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:210` | référence directe à la table (module du domaine) |
| VERIFIED | endStalePromotions() — écrit listingPromotions | `wisal-backend/src/modules/promotions/promotions.service.ts:236` | référence directe à la table (module du domaine) |
| VERIFIED | endStalePromotions() — référence listings | `wisal-backend/src/modules/promotions/promotions.service.ts:236` | référence directe à la table (module du domaine) |
| VERIFIED | recordExposures() appelée par POST /api/promotions/events | `wisal-backend/src/modules/promotions/promotions.service.ts:210` | appel direct depuis le handler de la route |
| VERIFIED | featureFromModeration() appelée par POST /api/admin/moderation/listings/:id/feature | `wisal-backend/src/modules/promotions/promotions.service.ts:188` | appel direct depuis le handler de la route |
| VERIFIED | setContactMode() appelée par POST /api/admin/moderation/listings/:id/contact-mode | `wisal-backend/src/modules/listings/listings.service.ts:523` | appel direct depuis le handler de la route |
| VERIFIED | searchListings() appelée par GET /api/immo/listings | `wisal-backend/src/modules/listings/listings.service.ts:392` | appel direct depuis le handler de la route |
| VERIFIED | toGeoFilters() appelée par GET /api/immo/listings | `wisal-backend/src/modules/geo/geo.schema.ts:158` | appel direct depuis le handler de la route |
| VERIFIED | priceBarometer() appelée par GET /api/immo/barometer | `wisal-backend/src/modules/listings/listings.service.ts:556` | appel direct depuis le handler de la route |
| VERIFIED | getListingBySlug() appelée par GET /api/immo/listings/:slug | `wisal-backend/src/modules/listings/listings.service.ts:440` | appel direct depuis le handler de la route |
| VERIFIED | reportListing() appelée par POST /api/immo/listings/:id/report | `wisal-backend/src/modules/listings/listings.service.ts:547` | appel direct depuis le handler de la route |

… et 319 autre(s) (voir le JSON : `reports/impact/*.json`).

## Admin impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/admin/moderation/listings | `wisal-admin/src/app/(admin)/career/page.tsx:133` | appel api → GET /api/admin/moderation/listings |
| VERIFIED | PATCH /api/admin/promotions/:p | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:47` | appel api → PATCH /api/admin/promotions/:id |
| VERIFIED | POST /api/admin/promotions | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:47` | appel api → POST /api/admin/promotions |
| VERIFIED | PATCH /api/admin/promotions/:p | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:91` | appel api → PATCH /api/admin/promotions/:id |
| VERIFIED | DELETE /api/admin/promotions/:p | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:92` | appel api → DELETE /api/admin/promotions/:id |
| VERIFIED | GET /api/admin/promotions | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:108` | appel api → GET /api/admin/promotions |
| VERIFIED | POST /api/admin/moderation/reports/:p | `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx:18` | appel api → POST /api/admin/moderation/reports/:id |
| VERIFIED | GET /api/admin/moderation/reports | `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx:32` | appel api → GET /api/admin/moderation/reports |
| VERIFIED | GET /api/geo/neighborhoods | `wisal-admin/src/app/(admin)/quartiers/page.tsx:112` | appel api → GET /api/geo/neighborhoods |
| VERIFIED | POST /api/admin/geo/neighborhoods/reassign | `wisal-admin/src/app/(admin)/quartiers/page.tsx:114` | appel api → POST /api/admin/geo/neighborhoods/reassign |
| VERIFIED | GET /api/admin/geo/neighborhoods | `wisal-admin/src/app/(admin)/quartiers/page.tsx:143` | appel api → GET /api/admin/geo/neighborhoods |
| VERIFIED | GET /api/admin/moderation/listings | `wisal-admin/src/app/(admin)/transfer/page.tsx:90` | appel api → GET /api/admin/moderation/listings |
| VERIFIED | POST /api/admin/moderation/listings/:p/feature | `wisal-admin/src/components/rubrics/listings-moderation.tsx:31` | appel api → POST /api/admin/moderation/listings/:id/feature |
| VERIFIED | POST /api/admin/moderation/listings/:p/contact-mode | `wisal-admin/src/components/rubrics/listings-moderation.tsx:32` | appel api → POST /api/admin/moderation/listings/:id/contact-mode |
| VERIFIED | GET /api/admin/moderation/listings | `wisal-admin/src/components/rubrics/listings-moderation.tsx:147` | appel api → GET /api/admin/moderation/listings |
| INFERRED | GET /api/:p/listings | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:33` | appel api → GET /api/immo/listings, GET /api/transfer/listings, GET /api/tags/:slug |
| INFERRED | PATCH /api/admin/geo/neighborhoods/:p | `wisal-admin/src/app/(admin)/quartiers/page.tsx:31` | appel api → PATCH /api/admin/geo/neighborhoods/:id |
| INFERRED | POST /api/admin/geo/neighborhoods | `wisal-admin/src/app/(admin)/quartiers/page.tsx:31` | appel api → POST /api/admin/geo/neighborhoods |
| INFERRED | DELETE /api/admin/geo/neighborhoods/:p | `wisal-admin/src/app/(admin)/quartiers/page.tsx:35` | appel api → DELETE /api/admin/geo/neighborhoods/:id |
| INFERRED | POST /api/admin/moderation/listings/:p/decision | `wisal-admin/src/components/rubrics/listings-moderation.tsx:26` | appel api → POST /api/admin/moderation/listings/:id/decision |
| VERIFIED | page /career | `wisal-admin/src/app/(admin)/career/page.tsx` | appelle l'API directement |
| VERIFIED | page /cms/referencement | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx` | appelle l'API directement |
| VERIFIED | page /corbeille | `wisal-admin/src/app/(admin)/corbeille/page.tsx` | appelle l'API directement |
| VERIFIED | page /donnees-exemple | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx` | appelle l'API directement |
| VERIFIED | page /moderation/a-la-une | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx` | appelle l'API directement |
| VERIFIED | page /moderation/signalements | `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx` | appelle l'API directement |
| VERIFIED | page / | `wisal-admin/src/app/(admin)/page.tsx` | appelle l'API directement |
| VERIFIED | page /quartiers | `wisal-admin/src/app/(admin)/quartiers/page.tsx` | appelle l'API directement |
| VERIFIED | page /transfer | `wisal-admin/src/app/(admin)/transfer/page.tsx` | appelle l'API directement |
| VERIFIED | page /utilisateurs | `wisal-admin/src/app/(admin)/utilisateurs/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-admin/src/app/(admin)/immo/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /academy | `wisal-admin/src/app/(admin)/academy/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /moderation/annonces | `wisal-admin/src/app/(admin)/moderation/annonces/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| INFERRED | module importé par page.tsx (types, formulaire ou conversion des données) | `wisal-admin/src/components/rubrics/area-preview.tsx` | dépendance d'un consommateur, dans un dossier du domaine |
| INFERRED | cite rubric (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/immo/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite rubric, status, status, kind, status, status (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite status, status, status, status (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/moderation/signalements/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite rubric, status, contactMode, status, status, status (type, filtre, badge ou formulaire) | `wisal-admin/src/components/rubrics/listings-moderation.tsx` | dossier du domaine + nom de colonne |
| VERIFIED | GET /api/admin/demo-data | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:36` | appel api → GET /api/admin/demo-data |
| VERIFIED | POST /api/admin/demo-data/purge | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:39` | appel api → POST /api/admin/demo-data/purge |
| VERIFIED | GET /api/admin/overview | `wisal-admin/src/app/(admin)/page.tsx:15` | appel api → GET /api/admin/overview |
| VERIFIED | GET /api/admin/transfer/access-requests | `wisal-admin/src/app/(admin)/transfer/page.tsx:44` | appel api → GET /api/admin/transfer/access-requests |
| VERIFIED | POST /api/admin/content/listings/bulk | `wisal-admin/src/components/content/content-listings.tsx:64` | appel api → POST /api/admin/content/listings/bulk |
| VERIFIED | GET /api/admin/content/listings | `wisal-admin/src/components/content/content-listings.tsx:117` | appel api → GET /api/admin/content/listings |
| VERIFIED | POST /api/admin/content/listings | `wisal-admin/src/components/content/listing-editor.tsx:209` | appel api → POST /api/admin/content/listings |
| VERIFIED | DELETE /api/admin/content/listings/:p/photos/:p | `wisal-admin/src/components/content/listing-editor.tsx:234` | appel api → DELETE /api/admin/content/listings/:id/photos/:photoId |
| VERIFIED | POST /api/admin/content/listings/:p/photos/order | `wisal-admin/src/components/content/listing-editor.tsx:235` | appel api → POST /api/admin/content/listings/:id/photos/order |
| VERIFIED | POST /api/admin/content/listings/:p/photos | `wisal-admin/src/components/content/listing-editor.tsx:253` | appel api → POST /api/admin/content/listings/:id/photos |
| VERIFIED | POST /api/admin/content/listings/:p/status | `wisal-admin/src/components/content/listing-editor.tsx:299` | appel api → POST /api/admin/content/listings/:id/status |
| VERIFIED | DELETE /api/admin/content/listings/:p | `wisal-admin/src/components/content/listing-editor.tsx:300` | appel api → DELETE /api/admin/content/listings/:id |
| VERIFIED | POST /api/admin/content/listings/:p/restore | `wisal-admin/src/components/content/listing-editor.tsx:301` | appel api → POST /api/admin/content/listings/:id/restore |
| VERIFIED | PATCH /api/admin/content/listings/:p | `wisal-admin/src/components/content/listing-editor.tsx:405` | appel api → PATCH /api/admin/content/listings/:id |
| VERIFIED | GET /api/admin/ops/job-applications | `wisal-admin/src/components/ops/ops-tables.tsx:55` | appel api → GET /api/admin/ops/job-applications |
| INFERRED | GET /api/seo/categories | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx:138` | appel api → GET /api/seo/categories |
| INFERRED | POST /api/admin/content/trash/:p/restore | `wisal-admin/src/app/(admin)/corbeille/page.tsx:24` | appel api → POST /api/admin/content/trash/:id/restore |
| INFERRED | DELETE /api/admin/content/trash/:p | `wisal-admin/src/app/(admin)/corbeille/page.tsx:40` | appel api → DELETE /api/admin/content/trash/:id |
| INFERRED | POST /api/admin/transfer/access-requests/:p | `wisal-admin/src/app/(admin)/transfer/page.tsx:30` | appel api → POST /api/admin/transfer/access-requests/:id |
| INFERRED | GET /api/admin/accounts/users/:p | `wisal-admin/src/components/accounts/accounts.tsx:89` | appel api → GET /api/admin/accounts/users/:id |
| INFERRED | POST /api/admin/accounts/users/:p/erase | `wisal-admin/src/components/accounts/accounts.tsx:97` | appel api → POST /api/admin/accounts/users/:id/erase |
| INFERRED | ? /api/admin/accounts/users/export.csv | `wisal-admin/src/components/accounts/accounts.tsx:261` | appel littéral → GET /api/admin/accounts/users/:id |

… et 3 autre(s) (voir le JSON : `reports/impact/*.json`).

## Database impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | listings.status (enum listing_status : draft, pending_review, published, rejected, expired, archived) | `wisal-backend/src/db/schema.ts:486` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré listing_status | `wisal-backend/src/db/schema.ts:479` | définition pgEnum à modifier |
| VERIFIED | reports.status (enum report_status : open, resolved, dismissed) | `wisal-backend/src/db/schema.ts:593` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré report_status | `wisal-backend/src/db/schema.ts:590` | définition pgEnum à modifier |
| VERIFIED | listing_promotions.status (enum promotion_status : active, paused, ended) | `wisal-backend/src/db/schema/notif.ts:107` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré promotion_status | `wisal-backend/src/db/schema/notif.ts:105` | définition pgEnum à modifier |
| VERIFIED | promotion_orders.status | `wisal-backend/src/db/schema/notif.ts:156` | colonne de statut de la table du domaine |
| VERIFIED | 8 migration(s) existante(s) touchent listings (dernière : 0043_rien_en_dur_2_contenu.sql) | `wisal-backend/drizzle/0043_rien_en_dur_2_contenu.sql` | historique des migrations |
| VERIFIED | clé étrangère listing_prescreens.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema/automations.ts:96` | référence déclarée |
| VERIFIED | clé étrangère job_applications.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema/career.ts:61` | référence déclarée |
| VERIFIED | clé étrangère listing_promotions.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema/notif.ts:107` | référence déclarée |
| VERIFIED | clé étrangère promotion_orders.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema/notif.ts:156` | référence déclarée |
| VERIFIED | clé étrangère tag_links.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema/tags.ts:66` | référence déclarée |
| VERIFIED | clé étrangère listing_photos.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema.ts:559` | référence déclarée |
| VERIFIED | clé étrangère favorites.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema.ts:576` | référence déclarée |
| VERIFIED | clé étrangère access_requests.listing_id → listings.id (onDelete cascade) | `wisal-backend/src/db/schema.ts:616` | référence déclarée |
| VERIFIED | 1 migration(s) existante(s) touchent reports (dernière : 0003_listings.sql) | `wisal-backend/drizzle/0003_listings.sql` | historique des migrations |
| VERIFIED | 3 migration(s) existante(s) touchent listing_promotions (dernière : 0040_donnees_exemple.sql) | `wisal-backend/drizzle/0040_donnees_exemple.sql` | historique des migrations |
| VERIFIED | clé étrangère promotion_exposures.promotion_id → listing_promotions.id (onDelete cascade) | `wisal-backend/src/db/schema/notif.ts:138` | référence déclarée |
| VERIFIED | 1 migration(s) existante(s) touchent promotion_orders (dernière : 0029_backlog_final.sql) | `wisal-backend/drizzle/0029_backlog_final.sql` | historique des migrations |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour listings | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour reports | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour listing_promotions | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour promotion_orders | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |

## API impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | POST /api/promotions/events (auth aucune) | `wisal-backend/src/modules/promotions/promotions.routes.ts:107` | listingPromotions atteinte via recordExposures() (profondeur 1) |
| VERIFIED | GET /api/admin/moderation/listings (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/moderation/moderation.routes.ts:29` | requête directe sur listings |
| VERIFIED | POST /api/admin/moderation/listings/:id/feature (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/moderation/moderation.routes.ts:61` | listingPromotions atteinte via featureFromModeration() (profondeur 1) |
| VERIFIED | POST /api/admin/moderation/listings/:id/contact-mode (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/moderation/moderation.routes.ts:69` | listings atteinte via setContactMode() (profondeur 1) |
| VERIFIED | GET /api/admin/moderation/reports (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/moderation/moderation.routes.ts:73` | requête directe sur reports |
| VERIFIED | POST /api/admin/moderation/reports/:id (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/moderation/moderation.routes.ts:78` | requête directe sur reports |
| VERIFIED | GET /api/immo/listings (auth aucune) | `wisal-backend/src/modules/immo/immo.routes.ts:50` | listings atteinte via searchListings() (profondeur 1) |
| VERIFIED | GET /api/immo/barometer (auth aucune) | `wisal-backend/src/modules/immo/immo.routes.ts:59` | listings atteinte via priceBarometer() (profondeur 1) |
| VERIFIED | GET /api/immo/listings/:slug (auth facultative) | `wisal-backend/src/modules/immo/immo.routes.ts:72` | listings atteinte via getListingBySlug() (profondeur 1) |
| VERIFIED | POST /api/immo/listings/:id/report (auth facultative) | `wisal-backend/src/modules/immo/immo.routes.ts:76` | reports atteinte via reportListing() (profondeur 1) |
| VERIFIED | POST /api/immo/listings/:id/contact (auth facultative) | `wisal-backend/src/modules/immo/immo.routes.ts:92` | listings atteinte via contactListing() (profondeur 1) |
| VERIFIED | GET /api/immo/my-listings (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:133` | listings atteinte via myListings() (profondeur 1) |
| VERIFIED | POST /api/immo/my-listings (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:137` | listings atteinte via createListing() (profondeur 1) |
| VERIFIED | PATCH /api/immo/my-listings/:id (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:146` | listings atteinte via updateListing() (profondeur 1) |
| VERIFIED | POST /api/immo/my-listings/:id/photos (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:152` | listings atteinte via addPhotos() (profondeur 1) |
| VERIFIED | POST /api/immo/my-listings/:id/submit (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:172` | listings atteinte via submitListing() (profondeur 1) |
| VERIFIED | POST /api/immo/my-listings/:id/renew (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:178` | listings atteinte via renewListing() (profondeur 1) |
| VERIFIED | POST /api/immo/my-listings/:id/archive (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:184` | listings atteinte via archiveListing() (profondeur 1) |
| VERIFIED | POST /api/immo/my-listings/:id/republish (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:191` | listings atteinte via submitListing() (profondeur 1) |
| VERIFIED | DELETE /api/immo/my-listings/:id (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:198` | listings atteinte via getListingOr404() (profondeur 1) |
| VERIFIED | GET /api/favorites (auth obligatoire) | `wisal-backend/src/modules/listings/favorites.routes.ts:8` | listings atteinte via listFavorites() (profondeur 1) |
| VERIFIED | GET /api/account/listings/:id (auth obligatoire) | `wisal-backend/src/modules/automations/automations.routes.ts:132` | listings atteinte via getListingOr404() (profondeur 1) |
| VERIFIED | POST /api/account/listings/:id/renew (auth obligatoire) | `wisal-backend/src/modules/automations/automations.routes.ts:137` | listings atteinte via getListingOr404() (profondeur 1) |
| VERIFIED | GET /api/admin/promotions (auth obligatoire ; droits can_manage_promotions) | `wisal-backend/src/modules/promotions/promotions.routes.ts:46` | listings atteinte via listPromotions() (profondeur 1) |
| VERIFIED | POST /api/admin/promotions (auth obligatoire ; droits can_manage_promotions) | `wisal-backend/src/modules/promotions/promotions.routes.ts:58` | listingPromotions atteinte via createPromotion() (profondeur 1) |
| VERIFIED | PATCH /api/admin/promotions/:id (auth obligatoire ; droits can_manage_promotions) | `wisal-backend/src/modules/promotions/promotions.routes.ts:72` | listingPromotions atteinte via updatePromotion() (profondeur 1) |
| VERIFIED | DELETE /api/admin/promotions/:id (auth obligatoire ; droits can_manage_promotions) | `wisal-backend/src/modules/promotions/promotions.routes.ts:75` | listingPromotions atteinte via deletePromotion() (profondeur 1) |
| VERIFIED | GET /api/promotions/mine (auth obligatoire) | `wisal-backend/src/modules/promotions/promotions.routes.ts:20` | listings atteinte via myPromotionOrders() (profondeur 1) |
| VERIFIED | POST /api/promotions/listings/:id/buy (auth obligatoire) | `wisal-backend/src/modules/promotions/promotions.routes.ts:23` | listings atteinte via buyPromotion() (profondeur 1) |
| VERIFIED | GET /api/geo/neighborhoods (auth aucune) | `wisal-backend/src/modules/geo/geo.routes.ts:15` | listings atteinte via listNeighborhoods() (profondeur 1) |
| VERIFIED | GET /api/admin/geo/neighborhoods (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/geo/geo.routes.ts:34` | listings atteinte via listNeighborhoods() (profondeur 1) |
| VERIFIED | POST /api/admin/geo/neighborhoods/reassign (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/geo/geo.routes.ts:52` | listings atteinte via reassignNeighborhoods() (profondeur 1) |
| INFERRED | POST /api/admin/moderation/listings/:id/decision (auth obligatoire ; droits can_moderate) | `wisal-backend/src/modules/moderation/moderation.routes.ts:49` | listings atteinte via moderateListingTx() (profondeur 2) |
| INFERRED | GET /api/immo/listings/:id/phone (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:119` | listings atteinte via getListingOr404() (profondeur 2) |
| INFERRED | POST /api/immo/listings/:id/favorite (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:123` | listings atteinte via getListingOr404() (profondeur 2) |
| INFERRED | DELETE /api/immo/listings/:id/favorite (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:127` | listings atteinte via getListingOr404() (profondeur 2) |
| INFERRED | GET /api/admin/promotions/:id/stats (auth obligatoire ; droits can_manage_promotions) | `wisal-backend/src/modules/promotions/promotions.routes.ts:80` | listingPromotions atteinte via getPromotionOr404() (profondeur 2) |
| INFERRED | POST /api/admin/geo/neighborhoods (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/geo/geo.routes.ts:41` | listings atteinte via reassignNeighborhoods() (profondeur 2) |
| INFERRED | PATCH /api/admin/geo/neighborhoods/:id (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/geo/geo.routes.ts:44` | listings atteinte via reassignNeighborhoods() (profondeur 2) |
| INFERRED | DELETE /api/admin/geo/neighborhoods/:id (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/geo/geo.routes.ts:47` | listings atteinte via reassignNeighborhoods() (profondeur 2) |
| VERIFIED | GET /api/transfer/listings (auth aucune) | `wisal-backend/src/modules/transfer/transfer.routes.ts:64` | listings atteinte via searchListings() (profondeur 1) |
| VERIFIED | GET /api/transfer/listings/:slug (auth facultative) | `wisal-backend/src/modules/transfer/transfer.routes.ts:70` | listings atteinte via getListingBySlug() (profondeur 1) |
| VERIFIED | GET /api/transfer/my-requests (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:75` | listings atteinte via myRequests() (profondeur 1) |
| VERIFIED | GET /api/transfer/listings/:id/documents (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:90` | listings atteinte via getListingOr404() (profondeur 1) |
| VERIFIED | GET /api/transfer/documents/:id/link (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:98` | listings atteinte via getListingOr404() (profondeur 1) |
| VERIFIED | GET /api/transfer/my-listings (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:107` | listings atteinte via myListings() (profondeur 1) |
| VERIFIED | POST /api/transfer/my-listings (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:111` | listings atteinte via createListing() (profondeur 1) |
| VERIFIED | PATCH /api/transfer/my-listings/:id (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:121` | listings atteinte via updateListing() (profondeur 1) |
| VERIFIED | POST /api/transfer/my-listings/:id/photos (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:127` | listings atteinte via addPhotos() (profondeur 1) |
| VERIFIED | POST /api/transfer/my-listings/:id/submit (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:135` | listings atteinte via submitListing() (profondeur 1) |
| VERIFIED | POST /api/transfer/my-listings/:id/renew (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:141` | listings atteinte via renewListing() (profondeur 1) |
| VERIFIED | POST /api/transfer/my-listings/:id/archive (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:147` | listings atteinte via archiveListing() (profondeur 1) |
| VERIFIED | POST /api/transfer/my-listings/:id/republish (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:166` | listings atteinte via submitListing() (profondeur 1) |
| VERIFIED | DELETE /api/transfer/my-listings/:id (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:173` | listings atteinte via getListingOr404() (profondeur 1) |
| VERIFIED | GET /api/transfer/my-access-requests (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:181` | listings atteinte via listRequests() (profondeur 1) |
| VERIFIED | GET /api/transfer/my-listings/:id/access-requests (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:186` | listings atteinte via listRequests() (profondeur 1) |
| VERIFIED | GET /api/admin/transfer/access-requests (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/transfer/transfer.routes.ts:222` | listings atteinte via listRequests() (profondeur 1) |
| VERIFIED | GET /api/account/export (auth obligatoire) | `wisal-backend/src/modules/account/account.routes.ts:58` | listings atteinte via exportData() (profondeur 1) |
| VERIFIED | GET /api/cms/city-pages (auth aucune) | `wisal-backend/src/modules/cms/cms.routes.ts:47` | listings atteinte via cityPages() (profondeur 1) |
| VERIFIED | GET /api/cms/sitemap (auth aucune) | `wisal-backend/src/modules/cms/cms.routes.ts:51` | listings atteinte via sitemapEntries() (profondeur 1) |

… et 56 autre(s) (voir le JSON : `reports/impact/*.json`).

## Permission impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/admin/moderation/listings : can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:29` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/moderation/listings/:id/decision : can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:49` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/moderation/listings/:id/feature : can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:61` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/moderation/listings/:id/contact-mode : can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:69` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/moderation/reports : can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:73` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/moderation/reports/:id : can_moderate | `wisal-backend/src/modules/moderation/moderation.routes.ts:78` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/transfer/access-requests : can_manage_leads | `wisal-backend/src/modules/transfer/transfer.routes.ts:222` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/transfer/access-requests/:id : can_manage_leads | `wisal-backend/src/modules/transfer/transfer.routes.ts:227` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/promotions : can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:46` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/promotions : can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:58` | requireRelation / check OpenFGA |
| VERIFIED | PATCH /api/admin/promotions/:id : can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:72` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/promotions/:id : can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:75` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/promotions/:id/stats : can_manage_promotions | `wisal-backend/src/modules/promotions/promotions.routes.ts:80` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/demo-data : can_manage_users | `wisal-backend/src/modules/demo/demo.routes.ts:13` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/demo-data/purge : can_manage_users | `wisal-backend/src/modules/demo/demo.routes.ts:19` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/geo/neighborhoods : can_edit_content | `wisal-backend/src/modules/geo/geo.routes.ts:34` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/geo/neighborhoods : can_edit_content | `wisal-backend/src/modules/geo/geo.routes.ts:41` | requireRelation / check OpenFGA |
| VERIFIED | PATCH /api/admin/geo/neighborhoods/:id : can_edit_content | `wisal-backend/src/modules/geo/geo.routes.ts:44` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/geo/neighborhoods/:id : can_edit_content | `wisal-backend/src/modules/geo/geo.routes.ts:47` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/geo/neighborhoods/reassign : can_edit_content | `wisal-backend/src/modules/geo/geo.routes.ts:52` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/content/listings : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:62` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/content/listings/export.csv : can_manage_wisal_content, can_manage_content, can_manage_content (dans le handler) | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:65` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/content/listings/:id : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:70` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:73` | requireRelation / check OpenFGA |
| VERIFIED | PATCH /api/admin/content/listings/:id : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:77` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings/:id/status : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:81` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings/:id/photos : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:85` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/content/listings/:id/photos/:photoId : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:93` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings/:id/photos/order : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:99` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/content/listings/:id : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:106` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings/:id/restore : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:110` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings/bulk : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:114` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/trash/:id/restore : can_manage_wisal_content, can_manage_content (dans le handler) | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:212` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/content/trash/:id : can_manage_wisal_content, can_purge_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:217` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/accounts/users/:id : can_manage_accounts | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:72` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/accounts/users/:id/erase : can_manage_accounts, can_erase_accounts | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:96` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/ops/job-applications : can_access_admin, can_supervise_career | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:189` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/ops/job-applications/export.csv : can_access_admin, can_supervise_career | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:193` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/overview : can_access_admin | `wisal-backend/src/modules/admin/admin.routes.ts:16` | requireRelation / check OpenFGA |
| VERIFIED | écran /career affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:22` | SECTION_PERMISSIONS |
| VERIFIED | écran /cms/referencement affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:38` | SECTION_PERMISSIONS |
| VERIFIED | écran /corbeille affiché si can_manage_content ou can_manage_wisal_content ou can_purge_content | `wisal-admin/src/lib/permissions.ts:43` | SECTION_PERMISSIONS |
| VERIFIED | écran /donnees-exemple affiché si can_manage_users | `wisal-admin/src/lib/permissions.ts:46` | SECTION_PERMISSIONS |
| VERIFIED | écran /moderation/a-la-une affiché si can_manage_promotions | `wisal-admin/src/lib/permissions.ts:16` | SECTION_PERMISSIONS |
| VERIFIED | écran /moderation/signalements affiché si can_moderate | `wisal-admin/src/lib/permissions.ts:17` | SECTION_PERMISSIONS |
| VERIFIED | écran /quartiers affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:30` | SECTION_PERMISSIONS |
| VERIFIED | écran /transfer affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:21` | SECTION_PERMISSIONS |
| VERIFIED | écran /utilisateurs affiché si can_manage_accounts ou can_manage_users | `wisal-admin/src/lib/permissions.ts:40` | SECTION_PERMISSIONS |
| VERIFIED | écran /immo affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:20` | SECTION_PERMISSIONS |
| VERIFIED | écran /academy affiché si can_manage_content ou can_manage_wisal_content | `wisal-admin/src/lib/permissions.ts:23` | SECTION_PERMISSIONS |
| VERIFIED | écran /moderation/annonces affiché si can_moderate | `wisal-admin/src/lib/permissions.ts:17` | SECTION_PERMISSIONS |

## Background jobs impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | listing-lifecycle (file leads ; pattern: '0 3 * * *', tz: 'Africa/Casablanca') — écrit listings | `wisal-backend/src/worker.ts:63` | via runListingLifecycle() |
| VERIFIED | promotions-expire (file leads ; every: 60 * 60 * 1000) — référence listings | `wisal-backend/src/worker.ts:66` | via endStalePromotions() |
| VERIFIED | promotions-expire (file leads ; every: 60 * 60 * 1000) — écrit listingPromotions | `wisal-backend/src/worker.ts:66` | via endStalePromotions() |
| VERIFIED | career-reminders (file leads ; pattern: '0 9 * * *', tz: 'Africa/Casablanca') — lit listings | `wisal-backend/src/worker.ts:67` | via runApplicationReminders() |
| VERIFIED | geo-reassign (file leads ; pattern: '30 3 * * *', tz: 'Africa/Casablanca') — référence listings | `wisal-backend/src/worker.ts:69` | via reassignNeighborhoods() |
| INFERRED | search-alerts (file leads ; pattern: '0 7 * * *', tz: 'Africa/Casablanca') — lit listings | `wisal-backend/src/worker.ts:65` | via searchListings() |
| INFERRED | search-alerts (file leads ; pattern: '0 7 * * *', tz: 'Africa/Casablanca') — lit listingPromotions | `wisal-backend/src/worker.ts:65` | via pickFeatured() |
| INFERRED | content-trash-purge (file leads ; pattern: '30 3 * * *', tz: 'Africa/Casablanca') — écrit/lit listings | `wisal-backend/src/worker.ts:70` | via purgeListing() |
| INFERRED | content-trash-purge (file leads ; pattern: '30 3 * * *', tz: 'Africa/Casablanca') — lit listingPromotions | `wisal-backend/src/worker.ts:70` | via listingImpact() |
| INFERRED | content-trash-purge (file leads ; pattern: '30 3 * * *', tz: 'Africa/Casablanca') — lit promotionOrders | `wisal-backend/src/worker.ts:70` | via listingImpact() |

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
| VERIFIED | test d'API (base réelle, CI) account.test.ts | `wisal-backend/tests/account.test.ts` | tables listings ; appelle /api/account/export, /api/immo/my-listings |
| VERIFIED | test d'API (base réelle, CI) admin-content.test.ts | `wisal-backend/tests/admin-content.test.ts` | tables promotionOrders, listings ; importe un fichier touché ; appelle /api/admin/content/listings, /api/admin/content/listings/export.csv |
| VERIFIED | test d'API (base réelle, CI) admin-crud-2.test.ts | `wisal-backend/tests/admin-crud-2.test.ts` | tables listings ; importe un fichier touché ; appelle /api/admin/accounts/users/export.csv, /api/admin/accounts/users/:p |
| VERIFIED | test d'API (base réelle, CI) admin.test.ts | `wisal-backend/tests/admin.test.ts` | tables listings ; appelle /api/admin/moderation/listings, /api/admin/overview |
| VERIFIED | test d'API (base réelle, CI) alerts-newsletter-ads.test.ts | `wisal-backend/tests/alerts-newsletter-ads.test.ts` | tables listings ; appelle /api/immo/my-listings, /api/immo/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) automations.test.ts | `wisal-backend/tests/automations.test.ts` | tables listingPromotions, promotionOrders, listings ; importe un fichier touché ; appelle /api/account/listings/:p, /api/account/listings/:p/renew |
| VERIFIED | test d'API (base réelle, CI) backlog-final.test.ts | `wisal-backend/tests/backlog-final.test.ts` | tables listingPromotions, promotionOrders, listings ; appelle /api/promotions/listings/:p/buy, /api/promotions/mine |
| VERIFIED | test d'API (base réelle, CI) career-matching.test.ts | `wisal-backend/tests/career-matching.test.ts` | tables listings ; appelle /api/career/my-jobs/:p/matches, /api/career/recommended-jobs |
| VERIFIED | test d'API (base réelle, CI) career.test.ts | `wisal-backend/tests/career.test.ts` | tables listings ; importe un fichier touché ; appelle /api/career/my-jobs, /api/career/my-jobs/:p/submit |
| VERIFIED | test d'API (base réelle, CI) cms-locale-legal.test.ts | `wisal-backend/tests/cms-locale-legal.test.ts` | importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) cms.test.ts | `wisal-backend/tests/cms.test.ts` | importe un fichier touché ; appelle /api/cms/sitemap, /api/cms/city-pages |
| VERIFIED | test d'API (base réelle, CI) content.test.ts | `wisal-backend/tests/content.test.ts` | tables listings ; appelle /api/cms/sitemap |
| VERIFIED | test d'API (base réelle, CI) correctifs-a.test.ts | `wisal-backend/tests/correctifs-a.test.ts` | tables listings ; importe un fichier touché ; appelle /api/admin/content/listings, /api/admin/content/listings/:p |
| VERIFIED | test d'API (base réelle, CI) demo-data.test.ts | `wisal-backend/tests/demo-data.test.ts` | tables listings, reports ; importe un fichier touché ; appelle /api/immo/listings, /api/immo/listings/:p |
| VERIFIED | test d'API (base réelle, CI) design-build.test.ts | `wisal-backend/tests/design-build.test.ts` | appelle /api/projects |
| VERIFIED | test d'API (base réelle, CI) espace-annonces.test.ts | `wisal-backend/tests/espace-annonces.test.ts` | tables listingPromotions, promotionOrders, listings ; appelle /api/immo/my-listings, /api/immo/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) geo.test.ts | `wisal-backend/tests/geo.test.ts` | tables listings ; importe un fichier touché ; appelle /api/admin/geo/neighborhoods, /api/admin/geo/neighborhoods/:p |
| VERIFIED | test d'API (base réelle, CI) guest-contact.test.ts | `wisal-backend/tests/guest-contact.test.ts` | tables listings ; appelle /api/immo/my-listings, /api/immo/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) immo.test.ts | `wisal-backend/tests/immo.test.ts` | tables listings, reports ; importe un fichier touché ; appelle /api/immo/my-listings, /api/immo/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) maps.test.ts | `wisal-backend/tests/maps.test.ts` | tables listings ; appelle /api/immo/my-listings, /api/immo/my-listings/:p |
| VERIFIED | test d'API (base réelle, CI) media.test.ts | `wisal-backend/tests/media.test.ts` | importe un fichier touché ; appelle /api/cms/sitemap |
| VERIFIED | test d'API (base réelle, CI) notif-featured.test.ts | `wisal-backend/tests/notif-featured.test.ts` | tables listingPromotions, listings ; importe un fichier touché ; appelle /api/admin/overview, /api/admin/promotions |
| VERIFIED | test d'API (base réelle, CI) qualite-finale.test.ts | `wisal-backend/tests/qualite-finale.test.ts` | importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) refonte-visuelle.test.ts | `wisal-backend/tests/refonte-visuelle.test.ts` | tables listings ; appelle /api/seo/counts |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-2.test.ts | `wisal-backend/tests/rien-en-dur-2.test.ts` | tables listings |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-4.test.ts | `wisal-backend/tests/rien-en-dur-4.test.ts` | appelle /api/projects |
| VERIFIED | test d'API (base réelle, CI) sauvegardes.test.ts | `wisal-backend/tests/sauvegardes.test.ts` | tables listings ; importe un fichier touché ; appelle /api/admin/content/listings, /api/admin/content/trash/retention |
| VERIFIED | test d'API (base réelle, CI) securite.test.ts | `wisal-backend/tests/securite.test.ts` | appelle /api/account |
| VERIFIED | test d'API (base réelle, CI) seo-categories.test.ts | `wisal-backend/tests/seo-categories.test.ts` | tables listings ; appelle /api/seo/categories, /api/seo/sitemap/categories |
| VERIFIED | test d'API (base réelle, CI) seo.test.ts | `wisal-backend/tests/seo.test.ts` | tables listings ; importe un fichier touché ; appelle /api/seo/sitemap/immo, /api/seo/sitemap/career |
| VERIFIED | test d'API (base réelle, CI) site-revalidate-listings.test.ts | `wisal-backend/tests/site-revalidate-listings.test.ts` | tables listings ; importe un fichier touché ; appelle /api/admin/promotions, /api/admin/promotions/:p |
| VERIFIED | test d'API (base réelle, CI) stockage.test.ts | `wisal-backend/tests/stockage/stockage.test.ts` | tables listings ; importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) tags.test.ts | `wisal-backend/tests/tags.test.ts` | tables listings ; appelle /api/career/my-jobs, /api/career/my-jobs/:p/submit |
| VERIFIED | test d'API (base réelle, CI) taxonomy.test.ts | `wisal-backend/tests/taxonomy.test.ts` | tables listings ; appelle /api/career/my-jobs |
| VERIFIED | test d'API (base réelle, CI) transfer.test.ts | `wisal-backend/tests/transfer.test.ts` | tables listings ; appelle /api/transfer/my-listings, /api/transfer/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) unit.test.ts | `wisal-backend/tests/unit.test.ts` | tables listings |
| VERIFIED | e2e check-demo-seed.mjs | `wisal-backend/e2e/check-demo-seed.mjs` | tables listings |
| VERIFIED | e2e e2e-admin-crud.mjs | `wisal-backend/e2e/e2e-admin-crud.mjs` | tables listings |
| VERIFIED | e2e e2e-admin-rubriques.mjs | `wisal-backend/e2e/e2e-admin-rubriques.mjs` | tables listings ; appelle /api/projects |
| VERIFIED | e2e e2e-admin.mjs | `wisal-backend/e2e/e2e-admin.mjs` | tables listings ; appelle /api/immo/listings/:p/contact |
| VERIFIED | e2e e2e-automatisations.mjs | `wisal-backend/e2e/e2e-automatisations.mjs` | tables listings |
| VERIFIED | e2e e2e-backlog-final.mjs | `wisal-backend/e2e/e2e-backlog-final.mjs` | tables listings |
| VERIFIED | e2e e2e-backlog.mjs | `wisal-backend/e2e/e2e-backlog.mjs` | tables listings ; appelle /api/transfer/listings/:p/access |
| VERIFIED | e2e e2e-career.mjs | `wisal-backend/e2e/e2e-career.mjs` | tables listings |
| VERIFIED | e2e e2e-crud-all.mjs | `wisal-backend/e2e/e2e-crud-all.mjs` | tables listings ; appelle /api/admin/moderation/listings/:p/decision, /api/immo/listings/:p/favorite |
| VERIFIED | e2e e2e-espace-annonces.mjs | `wisal-backend/e2e/e2e-espace-annonces.mjs` | tables listings ; appelle /api/transfer/my-listings, /api/transfer/my-listings/:p/photos |
| VERIFIED | e2e e2e-featured.mjs | `wisal-backend/e2e/e2e-featured.mjs` | tables listings |
| VERIFIED | e2e e2e-maps.mjs | `wisal-backend/e2e/e2e-maps.mjs` | tables listings |
| VERIFIED | e2e e2e-reliquats-4-admin.mjs | `wisal-backend/e2e/e2e-reliquats-4-admin.mjs` | tables listings |
| VERIFIED | e2e e2e-reliquats-4.mjs | `wisal-backend/e2e/e2e-reliquats-4.mjs` | tables listings ; appelle /api/immo/my-listings, /api/career/my-jobs |
| VERIFIED | e2e e2e-stockage.mjs | `wisal-backend/e2e/e2e-stockage.mjs` | tables listings ; appelle /api/transfer/my-listings, /api/transfer/my-listings/:p/photos |
| VERIFIED | e2e e2e-tags.mjs | `wisal-backend/e2e/e2e-tags.mjs` | tables listings ; appelle /api/tags/orthodontie |
| VERIFIED | e2e e2e-transfer.mjs | `wisal-backend/e2e/e2e-transfer.mjs` | tables listings ; appelle /api/transfer/my-listings/:p/access-requests |
| VERIFIED | e2e lib-audit.mjs | `wisal-backend/e2e/lib-audit.mjs` | tables listings |
| VERIFIED | e2e seed-e2e.mjs | `wisal-backend/e2e/seed-e2e.mjs` | tables listings |
| VERIFIED | e2e seed-transfer.mjs | `wisal-backend/e2e/seed-transfer.mjs` | tables listings ; appelle /api/transfer/my-listings, /api/transfer/my-listings/:p/photos |

## Deployment implications

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | les migrations s'appliquent au démarrage de l'API (migrate.js avant server.js) : le worker démarre après l'API | `wisal-Deploy/dokploy/docker-compose.yml:228` | command : sh -c ids=$$(node dist/scripts/authz-sync.js) && eval "$$ids" && node dist/src/db/migrate. |
| VERIFIED | publier par versions.sh proposer → publier (commits exacts dans versions.env), puis Deploy dans Dokploy | `wisal-Deploy/README.md:21` | procédure de mise en ligne |
| INFERRED | ordre : API compatible avec l'ancien site/admin d'abord (contrat rétrocompatible), puis site et admin | `wisal-Deploy/README.md:38` | trois applications aux versions indépendantes |

## Risks

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | table listings partagée par plusieurs domaines (Immobilier dentaire, Cession et reprise, Emploi) : vérifier chaque rubrique | `wisal-backend/src/db/schema.ts:486` | config/domaines.json + schéma |
| VERIFIED | ajouter une valeur à un pgEnum (ALTER TYPE … ADD VALUE) : valeur inutilisable dans la même transaction | `wisal-backend/docs/00-decisions.md:418` | précédent documenté (migration 0031) |
| VERIFIED | GET /api/immo/listings consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/immo/immo.routes.ts:50` | appels des deux côtés |
| VERIFIED | GET /api/transfer/listings consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/transfer/transfer.routes.ts:64` | appels des deux côtés |
| VERIFIED | GET /api/seo/categories consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/seo/seo.routes.ts:35` | appels des deux côtés |
| VERIFIED | GET /api/tags/:slug consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/tags/tags.routes.ts:47` | appels des deux côtés |

## Recommended implementation order

1. Schéma Drizzle + migration générée (rétrocompatible : colonne facultative ou valeur d'enum ajoutée, jamais retirée dans le même lot)
2. Backend : validation Zod, services, routes ; messages d'erreur (errors-extract) ; tests d'API
3. Tâches du worker qui lisent ou écrivent ces données
4. Droits OpenFGA (authz/model.fga + tests du modèle) et SECTION_PERMISSIONS de l'admin si un écran change
5. Admin : types, tableaux, filtres, formulaires, actions
6. Site : types, fiches, filtres, badges, formulaires ; clés de dictionnaire (« rien en dur ») déclarées côté API
7. wisal-Deploy : compose, variables (env.exemple ×2, guide § 8), verifier-config.py
8. Contrôles locaux (lint, typecheck, tests) puis CI verte, puis versions.sh proposer/publier

## Confidence level

729 VERIFIED, 174 INFERRED, 1 UNKNOWN sur 904 éléments (81 % vérifiés).

Niveau : **élevé** pour les relations listées ; aucune garantie d'exhaustivité.

## Unknowns

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | 72 élément(s) du site/admin déduits (chemin d'API calculé, méthode dynamique ou mot-clé) : à confirmer | `—` | analyse statique |
| UNKNOWN | SQL brut (sql`…`), contenus du CMS et appels construits à l'exécution peuvent échapper à l'analyse | `—` | limite de l'analyse statique |

## Graph

```mermaid
flowchart LR
  n643a696d6d6f62696c696572["immobilier"]
  n743a6c697374696e6773["table listings"]
  n643a696d6d6f62696c696572 --> n743a6c697374696e6773
  n743a7265706f727473["table reports"]
  n643a696d6d6f62696c696572 --> n743a7265706f727473
  n743a6c697374696e675f7072["table listing_promotions"]
  n643a696d6d6f62696c696572 --> n743a6c697374696e675f7072
  n743a70726f6d6f74696f6e5f["table promotion_orders"]
  n643a696d6d6f62696c696572 --> n743a70726f6d6f74696f6e5f
  n723a504f5354202f6170692f["POST /api/promotions/events"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n633a776973616c2d66726f6e["site immo/featured-beacons.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/admin/moderation/listings"]
  n743a6c697374696e6773 --> n723a474554202f6170692f61
  n633a776973616c2d61646d69["admin career/page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n633a776973616c2d61646d69["admin transfer/page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n633a776973616c2d61646d69["admin rubrics/listings-moderation.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/moderation/listings/:id/decision"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/moderation/listings/:id/feature"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/moderation/listings/:id/contact-mode"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a474554202f6170692f61["GET /api/admin/moderation/reports"]
  n743a6c697374696e6773 --> n723a474554202f6170692f61
  n633a776973616c2d61646d69["admin signalements/page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/moderation/reports/:id"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a474554202f6170692f69["GET /api/immo/listings"]
  n743a6c697374696e6773 --> n723a474554202f6170692f69
  n633a776973616c2d66726f6e["site immo/contact-panel.tsx"]
  n723a474554202f6170692f69 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site publish/publish-wizard.tsx"]
  n723a474554202f6170692f69 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site immo/data.ts"]
  n723a474554202f6170692f69 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f69["GET /api/immo/barometer"]
  n743a6c697374696e6773 --> n723a474554202f6170692f69
  n723a474554202f6170692f69["GET /api/immo/listings/:slug"]
  n743a6c697374696e6773 --> n723a474554202f6170692f69
  n723a474554202f6170692f69 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f69 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site seo/not-found-proxy.ts"]
  n723a474554202f6170692f69 --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/immo/listings/:id/report"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site immo/report-button.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/immo/listings/:id/contact"]
  n743a6c697374696e6773 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
```
