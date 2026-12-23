# Tests

| Dépôt | Commande | Contenu | Où ça tourne |
|---|---|---|---|
| wisal-backend | `npm test` | tests d'API (Vitest) sur PostgreSQL/PostGIS, Redis et OpenFGA réels | CI GitHub (services fournis) ; en local avec le kit `wisal-local` ou Docker |
| wisal-backend | `e2e/` | scripts de parcours et d'audit (Playwright/HTTP, faux CMI, jeux de données) | à la main ; **pas en CI** (roadmap L4) |
| wisal-backend | `npm run authz:test` | tests du modèle OpenFGA | CI |
| wisal-front | `npm test` | Vitest (fonctions pures, CSP, SEO, « rien en dur ») | partout |
| wisal-admin | `npm test` | Vitest (droits, API, double authentification) | partout |
| wisal-Deploy | `python3 tests/verifier-config.py`, `tests/tester-*.sh` | compose, routage, contrat d'environnement, kit | CI (Docker requis) |
| tous | CI « Sécurité » | gitleaks (historique), osv-scanner (tous les lockfiles suivis ; échec si un format n'est pas couvert) | CI, chaque PR et chaque lundi |
| wisal-platform | `npm test` | outils (`tools/tests/`) : résultat identique quel que soit l'ordre des fichiers, écarts détectés, `sync-check`, moteur d'impact | partout, CI |
| wisal-platform | `./wisal sync-check` | commits enregistrés présents sur `main`, mises à jour disponibles ; code 1 si GitHub ne répond pas | partout, CI |
| wisal-platform | `./wisal validate` | sous-modules = référence, fichiers et liens cités, texte des lignes citées (`config/references.json`), chiffres recopiés à la main | partout, CI |
| wisal-platform | `./wisal fraicheur` | documents générés identiques à ce que le code produit, `config/domaines.json` conforme au code ; n'écrit rien | partout, CI |

Choisir les tests d'un changement : section « Tests to execute » de `wisal impact`. Lacunes connues : aucun test de composant ni de parcours dans le site et l'admin ; scripts e2e hors CI.
