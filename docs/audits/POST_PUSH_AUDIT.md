# Audit post-push (22/12/2026)

> Document daté : chiffres et numéros de ligne valent pour les commits du tableau ci-dessous. Valeurs actuelles : [`reports/AUDIT.md`](../../reports/AUDIT.md) et [`PERMISSIONS.md`](../integrations/PERMISSIONS.md).

Comparaison entre la version auditée le matin (commits de `wisal-Deploy/versions.env:7`, versions du 20-21/12) et le point de référence du dépôt central ([`config/reference.json`](../../config/reference.json)). Méthode : `git diff --stat`, lecture des commits, CI GitHub des commits de tête, et index du dépôt central (`wisal audit`).

## Point de référence

| Dépôt | Branche | Avant | Référence | Date | Synchronisation |
|---|---|---|---|---|---|
| wisal-front | main | `1a13509` | `362709f` | 2026-12-22 10:32 UTC | main locale = origin/main ; aucune modification locale ; aucune branche non poussée |
| wisal-backend | main | `a13995b` | `3eb5739` | 2026-12-22 10:31 UTC | idem |
| wisal-admin | main | `009f94d` | `cde8fbb` | 2026-12-22 10:32 UTC | idem |
| wisal-Deploy | main | `c13ace2` | `293b23c` | 2026-12-22 11:04 UTC | idem |

Auteurs des commits ajoutés : `Claude` (développements) et `Flowify` (fusions faites avec le compte `bicher20`). Aucun autre intervenant. CI GitHub de chaque commit de tête : **CI et Sécurité réussies dans les quatre dépôts**, y compris les tests d'API du backend sur base réelle.

## 1. Fichiers modifiés et nouvelles fonctionnalités

| Dépôt | Fichiers | Contenu |
|---|---|---|
| wisal-front | 7 (+91/−29) | test noindex portable sous Windows (`wisal-front/src/lib/__tests__/example-noindex.test.ts:44`), `.env.example` versionné (`.gitignore` réparé), retrait de deux paquets de polices inutilisés, CI Sécurité (`wisal-front/.github/workflows/securite.yml:1`) |
| wisal-admin | 6 (+75/−13) | test de double authentification fiabilisé (`wisal-admin/src/__tests__/mfa-setup.test.tsx:34`), droits `/credits` et `/quartiers` (`wisal-admin/src/lib/permissions.ts:28`), retrait de `@fontsource/figtree`, CI Sécurité |
| wisal-backend | 8 (+547/−1) | documentation (audit, registre, roadmap, décision « dépôts publics »), CI Sécurité avec exceptions justifiées (`wisal-backend/.gitleaks.toml:1`, `wisal-backend/osv-scanner.toml:1`), filtre `systemd-analyze` dans `deploy/dokploy/tests/tester-runner.sh` |
| wisal-Deploy | 13 (+719/−15) | kit local Windows sans droits administrateur (`wisal-Deploy/local/wisal-local.ps1:1`, corrigé : démarrage de PostgreSQL, arrêt sûr), CI Sécurité, jeton de lecture facultatif (`wisal-Deploy/.github/workflows/ci.yml:37`), filtre `systemd-analyze` |

## 2. Composants supprimés ou remplacés

Supprimés : trois dépendances de polices jamais importées (site, admin). Rien d'autre. Aucun code applicatif retiré.

## 3. Base de données

**Aucune modification** : aucune migration ajoutée, schéma identique (105 tables). La migration `0053_crm_relances.sql` existe seulement dans la PR backend #49, non fusionnée.

## 4. API

**Aucune modification de contrat** : les 617 routes sont celles de la version auditée. Les changements d'API (`GET /api/admin/crm/leads` → `{ items, total }`, champ `recontactAt`) sont dans la PR #49, non fusionnée.

## 5. Dépendances

Retirées : `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/figtree` (site), `@fontsource/figtree` (admin). Ajoutées : aucune dans les applications ; outils de CI téléchargés à version et empreinte fixes (gitleaks 8.30.1, osv-scanner 2.8.1).

