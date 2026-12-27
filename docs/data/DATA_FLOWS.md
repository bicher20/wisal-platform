# Flux de données (parcours métier)

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@aba6f17, wisal-front@e44e1f1, wisal-admin@1577adf, wisal-Deploy@a9efd8b). Ne pas modifier à la main : relancer `wisal graph`.

Chaque parcours part d'une route réelle et suit l'index : appel du site → route (contrôles) → fonctions → tables écrites → tâches qui relisent ces tables → écrans de l'admin qui consomment des routes lisant ces tables. Seules les relations trouvées dans le code sont dessinées.

## Demande de contact sur une annonce immobilière

```text
Professionnel
      │
      ▼
Site : src/components/immo/contact-panel.tsx
      │
      ▼
API POST /api/immo/listings/:id/contact  (src/modules/immo/immo.routes.ts:95)
      ├── authentification : facultative
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : contactListing(), promisedCallback()
      │
      ▼
PostgreSQL (écrit) : listings, lead_events
      ├── effets transverses : notifications
      │
      ├── tâches qui relisent ces données : sla-check, sla-sweep, listing-lifecycle, promotions-expire, career-reminders, geo-reassign
      ▼
Admin : src/components/crm/use-crm.ts, src/components/crm/follow-up.tsx, src/components/crm/history.tsx, src/app/(admin)/crm/[id]/page.tsx
```

## Demande générique (cession, rubriques) via le moteur de leads

```text
Professionnel
      │
      ▼
Site : src/components/transfer/sell-form.tsx
      │
      ▼
API POST /api/leads  (src/modules/leads/leads.routes.ts:48)
      ├── authentification : facultative
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : clientLeadData(), createLead(), saleData(), assertSellsFor()
      │
      ▼
PostgreSQL (écrit) : lead_events, leads, partners, lead_consents, lead_routing_rules
      ├── effets transverses : notifications
      │
      ├── tâches qui relisent ces données : sla-check, sla-sweep, leads-recontact, leads-follow-up, daily-digest
      ▼
Admin : src/app/(admin)/crm/liste/page.tsx, src/app/(admin)/crm/page.tsx, src/app/(admin)/finance/page.tsx, src/components/accounts/account-status.tsx
```

## Demande de financement

```text
Professionnel
      │
      ▼
Site : src/components/finance/request-flow.tsx, src/components/introuvable.tsx
      │
      ▼
API POST /api/finance/requests  (src/modules/finance/finance.routes.ts:50)
      ├── authentification : obligatoire
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : createLead(), promisedCallback()
      │
      ▼
PostgreSQL (écrit) : lead_events, leads, partners, lead_consents, lead_routing_rules
      ├── effets transverses : notifications
      │
      ├── tâches qui relisent ces données : sla-check, sla-sweep, leads-recontact, leads-follow-up, daily-digest
      ▼
Admin : src/app/(admin)/crm/liste/page.tsx, src/app/(admin)/crm/page.tsx, src/app/(admin)/finance/page.tsx, src/components/accounts/account-status.tsx
```

## Inscription à une session de formation

```text
Professionnel
      │
      ▼
Site : src/components/academy/sessions-panel.tsx
      │
      ▼
API POST /api/academy/sessions/:id/register  (src/modules/academy/academy.routes.ts:69)
      ├── authentification : obligatoire
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : registerToSession()
      │
      ▼
PostgreSQL (écrit) : academy_registrations, academy_sessions, leads
      ├── effets transverses : —
      │
      ├── tâches qui relisent ces données : sla-check, sla-sweep, leads-recontact, leads-follow-up, daily-digest, academy-reminders, payments-expire
      ▼
Admin : src/app/(admin)/crm/liste/page.tsx, src/app/(admin)/crm/page.tsx, src/app/(admin)/finance/page.tsx, src/components/accounts/account-status.tsx
```

## Candidature à une offre d'emploi

