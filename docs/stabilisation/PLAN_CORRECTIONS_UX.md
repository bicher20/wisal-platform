# Plan de correction UX et diagnostic de départ

27/12/2026. Suite de l'audit UX. Détail par problème : [`REGISTRE_UX_31_PROBLEMES.md`](REGISTRE_UX_31_PROBLEMES.md).

## 1. État des dépôts au départ

| Dépôt | `main` | Branche de travail | Modifications locales | PR ouvertes |
|---|---|---|---|---|
| wisal-front | `38a235e` | `stabilisation/ux` | aucune | aucune |
| wisal-backend | `9e004aa` | `stabilisation/ux` | aucune | aucune |
| wisal-admin | `29e3551` | `stabilisation/ux` | aucune | aucune |
| wisal-Deploy | `a676db1` | `stabilisation/ux` | aucune | aucune |
| wisal-platform | `6ef9960` | `stabilisation/ux` | aucune | aucune |

Les branches `recette` portent la version précédente. Elles ne bougent pas pendant cette mission.

## 2. Technique

| Dépôt | Technique | Données | Contrôles |
|---|---|---|---|
| Site | Next.js 16, React 19, Tailwind 4, HeroUI | API seulement ; textes du CMS | types, lint, vitest, build, parcours Chrome |
| API | Express 5, TypeScript, Drizzle | PostgreSQL et PostGIS, Redis, BullMQ, OpenFGA | types, lint, vitest sur base réelle, contrat d'API |
| Admin | Next.js 16, Ant Design 6 | API seulement | types, lint, vitest, build |
| Deploy | Compose, Dokploy, Traefik | — | configuration, sauvegarde, certificats |
| Platform | Node | copies de lecture des quatre autres | `validate`, `fraicheur`, `references`, `sync-check` |

**Environnement local** : `scripts/local/wisal-local.sh demarrer`. Site sur le port 3000, API 4000, e-mails 8025. **L'admin est sur le port 3200** : l'audit avait essayé 3001, d'où l'absence de réponse.

## 3. Matrice d'intégration

| Fonctionnalité | Site | API | Admin | Deploy | Platform |
|---|---|---|---|---|---|
| Photos et médias | Affiche toute image comme une photo | Ne connaît pas l'origine d'une image | Médiathèque du CMS ; pas d'origine sur les annonces | Cartes : tuiles à construire sur le serveur | Registre, liste des photos à obtenir |
| Badges | Affiche ce que l'API envoie | `verified` ne regarde pas `isExample` | Vérification des structures en place | — | Essai générique |
| Compteurs | Deux sources | Deux règles : `/api/seo/counts` et recherche | — | — | Essai d'intégration |
| Projet de cabinet | Page complète, création sans « en cours » | Moteur d'états calculés, prochaine action, historique | Bloc en lecture dans la fiche | — | Parcours 13 |
| Demandes | Suivi présent, délais contradictoires | États réels ; délai déjà dans les réglages | Même source | — | Parcours 2, 7, 11 |
| Tarification | Prix visibles dans l'espace seulement | Réglages `credits.*` | Modifiable dans Paramètres | — | `CONTENUS_A_VALIDER.md` |
| CRM | — | États, historique, rappels | Fiche unique depuis le 27/12 | — | Audit complémentaire |
| Responsive | Aucun débordement sur 125 vues ; recouvrements | — | À contrôler | — | Captures |

## 4. Ce que l'audit n'avait pas pu voir

- **Un projet enregistré.** Il affiche déjà une prochaine action, des états calculés depuis les vraies demandes, des dates, des documents, des partenaires et un historique. Il manque : « bloqué », la raison du conseil, le budget, les démarches, « depuis votre dernière visite ».
- **La carte.** Son absence vient de l'essai local, sans fournisseur. Le défaut réel est le vide laissé en cas d'échec.
- **Le délai de rappel.** La règle existe (décision du 21/12/2026 et réglages). Ce sont les textes qui la contredisent.

## 5. Lots

| Lot | Contenu | Problèmes |
|---|---|---|
| Sécurité | Accords, prix confidentiel, CVthèque, paiements, sessions | partie 8 |
| Projet | Assistant de progression | 001, 007, 008, 009, 013, 017, 023, 031 |
| Confiance | Photos, badges, compteurs, cartes, listes | 002, 003, 004, 005, 014, 020, 021, 026, 027 |
| Navigation | Menus, publication, tarifs, éditeur, contact | 006, 010, 011, 012, 015, 016, 022, 024, 028, 029 |
| Demandes | Suivi, délais, formulaires, CRM | 018, 019, 025, 030 |
| Sources | Démarches marocaines, non publiées | 009 |

Règles : une branche par lot, intégration par le coordinateur, aucune fusion dans `main`, rien de publié ni déployé.
