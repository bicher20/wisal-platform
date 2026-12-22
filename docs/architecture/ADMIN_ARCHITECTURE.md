# Architecture du back-office (wisal-admin)

## Organisation

- `src/app/(admin)/` : 57 écrans (rendu navigateur derrière la connexion) : tableau de bord, CRM (pipeline, liste, configuration, fiche), modération, rubriques, CMS (8 écrans), communication, utilisateurs et équipe, paramètres.
- `src/components/admin-shell.tsx` : menu et garde d'accès — sans session → `/connexion`, compte non-équipe → `/acces-refuse`, sans double authentification → `/securite` (`wisal-admin/src/components/admin-shell.tsx:167`).
- `src/lib/api.ts` : seul point d'appel à l'API (cookies, CSRF, renouvellement, messages en français) (`wisal-admin/src/lib/api.ts:50`).
- `src/lib/permissions.ts` : droits d'**affichage** par préfixe d'URL ; l'API reste la seule autorité (`wisal-admin/src/lib/permissions.ts:14`).

## Domaines gérés

CRM interne (`wisal-admin/src/components/crm/use-crm.ts:8`), modération des annonces (`wisal-admin/src/components/rubrics/listings-moderation.tsx:1`), contenus des rubriques (`src/components/content/`), CMS (`src/components/cms/`), automatisations, e-mails, crédits, paiements, quartiers (cartes), corbeille et journal.

## Tableaux

Ant Design ProTable ; la plupart sans total renvoyé par l'API (une page « en plus » est simulée, `wisal-admin/src/lib/table.ts:5`). La PR de relances CRM (#30, en attente) introduit le total réel pour le CRM.

## Tests

12 fichiers vitest sur la branche CRM, 11 sur `main` (droits, API, double authentification, helpers) ; aucun test d'écran du CRM.
