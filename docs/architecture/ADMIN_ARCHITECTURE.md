# Architecture du back-office (wisal-admin)

## Organisation

- `src/app/(admin)/` : écrans (rendu navigateur derrière la connexion) : tableau de bord, CRM (pipeline, liste, configuration, fiche), modération, rubriques, CMS, communication, utilisateurs et équipe, paramètres.
- `src/components/admin-shell.tsx` : menu et garde d'accès — sans session → `/connexion`, compte non-équipe → `/acces-refuse`, sans double authentification → `/securite` (`wisal-admin/src/components/admin-shell.tsx:209`).
- `src/lib/api.ts` : seul point d'appel à l'API (cookies, CSRF, renouvellement, messages en français) (`wisal-admin/src/lib/api.ts:172`).
- `src/lib/permissions.ts` : droits d'**affichage** par préfixe d'URL ; l'API reste la seule autorité (`wisal-admin/src/lib/permissions.ts:14`).

## Domaines gérés

CRM interne (`wisal-admin/src/components/crm/use-crm.ts:11`), modération des annonces (`wisal-admin/src/components/rubrics/listings-moderation.tsx:1`), contenus des rubriques (`src/components/content/`), CMS (`src/components/cms/`), automatisations, e-mails, crédits, paiements, quartiers (cartes), corbeille et journal.

## Tableaux

Ant Design ProTable ; la plupart sans total renvoyé par l'API (une page « en plus » est simulée, `wisal-admin/src/lib/table.ts:5`). Le CRM reçoit le total réel de l'API (`wisal-admin/src/lib/table.ts:14`).

## Tests

Tests Vitest de fonctions (droits, API, double authentification) et d'écrans (Testing Library : `wisal-admin/src/__tests__/pipeline-clavier.test.tsx`). Parcours Chrome avec l'API et le site de `main` à chaque PR (`wisal-admin/.github/workflows/ci.yml:45`).
