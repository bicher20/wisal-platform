# Architecture du système

Diagramme source : [`docs/diagrams/SYSTEM_OVERVIEW.mmd`](../diagrams/SYSTEM_OVERVIEW.mmd) (généré depuis le code).

```mermaid
flowchart LR
  visiteur(["Professionnel / visiteur"]) --> front["wisal-front : site Next.js, rendu serveur"]
  equipe(["Équipe Wisal"]) --> admin["wisal-admin : back-office et CRM"]
  front -- "HTTP /api, cookies httpOnly + CSRF" --> api["API Express : wisal-backend"]
  admin -- "HTTP /api" --> api
  api --> postgres[("PostgreSQL 16 + PostGIS")]
  api --> redis[("Redis 7.4")]
  api --> openfga[("OpenFGA : droits")]
  api --> clamav[("ClamAV : antivirus des documents")]
  worker["worker : tâches BullMQ + outbox"] --> redis
  worker --> postgres
  worker -- "POST /api/revalidate" --> front
  api --> resend{{"Resend : e-mails"}}
  api --> cmi{{"CMI : paiements"}}
  api --> google{{"Google : cartes, adresses, connexion"}}
  statique["statique : Caddy, media et tuiles"] -. "lecture seule" .- storage[("volume storage")]
  api --> storage
  sauvegarde["sauvegarde : restic"] --> postgres
  sauvegarde --> storage
```

## Principes vérifiés dans le code

| Principe | Preuve |
|---|---|
| Une seule API pour le site et l'admin ; aucune base partagée côté front | appels `/api` uniquement : `wisal-front/src/lib/api.ts:57`, `wisal-admin/src/lib/api.ts:50` |
| Chaîne route → validation Zod → contrôleur → service → Drizzle | `wisal-backend/AGENTS.md:60` ; montage des routes `wisal-backend/src/app.ts:131` |
| Toute autorisation passe par OpenFGA (`requireRelation`, `check`) | `wisal-backend/authz/model.fga:1` ; part des routes `/api/admin` contrôlées : [`PERMISSIONS.md`](../integrations/PERMISSIONS.md) |
| Aucune tâche planifiée dans le processus web : tout passe par le worker | `wisal-backend/src/worker.ts:57` |
| Droits OpenFGA écrits par outbox transactionnelle, appliqués par le worker | `wisal-backend/src/worker.ts:104` |
| Revalidation du cache du site après écriture | `wisal-backend/src/app.ts:154` (revalidateOnWrite), `wisal-front/src/app/api/revalidate/route.ts:12` |
| Versions déployées épinglées par commit | `wisal-Deploy/versions.env:7` |

Détail : [`docs/architecture/CROSS_REPOSITORY_ARCHITECTURE.md`](../architecture/CROSS_REPOSITORY_ARCHITECTURE.md).