```text
Professionnel
      │
      ▼
Site : src/components/career/apply-panel.tsx
      │
      ▼
API POST /api/career/jobs/:id/apply  (src/modules/career/career.routes.ts:164)
      ├── authentification : obligatoire
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : apply()
      │
      ▼
PostgreSQL (écrit) : job_application_events, job_applications, listings, documents
      ├── effets transverses : notifications, audit_logs
      │
      ├── tâches qui relisent ces données : listing-lifecycle, promotions-expire, career-reminders, geo-reassign
      ▼
Admin : src/app/(admin)/career/page.tsx, src/app/(admin)/transfer/page.tsx, src/components/rubrics/listings-moderation.tsx, src/app/(admin)/moderation/a-la-une/page.tsx
```

## Demande de projet (aménagement, travaux)

```text
Professionnel
      │
      ▼
Site : src/components/designbuild/project-form.tsx
      │
      ▼
API POST /api/projects  (src/modules/designbuild/designbuild.routes.ts:122)
      ├── authentification : facultative
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : createProject(), promisedCallback()
      │
      ▼
PostgreSQL (écrit) : leads, project_requests, lead_events, project_events
      ├── effets transverses : —
      │
      ├── tâches qui relisent ces données : sla-check, sla-sweep, leads-recontact, leads-follow-up, daily-digest
      ▼
Admin : src/app/(admin)/crm/liste/page.tsx, src/app/(admin)/crm/page.tsx, src/app/(admin)/finance/page.tsx, src/components/accounts/account-status.tsx
```

## Commande de fournitures

```text
Professionnel
      │
      ▼
Site : src/components/introuvable.tsx, src/components/supply/checkout.tsx
      │
      ▼
API POST /api/supply/checkout  (src/modules/supply/supply.routes.ts:110)
      ├── authentification : facultative
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : placeOrder()
      │
      ▼
PostgreSQL (écrit) : supply_cart_items, supply_order_events, supply_order_items, supply_orders, supply_promo_codes, supply_promo_usages, supply_variants, cabinet_project_items, payment_events, payments
      ├── effets transverses : —
      │
      ├── tâches qui relisent ces données : payments-expire
      ▼
Admin : src/app/(admin)/donnees-exemple/page.tsx, src/app/(admin)/supply/produits/page.tsx, src/components/supply/api.ts, src/app/(admin)/supply/promotions/page.tsx
```

## Demande de devis fournitures

```text
Professionnel
      │
      ▼
Site : src/components/introuvable.tsx, src/components/supply/checkout.tsx
      │
      ▼
API POST /api/supply/quotes  (src/modules/supply/supply.routes.ts:168)
      ├── authentification : obligatoire
      ├── validation : aucune déclarée au montage
      ├── droits : aucun
      │
      ▼
Fonctions : createQuote()
      │
      ▼
PostgreSQL (écrit) : supply_quotes, supply_carts
      ├── effets transverses : —
      │
      ├── tâches qui relisent ces données : —
      ▼
Admin : src/app/(admin)/supply/devis/page.tsx
```

## Bon de travail laboratoire

```text
Professionnel
      │
      ▼
Site : src/components/introuvable.tsx, src/components/lab/order-form.tsx
      │
      ▼
API POST /api/lab/orders  (src/modules/lab/lab.routes.ts:119)
      ├── authentification : obligatoire
      ├── validation : Zod (validate)
      ├── droits : aucun
      │
      ▼
Fonctions : envoiUnique(), createOrder()
      │
      ▼
PostgreSQL (écrit) : idempotency_keys, lab_order_events, lab_orders
      ├── effets transverses : audit_logs
      │
      ├── tâches qui relisent ces données : idempotency-purge
      ▼
Admin : src/components/crm/history.tsx, src/app/(admin)/credits/page.tsx, src/app/(admin)/chat/page.tsx, src/app/(admin)/publicites/page.tsx
```

