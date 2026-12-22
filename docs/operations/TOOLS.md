# Outils open source de cartographie : évaluation et choix

Évalués le 22/12/2026 à partir de GitHub (licence, activité, versions), npm (version, dépendances paires) et OSV.dev (vulnérabilités connues). Aucun n'est ajouté aux quatre applications.

| Outil | Version | Licence | Activité | Verdict | Raison |
|---|---|---|---|---|---|
| [Mermaid](https://github.com/mermaid-js/mermaid) | 13.0.0 (16/12/2026) | MIT | très active | **Retenu (format)** | diagrammes versionnés lisibles sur GitHub et dans Obsidian ; l'analyseur officiel valide chaque diagramme du dépôt (contrôle de la mission) |
| [Knip](https://github.com/webpro-nl/knip) | 6.57.0 (19/12/2026) | ISC | très active | **Retenu (audit ponctuel)** | détecte fichiers, exports et dépendances inutilisés ; lancé à la demande via `npx` sur les copies des applications, sans l'installer dedans ; ses résultats sont des pistes (faux positifs : scripts e2e, chargeurs Turbopack) |
| [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) | 18.9.1 (08/12/2026) | MIT | très active | Écarté pour l'instant | le graphe d'imports et la détection de cycles sont déjà produits par `tools/extract.mjs` (sans dépendance) ; à reconsidérer pour imposer des règles de frontières (ex. un module n'importe jamais la base d'un autre) |
| [Madge](https://github.com/pahen/madge) | 8.0.0 (05/08/2024) | MIT | dernière version de 2024 | Écarté | redondant avec l'extracteur et dependency-cruiser ; dépendance paire TypeScript ^5 alors que le backend est en TypeScript 6 |
| [Orval](https://github.com/orval-labs/orval) | 8.55.0 (21/12/2026) | MIT | très active | Écarté pour l'instant | nécessite une spécification OpenAPI, **inexistante** ; générer une spécification approximative contredirait la règle « ne jamais inventer d'API » |
| [zod-to-openapi](https://github.com/asteasolutions/zod-to-openapi) | 9.3.0 (15/12/2026) | MIT | active | Recommandé pour plus tard | les validations sont déjà en Zod 4 (dépendance paire `zod ^4`) : produire une spécification OpenAPI fidèle depuis les schémas réels, puis seulement évaluer Orval pour les clients du site et de l'admin |

Aucune vulnérabilité OSV connue sur les dernières versions de ces paquets.

## Outils du dépôt central

- `tools/extract.mjs` : index du système (routes, tables, appels, droits, tâches, infrastructure), sans dépendance hors `yaml` (ISC).
- `tools/impact.mjs`, `tools/graph.mjs`, `tools/docs.mjs` : moteur d'impact, diagrammes, documentation générée.
