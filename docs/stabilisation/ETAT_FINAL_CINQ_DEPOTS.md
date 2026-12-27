# État final et rapport

27/12/2026. Rien n'est fusionné, publié ni déployé.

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
| wisal-backend | `9e004aa` | `9bc4304` | [#93](https://github.com/bicher20/wisal-backend/pull/93) | Suite complète verte sur GitHub. Parcours Chrome verts avec les trois nouvelles versions ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52106232435)), rouges avec l'ancien site : attendu |
| wisal-front | `38a235e` | `5dfb70b` | [#53](https://github.com/bicher20/wisal-front/pull/53) | 888 sur 888, types et lint. Parcours Chrome rouges avec l'ancienne API : attendu |
| wisal-admin | `29e3551` | `574e532` | [#51](https://github.com/bicher20/wisal-admin/pull/51) | 702 sur 702 en fuseau UTC, types et lint. Contrôles GitHub verts |
| wisal-Deploy | `a676db1` | `33b20a4` | [#24](https://github.com/bicher20/wisal-Deploy/pull/24) | Contrôles GitHub verts |
| wisal-platform | `6ef9960` | branche de ce document | voir la PR | `validate`, `fraicheur`, `references`, `sync-check` |

**Fusion, après accord** : API, puis site et admin aussitôt, puis Deploy, puis ce dépôt avec ses sous-modules avancés. Entre l'API et le site, les parcours Chrome de `main` sont rouges : l'ancien site ne connaît pas l'étape des démarches. Ensuite, passer `etats` à `exige: true` dans `wisal-backend/e2e/parcours/accords.mjs` avant le 04/01/2027.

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
