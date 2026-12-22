# CHANGE IMPACT REPORT

Généré le 2026-12-22 sur les commits : wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c.

> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.

## Requested change

« Modifier un statut du CRM interne »

Domaines reconnus : crm · notions : statut.

## Business domains involved

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | CRM interne et leads | `config/domaines.json` | mot-clé « crm » dans la demande |

## Directly affected files

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | leads.jobs.ts | `wisal-backend/src/modules/leads/leads.jobs.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | leads.routes.ts | `wisal-backend/src/modules/leads/leads.routes.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | leads.service.ts | `wisal-backend/src/modules/leads/leads.service.ts` | lit ou écrit une table concernée dans un module du domaine |
| VERIFIED | leads.schema.ts | `wisal-backend/src/modules/leads/leads.schema.ts` | validation Zod des routes du domaine (leads.routes.ts) |
| VERIFIED | schéma Drizzle de leads | `wisal-backend/src/db/schema.ts:378` | déclaration pgTable |
| VERIFIED | schéma Drizzle de lead_events | `wisal-backend/src/db/schema.ts:440` | déclaration pgTable |
| VERIFIED | schéma Drizzle de lead_stages | `wisal-backend/src/db/schema.ts:330` | déclaration pgTable |
| VERIFIED | schéma Drizzle de lead_routing_rules | `wisal-backend/src/db/schema.ts:366` | déclaration pgTable |
| VERIFIED | schéma Drizzle de crm_labels | `wisal-backend/src/db/schema/tags.ts:103` | déclaration pgTable |

## Indirectly affected components

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | demo.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/demo/demo.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | designbuild.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/designbuild/designbuild.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | crm-labels.service.ts écrit la table (autre domaine) | `wisal-backend/src/modules/tags/crm-labels.service.ts` | à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change |
| VERIFIED | page /academy/[slug] | `wisal-front/src/app/academy/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets | `wisal-front/src/app/espace/projets/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets/[id] | `wisal-front/src/app/espace/projets/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes | `wisal-front/src/app/espace/pro/demandes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes/[id] | `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /equip/[slug] | `wisal-front/src/app/equip/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /finance/demande | `wisal-front/src/app/finance/demande/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/annonce/[slug] | `wisal-front/src/app/immo/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /supply/panier | `wisal-front/src/app/supply/panier/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /supply/commande/[code] | `wisal-front/src/app/supply/commande/[code]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /supply/suivi | `wisal-front/src/app/supply/suivi/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/annonce/[slug] | `wisal-front/src/app/transfer/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ceder | `wisal-front/src/app/transfer/ceder/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro | `wisal-front/src/app/espace/pro/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /build/devis | `wisal-front/src/app/build/devis/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /design/projet | `wisal-front/src/app/design/projet/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /equip/comparer | `wisal-front/src/app/equip/comparer/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/favoris | `wisal-front/src/app/espace/favoris/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-front/src/app/immo/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo/type/[slug] | `wisal-front/src/app/immo/type/[slug]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo/ville/[city] | `wisal-front/src/app/immo/ville/[city]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /apercu | `wisal-front/src/app/apercu/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /finance | `wisal-front/src/app/finance/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page / | `wisal-front/src/app/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /candidats | `wisal-front/src/app/candidats/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /build | `wisal-front/src/app/build/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /design | `wisal-front/src/app/design/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /media | `wisal-admin/src/app/(admin)/media/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /academy | `wisal-admin/src/app/(admin)/academy/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /career | `wisal-admin/src/app/(admin)/career/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-admin/src/app/(admin)/immo/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /transfer | `wisal-admin/src/app/(admin)/transfer/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | account.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/account/account.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | admin.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/admin/admin.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | admin-ops.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/admin-content/admin-ops.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | automations.ops.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/automations/automations.ops.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | automations.reactivation.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/automations/automations.reactivation.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | automations.rules.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/automations/automations.rules.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | chat.service.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/chat/chat.service.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | credits.routes.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/credits/credits.routes.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |
| VERIFIED | finance.routes.ts lit seulement la table (autre domaine) | `wisal-backend/src/modules/finance/finance.routes.ts` | lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression |

## Frontend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/leads/mine | `wisal-front/src/app/espace/demandes/page.tsx:26` | appel clientFetch → GET /api/leads/mine |
| VERIFIED | GET /api/leads/mine/:p | `wisal-front/src/app/espace/demandes/[id]/page.tsx:53` | appel clientFetch → GET /api/leads/mine/:id |
| VERIFIED | GET /api/leads/mine | `wisal-front/src/app/espace/page.tsx:17` | appel clientFetch → GET /api/leads/mine |
| VERIFIED | POST /api/leads | `wisal-front/src/components/transfer/sell-form.tsx:38` | appel clientFetch → POST /api/leads |
| VERIFIED | cache du site revalidé après écriture sur POST /api/equip/requests | `wisal-backend/src/app.ts:138` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/sessions/:id/register | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/academy/courses/:id/enroll | `wisal-backend/src/app.ts:164` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/pros/me/requests | `wisal-backend/src/app.ts:174` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/pros/me/requests/:id | `wisal-backend/src/app.ts:174` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/pros/me/requests/:id/quote | `wisal-backend/src/app.ts:174` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/pros/me/requests/:id/decline | `wisal-backend/src/app.ts:174` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/admin/designbuild/projects | `wisal-backend/src/app.ts:177` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur GET /api/admin/designbuild/projects/:id | `wisal-backend/src/app.ts:177` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/admin/designbuild/projects/:id/forward | `wisal-backend/src/app.ts:177` | revalidateOnWrite au montage |
| VERIFIED | cache du site revalidé après écriture sur POST /api/admin/designbuild/projects/:id/status | `wisal-backend/src/app.ts:177` | revalidateOnWrite au montage |
| VERIFIED | page /espace/credits | `wisal-front/src/app/espace/credits/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/demandes | `wisal-front/src/app/espace/demandes/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/demandes/[id] | `wisal-front/src/app/espace/demandes/[id]/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/messages | `wisal-front/src/app/espace/messages/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace | `wisal-front/src/app/espace/page.tsx` | appelle l'API directement |
| VERIFIED | page /espace/profil | `wisal-front/src/app/espace/profil/page.tsx` | appelle l'API directement |
| VERIFIED | page /academy/[slug] | `wisal-front/src/app/academy/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets | `wisal-front/src/app/espace/projets/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/projets/[id] | `wisal-front/src/app/espace/projets/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes | `wisal-front/src/app/espace/pro/demandes/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro/demandes/[id] | `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /equip/[slug] | `wisal-front/src/app/equip/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /finance/demande | `wisal-front/src/app/finance/demande/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /immo/annonce/[slug] | `wisal-front/src/app/immo/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /supply/panier | `wisal-front/src/app/supply/panier/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /supply/commande/[code] | `wisal-front/src/app/supply/commande/[code]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /supply/suivi | `wisal-front/src/app/supply/suivi/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/annonce/[slug] | `wisal-front/src/app/transfer/annonce/[slug]/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /transfer/ceder | `wisal-front/src/app/transfer/ceder/page.tsx` | importe (profondeur 1) un fichier qui appelle l'API |
| VERIFIED | page /espace/pro | `wisal-front/src/app/espace/pro/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /build/devis | `wisal-front/src/app/build/devis/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /design/projet | `wisal-front/src/app/design/projet/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /equip/comparer | `wisal-front/src/app/equip/comparer/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /espace/favoris | `wisal-front/src/app/espace/favoris/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-front/src/app/immo/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo/type/[slug] | `wisal-front/src/app/immo/type/[slug]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /immo/ville/[city] | `wisal-front/src/app/immo/ville/[city]/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /apercu | `wisal-front/src/app/apercu/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /finance | `wisal-front/src/app/finance/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page / | `wisal-front/src/app/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /candidats | `wisal-front/src/app/candidats/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /build | `wisal-front/src/app/build/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /design | `wisal-front/src/app/design/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/academy/organisateur/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/academy/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite rubric, type, rubric (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/alertes/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/annonces/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/career/candidatures/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/career/cvtheque/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/career/offres/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-front/src/app/espace/career/offres/[id]/page.tsx` | dossier du domaine + nom de colonne |