Analyse Knip (lecture seule, à vérifier avant toute action) :
- site : `src/components/maps/use-map-viewport.ts` semble inutilisé ;
- admin : `@dnd-kit/sortable` inutilisé directement (déjà fourni par ProComponents) ;
- faux positifs écartés : `@tailwindcss/turbopack` (chargé par `wisal-front/next.config.ts:61`), scripts `e2e/` et `scripts/seo/` lancés à la main.

## 6. Impacts sur les autres dépôts

- La CI de `wisal-Deploy` lit désormais les dépôts applicatifs sans jeton : elle dépend de leur caractère **public** (décision du 22/12, `wisal-backend/docs/00-decisions.md`). Si un dépôt repasse en privé, recréer le secret `WISAL_LECTURE_DEPOTS`.
- Le kit local clone les dépôts et demande une connexion GitHub (`wisal-Deploy/local/wisal-local.ps1:236`) : devenue inutile pour des dépôts publics, sans gêne.

## 7. Fonctionnalités incomplètes ou en attente

| Élément | État |
|---|---|
| Branche `integration-2026-12-21` (Umami, juridique et contact, déploiement séparé) dans les trois applications | **non fusionnée** ; contrôlée sans régression (audit § 6.3) |
| PR #34 galerie plein écran (site), #49 + #30 relances CRM (backend + admin), #4 supervision Gatus (Deploy) | **ouvertes, CI verte, non fusionnées** : volontairement gelées pendant cette cartographie |
| Doublon wisal-backend/deploy/ (résolu depuis) | toujours présent : le même correctif a dû être appliqué deux fois aujourd'hui (wisal-backend/deploy/dokploy/tests/tester-runner.sh et `wisal-Deploy/tests/tester-runner.sh` ; dossier du backend supprimé depuis, le 22/12, par l'intégration #52) |
| `env.schema.json` du backend | absent de `main` ; contrôle croisé de `wisal-Deploy` en mode de repli |

## 8. Tests réellement exécutés aujourd'hui

| Où | Quoi | Résultat |
|---|---|---|
| ce poste (Windows, Node 26) | lint, typecheck, tests, build des trois applications à la version auditée (gate G2) et sur `main` (gate G5) | conformes : échecs attendus de la version auditée, `main` vert (168/168 site, 45/45 admin) |
| ce poste | kit local `demarrer` puis `etat` | `WISAL_LOCAL_OK`, pages 200 |
| GitHub Actions | CI complète des quatre commits de tête, dont **les tests d'API backend sur PostgreSQL, Redis et OpenFGA réels** | réussite |
| ce poste | gitleaks (historique complet) et osv-scanner | aucune fuite ; une vulnérabilité de développement exemptée jusqu'au 31/03/2027 |

## 9. Les sept risques demandés

| Risque | Constat |
|---|---|
| Doublons fonctionnels | aucun nouveau ; doublon existant wisal-backend/deploy/ ↔ wisal-Deploy (déjà connu ; résolu le 22/12 par #52) |
| Incohérences frontend/backend | aucune : 307 appels du site et 375 de l'admin rattachés à une route, 0 inconnu |
| Contrats API incompatibles | aucun changement de contrat sur `main` |
| Modèles de données redondants | aucun changement ; tables partagées connues (`listings`, `leads`, `pro_profiles`) |
| Problèmes d'autorisations | aucun nouveau ; écarts d'affichage `/credits` et `/quartiers` corrigés ; toutes les routes admin contrôlées |
| Dépendances inutiles | trois retirées ; restent `@dnd-kit/sortable` (admin) et un fichier probablement mort (site) |
| Difficultés de déploiement | CI de `wisal-Deploy` désormais verte ; restent : non déployé, doublon `deploy/`, mode de repli du contrat d'environnement |

## 10. Défaut constaté dans l'historique

Les messages de deux commits de fusion contiennent un texte d'aide de `gh` au lieu du titre de la PR : `wisal-backend@b3928e7` (« Merge PR #48 : hint: … ») et `wisal-Deploy@05f8256` (« Merge PR #3 : hint: … »). Cause : sortie d'erreur de `gh` capturée par la commande de fusion. **Non corrigé** : il faudrait réécrire l'historique de `main` (force push), ce qui est exclu. Sans conséquence fonctionnelle.
