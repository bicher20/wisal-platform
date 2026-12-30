# Domaine : Financement

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/finance` ; modules `finance`, `leads`, `documents`. Tout le reste est déduit du code.

## Vue d'ensemble

- 9 routes (0 d'administration), 3 tables propres, 3 pages du site, 2 écrans d'admin, 7 tâches, 110 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : lead_events, leads, partners, notifications, lead_consents, lead_routing_rules, consent_texts, cabinet_project_events, audit_logs, project_forwards, staff_notifications, documents.

## Pages du site

- `/espace/demandes/[id]` — `wisal-front/src/app/espace/demandes/[id]/page.tsx`
- `/finance/demande` — `wisal-front/src/app/finance/demande/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/demandes/[id]/page.tsx`
- `wisal-front/src/components/finance/request-flow.tsx`
- `wisal-front/src/components/introuvable.tsx`
- `wisal-front/src/lib/finance/data.ts`
- `wisal-front/src/lib/finance/upload.ts`

## Écrans de l'admin

- `/crm/[id]` — `wisal-admin/src/app/(admin)/crm/[id]/page.tsx`
- `/finance` — `wisal-admin/src/app/(admin)/finance/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/finance/meta` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:24` |
| GET | `/api/finance/documents-checklist` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:30` |
| POST | `/api/finance/simulate` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:36` |
| POST | `/api/finance/capacity` | aucune |  | `wisal-backend/src/modules/finance/finance.routes.ts:44` |
| POST | `/api/finance/requests` | obligatoire |  | `wisal-backend/src/modules/finance/finance.routes.ts:50` |
| POST | `/api/finance/requests/:id/documents` | obligatoire |  | `wisal-backend/src/modules/finance/finance.routes.ts:66` |
| GET | `/api/finance/requests/:id/documents` | obligatoire |  | `wisal-backend/src/modules/finance/finance.routes.ts:74` |
| DELETE | `/api/finance/requests/:id/documents/:docId` | obligatoire |  | `wisal-backend/src/modules/finance/finance.routes.ts:80` |
| GET | `/api/finance/documents/:docId/link` | obligatoire |  | `wisal-backend/src/modules/finance/finance.routes.ts:90` |

## Services backend (fonctions appelées par les routes)

- refreshContentCache() — `wisal-backend/src/modules/content/content.service.ts:118`
- getSetting() — `wisal-backend/src/modules/settings/settings.service.ts:609`
- termLabels() — `wisal-backend/src/modules/taxonomy/taxonomy.cache.ts:25`
- listLabels() — `wisal-backend/src/modules/content/content.service.ts:168`
- simulate() — `wisal-backend/src/modules/finance/finance.service.ts:16`
- capacity() — `wisal-backend/src/modules/finance/finance.service.ts:42`
- createLead() — `wisal-backend/src/modules/leads/leads.service.ts:267`
- promisedCallback() — `wisal-backend/src/modules/leads/leads.parcours.ts:187`
- assertLeadDocAccess() — `wisal-backend/src/modules/finance/finance.access.ts:8`
- storeDocument() — `wisal-backend/src/modules/documents/documents.service.ts:132`
- listDocuments() — `wisal-backend/src/modules/documents/documents.service.ts:227`
- getDocument() — `wisal-backend/src/modules/documents/documents.service.ts:235`
- deleteDocument() — `wisal-backend/src/modules/documents/documents.service.ts:288`
- signedLink() — `wisal-backend/src/modules/documents/documents.service.ts:354`

## Tables et relations

- leads — `wisal-backend/src/db/schema.ts:397`
- lead_events — `wisal-backend/src/db/schema.ts:477`
- documents — `wisal-backend/src/db/schema.ts:719`

Clés étrangères :

- leads.stage_id → lead_stages
- leads.lost_reason_id → lead_lost_reasons
- leads.assignee_id → users
- lead_events.lead_id → leads

## Droits

