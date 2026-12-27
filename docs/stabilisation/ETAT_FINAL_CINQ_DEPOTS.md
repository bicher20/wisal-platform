# État final et rapport

27/12/2026. Fusionné dans les `main` avec l'accord de Marouane, branches `recette` remplacées. Rien n'est déployé sur un serveur.

## A. Résumé

**Mieux** : le site ne montre plus rien de faux (photos, badges, compteurs, délais). Le projet de cabinet dit où l'on en est, ce qui bloque et quoi faire. Client et équipe lisent la même suite.

**Reste** : de vraies photos, l'identité de l'équipe, la validation des démarches, un serveur, de vrais utilisateurs.

**Principal risque** : présenter le site sans vraies photos. Il est honnête, mais les catalogues paraissent vides.

## B. Les 31 problèmes
26 corrigés, 5 corrigés partiellement (002, 004, 009, 010, 022). Détail : [`REGISTRE_UX_31_PROBLEMES.md`](REGISTRE_UX_31_PROBLEMES.md).

## C. Les cinq dépôts
Branche `stabilisation/ux` partout.

| Dépôt | Départ | Fin | PR | Essais |
|---|---|---|---|---|
| wisal-backend | `9e004aa` | `9bc4304` | [#93](https://github.com/bicher20/wisal-backend/pull/93) | Suite complète verte sur GitHub. Parcours Chrome verts avec les trois nouvelles versions ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52106232435)), fusionnée après le site : contrôle obligatoire vert, règle respectée |
| wisal-front | `38a235e` | `5dfb70b` | [#53](https://github.com/bicher20/wisal-front/pull/53) | 888 sur 888, types et lint. Parcours Chrome verts sur `main` avec la nouvelle API |
| wisal-admin | `29e3551` | `574e532` | [#51](https://github.com/bicher20/wisal-admin/pull/51) | 702 sur 702 en fuseau UTC, types et lint. Contrôles GitHub verts |
| wisal-Deploy | `a676db1` | `33b20a4` | [#24](https://github.com/bicher20/wisal-Deploy/pull/24) | Contrôles GitHub verts |
| wisal-platform | `6ef9960` | branche de ce document | voir la PR | `validate`, `fraicheur`, `references`, `sync-check` |

**Fusion** : site et admin d'abord, puis API, Deploy ([#24](https://github.com/bicher20/wisal-Deploy/pull/24)) et ce dépôt. Les 13 parcours Chrome ont aussi été rejoués sur ce poste avec les `main` fusionnés : tous réussis. Les étapes « en cours » et « bloquée » sont désormais exigées ([#94](https://github.com/bicher20/wisal-backend/pull/94)).

**Recette** : API `73a577a`, site `e44e1f1`, admin `1577adf` ([#25](https://github.com/bicher20/wisal-Deploy/pull/25)). Les trois vont ensemble : avant de revenir à l'ancienne API, jouer le retour arrière de la migration 0069.

**À savoir** : sur un Mac au fuseau Africa/Casablanca, deux essais de l'admin échouent d'une heure (dates de décembre 2027), avant comme après cette mission.

## D. Qualité de l'expérience
Jugement de l'équipe technique, pas d'un utilisateur. Sur 5.

| Partie | Note | Pourquoi |
|---|---|---|
| Site public | 4 | Promesse claire, un seul menu |
| Catalogues | 3 | Justes et lisibles, sans vraies photos |
| Recherche | 4 | Filtres sur une ligne, comptes exacts |
| Fiches | 3,5 | Suite logique selon vente ou location ; pas d'image |
| Financement | 4,5 | Rien d'inventé, heure de rappel donnée |
| Espace professionnel | 4 | Menu court |
| Mon projet de cabinet | 4 | Blocage, aide, budget ; contenu des démarches à publier |
| Demandes | 4,5 | Une suite réelle et datée |
| CRM | 4 | Tout en haut de fiche ; tri limité aux demandes chargées |
| Mobile | 4 | Rien de recouvert ; Cession plus longue |
| Confiance | 3 | Plus rien de faux, mais personne n'est encore nommé |

## E. Blocages externes
- **Contenus et photos** : [`CONTENUS_A_VALIDER.md`](CONTENUS_A_VALIDER.md).
- **Validations commerciales** : prix, horaires promis, justificatif pour « vérifié », formation en ligne payante.
- **Validations juridiques** : démarches, modèle face au code de déontologie.
- **Services** : serveur, Resend, sauvegarde externe, CMI, carte (Google ou Wisal).
- **Essais sur une vraie infrastructure** : e-mails, certificats, charge, Safari, Firefox, téléphone, lecteur d'écran.

## F. Sécurité
Huit défauts corrigés, un contrôle non prouvé, CMI bloqué : [`SECURITE_NON_REGRESSION.md`](SECURITE_NON_REGRESSION.md).

## G. Décisions

| Niveau | Décision | Condition |
|---|---|---|
| Démonstration interne | **GO** | Avec cette version, exemples annoncés comme tels |
| Pilote avec quelques professionnels | **NO-GO pour l'instant** | Serveur de recette, e-mails réels, vraies photos sur les annonces montrées, équipe nommée, horaires de rappel confirmés |
| Mise en production | **NO-GO** | Pilote réussi, validations juridiques, sauvegarde externe restaurée, essais sur Safari et téléphone |
