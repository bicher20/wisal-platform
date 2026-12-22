# CHANGE IMPACT REPORT

Généré le 2026-12-22 sur les commits : wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c.

> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.

## Requested change

« Modifier le système d'upload des images »

Domaines reconnus : aucun · notions : upload.

## Business domains involved

_Aucun élément trouvé dans l'index pour cette section._

## Directly affected files

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | images.ts | `wisal-backend/src/modules/uploads/images.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | stockage.lifecycle.ts | `wisal-backend/src/modules/stockage/stockage.lifecycle.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | stockage.reprise.ts | `wisal-backend/src/modules/stockage/stockage.reprise.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | stockage.routes.ts | `wisal-backend/src/modules/stockage/stockage.routes.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | mediatheque.routes.ts | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | mediatheque.service.ts | `wisal-backend/src/modules/mediatheque/mediatheque.service.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | video.ts | `wisal-backend/src/modules/mediatheque/video.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | storage.ts | `wisal-backend/src/shared/storage/storage.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | antivirus.ts | `wisal-backend/src/modules/documents/antivirus.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | documents.service.ts | `wisal-backend/src/modules/documents/documents.service.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | files.routes.ts | `wisal-backend/src/modules/documents/files.routes.ts` | fichier de la notion visée (config/domaines.json) |
| INFERRED | optimize.ts | `wisal-backend/src/modules/documents/optimize.ts` | fichier de la notion visée (config/domaines.json) |

## Indirectly affected components

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | importe images.ts | `wisal-backend/src/modules/admin-content/admin-content.pros.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/admin-content/admin-content.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/cms/cms.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/designbuild/designbuild.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/designbuild/designbuild.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/equip/equip.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/equip/equip.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/immo/immo.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/lab/lab.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/lab/lab.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/listings/listings.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/supply/supply.admin.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/supply/supply.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/transfer/transfer.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe stockage.lifecycle.ts | `wisal-backend/src/modules/automations/automations.ops.ts` | import statique (profondeur 1) |
| VERIFIED | importe stockage.routes.ts | `wisal-backend/src/app.ts` | import statique (profondeur 1) |
| VERIFIED | importe mediatheque.service.ts | `wisal-backend/src/modules/cms/cms.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/admin-content/admin-content.catalog.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/admin-content/admin-content.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/ads/ads.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/demo/demo.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/listings/listings.delete.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/media/media.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/supply/supply.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/tags/tags.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/career/career.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/career/career.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/finance/finance.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/leads/leads.service.ts` | import statique (profondeur 1) |
| VERIFIED | page /career/[slug] | `wisal-front/src/app/career/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/cvtheque | `wisal-front/src/app/espace/career/cvtheque/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career | `wisal-front/src/app/espace/career/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/profil | `wisal-front/src/app/espace/career/profil/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/candidatures-recues/[id] | `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/nouvelle | `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres | `wisal-front/src/app/espace/career/offres/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/[id] | `wisal-front/src/app/espace/career/offres/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets | `wisal-front/src/app/espace/projets/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets/[id] | `wisal-front/src/app/espace/projets/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes | `wisal-front/src/app/espace/pro/demandes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes/[id] | `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro | `wisal-front/src/app/espace/pro/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab/commandes/[id] | `wisal-front/src/app/espace/lab/commandes/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab/fiche | `wisal-front/src/app/espace/lab/fiche/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/dossier/[id] | `wisal-front/src/app/transfer/dossier/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/annonce/[slug] | `wisal-front/src/app/transfer/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /candidats | `wisal-front/src/app/candidats/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /finance | `wisal-front/src/app/finance/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page / | `wisal-front/src/app/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /lab | `wisal-front/src/app/lab/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /lab/[slug] | `wisal-front/src/app/lab/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab | `wisal-front/src/app/espace/lab/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /ar/[slug] | `wisal-front/src/app/ar/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career/ville/[city] | `wisal-front/src/app/career/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/ville/[city] | `wisal-front/src/app/immo/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ville/[city] | `wisal-front/src/app/transfer/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /villes | `wisal-front/src/app/villes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/reventes/nouvelle | `wisal-front/src/app/espace/reventes/nouvelle/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/reventes/[id] | `wisal-front/src/app/espace/reventes/[id]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /build | `wisal-front/src/app/build/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |

… et 52 autre(s) (voir le JSON : `reports/impact/*.json`).

## Frontend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | cache du site revalidé après écriture sur POST /api/equip/my-resales/:id/photos | `wisal-backend/src/app.ts:138` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/admin/equip/products/:id/photos | `wisal-backend/src/app.ts:139` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/lab/meta | `wisal-backend/src/app.ts:166` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/lab/my-labs/:orgId/photos | `wisal-backend/src/app.ts:166` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/lab/orders/:id | `wisal-backend/src/app.ts:166` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/lab/orders/:id/files | `wisal-backend/src/app.ts:166` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/lab/files/:docId/link | `wisal-backend/src/app.ts:166` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/pros/me/profiles/:id/photos | `wisal-backend/src/app.ts:174` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/pros/me/requests/:id/quote | `wisal-backend/src/app.ts:174` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/admin/designbuild/inspirations/:id/image | `wisal-backend/src/app.ts:177` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/admin/supply/products/:id/images | `wisal-backend/src/app.ts:179` | revalidateOnWrite au montage |
| VERIFIED | page /apercu | `wisal-front/src/app/apercu/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/cessions/[id] | `wisal-front/src/app/espace/cessions/[id]/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/demandes/[id] | `wisal-front/src/app/espace/demandes/[id]/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/profil | `wisal-front/src/app/espace/profil/page.tsx` | appelle l'API directement |
| VERIFIED | page /career/[slug] | `wisal-front/src/app/career/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/cvtheque | `wisal-front/src/app/espace/career/cvtheque/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career | `wisal-front/src/app/espace/career/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/profil | `wisal-front/src/app/espace/career/profil/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/candidatures-recues/[id] | `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/nouvelle | `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres | `wisal-front/src/app/espace/career/offres/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/career/offres/[id] | `wisal-front/src/app/espace/career/offres/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets | `wisal-front/src/app/espace/projets/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets/[id] | `wisal-front/src/app/espace/projets/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes | `wisal-front/src/app/espace/pro/demandes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes/[id] | `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro | `wisal-front/src/app/espace/pro/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab/commandes/[id] | `wisal-front/src/app/espace/lab/commandes/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab/fiche | `wisal-front/src/app/espace/lab/fiche/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/dossier/[id] | `wisal-front/src/app/transfer/dossier/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/annonce/[slug] | `wisal-front/src/app/transfer/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /candidats | `wisal-front/src/app/candidats/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /finance | `wisal-front/src/app/finance/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page / | `wisal-front/src/app/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /lab | `wisal-front/src/app/lab/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /lab/[slug] | `wisal-front/src/app/lab/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab | `wisal-front/src/app/espace/lab/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /ar/[slug] | `wisal-front/src/app/ar/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career/ville/[city] | `wisal-front/src/app/career/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/ville/[city] | `wisal-front/src/app/immo/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ville/[city] | `wisal-front/src/app/transfer/ville/[city]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /villes | `wisal-front/src/app/villes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/reventes/nouvelle | `wisal-front/src/app/espace/reventes/nouvelle/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/reventes/[id] | `wisal-front/src/app/espace/reventes/[id]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /build | `wisal-front/src/app/build/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /design | `wisal-front/src/app/design/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /finance/demande | `wisal-front/src/app/finance/demande/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/lab/nouveau | `wisal-front/src/app/espace/lab/nouveau/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /cgv | `wisal-front/src/app/cgv/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /conditions | `wisal-front/src/app/conditions/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /confidentialite | `wisal-front/src/app/confidentialite/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /cookies | `wisal-front/src/app/cookies/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /mentions-legales | `wisal-front/src/app/mentions-legales/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /career | `wisal-front/src/app/career/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-front/src/app/immo/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /supply | `wisal-front/src/app/supply/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /transfer | `wisal-front/src/app/transfer/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo/publier | `wisal-front/src/app/immo/publier/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| INFERRED | fichier de la notion visée | `wisal-front/src/components/forms/field-error.tsx` | config/domaines.json |

… et 42 autre(s) (voir le JSON : `reports/impact/*.json`).

## Backend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | importe images.ts | `wisal-backend/src/modules/admin-content/admin-content.pros.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/admin-content/admin-content.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/cms/cms.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/designbuild/designbuild.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/designbuild/designbuild.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/equip/equip.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/equip/equip.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/immo/immo.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/lab/lab.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/lab/lab.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/listings/listings.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/supply/supply.admin.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/supply/supply.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe images.ts | `wisal-backend/src/modules/transfer/transfer.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe stockage.lifecycle.ts | `wisal-backend/src/modules/automations/automations.ops.ts` | import statique (profondeur 1) |
| VERIFIED | importe stockage.routes.ts | `wisal-backend/src/app.ts` | import statique (profondeur 1) |
| VERIFIED | importe mediatheque.service.ts | `wisal-backend/src/modules/cms/cms.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/admin-content/admin-content.catalog.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/admin-content/admin-content.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/ads/ads.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/demo/demo.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/listings/listings.delete.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/media/media.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/supply/supply.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe storage.ts | `wisal-backend/src/modules/tags/tags.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/career/career.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/career/career.service.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/finance/finance.routes.ts` | import statique (profondeur 1) |
| VERIFIED | importe documents.service.ts | `wisal-backend/src/modules/leads/leads.service.ts` | import statique (profondeur 1) |
| VERIFIED | validation Zod de GET /api/admin/mediatheque : query: z.object({ key: z.string().regex(/^cms\/[a-z0-9-]+$/).optional(), q: z.string().max(100).optional(), kind: z.enum(['image', 'video']) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:29` | middleware validate() |
| VERIFIED | validation Zod de POST /api/admin/mediatheque/cleanup : body: z.strictObject({ dryRun: z.boolean().default(true) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:44` | middleware validate() |
| VERIFIED | validation Zod de GET /api/admin/mediatheque/:id : params: idParams | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:48` | middleware validate() |
| VERIFIED | validation Zod de PATCH /api/admin/mediatheque/:id : params: idParams, body: z.strictObject({ title: text(120).optional(), alt: text(200).optional(), focalX: z.number().int().min(0).max(100).op | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:52` | middleware validate() |
| VERIFIED | validation Zod de POST /api/admin/mediatheque/:id/replace : params: idParams | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:61` | middleware validate() |
| VERIFIED | validation Zod de DELETE /api/admin/mediatheque/:id : params: idParams | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:68` | middleware validate() |
| VERIFIED | schéma de validation leads.schema.ts | `wisal-backend/src/modules/leads/leads.schema.ts` | importé par leads.routes.ts |
| VERIFIED | schéma de validation geo.schema.ts | `wisal-backend/src/modules/geo/geo.schema.ts` | importé par immo.routes.ts |
| VERIFIED | schéma de validation immo.schema.ts | `wisal-backend/src/modules/immo/immo.schema.ts` | importé par immo.routes.ts |
| VERIFIED | schéma de validation transfer.schema.ts | `wisal-backend/src/modules/transfer/transfer.schema.ts` | importé par transfer.routes.ts |
| VERIFIED | schéma de validation finance.schema.ts | `wisal-backend/src/modules/finance/finance.schema.ts` | importé par finance.routes.ts |
| VERIFIED | schéma de validation equip.schema.ts | `wisal-backend/src/modules/equip/equip.schema.ts` | importé par equip.routes.ts |
| VERIFIED | schéma de validation auth.schema.ts | `wisal-backend/src/modules/auth/auth.schema.ts` | importé par account.routes.ts |
| VERIFIED | schéma de validation cms.schema.ts | `wisal-backend/src/modules/cms/cms.schema.ts` | importé par cms.routes.ts |
| VERIFIED | schéma de validation career.schema.ts | `wisal-backend/src/modules/career/career.schema.ts` | importé par career.routes.ts |
| VERIFIED | schéma de validation lab.schema.ts | `wisal-backend/src/modules/lab/lab.schema.ts` | importé par lab.routes.ts |
| VERIFIED | schéma de validation designbuild.schema.ts | `wisal-backend/src/modules/designbuild/designbuild.schema.ts` | importé par designbuild.routes.ts |
| VERIFIED | schéma de validation supply.schema.ts | `wisal-backend/src/modules/supply/supply.schema.ts` | importé par supply.routes.ts |
| VERIFIED | schéma de validation academy.schema.ts | `wisal-backend/src/modules/academy/academy.schema.ts` | importé par admin-content.routes.ts |
| VERIFIED | schéma de validation admin-content.schema.ts | `wisal-backend/src/modules/admin-content/admin-content.schema.ts` | importé par admin-content.routes.ts |
| INFERRED | importe admin-content.pros.ts | `wisal-backend/src/modules/admin-content/admin-content.trash-types.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/alerts/alerts.service.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/automations/automations.routes.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/automations/automations.rules.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/career/career.matching.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/listings/favorites.routes.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/moderation/moderation.routes.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/promotions/promotions.payments.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/modules/transfer/transfer.service.ts` | import statique (profondeur 2) |
| INFERRED | importe listings.service.ts | `wisal-backend/src/worker.ts` | import statique (profondeur 2) |
| INFERRED | importe automations.ops.ts | `wisal-backend/src/modules/automations/automations.service.ts` | import statique (profondeur 2) |

… et 150 autre(s) (voir le JSON : `reports/impact/*.json`).

## Admin impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | page /cms/medias | `wisal-admin/src/app/(admin)/cms/medias/page.tsx` | appelle l'API directement |
| VERIFIED | page /corbeille | `wisal-admin/src/app/(admin)/corbeille/page.tsx` | appelle l'API directement |
| VERIFIED | page /design-build | `wisal-admin/src/app/(admin)/design-build/page.tsx` | appelle l'API directement |
| VERIFIED | page /donnees-exemple | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx` | appelle l'API directement |
| VERIFIED | page /lab | `wisal-admin/src/app/(admin)/lab/page.tsx` | appelle l'API directement |
| VERIFIED | page /moderation/a-la-une | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx` | appelle l'API directement |
| VERIFIED | page /supply/produits | `wisal-admin/src/app/(admin)/supply/produits/page.tsx` | appelle l'API directement |
| VERIFIED | page /utilisateurs | `wisal-admin/src/app/(admin)/utilisateurs/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /cms/pages/[id] | `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /cms/referencement | `wisal-admin/src/app/(admin)/cms/referencement/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /publicites | `wisal-admin/src/app/(admin)/publicites/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /crm/[id] | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /finance | `wisal-admin/src/app/(admin)/finance/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /equip/produits | `wisal-admin/src/app/(admin)/equip/produits/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /parametres | `wisal-admin/src/app/(admin)/parametres/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /career | `wisal-admin/src/app/(admin)/career/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-admin/src/app/(admin)/immo/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /transfer | `wisal-admin/src/app/(admin)/transfer/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| INFERRED | fichier de la notion visée | `wisal-admin/src/components/cms/block-editor.tsx` | config/domaines.json |
| INFERRED | fichier de la notion visée | `wisal-admin/src/components/cms/preview.ts` | config/domaines.json |
| INFERRED | fichier de la notion visée | `wisal-admin/src/components/cms/rich-text.tsx` | config/domaines.json |
| INFERRED | fichier de la notion visée | `wisal-admin/src/components/cms/types.ts` | config/domaines.json |
| INFERRED | fichier de la notion visée | `wisal-admin/src/components/ops/ops-tables.tsx` | config/domaines.json |
| VERIFIED | POST /api/admin/mediatheque/cleanup | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:36` | appel api → POST /api/admin/mediatheque/cleanup |
| VERIFIED | GET /api/admin/mediatheque/:p | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:162` | appel api → GET /api/admin/mediatheque/:id |
| VERIFIED | PATCH /api/admin/mediatheque/:p | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:170` | appel api → PATCH /api/admin/mediatheque/:id |
| VERIFIED | DELETE /api/admin/mediatheque/:p | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:171` | appel api → DELETE /api/admin/mediatheque/:id |
| VERIFIED | POST /api/admin/mediatheque/:p/replace | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:237` | appel api → POST /api/admin/mediatheque/:id/replace |
| VERIFIED | GET /api/admin/mediatheque | `wisal-admin/src/components/cms/media-input.tsx:21` | appel api → GET /api/admin/mediatheque |
| VERIFIED | POST /api/admin/mediatheque | `wisal-admin/src/components/cms/media-library.tsx:41` | appel api → POST /api/admin/mediatheque |
| VERIFIED | GET /api/admin/mediatheque | `wisal-admin/src/components/cms/media-library.tsx:47` | appel api → GET /api/admin/mediatheque |
| VERIFIED | GET /api/admin/stockage/usage | `wisal-admin/src/components/ops/stockage-tab.tsx:59` | appel api → GET /api/admin/stockage/usage |
| VERIFIED | GET /api/admin/stockage/usage | `wisal-admin/src/components/ops/stockage-tab.tsx:61` | appel api → GET /api/admin/stockage/usage |
| INFERRED | DELETE /api/admin/content/trash/:p | `wisal-admin/src/app/(admin)/corbeille/page.tsx:40` | appel api → DELETE /api/admin/content/trash/:id |
| INFERRED | POST /api/admin/designbuild/inspirations/:p/image | `wisal-admin/src/app/(admin)/design-build/page.tsx:394` | appel api → POST /api/admin/designbuild/inspirations/:id/image |
| INFERRED | POST /api/admin/demo-data/purge | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:39` | appel api → POST /api/admin/demo-data/purge |
| INFERRED | GET /api/lab/orders/:p | `wisal-admin/src/app/(admin)/lab/page.tsx:165` | appel api → GET /api/lab/orders/:id |
| INFERRED | GET /api/:p/listings | `wisal-admin/src/app/(admin)/moderation/a-la-une/page.tsx:33` | appel api → GET /api/files/:token |
| INFERRED | POST /api/admin/supply/products/:p/images | `wisal-admin/src/app/(admin)/supply/produits/page.tsx:133` | appel api → POST /api/admin/supply/products/:id/images |
| INFERRED | POST /api/admin/accounts/users/:p/erase | `wisal-admin/src/components/accounts/accounts.tsx:97` | appel api → POST /api/admin/accounts/users/:id/erase |
| INFERRED | POST /api/admin/content/pros/:p/photos | `wisal-admin/src/components/content/content-pros.tsx:179` | appel api → POST /api/admin/content/pros/:id/photos |
| INFERRED | GET /api/lab/meta | `wisal-admin/src/components/content/lab-profiles.tsx:23` | appel api → GET /api/lab/meta |
| INFERRED | POST /api/lab/my-labs/:p/photos | `wisal-admin/src/components/content/lab-profiles.tsx:95` | appel api → POST /api/lab/my-labs/:orgId/photos |
| INFERRED | POST /api/admin/content/listings/:p/photos | `wisal-admin/src/components/content/listing-editor.tsx:253` | appel api → POST /api/admin/content/listings/:id/photos |
| INFERRED | GET /api/finance/requests/:p/documents | `wisal-admin/src/components/documents-list.tsx:15` | appel api → GET /api/finance/requests/:id/documents |
| INFERRED | GET /api/finance/documents/:p/link | `wisal-admin/src/components/documents-list.tsx:18` | appel api → GET /api/finance/documents/:docId/link |
| INFERRED | POST /api/admin/equip/products/:p/photos | `wisal-admin/src/components/equip/product-form.tsx:48` | appel api → POST /api/admin/equip/products/:id/photos |
| INFERRED | POST /api/admin/equip/products/:p/photos | `wisal-admin/src/components/equip/resale-form.tsx:34` | appel api → POST /api/admin/equip/products/:id/photos |

## Database impact

_Aucun élément trouvé dans l'index pour cette section._

## API impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/files/:token (auth obligatoire) | `wisal-backend/src/modules/documents/files.routes.ts:11` | route déclarée dans un fichier de la notion |
| VERIFIED | GET /api/admin/mediatheque (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:29` | route déclarée dans un fichier de la notion |
| VERIFIED | POST /api/admin/mediatheque (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:38` | route déclarée dans un fichier de la notion |
| VERIFIED | POST /api/admin/mediatheque/cleanup (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:44` | route déclarée dans un fichier de la notion |
| VERIFIED | GET /api/admin/mediatheque/:id (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:48` | route déclarée dans un fichier de la notion |
| VERIFIED | PATCH /api/admin/mediatheque/:id (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:52` | route déclarée dans un fichier de la notion |
| VERIFIED | POST /api/admin/mediatheque/:id/replace (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:61` | route déclarée dans un fichier de la notion |
| VERIFIED | DELETE /api/admin/mediatheque/:id (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:68` | route déclarée dans un fichier de la notion |
| VERIFIED | GET /api/admin/stockage/usage (auth obligatoire ; droits can_manage_settings) | `wisal-backend/src/modules/stockage/stockage.routes.ts:64` | route déclarée dans un fichier de la notion |
| VERIFIED | GET /api/uploads/limits (auth aucune) | `wisal-backend/src/modules/stockage/stockage.routes.ts:71` | route déclarée dans un fichier de la notion |
| INFERRED | GET /api/leads/mine/:id (auth obligatoire) | `wisal-backend/src/modules/leads/leads.routes.ts:66` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/immo/my-listings/:id/photos (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:152` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/immo/my-listings/:id (auth obligatoire) | `wisal-backend/src/modules/immo/immo.routes.ts:198` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/transfer/listings/:id/documents (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:90` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/transfer/documents/:id/link (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:98` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/transfer/my-listings/:id/photos (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:127` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/transfer/my-listings/:id (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:173` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/transfer/my-listings/:id/documents (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:203` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/transfer/my-listings/:id/documents/:docId (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:210` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/finance/requests/:id/documents (auth obligatoire) | `wisal-backend/src/modules/finance/finance.routes.ts:73` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/finance/requests/:id/documents (auth obligatoire) | `wisal-backend/src/modules/finance/finance.routes.ts:81` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/finance/documents/:docId/link (auth obligatoire) | `wisal-backend/src/modules/finance/finance.routes.ts:86` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/equip/my-resales/:id/photos (auth obligatoire) | `wisal-backend/src/modules/equip/equip.routes.ts:109` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/equip/products/:id/photos (auth obligatoire ; droits can_manage_catalog) | `wisal-backend/src/modules/equip/equip.routes.ts:201` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/account (auth obligatoire) | `wisal-backend/src/modules/account/account.routes.ts:63` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/cms/pages/:type/*slug (auth facultative) | `wisal-backend/src/modules/cms/cms.routes.ts:31` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/admin/cms/pages/:id/draft/preview (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/cms/cms.routes.ts:100` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/admin/cms/preview (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/cms/cms.routes.ts:109` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/cms/media (auth obligatoire ; droits can_edit_content) | `wisal-backend/src/modules/cms/cms.routes.ts:153` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/career/profile (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:125` | appelle une fonction d'un fichier de la notion |
| INFERRED | PUT /api/career/profile (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:130` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/career/profile/cv (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:140` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/career/profile/cv (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:145` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/career/profile/cv/link (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:150` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/career/jobs/:id/apply (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:160` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/career/my-jobs/:id (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:230` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/career/received/:id (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:260` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/career/received/:id/cv-link (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:268` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/career/candidates/:id (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:277` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/career/candidates/:id/unlock (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:281` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/career/candidates/:id/cv-link (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:285` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/demo-data/purge (auth obligatoire ; droits can_manage_users) | `wisal-backend/src/modules/demo/demo.routes.ts:19` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/lab/meta (auth aucune) | `wisal-backend/src/modules/lab/lab.routes.ts:63` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/lab/my-labs/:orgId/photos (auth obligatoire) | `wisal-backend/src/modules/lab/lab.routes.ts:101` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/lab/orders/:id (auth obligatoire) | `wisal-backend/src/modules/lab/lab.routes.ts:122` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/lab/orders/:id/files (auth obligatoire) | `wisal-backend/src/modules/lab/lab.routes.ts:144` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/lab/files/:docId/link (auth obligatoire) | `wisal-backend/src/modules/lab/lab.routes.ts:160` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/pros/me/profiles/:id/photos (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:60` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/pros/me/requests/:id/quote (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:79` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/projects/mine/:id/documents (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:145` | appelle une fonction d'un fichier de la notion |
| INFERRED | GET /api/projects/documents/:id/link (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:153` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/designbuild/inspirations/:id/image (auth obligatoire ; droits can_access_admin, can_edit_content) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:226` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/supply/products/:id/images (auth obligatoire ; droits can_manage_catalog) | `wisal-backend/src/modules/supply/supply.routes.ts:250` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/content/listings/:id/photos (auth obligatoire ; droits can_manage_wisal_content, can_manage_content) | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:85` | appelle une fonction d'un fichier de la notion |
| INFERRED | DELETE /api/admin/content/trash/:id (auth obligatoire ; droits can_manage_wisal_content, can_purge_content) | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:217` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/content/pros/:id/photos (auth obligatoire ; droits can_manage_wisal_content, can_manage_content) | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:276` | appelle une fonction d'un fichier de la notion |
| INFERRED | POST /api/admin/accounts/users/:id/erase (auth obligatoire ; droits can_manage_accounts, can_erase_accounts) | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:96` | appelle une fonction d'un fichier de la notion |

## Permission impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | POST /api/finance/requests/:id/documents : can_manage_leads (dans le handler), can_manage (dans le handler) | `wisal-backend/src/modules/finance/finance.routes.ts:73` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/finance/requests/:id/documents : can_manage_leads (dans le handler), can_manage (dans le handler) | `wisal-backend/src/modules/finance/finance.routes.ts:81` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/finance/documents/:docId/link : can_manage_leads (dans le handler), can_manage (dans le handler) | `wisal-backend/src/modules/finance/finance.routes.ts:86` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/equip/products/:id/photos : can_manage_catalog | `wisal-backend/src/modules/equip/equip.routes.ts:201` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/cms/pages/:type/*slug : can_edit_content (dans le handler) | `wisal-backend/src/modules/cms/cms.routes.ts:31` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/cms/pages/:id/draft/preview : can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:100` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/cms/preview : can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:109` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/cms/media : can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:153` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/demo-data/purge : can_manage_users | `wisal-backend/src/modules/demo/demo.routes.ts:19` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/projects/documents/:id/link : can_manage_leads (dans le handler) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:153` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/designbuild/inspirations/:id/image : can_access_admin, can_edit_content | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:226` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/supply/products/:id/images : can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:250` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/listings/:id/photos : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:85` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/content/trash/:id : can_manage_wisal_content, can_purge_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:217` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/content/pros/:id/photos : can_manage_wisal_content, can_manage_content | `wisal-backend/src/modules/admin-content/admin-content.routes.ts:276` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/mediatheque : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:29` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/mediatheque : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:38` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/mediatheque/cleanup : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:44` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/mediatheque/:id : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:48` | requireRelation / check OpenFGA |
| VERIFIED | PATCH /api/admin/mediatheque/:id : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:52` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/mediatheque/:id/replace : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:61` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/mediatheque/:id : can_edit_content | `wisal-backend/src/modules/mediatheque/mediatheque.routes.ts:68` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/stockage/usage : can_manage_settings | `wisal-backend/src/modules/stockage/stockage.routes.ts:64` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/accounts/users/:id/erase : can_manage_accounts, can_erase_accounts | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:96` | requireRelation / check OpenFGA |
| VERIFIED | écran /cms/medias affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:38` | SECTION_PERMISSIONS |
| VERIFIED | écran /corbeille affiché si can_manage_content ou can_manage_wisal_content ou can_purge_content | `wisal-admin/src/lib/permissions.ts:43` | SECTION_PERMISSIONS |
| VERIFIED | écran /design-build affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:27` | SECTION_PERMISSIONS |
| VERIFIED | écran /donnees-exemple affiché si can_manage_users | `wisal-admin/src/lib/permissions.ts:46` | SECTION_PERMISSIONS |
| VERIFIED | écran /lab affiché si can_moderate ou can_supervise_lab | `wisal-admin/src/lib/permissions.ts:26` | SECTION_PERMISSIONS |
| VERIFIED | écran /moderation/a-la-une affiché si can_manage_promotions | `wisal-admin/src/lib/permissions.ts:16` | SECTION_PERMISSIONS |
| VERIFIED | écran /supply/produits affiché si can_manage_catalog | `wisal-admin/src/lib/permissions.ts:34` | SECTION_PERMISSIONS |
| VERIFIED | écran /utilisateurs affiché si can_manage_accounts ou can_manage_users | `wisal-admin/src/lib/permissions.ts:40` | SECTION_PERMISSIONS |
| VERIFIED | écran /cms/pages/[id] affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:38` | SECTION_PERMISSIONS |
| VERIFIED | écran /cms/referencement affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:38` | SECTION_PERMISSIONS |
| VERIFIED | écran /publicites affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:39` | SECTION_PERMISSIONS |
| VERIFIED | écran /crm/[id] affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` | SECTION_PERMISSIONS |
| VERIFIED | écran /equip/produits affiché si can_manage_catalog | `wisal-admin/src/lib/permissions.ts:24` | SECTION_PERMISSIONS |
| VERIFIED | écran /parametres affiché si can_manage_settings | `wisal-admin/src/lib/permissions.ts:45` | SECTION_PERMISSIONS |
| VERIFIED | écran /career affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:22` | SECTION_PERMISSIONS |
| VERIFIED | écran /immo affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:20` | SECTION_PERMISSIONS |
| VERIFIED | écran /transfer affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:21` | SECTION_PERMISSIONS |

## Background jobs impact

_Aucun élément trouvé dans l'index pour cette section._

## Infrastructure impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | service api reconstruit depuis wisal-backend | `wisal-Deploy/dokploy/docker-compose.yml:228` | build.context du Compose |
| VERIFIED | service worker reconstruit depuis wisal-backend | `wisal-Deploy/dokploy/docker-compose.yml:274` | build.context du Compose |
| VERIFIED | application Dokploy « wisal-front » (branche production) | `wisal-Deploy/README.md:41` | versions.env → branche production → Dokploy |
| VERIFIED | application Dokploy « wisal-admin » (branche production) | `wisal-Deploy/README.md:42` | versions.env → branche production → Dokploy |
| VERIFIED | service api (dépend de postgres, redis, openfga, clamav) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:228` | docker-compose.yml |
| VERIFIED | service statique (dépend de api) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:309` | docker-compose.yml |
| VERIFIED | service sauvegarde (dépend de postgres, api) ; contrôle de santé | `wisal-Deploy/dokploy/docker-compose.yml:385` | docker-compose.yml |
| VERIFIED | service worker dépend de api | `wisal-Deploy/dokploy/docker-compose.yml:274` | depends_on |
| VERIFIED | service statique dépend de api | `wisal-Deploy/dokploy/docker-compose.yml:309` | depends_on |
| VERIFIED | service sauvegarde dépend de api | `wisal-Deploy/dokploy/docker-compose.yml:385` | depends_on |
| VERIFIED | volume storage monté par api | `wisal-Deploy/dokploy/docker-compose.yml:228` | volumes du service |
| VERIFIED | volume storage monté par worker | `wisal-Deploy/dokploy/docker-compose.yml:274` | volumes du service |
| VERIFIED | volume storage monté par statique | `wisal-Deploy/dokploy/docker-compose.yml:309` | volumes du service |
| VERIFIED | volume storage monté par sauvegarde | `wisal-Deploy/dokploy/docker-compose.yml:385` | volumes du service |

## Tests to execute

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | test front limits.test.ts | `wisal-front/src/lib/upload/__tests__/limits.test.ts` | importe un fichier touché |
| VERIFIED | test front rien-en-dur-2.test.ts | `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts` | importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) account.test.ts | `wisal-backend/tests/account.test.ts` | appelle /api/account |
| VERIFIED | test d'API (base réelle, CI) admin-content.test.ts | `wisal-backend/tests/admin-content.test.ts` | appelle /api/admin/content/trash/:p, /api/admin/content/listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) admin-crud-2.test.ts | `wisal-backend/tests/admin-crud-2.test.ts` | appelle /api/admin/accounts/users/:p/erase, /api/admin/content/pros/:p/photos |
| VERIFIED | test d'API (base réelle, CI) alerts-newsletter-ads.test.ts | `wisal-backend/tests/alerts-newsletter-ads.test.ts` | appelle /api/immo/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) career.test.ts | `wisal-backend/tests/career.test.ts` | appelle /api/career/profile, /api/career/profile/cv |
| VERIFIED | test d'API (base réelle, CI) chat-google.test.ts | `wisal-backend/tests/chat-google.test.ts` | appelle /api/leads/mine/:p |
| VERIFIED | test d'API (base réelle, CI) cms-locale-legal.test.ts | `wisal-backend/tests/cms-locale-legal.test.ts` | appelle /api/cms/pages/legal/confidentialite, /api/cms/pages/legal/:p |
| VERIFIED | test d'API (base réelle, CI) cms.test.ts | `wisal-backend/tests/cms.test.ts` | appelle /api/cms/pages/guide/louer-un-local-pour-cabinet-dentaire, /api/cms/pages/article/ouvrir-son-cabinet-en-2027 |
| VERIFIED | test d'API (base réelle, CI) content.test.ts | `wisal-backend/tests/content.test.ts` | appelle /api/cms/pages/page/rubrique-finance, /api/admin/cms/preview |
| VERIFIED | test d'API (base réelle, CI) correctifs-a.test.ts | `wisal-backend/tests/correctifs-a.test.ts` | importe un fichier touché ; appelle /api/admin/demo-data/purge, /api/account |
| VERIFIED | test d'API (base réelle, CI) demo-data.test.ts | `wisal-backend/tests/demo-data.test.ts` | appelle /api/admin/demo-data/purge, /api/admin/supply/products/:p/images |
| VERIFIED | test d'API (base réelle, CI) design-build.test.ts | `wisal-backend/tests/design-build.test.ts` | appelle /api/pros/me/profiles/:p/photos, /api/pros/me/requests/:p/quote |
| VERIFIED | test d'API (base réelle, CI) equip.test.ts | `wisal-backend/tests/equip.test.ts` | appelle /api/equip/my-resales/:p/photos |
| VERIFIED | test d'API (base réelle, CI) espace-annonces.test.ts | `wisal-backend/tests/espace-annonces.test.ts` | appelle /api/immo/my-listings/:p/photos, /api/immo/my-listings/:p |
| VERIFIED | test d'API (base réelle, CI) finance.test.ts | `wisal-backend/tests/finance.test.ts` | appelle /api/finance/requests/:p/documents, /api/finance/documents/:p/link |
| VERIFIED | test d'API (base réelle, CI) guest-contact.test.ts | `wisal-backend/tests/guest-contact.test.ts` | appelle /api/immo/my-listings/:p/photos |
| VERIFIED | test d'API (base réelle, CI) immo.test.ts | `wisal-backend/tests/immo.test.ts` | appelle /api/immo/my-listings/:p/photos, /api/immo/my-listings/:p |
| VERIFIED | test d'API (base réelle, CI) lab.test.ts | `wisal-backend/tests/lab.test.ts` | importe un fichier touché ; appelle /api/lab/orders/:p, /api/lab/orders/:p/files |
| VERIFIED | test d'API (base réelle, CI) leads.test.ts | `wisal-backend/tests/leads.test.ts` | appelle /api/leads/mine/:p |
| VERIFIED | test d'API (base réelle, CI) maps.test.ts | `wisal-backend/tests/maps.test.ts` | appelle /api/immo/my-listings/:p |
| VERIFIED | test d'API (base réelle, CI) mediatheque.test.ts | `wisal-backend/tests/mediatheque.test.ts` | appelle /api/admin/mediatheque, /api/admin/mediatheque/:p |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-2.test.ts | `wisal-backend/tests/rien-en-dur-2.test.ts` | appelle /api/lab/meta, /api/cms/pages/page/rubrique-design |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-4.test.ts | `wisal-backend/tests/rien-en-dur-4.test.ts` | appelle /api/lab/meta |
| VERIFIED | test d'API (base réelle, CI) sauvegardes.test.ts | `wisal-backend/tests/sauvegardes.test.ts` | appelle /api/admin/content/trash/retention |
| VERIFIED | test d'API (base réelle, CI) securite.test.ts | `wisal-backend/tests/securite.test.ts` | appelle /api/files/eyJkIjoiYWJjIn0.c2lnbmF0dXJl, /api/files/[masqué] |
| VERIFIED | test d'API (base réelle, CI) stockage.test.ts | `wisal-backend/tests/stockage/stockage.test.ts` | importe un fichier touché ; appelle /api/career/profile, /api/career/profile/cv |
| VERIFIED | test d'API (base réelle, CI) tags.test.ts | `wisal-backend/tests/tags.test.ts` | appelle /api/career/my-jobs/:p, /api/career/profile |
| VERIFIED | test d'API (base réelle, CI) taxonomy.test.ts | `wisal-backend/tests/taxonomy.test.ts` | appelle /api/career/profile |
| VERIFIED | test d'API (base réelle, CI) transfer.test.ts | `wisal-backend/tests/transfer.test.ts` | appelle /api/transfer/my-listings/:p/photos, /api/transfer/listings/:p/documents |
| VERIFIED | test d'API (base réelle, CI) unit.test.ts | `wisal-backend/tests/unit.test.ts` | importe un fichier touché |
| VERIFIED | e2e e2e-contenu.mjs | `wisal-backend/e2e/e2e-contenu.mjs` | appelle /api/admin/mediatheque, /api/admin/mediatheque/:p |
| VERIFIED | e2e e2e-crud-all.mjs | `wisal-backend/e2e/e2e-crud-all.mjs` | appelle /api/career/jobs/:p/apply, /api/admin/designbuild/inspirations/:p/image |
| VERIFIED | e2e e2e-espace-annonces.mjs | `wisal-backend/e2e/e2e-espace-annonces.mjs` | appelle /api/transfer/my-listings/:p/photos, /api/equip/my-resales/:p/photos |
| VERIFIED | e2e e2e-rien-en-dur-2.mjs | `wisal-backend/e2e/e2e-rien-en-dur-2.mjs` | appelle /api/lab/meta |
| VERIFIED | e2e e2e-stockage.mjs | `wisal-backend/e2e/e2e-stockage.mjs` | appelle /api/transfer/my-listings/:p/photos, /api/transfer/my-listings/:p/documents |
| VERIFIED | e2e e2e-transfer.mjs | `wisal-backend/e2e/e2e-transfer.mjs` | appelle /api/transfer/my-listings/:p/documents |
| VERIFIED | e2e seed-equip-resales.mjs | `wisal-backend/e2e/seed-equip-resales.mjs` | appelle /api/equip/my-resales/:p/photos |
| VERIFIED | e2e seed-equip.mjs | `wisal-backend/e2e/seed-equip.mjs` | appelle /api/admin/equip/products/:p/photos |
| VERIFIED | e2e seed-transfer.mjs | `wisal-backend/e2e/seed-transfer.mjs` | appelle /api/transfer/my-listings/:p/photos |

## Deployment implications

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | publier par versions.sh proposer → publier (commits exacts dans versions.env), puis Deploy dans Dokploy | `wisal-Deploy/README.md:21` | procédure de mise en ligne |
| INFERRED | ordre : API compatible avec l'ancien site/admin d'abord (contrat rétrocompatible), puis site et admin | `wisal-Deploy/README.md:38` | trois applications aux versions indépendantes |

## Risks

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/finance/requests/:id/documents consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/finance/finance.routes.ts:81` | appels des deux côtés |
| VERIFIED | GET /api/finance/documents/:docId/link consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/finance/finance.routes.ts:86` | appels des deux côtés |
| VERIFIED | GET /api/lab/meta consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/lab/lab.routes.ts:63` | appels des deux côtés |
| VERIFIED | POST /api/lab/my-labs/:orgId/photos consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/lab/lab.routes.ts:101` | appels des deux côtés |
| VERIFIED | GET /api/lab/orders/:id consommée par le site ET l'admin : tout changement de contrat touche deux applications | `wisal-backend/src/modules/lab/lab.routes.ts:122` | appels des deux côtés |

## Recommended implementation order

1. Backend : validation Zod, services, routes ; messages d'erreur (errors-extract) ; tests d'API
2. Droits OpenFGA (authz/model.fga + tests du modèle) et SECTION_PERMISSIONS de l'admin si un écran change
3. Admin : types, tableaux, filtres, formulaires, actions
4. Site : types, fiches, filtres, badges, formulaires ; clés de dictionnaire (« rien en dur ») déclarées côté API
5. wisal-Deploy : compose, variables (env.exemple ×2, guide § 8), verifier-config.py
6. Contrôles locaux (lint, typecheck, tests) puis CI verte, puis versions.sh proposer/publier

## Confidence level

261 VERIFIED, 272 INFERRED, 1 UNKNOWN sur 534 éléments (49 % vérifiés).

Niveau : **moyen** pour les relations listées ; aucune garantie d'exhaustivité.

## Unknowns

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | 62 élément(s) du site/admin déduits (chemin d'API calculé, méthode dynamique ou mot-clé) : à confirmer | `—` | analyse statique |
| UNKNOWN | SQL brut (sql`…`), contenus du CMS et appels construits à l'exécution peuvent échapper à l'analyse | `—` | limite de l'analyse statique |

## Graph

```mermaid
flowchart LR
  n723a474554202f6170692f6c["GET /api/leads/mine/:id"]
  n633a776973616c2d66726f6e["site  id /page.tsx"]
  n723a474554202f6170692f6c --> n633a776973616c2d66726f6e
  n723a44454c455445202f6170["DELETE /api/immo/my-listings/:id"]
  n633a776973616c2d66726f6e["site publish/photo-manager.tsx"]
  n723a44454c455445202f6170 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f74["GET /api/transfer/listings/:id/documents"]
  n633a776973616c2d66726f6e["site transfer/data-room.tsx"]
  n723a474554202f6170692f74 --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site transfer/request-panel.tsx"]
  n723a474554202f6170692f74 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f74["GET /api/transfer/documents/:id/link"]
  n723a474554202f6170692f74 --> n633a776973616c2d66726f6e
  n723a44454c455445202f6170["DELETE /api/transfer/my-listings/:id"]
  n633a776973616c2d66726f6e["site  id /page.tsx"]
  n723a44454c455445202f6170 --> n633a776973616c2d66726f6e
  n723a474554202f6170692f66["GET /api/files/:token"]
  n633a776973616c2d61646d69["admin a-la-une/page.tsx"]
  n723a474554202f6170692f66 --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/finance/requests/:id/documents"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site finance/upload.ts"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a474554202f6170692f66["GET /api/finance/requests/:id/documents"]
  n723a474554202f6170692f66 --> n633a776973616c2d66726f6e
  n633a776973616c2d61646d69["admin components/documents-list.tsx"]
  n723a474554202f6170692f66 --> n633a776973616c2d61646d69
```