Aucun droit OpenFGA sur les routes publiques du domaine.

## Tâches asynchrones

- `sla-check` (à la demande) — `wisal-backend/src/worker.jobs.ts:60`
- `sla-sweep` (every: 15 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:61`
- `leads-recontact` (every: 60 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:62`
- `leads-follow-up` (every: 5 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:63`
- `daily-digest` (pattern: '0 8 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:64`
- `content-trash-purge` (pattern: '30 3 * * *', tz: 'Africa/Casablanca') — `wisal-backend/src/worker.jobs.ts:72`
- `emails-reconcile` (every: 15 * 60 * 1000) — `wisal-backend/src/worker.jobs.ts:74`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:263`), PostgreSQL, Redis, OpenFGA.
- Fichiers : volume `storage`, service `statique` (médias publics), ClamAV pour les documents privés.

## Tests

- API `wisal-backend/tests/academy.test.ts`
- API `wisal-backend/tests/acces-croise.test.ts`
- API `wisal-backend/tests/accords-partenaires.test.ts`
- API `wisal-backend/tests/accords-preuves.test.ts`
- API `wisal-backend/tests/accords-suites.test.ts`
- API `wisal-backend/tests/accords-tous-chemins.test.ts`
- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/admin.test.ts`
- API `wisal-backend/tests/alertes-isolees.test.ts`
- API `wisal-backend/tests/annonce-au-nom-de.test.ts`
- API `wisal-backend/tests/api-contrat.test.ts`
- API `wisal-backend/tests/api-reponses.test.ts`
- API `wisal-backend/tests/argent-emails.test.ts`
- API `wisal-backend/tests/argent-paiements.test.ts`
- API `wisal-backend/tests/attente-suites.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/cession-acces.test.ts`
- API `wisal-backend/tests/cession-prix-fuites.test.ts`
- API `wisal-backend/tests/cession-prix-independance.test.ts`
- API `wisal-backend/tests/cession-prix-masque.test.ts`
- API `wisal-backend/tests/cession-rattachement.test.ts`
- API `wisal-backend/tests/champs-effaces.test.ts`
- API `wisal-backend/tests/chat-google.test.ts`
- API `wisal-backend/tests/cms.test.ts`
- API `wisal-backend/tests/compte-traces.test.ts`
- API `wisal-backend/tests/comptes-securite.test.ts`
- API `wisal-backend/tests/comptes-suites.test.ts`
- API `wisal-backend/tests/conservation.test.ts`
- API `wisal-backend/tests/contre-recette.test.ts`
- API `wisal-backend/tests/correctifs-a.test.ts`
- API `wisal-backend/tests/crm-relances.test.ts`
- API `wisal-backend/tests/cv-acces-coupe.test.ts`
- API `wisal-backend/tests/demande-arret.test.ts`
- API `wisal-backend/tests/demandes-parcours.test.ts`
- API `wisal-backend/tests/demandes-suites.test.ts`
- API `wisal-backend/tests/demandes.test.ts`
- API `wisal-backend/tests/design-build.test.ts`
- API `wisal-backend/tests/documents-acces-relu.test.ts`
- API `wisal-backend/tests/documents-prives.test.ts`
- API `wisal-backend/tests/emails-comptes.test.ts`
- API `wisal-backend/tests/emploi-retrait.test.ts`
- API `wisal-backend/tests/envoi-suites.test.ts`
- API `wisal-backend/tests/envoi-unique.test.ts`
- API `wisal-backend/tests/equip.test.ts`
- API `wisal-backend/tests/espace-annonces.test.ts`
- API `wisal-backend/tests/finance.test.ts`
- API `wisal-backend/tests/guest-contact.test.ts`
- API `wisal-backend/tests/identite-verifiee.test.ts`
- API `wisal-backend/tests/immo.test.ts`
- API `wisal-backend/tests/juridique-contact.test.ts`
- API `wisal-backend/tests/lab.test.ts`
- API `wisal-backend/tests/leads.test.ts`
- API `wisal-backend/tests/lot-b4-suites.test.ts`
- API `wisal-backend/tests/maps.test.ts`
- API `wisal-backend/tests/matrice-droits.test.ts`
- API `wisal-backend/tests/notif-featured.test.ts`
- API `wisal-backend/tests/pannes-services.test.ts`
- API `wisal-backend/tests/parcours/delai-reponse.test.ts`
- API `wisal-backend/tests/parcours/demande-generique.test.ts`
- API `wisal-backend/tests/parcours/droits-crm.test.ts`
- API `wisal-backend/tests/parcours/lead-immo.test.ts`
- API `wisal-backend/tests/parcours-navigateur.test.ts`
- API `wisal-backend/tests/projet-cabinet-etapes.test.ts`
- API `wisal-backend/tests/projet-cabinet.test.ts`
- API `wisal-backend/tests/projet-etats.test.ts`
- API `wisal-backend/tests/projets-labo-comptes.test.ts`
- API `wisal-backend/tests/projets-suites.test.ts`
- API `wisal-backend/tests/redis-panne-files.test.ts`
- API `wisal-backend/tests/reunion-lots.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-3.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/rien-en-dur-audit.test.ts`
- API `wisal-backend/tests/securite-accords.test.ts`
- API `wisal-backend/tests/stats/stats.test.ts`
- API `wisal-backend/tests/stockage/reprise.test.ts`
- API `wisal-backend/tests/stockage/stockage.test.ts`
- API `wisal-backend/tests/structure-renommee.test.ts`
- API `wisal-backend/tests/structures-depart.test.ts`
- API `wisal-backend/tests/suivi-demandes.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- API `wisal-backend/tests/taches-doublees.test.ts`
- API `wisal-backend/tests/taches-fond.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/transfer.test.ts`
- API `wisal-backend/tests/worker-fumee.test.ts`
- API `wisal-backend/tests/worker-sante.test.ts`
- e2e `wisal-backend/e2e/check-demo-seed.mjs`
- e2e `wisal-backend/e2e/e2e-admin-crud.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-admin.mjs`
- e2e `wisal-backend/e2e/e2e-backlog.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-equip.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-4.mjs`
- e2e `wisal-backend/e2e/e2e-stockage.mjs`
- e2e `wisal-backend/e2e/e2e-transfer.mjs`
- e2e `wisal-backend/e2e/mesures/api.mjs`
- e2e `wisal-backend/e2e/mesures/plans.mts`
- e2e `wisal-backend/e2e/mesures/routes.mjs`
- e2e `wisal-backend/e2e/mesures/worker.mjs`
- e2e `wisal-backend/e2e/pannes/banc.mjs`
- e2e `wisal-backend/e2e/pannes/pannes.mjs`
- e2e `wisal-backend/e2e/pannes/pdf.mjs`
- e2e `wisal-backend/e2e/parcours/11-amenagement-travaux.mjs`
- e2e `wisal-backend/e2e/parcours/2-demande.mjs`
- e2e `wisal-backend/e2e/parcours/4-cession.mjs`
- e2e `wisal-backend/e2e/parcours/7-financement-equipement.mjs`
- e2e `wisal-backend/e2e/parcours/donnees.mjs`
- e2e `wisal-backend/e2e/seed-transfer.mjs`
- site `wisal-front/src/components/consents/accords.test.tsx`
- site `wisal-front/src/components/finance/request-flow.test.tsx`
- site `wisal-front/src/components/finance/simulator.test.tsx`
- site `wisal-front/src/components/forms/saisie-gardee.test.tsx`
- site `wisal-front/src/components/introuvable.test.tsx`
- site `wisal-front/src/lib/__tests__/visiteur-panne.test.tsx`
- site `wisal-front/src/lib/finance/__tests__/calc.test.ts`

## Dépendances envers les autres domaines

- Cession et reprise (tables partagées : documents)