… et 49 autre(s) (voir le JSON : `reports/impact/*.json`).

## Backend impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | LEADS_QUEUE() — référence leads | `wisal-backend/src/modules/leads/leads.jobs.ts:12` | référence directe à la table (module du domaine) |
| VERIFIED | closeLeadsQueue() — référence leads | `wisal-backend/src/modules/leads/leads.jobs.ts:50` | référence directe à la table (module du domaine) |
| VERIFIED | sendDailyDigest() — lit leads | `wisal-backend/src/modules/leads/leads.jobs.ts:55` | référence directe à la table (module du domaine) |
| VERIFIED | sendDailyDigest() — lit leadStages | `wisal-backend/src/modules/leads/leads.jobs.ts:55` | référence directe à la table (module du domaine) |
| VERIFIED | config() — écrit/lit leadRoutingRules | `wisal-backend/src/modules/leads/leads.routes.ts:130` | référence directe à la table (module du domaine) |
| VERIFIED | config() — écrit/lit leadStages | `wisal-backend/src/modules/leads/leads.routes.ts:130` | référence directe à la table (module du domaine) |
| VERIFIED | stageByKey() — lit leadStages | `wisal-backend/src/modules/leads/leads.service.ts:30` | référence directe à la table (module du domaine) |
| VERIFIED | routeAssignee() — écrit/lit leadRoutingRules | `wisal-backend/src/modules/leads/leads.service.ts:37` | référence directe à la table (module du domaine) |
| VERIFIED | createLead() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:70` | référence directe à la table (module du domaine) |
| VERIFIED | createLead() — écrit leads | `wisal-backend/src/modules/leads/leads.service.ts:70` | référence directe à la table (module du domaine) |
| VERIFIED | afterLeadCreated() — référence leads | `wisal-backend/src/modules/leads/leads.service.ts:149` | référence directe à la table (module du domaine) |
| VERIFIED | attachGuestLeads() — écrit leads | `wisal-backend/src/modules/leads/leads.service.ts:178` | référence directe à la table (module du domaine) |
| VERIFIED | changeStage() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:191` | référence directe à la table (module du domaine) |
| VERIFIED | changeStage() — écrit/lit leads | `wisal-backend/src/modules/leads/leads.service.ts:191` | référence directe à la table (module du domaine) |
| VERIFIED | assignLead() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:228` | référence directe à la table (module du domaine) |
| VERIFIED | assignLead() — écrit/lit leads | `wisal-backend/src/modules/leads/leads.service.ts:228` | référence directe à la table (module du domaine) |
| VERIFIED | autoAssignLead() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:256` | référence directe à la table (module du domaine) |
| VERIFIED | autoAssignLead() — écrit/lit leads | `wisal-backend/src/modules/leads/leads.service.ts:256` | référence directe à la table (module du domaine) |
| VERIFIED | addActivity() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:271` | référence directe à la table (module du domaine) |
| VERIFIED | addActivity() — écrit/lit leads | `wisal-backend/src/modules/leads/leads.service.ts:271` | référence directe à la table (module du domaine) |
| VERIFIED | markInvoiced() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:286` | référence directe à la table (module du domaine) |
| VERIFIED | markInvoiced() — écrit leads | `wisal-backend/src/modules/leads/leads.service.ts:286` | référence directe à la table (module du domaine) |
| VERIFIED | leadColumns() — référence leads | `wisal-backend/src/modules/leads/leads.service.ts:298` | référence directe à la table (module du domaine) |
| VERIFIED | leadColumns() — référence leadStages | `wisal-backend/src/modules/leads/leads.service.ts:298` | référence directe à la table (module du domaine) |
| VERIFIED | listLeads() — lit leads | `wisal-backend/src/modules/leads/leads.service.ts:320` | référence directe à la table (module du domaine) |
| VERIFIED | listLeads() — lit leadStages | `wisal-backend/src/modules/leads/leads.service.ts:320` | référence directe à la table (module du domaine) |
| VERIFIED | getLead() — lit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:349` | référence directe à la table (module du domaine) |
| VERIFIED | getLead() — lit leads | `wisal-backend/src/modules/leads/leads.service.ts:349` | référence directe à la table (module du domaine) |
| VERIFIED | getLead() — lit leadStages | `wisal-backend/src/modules/leads/leads.service.ts:349` | référence directe à la table (module du domaine) |
| VERIFIED | listMyLeads() — lit leads | `wisal-backend/src/modules/leads/leads.service.ts:385` | référence directe à la table (module du domaine) |
| VERIFIED | listMyLeads() — lit leadStages | `wisal-backend/src/modules/leads/leads.service.ts:385` | référence directe à la table (module du domaine) |
| VERIFIED | getMyLead() — lit leads | `wisal-backend/src/modules/leads/leads.service.ts:405` | référence directe à la table (module du domaine) |
| VERIFIED | getMyLead() — lit leadStages | `wisal-backend/src/modules/leads/leads.service.ts:405` | référence directe à la table (module du domaine) |
| VERIFIED | leadStats() — lit leads | `wisal-backend/src/modules/leads/leads.service.ts:435` | référence directe à la table (module du domaine) |
| VERIFIED | leadStats() — lit leadStages | `wisal-backend/src/modules/leads/leads.service.ts:435` | référence directe à la table (module du domaine) |
| VERIFIED | checkSla() — écrit leadEvents | `wisal-backend/src/modules/leads/leads.service.ts:487` | référence directe à la table (module du domaine) |
| VERIFIED | checkSla() — écrit/lit leads | `wisal-backend/src/modules/leads/leads.service.ts:487` | référence directe à la table (module du domaine) |
| VERIFIED | overdueLeadIds() — lit leads | `wisal-backend/src/modules/leads/leads.service.ts:509` | référence directe à la table (module du domaine) |
| VERIFIED | assertRoutingRule() — lit leadRoutingRules | `wisal-backend/src/modules/leads/leads.service.ts:537` | référence directe à la table (module du domaine) |
| VERIFIED | createLead() appelée par POST /api/leads | `wisal-backend/src/modules/leads/leads.service.ts:70` | appel direct depuis le handler de la route |
| VERIFIED | listMyLeads() appelée par GET /api/leads/mine | `wisal-backend/src/modules/leads/leads.service.ts:385` | appel direct depuis le handler de la route |
| VERIFIED | getMyLead() appelée par GET /api/leads/mine/:id | `wisal-backend/src/modules/leads/leads.service.ts:405` | appel direct depuis le handler de la route |
| VERIFIED | listLeads() appelée par GET /api/admin/crm/leads | `wisal-backend/src/modules/leads/leads.service.ts:320` | appel direct depuis le handler de la route |
| VERIFIED | getLead() appelée par GET /api/admin/crm/leads/:id | `wisal-backend/src/modules/leads/leads.service.ts:349` | appel direct depuis le handler de la route |
| VERIFIED | changeStage() appelée par POST /api/admin/crm/leads/:id/stage | `wisal-backend/src/modules/leads/leads.service.ts:191` | appel direct depuis le handler de la route |
| VERIFIED | addActivity() appelée par POST /api/admin/crm/leads/:id/activities | `wisal-backend/src/modules/leads/leads.service.ts:271` | appel direct depuis le handler de la route |
| VERIFIED | assignLead() appelée par POST /api/admin/crm/leads/:id/assign | `wisal-backend/src/modules/leads/leads.service.ts:228` | appel direct depuis le handler de la route |
| VERIFIED | markInvoiced() appelée par POST /api/admin/crm/leads/:id/invoiced | `wisal-backend/src/modules/leads/leads.service.ts:286` | appel direct depuis le handler de la route |
| VERIFIED | leadStats() appelée par GET /api/admin/crm/stats | `wisal-backend/src/modules/leads/leads.service.ts:435` | appel direct depuis le handler de la route |
| VERIFIED | assertRoutingRule() appelée par POST /api/admin/crm/config/routing-rules | `wisal-backend/src/modules/leads/leads.service.ts:537` | appel direct depuis le handler de la route |
| VERIFIED | assertRoutingRule() appelée par PATCH /api/admin/crm/config/routing-rules/:id | `wisal-backend/src/modules/leads/leads.service.ts:537` | appel direct depuis le handler de la route |
| VERIFIED | schéma de validation leads.schema.ts | `wisal-backend/src/modules/leads/leads.schema.ts` | importé par leads.routes.ts |
| VERIFIED | purgeExamples() — écrit/lit leads | `wisal-backend/src/modules/demo/demo.service.ts:131` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | createProject() — écrit leads | `wisal-backend/src/modules/designbuild/designbuild.service.ts:292` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | submitQuote() — écrit leadEvents | `wisal-backend/src/modules/designbuild/designbuild.service.ts:502` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | declineRequest() — écrit leadEvents | `wisal-backend/src/modules/designbuild/designbuild.service.ts:539` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | forwardProject() — écrit leadEvents | `wisal-backend/src/modules/designbuild/designbuild.service.ts:615` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | createLabel() — écrit/lit crmLabels | `wisal-backend/src/modules/tags/crm-labels.service.ts:20` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | updateLabel() — écrit/lit crmLabels | `wisal-backend/src/modules/tags/crm-labels.service.ts:28` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |
| VERIFIED | deleteLabel() — écrit crmLabels | `wisal-backend/src/modules/tags/crm-labels.service.ts:39` | écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage |

… et 146 autre(s) (voir le JSON : `reports/impact/*.json`).

## Admin impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | PATCH /api/admin/crm-labels/:p | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:191` | appel api → PATCH /api/admin/crm-labels/:id |
| VERIFIED | POST /api/admin/crm-labels | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:191` | appel api → POST /api/admin/crm-labels |
| VERIFIED | PATCH /api/admin/crm-labels/:p | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:195` | appel api → PATCH /api/admin/crm-labels/:id |
| VERIFIED | GET /api/admin/crm-labels | `wisal-admin/src/app/(admin)/cms/tags/page.tsx:245` | appel api → GET /api/admin/crm-labels |
| VERIFIED | POST /api/admin/crm/config/stages | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:18` | appel api → POST /api/admin/crm/config/stages |
| VERIFIED | PATCH /api/admin/crm/config/routing-rules/:p | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:67` | appel api → PATCH /api/admin/crm/config/routing-rules/:id |
| VERIFIED | POST /api/admin/crm/config/routing-rules | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:67` | appel api → POST /api/admin/crm/config/routing-rules |
| VERIFIED | GET /api/admin/crm/config/routing-rules | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx:96` | appel api → GET /api/admin/crm/config/routing-rules |
| VERIFIED | GET /api/admin/crm/leads | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:111` | appel api → GET /api/admin/crm/leads |
| VERIFIED | GET /api/admin/crm/leads | `wisal-admin/src/app/(admin)/crm/page.tsx:89` | appel api → GET /api/admin/crm/leads |
| VERIFIED | POST /api/admin/crm/leads/:p/stage | `wisal-admin/src/app/(admin)/crm/page.tsx:92` | appel api → POST /api/admin/crm/leads/:id/stage |
| VERIFIED | GET /api/admin/crm/leads/:p | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:30` | appel api → GET /api/admin/crm/leads/:id |
| VERIFIED | POST /api/admin/crm/leads/:p/stage | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:34` | appel api → POST /api/admin/crm/leads/:id/stage |
| VERIFIED | POST /api/admin/crm/leads/:p/activities | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:35` | appel api → POST /api/admin/crm/leads/:id/activities |
| VERIFIED | POST /api/admin/crm/leads/:p/assign | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:36` | appel api → POST /api/admin/crm/leads/:id/assign |
| VERIFIED | POST /api/admin/crm/leads/:p/invoiced | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx:37` | appel api → POST /api/admin/crm/leads/:id/invoiced |
| VERIFIED | GET /api/admin/crm/leads | `wisal-admin/src/app/(admin)/finance/page.tsx:31` | appel api → GET /api/admin/crm/leads |
| VERIFIED | GET /api/admin/crm/stats | `wisal-admin/src/app/(admin)/page.tsx:16` | appel api → GET /api/admin/crm/stats |
| VERIFIED | GET /api/admin/crm/config/stages | `wisal-admin/src/components/crm/use-crm.ts:8` | appel api → GET /api/admin/crm/config/stages |
| VERIFIED | GET /api/admin/crm-labels | `wisal-admin/src/components/tags/api.ts:73` | appel api → GET /api/admin/crm-labels |
| VERIFIED | PUT /api/admin/crm-labels/:p/:p | `wisal-admin/src/components/tags/crm-label-select.tsx:13` | appel api → PUT /api/admin/crm-labels/:target/:id |
| VERIFIED | page /cms/tags | `wisal-admin/src/app/(admin)/cms/tags/page.tsx` | appelle l'API directement |
| VERIFIED | page /crm/configuration | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx` | appelle l'API directement |
| VERIFIED | page /crm/liste | `wisal-admin/src/app/(admin)/crm/liste/page.tsx` | appelle l'API directement |
| VERIFIED | page /crm | `wisal-admin/src/app/(admin)/crm/page.tsx` | appelle l'API directement |
| VERIFIED | page /crm/[id] | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx` | appelle l'API directement |
| VERIFIED | page /design-build | `wisal-admin/src/app/(admin)/design-build/page.tsx` | appelle l'API directement |
| VERIFIED | page /donnees-exemple | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx` | appelle l'API directement |
| VERIFIED | page /finance | `wisal-admin/src/app/(admin)/finance/page.tsx` | appelle l'API directement |
| VERIFIED | page / | `wisal-admin/src/app/(admin)/page.tsx` | appelle l'API directement |
| VERIFIED | page /paiements | `wisal-admin/src/app/(admin)/paiements/page.tsx` | appelle l'API directement |
| VERIFIED | page /supply/commandes | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx` | appelle l'API directement |
| VERIFIED | page /media | `wisal-admin/src/app/(admin)/media/page.tsx` | importe (profondeur 2) un fichier qui appelle l'API |
| VERIFIED | page /academy | `wisal-admin/src/app/(admin)/academy/page.tsx` | importe (profondeur 3) un fichier qui appelle l'API |
| VERIFIED | page /career | `wisal-admin/src/app/(admin)/career/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /immo | `wisal-admin/src/app/(admin)/immo/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| VERIFIED | page /transfer | `wisal-admin/src/app/(admin)/transfer/page.tsx` | importe (profondeur 4) un fichier qui appelle l'API |
| INFERRED | module importé par page.tsx (types, formulaire ou conversion des données) | `wisal-admin/src/components/crm/lead-contact.ts` | dépendance d'un consommateur, dans un dossier du domaine |
| INFERRED | module importé par page.tsx (types, formulaire ou conversion des données) | `wisal-admin/src/components/crm/stage-change-modal.tsx` | dépendance d'un consommateur, dans un dossier du domaine |
| INFERRED | cite rubric, type, kind, rubric, color (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/crm/configuration/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite rubric, type, kind, rubric, color (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/crm/liste/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite rubric, type, kind, rubric, color (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/crm/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite rubric, type, rubric, color (type, filtre, badge ou formulaire) | `wisal-admin/src/app/(admin)/crm/[id]/page.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-admin/src/components/crm/lead-contact.ts` | dossier du domaine + nom de colonne |
| INFERRED | cite type, kind (type, filtre, badge ou formulaire) | `wisal-admin/src/components/crm/stage-change-modal.tsx` | dossier du domaine + nom de colonne |
| INFERRED | cite type (type, filtre, badge ou formulaire) | `wisal-admin/src/components/crm/use-crm.ts` | dossier du domaine + nom de colonne |
| VERIFIED | POST /api/admin/designbuild/projects/:p/forward | `wisal-admin/src/app/(admin)/design-build/page.tsx:109` | appel api → POST /api/admin/designbuild/projects/:id/forward |
| VERIFIED | GET /api/admin/designbuild/projects | `wisal-admin/src/app/(admin)/design-build/page.tsx:229` | appel api → GET /api/admin/designbuild/projects |
| VERIFIED | GET /api/admin/demo-data | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:36` | appel api → GET /api/admin/demo-data |
| VERIFIED | POST /api/admin/demo-data/purge | `wisal-admin/src/app/(admin)/donnees-exemple/page.tsx:39` | appel api → POST /api/admin/demo-data/purge |
| VERIFIED | GET /api/admin/overview | `wisal-admin/src/app/(admin)/page.tsx:15` | appel api → GET /api/admin/overview |
| INFERRED | ? /api/admin/ops/leads/export.csv | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:124` | appel littéral → GET /api/admin/ops/leads/export.csv |
| INFERRED | ? /api/admin/ops/leads/bulk | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:131` | appel littéral → POST /api/admin/ops/leads/bulk |
| INFERRED | ? /api/admin/ops/leads/bulk | `wisal-admin/src/app/(admin)/crm/liste/page.tsx:138` | appel littéral → POST /api/admin/ops/leads/bulk |
| INFERRED | GET /api/admin/designbuild/projects/:p | `wisal-admin/src/app/(admin)/design-build/page.tsx:147` | appel api → GET /api/admin/designbuild/projects/:id |
| INFERRED | POST /api/admin/designbuild/projects/:p/status | `wisal-admin/src/app/(admin)/design-build/page.tsx:149` | appel api → POST /api/admin/designbuild/projects/:id/status |
| INFERRED | ? /api/admin/ops/payments/export.csv | `wisal-admin/src/app/(admin)/paiements/page.tsx:120` | appel littéral → GET /api/admin/ops/payments/export.csv |
| INFERRED | ? /api/admin/ops/supply-orders/export.csv | `wisal-admin/src/app/(admin)/supply/commandes/page.tsx:183` | appel littéral → GET /api/admin/ops/supply-orders/export.csv |

## Database impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | leads.rubric (enum rubric : immo, transfer, finance, equip, career, academy, design, build, supply, campus, lab, media, account) | `wisal-backend/src/db/schema.ts:378` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré rubric | `wisal-backend/src/db/schema.ts:310` | définition pgEnum à modifier |
| VERIFIED | lead_events.type (enum lead_event_type : created, stage_changed, assigned, note, call, email, whatsapp, transferred_to_partner, sla_escalated, invoiced) | `wisal-backend/src/db/schema.ts:440` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré lead_event_type | `wisal-backend/src/db/schema.ts:426` | définition pgEnum à modifier |
| VERIFIED | lead_stages.kind (enum stage_kind : open, won, lost) | `wisal-backend/src/db/schema.ts:330` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré stage_kind | `wisal-backend/src/db/schema.ts:327` | définition pgEnum à modifier |
| VERIFIED | table de référence lead_stages (valeurs en lignes, pas en enum) | `wisal-backend/src/db/schema.ts:330` | statuts stockés comme données |
| VERIFIED | lead_routing_rules.rubric (enum rubric : immo, transfer, finance, equip, career, academy, design, build, supply, campus, lab, media, account) | `wisal-backend/src/db/schema.ts:366` | colonne de statut de la table du domaine |
| VERIFIED | crm_labels.color (enum crm_label_color : blue, green, orange, red, purple, gray) | `wisal-backend/src/db/schema/tags.ts:103` | colonne de statut de la table du domaine |
| VERIFIED | type énuméré crm_label_color | `wisal-backend/src/db/schema/tags.ts:100` | définition pgEnum à modifier |
| VERIFIED | 4 migration(s) existante(s) touchent leads (dernière : 0040_donnees_exemple.sql) | `wisal-backend/drizzle/0040_donnees_exemple.sql` | historique des migrations |
| VERIFIED | clé étrangère project_requests.lead_id → leads.id (onDelete cascade) | `wisal-backend/src/db/schema/designbuild.ts:88` | référence déclarée |
| VERIFIED | clé étrangère crm_label_links.lead_id → leads.id (onDelete cascade) | `wisal-backend/src/db/schema/tags.ts:117` | référence déclarée |
| VERIFIED | clé étrangère lead_events.lead_id → leads.id (onDelete cascade) | `wisal-backend/src/db/schema.ts:440` | référence déclarée |
| VERIFIED | clé étrangère access_requests.lead_id → leads.id | `wisal-backend/src/db/schema.ts:616` | référence déclarée |
| VERIFIED | clé étrangère conversations.lead_id → leads.id | `wisal-backend/src/db/schema.ts:906` | référence déclarée |
| VERIFIED | 1 migration(s) existante(s) touchent lead_events (dernière : 0001_leads_crm.sql) | `wisal-backend/drizzle/0001_leads_crm.sql` | historique des migrations |
| VERIFIED | 2 migration(s) existante(s) touchent lead_stages (dernière : 0002_leads_crm_defaults.sql) | `wisal-backend/drizzle/0002_leads_crm_defaults.sql` | historique des migrations |
| VERIFIED | clé étrangère leads.stage_id → lead_stages.id | `wisal-backend/src/db/schema.ts:378` | référence déclarée |
| VERIFIED | 2 migration(s) existante(s) touchent lead_routing_rules (dernière : 0031_lead_rubric_account.sql) | `wisal-backend/drizzle/0031_lead_rubric_account.sql` | historique des migrations |
| VERIFIED | 1 migration(s) existante(s) touchent crm_labels (dernière : 0032_tags.sql) | `wisal-backend/drizzle/0032_tags.sql` | historique des migrations |
| VERIFIED | clé étrangère crm_label_links.label_id → crm_labels.id (onDelete cascade) | `wisal-backend/src/db/schema/tags.ts:117` | référence déclarée |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour leads | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour lead_events | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour lead_stages | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour lead_routing_rules | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |
| INFERRED | nouvelle migration Drizzle à générer (npm run db:generate) pour crm_labels | `wisal-backend/drizzle/` | tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md) |

## API impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | POST /api/leads (auth facultative) | `wisal-backend/src/modules/leads/leads.routes.ts:38` | leads atteinte via createLead() (profondeur 1) |
| VERIFIED | GET /api/leads/mine (auth obligatoire) | `wisal-backend/src/modules/leads/leads.routes.ts:61` | leads atteinte via listMyLeads() (profondeur 1) |
| VERIFIED | GET /api/leads/mine/:id (auth obligatoire) | `wisal-backend/src/modules/leads/leads.routes.ts:66` | leads atteinte via getMyLead() (profondeur 1) |
| VERIFIED | GET /api/admin/crm/leads (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:82` | leads atteinte via listLeads() (profondeur 1) |
| VERIFIED | GET /api/admin/crm/leads/:id (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:92` | leads atteinte via getLead() (profondeur 1) |
| VERIFIED | POST /api/admin/crm/leads/:id/stage (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:97` | leads atteinte via changeStage() (profondeur 1) |
| VERIFIED | POST /api/admin/crm/leads/:id/activities (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:102` | leads atteinte via addActivity() (profondeur 1) |
| VERIFIED | POST /api/admin/crm/leads/:id/assign (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:107` | leads atteinte via assignLead() (profondeur 1) |
| VERIFIED | POST /api/admin/crm/leads/:id/invoiced (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:112` | leads atteinte via markInvoiced() (profondeur 1) |
| VERIFIED | GET /api/admin/crm/stats (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/leads/leads.routes.ts:122` | leads atteinte via leadStats() (profondeur 1) |
| VERIFIED | GET /api/admin/crm-labels (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/tags/tags.routes.ts:95` | crmLabels atteinte via listLabels() (profondeur 1) |
| VERIFIED | POST /api/admin/crm-labels (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/tags/tags.routes.ts:98` | crmLabels atteinte via createLabel() (profondeur 1) |
| VERIFIED | PATCH /api/admin/crm-labels/:id (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/tags/tags.routes.ts:101` | crmLabels atteinte via updateLabel() (profondeur 1) |
| VERIFIED | DELETE /api/admin/crm-labels/:id (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/tags/tags.routes.ts:104` | crmLabels atteinte via deleteLabel() (profondeur 1) |
| VERIFIED | GET /api/admin/crm-labels/:target/:id (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/tags/tags.routes.ts:108` | crmLabels atteinte via labelsOf() (profondeur 1) |
| VERIFIED | PUT /api/admin/crm-labels/:target/:id (auth obligatoire ; droits can_manage_leads) | `wisal-backend/src/modules/tags/tags.routes.ts:112` | leads atteinte via assignLabels() (profondeur 1) |
| VERIFIED | GET /api/admin/crm/config/stages (auth obligatoire ; droits can_manage_leads, can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:133` | requête directe sur leadStages |
| VERIFIED | POST /api/admin/crm/config/stages (auth obligatoire ; droits can_manage_leads, can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:136` | requête directe sur leadStages |
| VERIFIED | GET /api/admin/crm/config/routing-rules (auth obligatoire ; droits can_manage_leads, can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:160` | requête directe sur leadRoutingRules |
| VERIFIED | POST /api/admin/crm/config/routing-rules (auth obligatoire ; droits can_manage_leads, can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:163` | requête directe sur leadRoutingRules |
| VERIFIED | PATCH /api/admin/crm/config/routing-rules/:id (auth obligatoire ; droits can_manage_leads, can_access_admin) | `wisal-backend/src/modules/leads/leads.routes.ts:169` | requête directe sur leadRoutingRules |
| VERIFIED | POST /api/finance/requests (auth obligatoire) | `wisal-backend/src/modules/finance/finance.routes.ts:50` | leads atteinte via createLead() (profondeur 1) |
| VERIFIED | GET /api/account/export (auth obligatoire) | `wisal-backend/src/modules/account/account.routes.ts:58` | leads atteinte via exportData() (profondeur 1) |
| VERIFIED | POST /api/credits/request (auth obligatoire) | `wisal-backend/src/modules/credits/credits.routes.ts:32` | requête directe sur leads |
| VERIFIED | POST /api/chat (auth obligatoire) | `wisal-backend/src/modules/chat/chat.routes.ts:24` | leads atteinte via startConversation() (profondeur 1) |
| VERIFIED | POST /api/career/assist (auth obligatoire) | `wisal-backend/src/modules/career/career.routes.ts:305` | leads atteinte via createLead() (profondeur 1) |
| VERIFIED | GET /api/admin/demo-data (auth obligatoire ; droits can_manage_users) | `wisal-backend/src/modules/demo/demo.routes.ts:13` | leads atteinte via exampleCounts() (profondeur 1) |
| VERIFIED | POST /api/admin/demo-data/purge (auth obligatoire ; droits can_manage_users) | `wisal-backend/src/modules/demo/demo.routes.ts:19` | leads atteinte via purgeExamples() (profondeur 1) |
| VERIFIED | GET /api/pros/me/requests (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:72` | leads atteinte via listProRequests() (profondeur 1) |
| VERIFIED | POST /api/pros/me/requests/:id/quote (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:79` | leadEvents atteinte via submitQuote() (profondeur 1) |
| VERIFIED | POST /api/pros/me/requests/:id/decline (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:94` | leadEvents atteinte via declineRequest() (profondeur 1) |
| VERIFIED | POST /api/projects (auth facultative) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:112` | leads atteinte via createProject() (profondeur 1) |
| VERIFIED | GET /api/projects/mine (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:135` | leads atteinte via listMyProjects() (profondeur 1) |
| VERIFIED | GET /api/admin/designbuild/projects (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:185` | leads atteinte via adminListProjects() (profondeur 1) |
| VERIFIED | POST /api/admin/designbuild/projects/:id/forward (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:191` | leadEvents atteinte via forwardProject() (profondeur 1) |
| VERIFIED | GET /api/admin/ops/leads/export.csv (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:146` | leads atteinte via leadsCsv() (profondeur 1) |
| VERIFIED | POST /api/admin/ops/leads/bulk (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:152` | leads atteinte via assignLead() (profondeur 1) |
| VERIFIED | GET /api/admin/overview (auth obligatoire ; droits can_access_admin) | `wisal-backend/src/modules/admin/admin.routes.ts:16` | leads atteinte via overview() (profondeur 1) |
| INFERRED | POST /api/immo/listings/:id/contact (auth facultative) | `wisal-backend/src/modules/immo/immo.routes.ts:92` | leads atteinte via createLead() (profondeur 2) |
| INFERRED | POST /api/transfer/listings/:id/access (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:80` | leads atteinte via createLead() (profondeur 2) |
| INFERRED | POST /api/transfer/listings/:id/finance (auth obligatoire) | `wisal-backend/src/modules/transfer/transfer.routes.ts:85` | leads atteinte via createLead() (profondeur 2) |
| INFERRED | POST /api/equip/requests (auth facultative) | `wisal-backend/src/modules/equip/equip.routes.ts:63` | leads atteinte via createLead() (profondeur 2) |
| INFERRED | POST /api/academy/sessions/:id/register (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:63` | leads atteinte via createLead() (profondeur 3) |
| INFERRED | POST /api/academy/courses/:id/enroll (auth obligatoire) | `wisal-backend/src/modules/academy/academy.routes.ts:68` | leads atteinte via createLead() (profondeur 3) |
| INFERRED | GET /api/pros/me/requests/:id (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:75` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | GET /api/projects/mine/:id (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:138` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | POST /api/projects/mine/:id/cancel (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:141` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | POST /api/projects/mine/:id/documents (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:145` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | GET /api/projects/documents/:id/link (auth obligatoire) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:153` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | GET /api/admin/designbuild/projects/:id (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:188` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | POST /api/admin/designbuild/projects/:id/status (auth obligatoire ; droits can_access_admin, can_manage_leads) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:195` | leads atteinte via requestWithLead() (profondeur 2) |
| INFERRED | POST /api/supply/checkout (auth facultative) | `wisal-backend/src/modules/supply/supply.routes.ts:105` | leads atteinte via createLead() (profondeur 3) |
| INFERRED | POST /api/supply/orders/:code/pay (auth facultative) | `wisal-backend/src/modules/supply/supply.routes.ts:122` | leads atteinte via createLead() (profondeur 3) |
| INFERRED | GET /api/admin/ops/supply-orders/export.csv (auth obligatoire ; droits can_access_admin, can_manage_orders) | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:163` | leads atteinte via cents() (profondeur 2) |
| INFERRED | GET /api/admin/ops/payments/export.csv (auth obligatoire ; droits can_access_admin, can_manage_orders) | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:200` | leads atteinte via cents() (profondeur 2) |

## Permission impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | GET /api/admin/crm/leads : can_access_admin, can_manage_leads (dans le handler) | `wisal-backend/src/modules/leads/leads.routes.ts:82` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/crm/leads/:id : can_access_admin, can_manage (dans le handler), can_manage_leads (dans le handler) | `wisal-backend/src/modules/leads/leads.routes.ts:92` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm/leads/:id/stage : can_access_admin, can_manage (dans le handler), can_manage_leads (dans le handler) | `wisal-backend/src/modules/leads/leads.routes.ts:97` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm/leads/:id/activities : can_access_admin, can_manage (dans le handler), can_manage_leads (dans le handler) | `wisal-backend/src/modules/leads/leads.routes.ts:102` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm/leads/:id/assign : can_access_admin, can_manage_leads (dans le handler) | `wisal-backend/src/modules/leads/leads.routes.ts:107` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm/leads/:id/invoiced : can_access_admin, can_manage_leads (dans le handler) | `wisal-backend/src/modules/leads/leads.routes.ts:112` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/crm/stats : can_access_admin, can_manage_leads | `wisal-backend/src/modules/leads/leads.routes.ts:122` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/demo-data : can_manage_users | `wisal-backend/src/modules/demo/demo.routes.ts:13` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/demo-data/purge : can_manage_users | `wisal-backend/src/modules/demo/demo.routes.ts:19` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/projects/documents/:id/link : can_manage_leads (dans le handler) | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:153` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/designbuild/projects : can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:185` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/designbuild/projects/:id : can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:188` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/designbuild/projects/:id/forward : can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:191` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/designbuild/projects/:id/status : can_access_admin, can_manage_leads | `wisal-backend/src/modules/designbuild/designbuild.routes.ts:195` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/crm-labels : can_manage_leads | `wisal-backend/src/modules/tags/tags.routes.ts:95` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm-labels : can_manage_leads | `wisal-backend/src/modules/tags/tags.routes.ts:98` | requireRelation / check OpenFGA |
| VERIFIED | PATCH /api/admin/crm-labels/:id : can_manage_leads | `wisal-backend/src/modules/tags/tags.routes.ts:101` | requireRelation / check OpenFGA |
| VERIFIED | DELETE /api/admin/crm-labels/:id : can_manage_leads | `wisal-backend/src/modules/tags/tags.routes.ts:104` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/crm-labels/:target/:id : can_manage_leads | `wisal-backend/src/modules/tags/tags.routes.ts:108` | requireRelation / check OpenFGA |
| VERIFIED | PUT /api/admin/crm-labels/:target/:id : can_manage_leads | `wisal-backend/src/modules/tags/tags.routes.ts:112` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/ops/leads/export.csv : can_access_admin, can_manage_leads | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:146` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/ops/leads/bulk : can_access_admin, can_manage_leads | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:152` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/ops/supply-orders/export.csv : can_access_admin, can_manage_orders | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:163` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/ops/payments/export.csv : can_access_admin, can_manage_orders | `wisal-backend/src/modules/admin-content/admin-ops.routes.ts:200` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/overview : can_access_admin | `wisal-backend/src/modules/admin/admin.routes.ts:16` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/crm/config/stages : can_manage_leads, can_access_admin | `wisal-backend/src/modules/leads/leads.routes.ts:133` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm/config/stages : can_manage_leads, can_access_admin | `wisal-backend/src/modules/leads/leads.routes.ts:136` | requireRelation / check OpenFGA |
| VERIFIED | GET /api/admin/crm/config/routing-rules : can_manage_leads, can_access_admin | `wisal-backend/src/modules/leads/leads.routes.ts:160` | requireRelation / check OpenFGA |
| VERIFIED | POST /api/admin/crm/config/routing-rules : can_manage_leads, can_access_admin | `wisal-backend/src/modules/leads/leads.routes.ts:163` | requireRelation / check OpenFGA |
| VERIFIED | PATCH /api/admin/crm/config/routing-rules/:id : can_manage_leads, can_access_admin | `wisal-backend/src/modules/leads/leads.routes.ts:169` | requireRelation / check OpenFGA |
| VERIFIED | écran /cms/tags affiché si can_manage_tags | `wisal-admin/src/lib/permissions.ts:37` | SECTION_PERMISSIONS |
| VERIFIED | écran /crm/configuration affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` | SECTION_PERMISSIONS |
| VERIFIED | écran /crm/liste affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` | SECTION_PERMISSIONS |
| VERIFIED | écran /crm affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` | SECTION_PERMISSIONS |
| VERIFIED | écran /crm/[id] affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` | SECTION_PERMISSIONS |
| VERIFIED | écran /design-build affiché si can_manage_leads | `wisal-admin/src/lib/permissions.ts:27` | SECTION_PERMISSIONS |
| VERIFIED | écran /donnees-exemple affiché si can_manage_users | `wisal-admin/src/lib/permissions.ts:46` | SECTION_PERMISSIONS |
| VERIFIED | écran /paiements affiché si can_manage_orders ou can_manage_payments | `wisal-admin/src/lib/permissions.ts:35` | SECTION_PERMISSIONS |
| VERIFIED | écran /supply/commandes affiché si can_manage_orders | `wisal-admin/src/lib/permissions.ts:31` | SECTION_PERMISSIONS |
| VERIFIED | écran /media affiché si can_edit_content | `wisal-admin/src/lib/permissions.ts:25` | SECTION_PERMISSIONS |
| VERIFIED | écran /academy affiché si can_manage_content ou can_manage_wisal_content | `wisal-admin/src/lib/permissions.ts:23` | SECTION_PERMISSIONS |
| VERIFIED | écran /career affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:22` | SECTION_PERMISSIONS |
| VERIFIED | écran /immo affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:20` | SECTION_PERMISSIONS |
| VERIFIED | écran /transfer affiché si can_manage_content | `wisal-admin/src/lib/permissions.ts:21` | SECTION_PERMISSIONS |

## Background jobs impact

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | sla-check (file leads) — écrit/lit leads | `wisal-backend/src/worker.ts:57` | via checkSla() |
| VERIFIED | sla-check (file leads) — écrit leadEvents | `wisal-backend/src/worker.ts:57` | via checkSla() |
| VERIFIED | sla-sweep (file leads ; every: 15 * 60 * 1000) — lit leads | `wisal-backend/src/worker.ts:58` | via overdueLeadIds() |
| VERIFIED | sla-sweep (file leads ; every: 15 * 60 * 1000) — écrit leadEvents | `wisal-backend/src/worker.ts:58` | via checkSla() |
| VERIFIED | daily-digest (file leads ; pattern: '0 8 * * *', tz: 'Africa/Casablanca') — lit leads | `wisal-backend/src/worker.ts:62` | via sendDailyDigest() |
| VERIFIED | daily-digest (file leads ; pattern: '0 8 * * *', tz: 'Africa/Casablanca') — lit leadStages | `wisal-backend/src/worker.ts:62` | via sendDailyDigest() |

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
| VERIFIED | test d'API (base réelle, CI) academy.test.ts | `wisal-backend/tests/academy.test.ts` | tables leads ; appelle /api/academy/sessions/:p/register, /api/academy/courses/:p/enroll |
| VERIFIED | test d'API (base réelle, CI) account.test.ts | `wisal-backend/tests/account.test.ts` | appelle /api/account/export |
| VERIFIED | test d'API (base réelle, CI) admin-crud-2.test.ts | `wisal-backend/tests/admin-crud-2.test.ts` | tables leads ; importe un fichier touché ; appelle /api/admin/ops/leads/export.csv, /api/admin/ops/supply-orders/export.csv |
| VERIFIED | test d'API (base réelle, CI) admin.test.ts | `wisal-backend/tests/admin.test.ts` | tables leadStages, leads ; appelle /api/admin/crm/leads, /api/leads |
| VERIFIED | test d'API (base réelle, CI) automations.test.ts | `wisal-backend/tests/automations.test.ts` | tables leadStages, leadRoutingRules, leads, leadEvents ; importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) backlog-final.test.ts | `wisal-backend/tests/backlog-final.test.ts` | appelle /api/academy/sessions/:p/register, /api/academy/courses/:p/enroll |
| VERIFIED | test d'API (base réelle, CI) career.test.ts | `wisal-backend/tests/career.test.ts` | appelle /api/career/assist |
| VERIFIED | test d'API (base réelle, CI) chat-google.test.ts | `wisal-backend/tests/chat-google.test.ts` | tables leads ; appelle /api/chat, /api/credits/request |
| VERIFIED | test d'API (base réelle, CI) cms.test.ts | `wisal-backend/tests/cms.test.ts` | tables leads ; appelle /api/leads |
| VERIFIED | test d'API (base réelle, CI) correctifs-a.test.ts | `wisal-backend/tests/correctifs-a.test.ts` | tables leads ; importe un fichier touché ; appelle /api/admin/crm/stats, /api/admin/crm/leads/:p/assign |
| VERIFIED | test d'API (base réelle, CI) demo-data.test.ts | `wisal-backend/tests/demo-data.test.ts` | appelle /api/admin/demo-data, /api/admin/demo-data/purge |
| VERIFIED | test d'API (base réelle, CI) design-build.test.ts | `wisal-backend/tests/design-build.test.ts` | tables leads ; appelle /api/projects, /api/pros/me/requests |
| VERIFIED | test d'API (base réelle, CI) equip.test.ts | `wisal-backend/tests/equip.test.ts` | tables leads ; appelle /api/equip/requests |
| VERIFIED | test d'API (base réelle, CI) espace-annonces.test.ts | `wisal-backend/tests/espace-annonces.test.ts` | tables leads ; appelle /api/transfer/listings/:p/access, /api/immo/listings/:p/contact |
| VERIFIED | test d'API (base réelle, CI) finance.test.ts | `wisal-backend/tests/finance.test.ts` | tables leads ; appelle /api/finance/requests, /api/admin/crm/leads |
| VERIFIED | test d'API (base réelle, CI) guest-contact.test.ts | `wisal-backend/tests/guest-contact.test.ts` | tables leads ; appelle /api/immo/listings/:p/contact, /api/admin/crm/leads |
| VERIFIED | test d'API (base réelle, CI) immo.test.ts | `wisal-backend/tests/immo.test.ts` | tables leads ; appelle /api/immo/listings/:p/contact |
| VERIFIED | test d'API (base réelle, CI) leads.test.ts | `wisal-backend/tests/leads.test.ts` | tables leads, leadEvents ; importe un fichier touché ; appelle /api/admin/crm/config/routing-rules, /api/leads |
| VERIFIED | test d'API (base réelle, CI) maps.test.ts | `wisal-backend/tests/maps.test.ts` | tables leads |
| VERIFIED | test d'API (base réelle, CI) notif-featured.test.ts | `wisal-backend/tests/notif-featured.test.ts` | tables leads ; importe un fichier touché ; appelle /api/leads, /api/admin/overview |
| VERIFIED | test d'API (base réelle, CI) qualite-finale.test.ts | `wisal-backend/tests/qualite-finale.test.ts` | importe un fichier touché |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-2.test.ts | `wisal-backend/tests/rien-en-dur-2.test.ts` | tables leads |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-3.test.ts | `wisal-backend/tests/rien-en-dur-3.test.ts` | tables leads ; appelle /api/leads |
| VERIFIED | test d'API (base réelle, CI) rien-en-dur-4.test.ts | `wisal-backend/tests/rien-en-dur-4.test.ts` | appelle /api/projects, /api/projects/mine/:p |
| VERIFIED | test d'API (base réelle, CI) supply-payments.test.ts | `wisal-backend/tests/supply-payments.test.ts` | tables leads ; appelle /api/supply/checkout, /api/admin/crm/leads |
| VERIFIED | test d'API (base réelle, CI) tags.test.ts | `wisal-backend/tests/tags.test.ts` | tables leads ; appelle /api/admin/crm-labels, /api/admin/crm-labels/leads/:p |
| VERIFIED | test d'API (base réelle, CI) transfer.test.ts | `wisal-backend/tests/transfer.test.ts` | tables leads ; appelle /api/transfer/listings/:p/access, /api/transfer/listings/:p/finance |
| VERIFIED | e2e check-demo-seed.mjs | `wisal-backend/e2e/check-demo-seed.mjs` | tables leads |
| VERIFIED | e2e e2e-admin-crud.mjs | `wisal-backend/e2e/e2e-admin-crud.mjs` | tables leads |
| VERIFIED | e2e e2e-admin-rubriques.mjs | `wisal-backend/e2e/e2e-admin-rubriques.mjs` | tables leads ; appelle /api/projects, /api/supply/checkout |
| VERIFIED | e2e e2e-admin.mjs | `wisal-backend/e2e/e2e-admin.mjs` | tables leads ; appelle /api/immo/listings/:p/contact, /api/chat |
| VERIFIED | e2e e2e-backlog.mjs | `wisal-backend/e2e/e2e-backlog.mjs` | tables leads ; appelle /api/leads, /api/transfer/listings/:p/access |
| VERIFIED | e2e e2e-crud-all.mjs | `wisal-backend/e2e/e2e-crud-all.mjs` | tables leads ; appelle /api/finance/requests, /api/leads/mine |
| VERIFIED | e2e e2e-design-build.mjs | `wisal-backend/e2e/e2e-design-build.mjs` | appelle /api/admin/designbuild/projects/:p, /api/admin/designbuild/projects/:p/forward |
| VERIFIED | e2e e2e-equip.mjs | `wisal-backend/e2e/e2e-equip.mjs` | tables leads |
| VERIFIED | e2e e2e-espace-annonces.mjs | `wisal-backend/e2e/e2e-espace-annonces.mjs` | appelle /api/transfer/listings/:p/access |
| VERIFIED | e2e e2e-rien-en-dur-4.mjs | `wisal-backend/e2e/e2e-rien-en-dur-4.mjs` | tables leads |

## Deployment implications

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | les migrations s'appliquent au démarrage de l'API (migrate.js avant server.js) : le worker démarre après l'API | `wisal-Deploy/dokploy/docker-compose.yml:228` | command : sh -c ids=$$(node dist/scripts/authz-sync.js) && eval "$$ids" && node dist/src/db/migrate. |
| VERIFIED | publier par versions.sh proposer → publier (commits exacts dans versions.env), puis Deploy dans Dokploy | `wisal-Deploy/README.md:21` | procédure de mise en ligne |
| INFERRED | ordre : API compatible avec l'ancien site/admin d'abord (contrat rétrocompatible), puis site et admin | `wisal-Deploy/README.md:38` | trois applications aux versions indépendantes |

## Risks

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| VERIFIED | ajouter une valeur à un pgEnum (ALTER TYPE … ADD VALUE) : valeur inutilisable dans la même transaction | `wisal-backend/docs/00-decisions.md:418` | précédent documenté (migration 0031) |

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

441 VERIFIED, 132 INFERRED, 1 UNKNOWN sur 574 éléments (77 % vérifiés).

Niveau : **élevé** pour les relations listées ; aucune garantie d'exhaustivité.

## Unknowns

| Fiabilité | Élément | Preuve | Raison |
|---|---|---|---|
| INFERRED | 69 élément(s) du site/admin déduits (chemin d'API calculé, méthode dynamique ou mot-clé) : à confirmer | `—` | analyse statique |
| UNKNOWN | SQL brut (sql`…`), contenus du CMS et appels construits à l'exécution peuvent échapper à l'analyse | `—` | limite de l'analyse statique |

## Graph

```mermaid
flowchart LR
  n643a63726d["crm"]
  n743a6c65616473["table leads"]
  n643a63726d --> n743a6c65616473
  n743a6c6561645f6576656e74["table lead_events"]
  n643a63726d --> n743a6c6561645f6576656e74
  n743a6c6561645f7374616765["table lead_stages"]
  n643a63726d --> n743a6c6561645f7374616765
  n743a6c6561645f726f757469["table lead_routing_rules"]
  n643a63726d --> n743a6c6561645f726f757469
  n743a63726d5f6c6162656c73["table crm_labels"]
  n643a63726d --> n743a63726d5f6c6162656c73
  n723a504f5354202f6170692f["POST /api/leads"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n633a776973616c2d66726f6e["site transfer/sell-form.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a474554202f6170692f6c["GET /api/leads/mine"]
  n743a6c65616473 --> n723a474554202f6170692f6c
  n633a776973616c2d66726f6e["site demandes/page.tsx"]
  n723a474554202f6170692f6c --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site  id /page.tsx"]
  n723a474554202f6170692f6c --> n633a776973616c2d66726f6e
  n633a776973616c2d66726f6e["site espace/page.tsx"]
  n723a474554202f6170692f6c --> n633a776973616c2d66726f6e
  n723a474554202f6170692f6c["GET /api/leads/mine/:id"]
  n743a6c65616473 --> n723a474554202f6170692f6c
  n723a474554202f6170692f6c --> n633a776973616c2d66726f6e
  n723a474554202f6170692f61["GET /api/admin/crm/leads"]
  n743a6c65616473 --> n723a474554202f6170692f61
  n633a776973616c2d61646d69["admin liste/page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n633a776973616c2d61646d69["admin crm/page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n633a776973616c2d61646d69["admin  id /page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n723a474554202f6170692f61["GET /api/admin/crm/leads/:id"]
  n743a6c65616473 --> n723a474554202f6170692f61
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/crm/leads/:id/stage"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/crm/leads/:id/activities"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/crm/leads/:id/assign"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/admin/crm/leads/:id/invoiced"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n723a504f5354202f6170692f --> n633a776973616c2d61646d69
  n723a474554202f6170692f61["GET /api/admin/crm/stats"]
  n743a6c65616473 --> n723a474554202f6170692f61
  n633a776973616c2d61646d69["admin  admin /page.tsx"]
  n723a474554202f6170692f61 --> n633a776973616c2d61646d69
  n723a504f5354202f6170692f["POST /api/immo/listings/:id/contact"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n633a776973616c2d66726f6e["site immo/contact-panel.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
  n723a504f5354202f6170692f["POST /api/transfer/listings/:id/access"]
  n743a6c65616473 --> n723a504f5354202f6170692f
  n633a776973616c2d66726f6e["site transfer/request-panel.tsx"]
  n723a504f5354202f6170692f --> n633a776973616c2d66726f6e
```
