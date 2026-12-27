# Architecture transverse : comment les quatre dépôts fonctionnent ensemble

Cœur de la cartographie. Chaque relation renvoie à sa preuve ; les volumes (appels, routes, tables, tâches) sont dans [`reports/AUDIT.md`](../../reports/AUDIT.md), produit par `wisal audit` ; ils ne sont pas recopiés ici.

## 1. Requête type d'un professionnel

```text
Navigateur
   │  page rendue côté serveur par wisal-front (Next.js, cacheComponents)
   ▼
wisal-front ── serverGet() (rendu serveur, réseau interne : API_INTERNAL_URL + API_INTERNAL_TOKEN)
   │        └─ clientFetch() (navigateur : cookies httpOnly + en-tête X-CSRF-Token)
   ▼
API /api/... (wisal-backend/src/app.ts)
   ├─ contentCacheMiddleware → globalLimiter (Redis) → csrfProtection → requireTermsForWrites
   ├─ routeur du module : requireAuth / optionalAuth, requireRelation (OpenFGA), validate (Zod)
   ▼
service du module → Drizzle → PostgreSQL ; droits nouveaux → table outbox
   │
   ├─ worker (processus séparé) : outbox → OpenFGA ; files BullMQ (leads, e-mails, revalidation)
   └─ revalidation : worker → POST /api/revalidate du site (cache Next invalidé par étiquettes)
```

Preuves : `wisal-front/src/lib/api.ts:28` (serverGet), `wisal-front/src/lib/api.ts:74` (clientFetch), `wisal-backend/src/app.ts:139` (chaîne des middlewares), `wisal-backend/src/shared/middlewares/csrf.ts:13`, `wisal-backend/src/worker.ts:65` (revalidation), `wisal-front/src/app/api/revalidate/route.ts:12`.

## 2. Relations entre couches

| Relation | Mécanisme | Document |
|---|---|---|
| site → API | `clientFetch`, `serverGet`, `supplyFetch` | [`API_CONSUMERS.md`](../integrations/API_CONSUMERS.md) |
| admin → API | `api()` de `src/lib/api.ts` | idem |
| API → base | Drizzle ; propagation table → fonction → route dans l'index | [`DATABASE_SCHEMA.md`](../data/DATABASE_SCHEMA.md) |
| API → droits | OpenFGA : `requireRelation` au montage, `check` dans les handlers ; part des routes admin contrôlées dans le document | [`PERMISSIONS.md`](../integrations/PERMISSIONS.md) |
| API → tâches | BullMQ (files `leads`, `emails`, revalidation du site), boucle outbox | [`EVENTS_AND_JOBS.md`](../integrations/EVENTS_AND_JOBS.md) |
| API → fichiers | volume `storage` ; public servi par `statique`, privé par lien signé | [`INFRASTRUCTURE_ARCHITECTURE.md`](INFRASTRUCTURE_ARCHITECTURE.md) |
| Deploy → applications | Compose (api, worker) + Applications Dokploy (site, admin), versions épinglées | [`DEPLOYMENT.md`](../operations/DEPLOYMENT.md) |
| domaines → composants | fiches par domaine | [`docs/domains/`](../domains/IMMOBILIER.md) |

## 3. Le CRM interne, point de convergence

Toutes les rubriques qui génèrent une demande passent par le moteur de leads unique (`wisal-backend/src/modules/leads/leads.service.ts:264`, `createLead`), directement (`POST /api/leads`) ou par leur service (contact immo, financement, projet). L'admin traite ces demandes dans le CRM (`wisal-admin/src/app/(admin)/crm/page.tsx:170`). Les parcours complets, dessinés depuis le code : [`DATA_FLOWS.md`](../data/DATA_FLOWS.md).

Le CRM est **interne** (demandes adressées à Wisal). Aucune table de patients n'existe ; seule `lab_orders` porte une référence patient pseudonymisée (`wisal-backend/src/db/schema/lab.ts:79`).

## 4. Couplages à connaître

- **Tables partagées entre domaines** : `listings` (Immobilier, Cession, Emploi via `rubric`), `leads` (toutes les demandes), `pro_profiles` (Aménagement et Travaux). Un changement de colonne touche plusieurs rubriques : `wisal impact` le signale en « Risks ».
- **Contrat d'API** : `wisal-backend/api.contrat.json` (OpenAPI 3.1, généré depuis les routes et les schémas Zod). La CI de l'API refuse une rupture non déclarée et un appel du site ou de l'admin (`main`) sans route (`wisal-backend/docs/contrat-api.md`). Pas de client typé : le corps envoyé par un écran n'est comparé à rien, et seules les réponses des parcours essentiels ont un schéma.
- **Dictionnaire** : chaque texte du site doit exister dans le registre de l'API (`wisal-front/src/lib/content/__tests__/rien-en-dur.test.ts:1`).
- **Cache du site** : une écriture qui n'appelle pas la revalidation laisse le site afficher l'ancienne donnée jusqu'à expiration.
