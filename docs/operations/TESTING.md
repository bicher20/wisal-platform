# Tests

| Dépôt | Commande | Contenu | Où ça tourne |
|---|---|---|---|
| wisal-backend | `npm test` | 60 fichiers de tests d'API (Vitest) sur PostgreSQL/PostGIS, Redis et OpenFGA réels (61 avec la PR #49) | CI GitHub (services fournis) ; en local avec le kit `wisal-local` ou Docker |
| wisal-backend | `e2e/` | 62 fichiers de scripts de parcours et d'audit (Playwright/HTTP, faux CMI, jeux de données) | à la main ; **pas en CI** (roadmap L4) |
| wisal-backend | `npm run authz:test` | tests du modèle OpenFGA | CI |
| wisal-front | `npm test` | 36 fichiers Vitest (fonctions pures, CSP, SEO, « rien en dur ») | partout |
| wisal-admin | `npm test` | 11 fichiers Vitest (droits, API, double authentification) | partout |
| wisal-Deploy | `python3 tests/verifier-config.py`, `tests/tester-*.sh` | compose, routage, contrat d'environnement, kit | CI (Docker requis) |
| tous | CI « Sécurité » | gitleaks (historique), osv-scanner (lockfiles) | CI, chaque PR et chaque lundi |
| wisal-platform | `./wisal validate` | sous-modules, chemins de la documentation, fraîcheur de l'index | partout |

Choisir les tests d'un changement : section « Tests to execute » de `wisal impact`. Lacunes connues : aucun test de composant ni de parcours dans le site et l'admin ; scripts e2e hors CI.
