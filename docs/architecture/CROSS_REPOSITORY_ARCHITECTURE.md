# Architecture transverse : comment les quatre dépôts fonctionnent ensemble

Cœur de la cartographie. Chaque relation renvoie à sa preuve ; les volumes (nombre d'appels, de routes) sont mesurés par `wisal audit`.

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

Preuves : `wisal-front/src/lib/api.ts:26` (serverGet), `wisal-front/src/lib/api.ts:56` (clientFetch), `wisal-backend/src/app.ts:120` (chaîne des middlewares), `wisal-backend/src/shared/middlewares/csrf.ts:13`, `wisal-backend/src/worker.ts:84` (revalidation), `wisal-front/src/app/api/revalidate/route.ts:12`.

## 2. Relations entre couches

| Relation | Mécanisme | Volume mesuré | Document |
|---|---|---|---|
| site → API | `clientFetch`, `serverGet`, `supplyFetch` | 307 appels, 0 sans route | [`API_CONSUMERS.md`](../integrations/API_CONSUMERS.md) |
| admin → API | `api()` de `src/lib/api.ts` | 375 appels, 0 sans route | idem |
| API → base | Drizzle (105 tables) ; propagation table → fonction → route dans l'index | 617 routes | [`DATABASE_SCHEMA.md`](../data/DATABASE_SCHEMA.md) |
| API → droits | OpenFGA : `requireRelation` au montage, `check` dans les handlers | 320/320 routes admin contrôlées | [`PERMISSIONS.md`](../integrations/PERMISSIONS.md) |
| API → tâches | BullMQ (file `leads` pour 19 tâches, `emails`, revalidation du site), boucle outbox | 22 tâches | [`EVENTS_AND_JOBS.md`](../integrations/EVENTS_AND_JOBS.md) |
| API → fichiers | volume `storage` ; public servi par `statique`, privé par lien signé | — | [`INFRASTRUCTURE_ARCHITECTURE.md`](INFRASTRUCTURE_ARCHITECTURE.md) |
| Deploy → applications | Compose (api, worker) + Applications Dokploy (site, admin), versions épinglées | 10 services | [`DEPLOYMENT.md`](../operations/DEPLOYMENT.md) |
| domaines → composants | fiches par domaine | 12 | [`docs/domains/`](../domains/IMMOBILIER.md) |

## 3. Le CRM interne, point de convergence

Toutes les rubriques qui génèrent une demande passent par le moteur de leads unique (`wisal-backend/src/modules/leads/leads.service.ts:70`, `createLead`), directement (`POST /api/leads`) ou par leur service (contact immo, financement, projet). L'admin traite ces demandes dans le CRM (`wisal-admin/src/app/(admin)/crm/page.tsx:1`). Les parcours complets, dessinés depuis le code : [`DATA_FLOWS.md`](../data/DATA_FLOWS.md).

Le CRM est **interne** (demandes adressées à Wisal). Aucune table de patients n'existe ; seule `lab_orders` porte une référence patient pseudonymisée (`wisal-backend/src/db/schema/lab.ts:79`).

## 4. Couplages à connaître

- **Tables partagées entre domaines** : `listings` (Immobilier, Cession, Emploi via `rubric`), `leads` (toutes les demandes), `pro_profiles` (Aménagement et Travaux). Un changement de colonne touche plusieurs rubriques : `wisal impact` le signale en « Risks ».
- **Contrat implicite** : pas d'OpenAPI ni de client typé ; un renommage de champ n'est détecté que par les tests et la CI des consommateurs.
- **Dictionnaire** : chaque texte du site doit exister dans le registre de l'API (`wisal-front/src/lib/content/__tests__/rien-en-dur.test.ts:1`).
- **Cache du site** : une écriture qui n'appelle pas la revalidation laisse le site afficher l'ancienne donnée jusqu'à expiration.
