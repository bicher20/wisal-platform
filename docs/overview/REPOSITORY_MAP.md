# Carte des dépôts

| Dépôt | Contient | Ne contient pas | Règles propres |
|---|---|---|---|
| `wisal-front` | site public : pages (`src/app`), composants (`src/components`), accès API (`src/lib/api.ts`), SEO (`src/lib/seo`), cartes (`src/lib/maps`) | aucune donnée, aucun secret ; textes en dur interdits (`rien-en-dur`) | `wisal-front/AGENTS.md:1` |
| `wisal-backend` | API (`src/app.ts`, `src/modules/*`), worker (`src/worker.ts`), schéma (`src/db/schema.ts`, `src/db/schema/*`), migrations (`drizzle/`), modèle de droits (`authz/model.fga`), tests d'API (`tests/`), scripts e2e (`e2e/`), **documentation de référence** (`docs/`) | le site, l'admin, le déploiement | `wisal-backend/AGENTS.md:1` |
| `wisal-admin` | back-office : écrans (`src/app/(admin)`), CRM (`src/components/crm`), droits d'affichage (`src/lib/permissions.ts`), accès API (`src/lib/api.ts`) | toute décision de droit (l'API tranche) | `wisal-admin/AGENTS.md:1` |
| `wisal-Deploy` | Compose Dokploy (`dokploy/docker-compose.yml`), routage Traefik (`dokploy/traefik/wisal.yml`), images de service, sauvegardes restic, `wisal-doctor`, versions déployées (`versions.env`), kit local Windows (`local/`) | aucun code applicatif | `wisal-Deploy/AGENTS.md:1` |

## Dépendances entre dépôts

Diagramme : [`docs/diagrams/REPOSITORY_DEPENDENCIES.mmd`](../diagrams/REPOSITORY_DEPENDENCIES.mmd). Aucune dépendance de code entre dépôts (pas de paquet partagé) ; les liens sont des **contrats** :

| De | Vers | Contrat | Preuve |
|---|---|---|---|
| site, admin | backend | chemins `/api/...` et contrat OpenAPI `api.contrat.json` ; aucun client typé | `wisal-backend/api.contrat.json` |
| site | backend | clés du dictionnaire « rien en dur » déclarées dans le registre de l'API | `wisal-front/AGENTS.md:45` |
| backend | site | `POST /api/revalidate` avec `REVALIDATE_TOKEN` | `wisal-Deploy/dokploy/docker-compose.yml:71` |
| Deploy | backend | construit `api` et `worker` depuis la branche `production` | `wisal-Deploy/dokploy/docker-compose.yml:263` |
| Deploy | 3 applications | `versions.env` (commits exacts) | `wisal-Deploy/versions.env` |
| Deploy (CI) | backend | contrat de variables `wisal-backend/env.schema.json`, à la version de `versions.env` | `wisal-Deploy/tests/verifier-env-api.py:57` |
