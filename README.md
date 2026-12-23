# wisal-platform — espace de travail central de Wisal

Ce dépôt réunit les quatre dépôts de Wisal **sans les remplacer** : chacun reste indépendant, avec son historique, sa CI et ses PR. Ici, on trouve leurs références exactes (sous-modules Git), la cartographie du système complet et la commande `wisal impact`, à lancer **avant** toute modification importante.

| Sous-module | Dépôt | Rôle |
|---|---|---|
| `repos/wisal-front` | [bicher20/wisal-front](https://github.com/bicher20/wisal-front) | site public (Next.js) |
| `repos/wisal-backend` | [bicher20/wisal-backend](https://github.com/bicher20/wisal-backend) | API, worker, base, décisions (`docs/00-decisions.md` fait foi) |
| `repos/wisal-admin` | [bicher20/wisal-admin](https://github.com/bicher20/wisal-admin) | back-office et CRM interne |
| `repos/wisal-Deploy` | [bicher20/wisal-Deploy](https://github.com/bicher20/wisal-Deploy) | infrastructure, versions déployées |

Point de référence de l'analyse : [`config/reference.json`](config/reference.json).

## Démarrer

```bash
git clone --recurse-submodules https://github.com/bicher20/wisal-platform.git
cd wisal-platform
npm ci                      # une seule dépendance : yaml (lecture du Compose)
./wisal status              # Bash ; Windows PowerShell : .\wisal.ps1 status ; cmd : wisal status
```

Prérequis : Git, Node.js 20 ou plus, un accès à GitHub (les cinq dépôts sont publics, aucun compte n'est nécessaire pour les lire).

## Commandes

| Commande | Effet |
|---|---|
| `wisal status` | état de chaque sous-module : commit extrait, commit enregistré, branche, modifications locales |
| `wisal repos` | URL, branche et commit de référence des quatre dépôts |
| `wisal sync-check` | récupère GitHub et liste les commits arrivés sur `main` depuis la référence ; code 1 si GitHub ne répond pas ou si un commit enregistré n'est pas sur `main` |
| `wisal audit` | régénère l'index (`reports/index.json`) et `reports/AUDIT.md` (routes, tables, appels, cycles d'imports) |
| `wisal graph` | régénère les diagrammes (`docs/diagrams/*.mmd`) et la documentation dérivée du code |
| `wisal impact "<changement>"` | rapport d'impact Markdown + JSON dans `reports/impact/` |
| `wisal validate` | sous-modules = référence, fichiers, lignes et liens cités valables, aucun volume recopié à la main |
| `wisal references` | après une mise à jour : corrige les numéros de ligne cités qui ont bougé, liste ceux à relire (`config/references.json`) ; `wisal references <document> <dépôt/chemin>` accepte les numéros relus |
| `wisal fraicheur` | recalcule les documents générés sans rien écrire et échoue s'ils diffèrent du dépôt |

La CI (`.github/workflows/`) rejoue ces contrôles à chaque PR : `plateforme` (sous-modules, outils, documents), `secrets` (gitleaks) et `dependances` (osv-scanner).

## Où lire quoi

- Vue d'ensemble : [`docs/overview/`](docs/overview/PROJECT_OVERVIEW.md) · architecture : [`docs/architecture/`](docs/architecture/CROSS_REPOSITORY_ARCHITECTURE.md)
- Douze domaines métier : [`docs/domains/`](docs/domains/IMMOBILIER.md)
- Données, API, droits, tâches : [`docs/data/`](docs/data/DATABASE_SCHEMA.md), [`docs/integrations/`](docs/integrations/API_CONTRACTS.md)
- Avant de modifier : [`docs/impact/CHANGE_IMPACT_GUIDE.md`](docs/impact/CHANGE_IMPACT_GUIDE.md)
- Exploitation : [`docs/operations/`](docs/operations/LOCAL_SETUP.md) · audits : [`docs/audits/`](docs/audits/POST_PUSH_AUDIT.md)

La documentation est en Markdown et en Mermaid : lisible sur GitHub et dans Obsidian (ouvrir le dossier `docs/` comme coffre), mais **Git reste la source officielle**.
