# État global : stabilisation et préparation de release de Wisal

**Date :** 22/12/2026. La mission a commencé à 16:39:27 UTC (`outils-stab/debut.json`) ; les fusions ont eu lieu entre 21:36 et 21:40 UTC.
**Auteur :** Claude (coordinateur), avec 4 auditeurs spécialisés : sécurité, infrastructure, médias, produit.
**Poste de vérification :**
- Windows 11, PowerShell 5.1, sans droits administrateur, sans Docker ni WSL ;
- outils portables : Git pour Windows, gh, PostgreSQL 16 + PostGIS, Redis, OpenFGA, Caddy, gitleaks, osv-scanner ;
- quota GitHub Actions limité. Les preuves principales sont donc des **exécutions locales**, la CI GitHub n'est qu'un signal complémentaire.

**Statuts utilisés.**
- **VERIFIED** : constaté par le code (fichier:ligne), par une exécution ou par l'API GitHub.
- **INFERRED** : hypothèse non démontrée par une exécution.

Aucune hypothèse n'est présentée comme un problème confirmé.

**Ce qui n'a pas été fait (respect des consignes) :**
- aucun déploiement, aucun `publier`, aucune branche `production` ou `recette` créée ;
- aucun secret ni paramètre de serveur modifié ;
- aucun paramètre de sécurité GitHub modifié : les protections de branche sont seulement **proposées** (§ 15) ;
- aucun fournisseur d'IA payant appelé, aucun push forcé, aucune réinitialisation.

---

## 1. Vue générale du système

Wisal est composé de quatre applications, chacune avec son propre dépôt, sa branche `main`, ses PR et sa CI, et d'un dépôt central de coordination :

| Dépôt | Rôle | Pile |
|---|---|---|
| `bicher20/wisal-front` | site public | Next.js, vitest |
| `bicher20/wisal-backend` | API et worker | Express 5, Drizzle, PostgreSQL + PostGIS, Redis/BullMQ, OpenFGA, vitest |
| `bicher20/wisal-admin` | back-office (CRM, médiathèque, Studio visuel, statistiques) | Next.js, vitest |
| `bicher20/wisal-Deploy` | Docker Compose pour Dokploy, Traefik, Caddy (médias), Gatus (supervision), sauvegardes restic, versions de production et de recette | bash, Python |
| `bicher20/wisal-platform` (privé) | coordination : sous-modules `repos/`, index d'audit, graphes, documentation transverse, médias de démonstration | Node |

**Chiffres mesurés sur le code actuel** (`reports/index.json`, régénéré après les fusions par `wisal audit`) :
- **639 routes** backend ; l'ancien chiffre de 617 est périmé ;
- **107 tables** dans le schéma TypeScript ; **108 tables** en base après migration (avec `spatial_ref_sys` de PostGIS) ; l'ancien chiffre de 105 est périmé ;
- **59 migrations** de `0000_init` à `0058_variantes_images` ; l'ancien chiffre de 54 est périmé.

**Verdict.** Les quatre `main` forment un système cohérent, testé en local et sans régression. Ils sont **prêts pour une recette**, mais pas encore pour la production : rien n'a jamais été publié (INF-02), et les validations juridiques (§ 15) ainsi que la recette elle-même restent à faire.

## 2. État des cinq dépôts

SHA lus sur GitHub (`gh api repos/bicher20/<dépôt>/commits/main`) après les fusions. Les copies locales sont propres et en avance rapide (ff) sur `main`.

| Dépôt | `main` au début de la mission | `main` actuel | Arbre Git de `main` actuel |
|---|---|---|---|
| wisal-front | `f8d8cc189ebdc2645627fc350bc6db1299065008` | `44feaacdf5aefdb406eeaeb42c66fd7ce62a883e` | `f353da5aa7a3fb03253dee20f200d8afb00212b7` |
| wisal-backend | `3a9efe04d568f236ecc50ad8111e6a6139fa548e` | `8dbb7f70e1e5f2b428144878a94dd4365d594b4b` | `5bfd0c2b534f3e1e3a951c13549e57c5dd33754d` |
| wisal-admin | `ceb167ce3f3ff8731816418dd4c036cd95804bd0` | `7710c9a0f5280ebf05bbbbaeff1d36487c258256` | `61ac679b7cee3fa81d34b6046d726008b6d8d7ca` |
| wisal-Deploy | `9da8f81083c73a0693a1400ba3f400555037d913` | `438bcdf0b68b117611db36506b0089f193182b31` | `cba06633fbda3d4be2f2f3d163abf2abf9b82b5c` |
| wisal-platform | `f2a0289497ed02fa7d864f726c038674b43a04d1` | `035345b8f0fb0026fcaae6a89d06d42784bc63c0` (synchronisation des sous-modules) ; ce rapport est commité dans le commit suivant | — |

**Synchronisation du dépôt central** : oracle `outils-stab/verifier-sync.mjs`, résultat **SYNC_OK**.

Pour chaque application, ces cinq valeurs sont identiques :
- le SHA de GitHub ;
- `config/reference.json` ;
- le sous-module enregistré (`git ls-tree`) ;
- la copie extraite ;
- `reports/index.json` → `reference`.

Commandes exécutées : `wisal audit`, `wisal graph`, `wisal validate` (46 documents, 5 125 chemins cités vérifiés : **VALIDATE_OK**). Le dépôt central est poussé et propre.

> Le SHA de `main` de `wisal-platform` évolue à chaque commit de rapport. Il ne peut pas se citer lui-même.

## 3. Derniers commits et branches

**Commits de fusion créés pendant la mission** (fusions `--merge`, identiques aux intégrations locales `--no-ff`) :

| Dépôt | PR | Commit de fusion | Heure (UTC) |
|---|---|---|---|
| wisal-backend | #61 | `b3e946270caff94d252233ba4250417d6ebab00a` | 21:36:12 |
| wisal-backend | #62 | `bf4a0f63c87896103f89c35c28c00f49d03acd1b` | 21:36:27 |
| wisal-backend | #63 | `8dbb7f70e1e5f2b428144878a94dd4365d594b4b` | 21:36:43 |
| wisal-admin | #35 | `7710c9a0f5280ebf05bbbbaeff1d36487c258256` | 21:37:03 |
| wisal-front | #41 | `44feaacdf5aefdb406eeaeb42c66fd7ce62a883e` | 21:37:15 |
| wisal-Deploy | #8 | `b5547905ab4fe8836ebb70c728ad0b32fd8b8e42` | 21:39:54 |
| wisal-Deploy | #9 | `438bcdf0b68b117611db36506b0089f193182b31` | 21:40:09 |

**Branches.**
- Les branches de travail `fix/stab-*` restent sur GitHub : aucune branche n'a été supprimée.
- Les branches d'environnement **`production` et `recette` n'existent dans aucun des 3 dépôts applicatifs** : HTTP 404 sur `gh api repos/bicher20/<app>/branches/<b>`, vérifié par `outils-stab/verifier-versions.mjs`.

## 4. PR fusionnées et restantes

**Fusionnées pendant la mission**, après intégration locale réussie de l'arbre exact (§ 6) et état GitHub CLEAN, tête vérifiée par `--match-head-commit` (`outils-stab/fusionner.mjs`) :

| PR | Branche | Tête testée | Objet |
|---|---|---|---|
| https://github.com/bicher20/wisal-backend/pull/61 | `fix/stab-medias-contrats` | `a36eae3e3ad02849754db581c9eb0a503729c553` | VIS-1 (factice interdit en production), VID-2, VID-3, VID-4 |
| https://github.com/bicher20/wisal-backend/pull/62 | `fix/stab-secu-journaux` | `49264b4a32d2cd270ae5a8b1297f29173ce2d9ab` | SEC-02 (jeton de désinscription masqué dans les journaux) |
| https://github.com/bicher20/wisal-backend/pull/63 | `fix/stab-secu-e2e-deps` | `4a721e6b175cb9444bf182ad122fe0c1d3402854` | SEC-03 (puppeteer-core 26 : 6 vulnérabilités en moins) |
| https://github.com/bicher20/wisal-admin/pull/35 | `fix/stab-medias-visuels` | `c394134975440fb58b64be82a6aa4dd3482926ce` | VIS-1 et A3 (studio indisponible, avertissement factice) |
| https://github.com/bicher20/wisal-front/pull/41 | `fix/stab-produit-suite-connexion` | `2cf3c348590cb90baa95920e777a4b544eb6c1bd` | A1 (adresse de retour avec paramètres) |
| https://github.com/bicher20/wisal-Deploy/pull/8 | `fix/stab-medias-contrats` | `9bd40f4714ac884ac73cd9b53001f4d0ee83a639` | INF-04 / VIS-1 (variables du Studio, défaut sûr), VID-1 (CORS recette) |
| https://github.com/bicher20/wisal-Deploy/pull/9 | `fix/stab-infra-versions-portable` | `3445fc4065c3e8ddae7a5c515321c29e6968d2f7` | INF-01 (`versions.sh`), INF-14, INF-08 à INF-10 |

**Fermée sans fusion :**
- https://github.com/bicher20/wisal-admin/pull/36 (`fix/stab-produit-studio-disponible`) : doublon de #35 (même correctif A3), fermée avec un commentaire d'explication.

**Restantes :** aucune PR ouverte dans les 5 dépôts. Oracle `outils-stab/verifier-pr-stab.mjs` : **PR_STAB_OK**. Chaque PR fusionnée figure dans une intégration locale réussie à sa tête exacte, aucun contrôle GitHub n'est en échec, et l'arbre de `main` est identique à l'arbre testé dans les 4 dépôts.

**PR fusionnées avant la mission** (référence) : site #37 et #40, backend #55, #57 et #60, admin #32, Deploy #6 et #7.

## 5. Résultats des workflows

**Workflows « CI » et « Sécurité » sur la tête actuelle de `main`** (oracle `outils-stab/verifier-ci-main.mjs`) :

| Dépôt | CI | Sécurité |
|---|---|---|
| wisal-front | success, run 51176309346 | success, run 51176309516 |
| wisal-backend | success, run 51176206973 (2e tentative) | success, run 51176206922 |
| wisal-admin | success, run 51176270580 | success, run 51176270470 |
| wisal-Deploy | success, run 51176874609 | success, run 51176874941 |

**CI backend de `main` (run 51176206973) :**
- **1re tentative en échec** : 722 tests réussis sur 723. Le seul échec est `tests/stockage/stockage.test.ts:98`, un test **instable** : la séquence `GPS` apparaît par hasard dans une image de bruit aléatoire, dans environ 1,9 % des exécutions (TST-4, § 12). Ce test n'a pas été modifié par la mission et passe dans les exécutions locales du même arbre.
- **2e tentative** (seul le job en échec relancé) : **success**.

La CI de chaque PR backend (#61, #62, #63) était verte avant la fusion.

**CI des PR avant fusion :** verte pour les 7 PR fusionnées (contrôles `qualite`, `secrets`, `dependances` ; `deploiement` et `secrets` pour Deploy). Le job `image` ne tourne que sur `main`.

## 6. Résultats des tests

**Méthode.** `outils-stab/tester-integration.mjs <dépôt> <PR…>` :
1. crée un worktree détaché sur `origin/main`, extrait **en LF** (`core.autocrlf=false`) ;
2. fusionne chaque PR en `--no-ff` à sa tête exacte ;
3. calcule l'arbre Git ;
4. lance les commandes du dépôt.

Journaux complets : `scratchpad\integ\journaux\` (résultats dans `outils-stab/tests-integration.json`).
Oracle `outils-stab/verifier-tests-locaux.mjs` : **TESTS_LOCAUX_OK**. L'arbre testé est identique à l'arbre de `main` actuel dans les 4 dépôts.

| Dépôt | Commandes | Résultat |
|---|---|---|
| wisal-backend | `npm ci`, `npm run lint`, `npm run typecheck`, `npx drizzle-kit generate` (doit répondre « No schema changes »), `vitest run` (en 8 tranches `--shard=i/8`), `npm run build`. Services : PostgreSQL 16 (ICU), Redis, OpenFGA | lint 0, typecheck 0, schéma inchangé, build 0. **723 tests : 721 réussis, 2 en échec, plus 1 fichier en échec dans un crochet de fin.** Ces échecs sont **identiques sur `main` d'origine** sur le même poste (TST-1 à TST-3), donc **aucune régression**. |
| wisal-admin | `npm ci`, lint, typecheck, `vitest run --testTimeout=30000`, build | **65/65**, tout à 0 |
| wisal-front | `npm ci`, lint, typecheck, `vitest run --testTimeout=30000`, build | **240/240**, tout à 0 |
| wisal-Deploy | `tests/tester-versions.sh` (33/33, VERSIONS_TEST_OK), `tests/tester-statique.sh` (Caddy v2.10.2), `tests/verifier-config.py` (mode sans Docker, CONFIG_DOKPLOY_OK), `tests/tester-compose-sans-docker.py` | tout à 0 |

**Échecs propres au poste Windows**, préexistants sur `main` et sans lien avec les PR (la CI Linux de chaque PR était verte) :
- **TST-1** : `tests/import-order.test.ts`, « academy.schema.ts peut être le premier module importé » ; échec du lancement `node --import tsx` sur un chemin Windows.
- **TST-2** : `tests/stockage/stockage.test.ts`, « reprise des fichiers existants » ; `EBUSY` à la suppression d'un fichier encore ouvert (verrou de fichier Windows).
- **TST-3** : `tests/authz-sync.test.ts`, « le script imprime uniquement des lignes export sûres » ; `spawn npx ENOENT` (sous Windows, `npx` est un `npx.cmd`).

**Problèmes d'environnement rencontrés et corrigés dans l'outillage** (pas dans le code des applications) :
- extraction en CRLF par le Git portable (`core.autocrlf=true`), qui faisait échouer la comparaison de `errors.generated.ts` ;
- `lower('Œ')` non converti avec une base en locale `C`, d'où le cluster de test en ICU ;
- `python3` et `sh` absents pour les tests de Deploy, d'où un relais vers le Python du venv et le dossier `usr\bin` de Git ;
- arrêts du système faute de mémoire (poste de 15,5 Go, dont plus de 4 Go pris par le navigateur), d'où les tranches de moins de 10 minutes au premier plan.

**Tests de sécurité** (oracle `outils-stab/verifier-securite.mjs`, résultat **SECURITE_OK**) :
- **gitleaks** sur l'historique complet avec `--redact` : **0 constat**, sur front 155 commits, backend 332, admin 109, Deploy 68 et platform 8 ;
- **osv-scanner** sur **chaque lockfile versionné** : **0 vulnérabilité non exemptée**. C'est le cas notamment de `wisal-backend/e2e/package-lock.json`, qui en comptait 6 au début de la mission.

**Non exécutés, avec la raison :**
- tests Docker de Deploy (`docker compose config` réel, construction des images, `tester-supervision.sh` complet, `tester-sauvegarde.sh`) : pas de Docker sur le poste ; la CI Linux de Deploy les couvre ;
- `tester-secrets.sh` et `tester-umami.sh` : leurs échecs sont propres à Windows (INF-15) ;
- tests e2e Playwright de bout en bout dans l'admin connecté : aucun compte d'équipe de démonstration (A-limite, § 15).

## 7. État des migrations

Oracle `outils-stab/verifier-migrations.mjs`, sur `main` actuel (`8dbb7f70e1e5f2b428144878a94dd4365d594b4b`) : **MIGRATIONS_OK**.
- **Cluster PostgreSQL neuf**, base vide : `src/db/migrate.ts` applique les **59 migrations du journal** (`drizzle/meta/_journal.json`, de `0000_init` à `0058_variantes_images`), dans l'ordre, sans erreur.
- **108 tables** en base, pour 107 dans le schéma TypeScript, plus `spatial_ref_sys`.
- **Extensions** : `pg_trgm`, `plpgsql`, `postgis`, `unaccent`.
- **`drizzle-kit generate`** répond « No schema changes » : les snapshots et le schéma sont cohérents, aucun snapshot n'a été réécrit ni aucune migration renommée.
- **Migrations récentes :**
  - 0056 : Studio visuel (`visuel_generations`, `visuel_variantes`) ;
  - 0057 : sous-titres vidéo (`captions_version`) ;
  - 0058 : variantes d'images (colonne `variants`).
  Toutes sont présentes et appliquées.
- **À appliquer en production** (backend déclaré `a13995b49470e6b668dd6106dc0da0d8d1791707`) : **0053 à 0058**.
  - Toutes sont additives.
  - **0055 modifie des données** (`settings` : version des CGU, durées de conservation, automatisation « comptes inactifs »). **Une sauvegarde est obligatoire avant** (§ 11).

## 8. État des contrats API

**Index** (`wisal audit`) : 639 routes backend, 320 appels du site, 390 appels de l'admin. Aucun appel du site ou de l'admin ne vise une route absente ou une mauvaise méthode (constats produit, § 1). Les 108 chemins dynamiques signalés comme INFERRED ont été relus pour les parcours ciblés.

**Contrats transverses vérifiés de bout en bout** (gate G8). Les références renvoient aux `main` du début de la mission, et les fusions n'ont modifié que les lignes indiquées.

**Vidéo et sous-titres :**
- Backend :
  - AAC conservé : `-map 0:a:0?` et `-c:a aac`, `+faststart` (`wisal-backend/src/modules/mediatheque/video.ts:35-39`) ;
  - largeur paire : `trunc(iw/2)*2` (#61, VID-4) ;
  - WebVTT validé (UTF-8 strict, en-tête `WEBVTT`, 100 ko au plus, `captions.ts:12-29`) ;
  - routes sous `can_edit_content` (`mediatheque.routes.ts:16`, `:72-79`) ;
  - version `?v=N` incrémentée par la base (#61, VID-2 et VID-3).
- Admin : réglage `autoplayMuted` (`wisal-admin/src/components/cms/block-editor.tsx:288`, `:307-317`).
- Site :
  - lecture native muette, `playsInline`, `preload="none"`, sans `autoplay` ;
  - `prefers-reduced-motion` respecté (`wisal-front/src/components/content/video-courte.tsx:79-91`, `src/lib/content/video-courte.ts:38-73`) ;
  - type `MediaInfo` compatible avec `publicView` (`wisal-front/src/lib/content/blocks.ts:43-59`, `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:42`).
- Caddy :
  - `.vtt` servi en `text/vtt`, `.mp4` en `video/mp4` ;
  - `Range` → 206 ;
  - CORS des origines Wisal, y compris la **recette** (#8, VID-1).
  - Exécuté avec Caddy v2.10.2 : `tests/tester-statique.sh` → STATIQUE_TEST_OK.

**Variantes d'images :**
- Génération en 480, 960 et 1600 px, formats WebP et AVIF, sans agrandissement (`wisal-backend/src/modules/uploads/images.ts:19-112`).
- `publicVariants` renvoie `[{w,url,type}]`, et une liste vide pour les anciennes images (`images.ts:56-68`).
- Côté site : `ImageVariant` (`wisal-front/src/lib/media/variants.ts:7`) correspond au type backend, avec un repli next/image (`variant-image.tsx:20`).
- Aucune régénération par requête : uniquement dans les POST d'envoi, le Studio et les scripts de reprise.
- Tests : `tests/images-variantes.test.ts`.
- Défaut restant : repli incomplet dans le site (IMG-1, IMG-2).

**Studio visuel :**
- Backend :
  - fournisseurs `factice`, `sdcpp`, `openai` (`wisal-backend/src/modules/visuels/fournisseurs.ts`) ;
  - **factice interdit en production sans `VISUELS_FACTICE_AUTORISE=true`** : catalogue `disponible:false`, lancement en 503, échec au worker, validation en 409 `VISUELS_FACTICE_INTERDIT` (#61) ;
  - budget contrôlé sous verrou ; coût OpenAI non configuré → refus 409 sans appel ;
  - validation humaine obligatoire avant la médiathèque (`visuels.service.ts:279-300`, texte alternatif exigé).
- Admin :
  - champ `disponible` lu, bouton désactivé, avertissement « images factices » (#35) ;
  - une ancienne API sans ce champ reste traitée comme disponible.
- Deploy :
  - variables `VISUELS_*`, `SDCPP_*` et `OPENAI_*` transmises à l'API et au worker, avec le défaut sûr `VISUELS_FOURNISSEUR=sdcpp` sans URL, donc studio « indisponible » (#8) ;
  - aucun service de génération ajouté.
- Contrat `sdcpp` vérifié sur un vrai `sd-server` :
  - `POST /sdapi/v1/txt2img`, authentification Bearer ;
  - images en base64 PNG, compatibles avec `depuisBase64`.

**Santé :**
- `/health/live` sans dépendance ;
- `/health` vérifie la base et Redis ;
- `/health/ready` vérifie la base, Redis et le retard de l'outbox, chaque vérification étant bornée dans le temps ;
- les réponses ne contiennent aucun détail sensible (`wisal-backend/src/modules/health/health.service.ts:13-94`) ;
- la sonde Gatus `api-pret` exige `200` **et** `status == ok` (`wisal-Deploy/dokploy/supervision/config.yaml:113-122`) ;
- le doctor contrôle `/health` puis `/health/ready` (`scripts/wisal-doctor.sh:508-520`).
- Limites (INF-05, INF-06) : les messages d'outbox en échec définitif et le worker figé sont mal vus par la supervision.

**Autres contrats relus champ par champ** (constats produit, § 1 et 4) :
- suggestions de recherche ;
- favoris (`available`) ;
- Société et contact (`/api/site/info`) ;
- CRM : délai de première réponse, pipeline paginé ;
- statistiques Umami.

Tous correspondent.

**Contrat d'environnement Deploy ↔ backend :** `tests/verifier-env-api.py` répond ENV_API_OK et CONTROLE_NEGATIF_OK, contre le backend déclaré comme contre le backend proposé (constats infra).

## 9. État des médias et du Studio visuel

**Studio visuel en production (après fusion) :**
- Sans fournisseur configuré, le Studio s'affiche **indisponible**. Il ne peut plus produire d'images factices validables (VIS-1 corrigé).
- **Aucun fournisseur réel n'est configuré** : aucun `sd-server` n'existe sur le serveur. Configurer `SDCPP_URL` reste une décision et une action d'infrastructure (§ 15).
- Le délai par défaut de 120 s est probablement trop court pour un serveur CPU (VIS-2, INFERRED) : **le mesurer sur le serveur cible avant de choisir**.

**Médias de démonstration** (`wisal-platform`) :
- `visuels/lot-1/` : 5 PNG et leurs métadonnées JSON, générés en local (FLUX.1-schnell, sans API payante). **Statut : proposé, non publié** (`visuels/lot-1/REVUE.md`). Ils n'ont pas été importés dans la médiathèque d'un environnement réel.
- `video/renders/` :
  - rendus en 16:9 et 9:16 (MP4 et versions web avec affiche WebP) ;
  - `transcript.json` pour les sous-titres.
  - **Non publiés.** Une **écoute humaine** de la voix off et du mixage est exigée avant toute publication (`video/REVIEW.md`).
- Aucun média n'est présenté comme publié : tous restent à l'état de brouillon tant qu'une personne de l'équipe ne les a pas validés et importés.

## 10. État de l'infrastructure

**Vérifié dans le code et les tests** (constats infra, « Ce qui fonctionne ») :
- **Exposition :** aucun port publié ; `no-new-privileges` partout.
- **Durcissement :** api, worker, statique, sauvegarde et supervision en `read_only` avec `cap_drop: ALL`, sous un utilisateur non root.
- **Réseau :** bases de données sur le réseau interne `backend`.
- **Fonctionnement :** healthchecks et limites mémoire sur les services permanents.
- **Sauvegardes :** restic chiffré, rotation GFS, relecture quotidienne. La restauration est documentée ; § 13.4 complété pour `umami` (#9).
- **Recette et production :** même compose ; la recette a ses e-mails redirigés et aucune alerte e-mail.
- **`versions.sh` réparé (#9) :**
  - la première publication est possible (INF-01) ;
  - `publier --simulation` ajouté ;
  - lanceur Windows `scripts/versions.ps1` sans droits administrateur ;
  - tests du compose sans Docker (`tests/compose_sans_docker.py`), comparés à `docker compose config` en CI.

**Non vérifiable sans accès au serveur ni à Dokploy :**
- conteneurs réellement en service et version effectivement servie ;
- variables saisies dans Dokploy ;
- dernière sauvegarde réussie ;
- alerte Gatus de bout en bout ;
- sonde externe.

**L'état réel de la production reste à confirmer** (§ 15).

## 11. État de production et de recette

- **Versions déclarées**, identiques dans `versions.env` et `versions-recette.env` et inchangées pendant la mission :
  - backend `a13995b49470e6b668dd6106dc0da0d8d1791707` ;
  - front `1a135090d5269996936b1267cf9fa7eafa032531` ;
  - admin `009f94dddf62151cd64573286b2217e021adfc89`.
- **Jamais publiées :** les branches `production` et `recette` n'existent pas (INF-02). « Déclaré » ne veut pas dire « déployé ».
- **Proposition finale**, produite par `scripts/versions.ps1 proposer` et `proposer -Recette` dans une copie jetable, sans commit ; sortie réelle dans `outils-stab/versions-proposition.txt`. Oracle `outils-stab/verifier-versions.mjs` : **VERSIONS_OK**.

| Application | Proposé pour la recette **et** la production |
|---|---|
| wisal-backend | `8dbb7f70e1e5f2b428144878a94dd4365d594b4b` |
| wisal-front | `44feaacdf5aefdb406eeaeb42c66fd7ce62a883e` |
| wisal-admin | `7710c9a0f5280ebf05bbbbaeff1d36487c258256` |

**Plan de release** (détail : `outils-stab/plan-release.md`, PR #9 déjà fusionnée) :
1. **Recette :**
   - `versions.ps1 proposer -Recette`, puis commit et push ;
   - `publier -Recette -Simulation`, qui doit répondre SIMULATION_OK ;
   - `publier -Recette` (confirmation tapée), puis `etat -Recette`, qui doit répondre VERSIONS_A_JOUR.
2. **Dokploy, un service à la fois**, en attendant « Done » à chaque fois :
   - Compose `wisal-recette` ;
   - puis `wisal-front-test` ;
   - puis `wisal-admin-test`.

   **Le backend passe avant la supervision** (INF-03 : `api-pret` sonde `/health/ready`).
3. **Recette fonctionnelle :**
   - `https://api-test.wisal.ma/health/ready` ;
   - 6 sondes Gatus vertes ;
   - vidéo sous-titrée, variantes d'images, Studio (« indisponible » sans fournisseur), CRM, recherche, textes légaux.
4. **Production**, après une recette validée :
   - `proposer -DepuisRecette`, puis commit et push ;
   - `publier -Simulation` ;
   - **instantané netcup et `wisal-sauvegarde` avant les migrations 0053 à 0058** ;
   - `publier`, puis Dokploy : Compose `wisal`, puis `wisal-front`, puis `wisal-admin`.
5. **Retour arrière :**
   - `versions.ps1 retour [-Recette]`, puis push, `publier -Simulation`, `publier` ;
   - pour viser un état précis : `retour <commit>` ; un second `retour` sans argument revient à la version retirée (INF-16) ;
   - en cas de doute sur les données (0055), **restaurer la sauvegarde avant de redéployer l'ancienne API**.

**Validations métier et juridiques ALL MEDICAL en attente** (`wisal-backend/docs/legal/CHECKLIST.md`). Les textes v1 FR et AR ont été validés par le client le 21/12/2026 ; ce n'est pas un avis d'avocat.
- **Déclarations CNDP** (F-214, F-211, F-113, F-118 pour le transfert à l'étranger) : obligatoires avant la mise en ligne. Ensuite, ajouter les numéros de récépissé à la politique de confidentialité.
- **ICE et IF** de la société à renseigner (Paramètres › Société et contact).
- **Relecture par un avocat**, recommandée (loi 103-12, loi 09-08 art. 5, loi 31-08, traduction arabe).
- **Boîtes** `contact@` et `donnees@` à créer.
- **`seed-legal`** à lancer sur chaque environnement.
- **Durées de conservation :** journal des e-mails (12 mois par défaut) à valider ; les durées de 3 et 10 ans sont à appliquer manuellement.

## 12. Anomalies P0/P1/P2/P3

**Sources :**
- `outils-stab/constats-securite.md` (SEC) ;
- `outils-stab/constats-infra.md` (INF) ;
- `outils-stab/constats-medias.md` (VIS, VID, IMG, CTR) ;
- `outils-stab/constats-produit.md` (A) ;
- coordinateur (TST).

**Légende de l'état :**
- **Corrigé** : fusionné et testé ;
- **Proposé** : correction décrite, non faite ;
- **Action** : intervention humaine requise.

| Id | Priorité | Fichier | Problème | Impact | Correction | Test | État |
|---|---|---|---|---|---|---|---|
| VIS-1 | P0 | `wisal-backend/src/modules/visuels/fournisseurs.ts:29`, `visuels.service.ts:104-111`, `wisal-Deploy/dokploy/docker-compose.yml:46-117`, `wisal-admin/src/components/cms/studio-visuel.tsx:179` | Studio « disponible » en production avec le fournisseur factice ; images factices validables puis publiables | Fausses illustrations « IA validées » publiables sur le site public | `VISUELS_FACTICE_AUTORISE` (défaut false), 503, 409 `VISUELS_FACTICE_INTERDIT` (#61) ; défaut sûr dans le compose (#8) ; studio indisponible dans l'admin (#35) | `tests/visuels.test.ts` (cas production), `src/__tests__/studio-visuel.test.tsx` | Corrigé |
| SEC-01 | P1 | Paramètres GitHub de `main` (4 dépôts publics) | `main` sans aucune protection ; impossible sur `wisal-platform` (privé, offre gratuite) | Push direct, push forcé ou suppression de `main` possibles ; `main` alimente la production | Protection proposée (§ 15), non appliquée | `gh api repos/bicher20/<d>/branches/main/protection` → 200 | Action |
| INF-01 | P1 | `wisal-Deploy/scripts/versions.sh:57`, `:70`, `:158-166` | L'erreur 404 de GitHub est prise pour un SHA | Première publication impossible | `api()` silencieux en cas d'échec, faux `gh` fidèle (#9) | `tests/tester-versions.sh` 33/33 ; contrôle négatif 21/33 | Corrigé |
| INF-02 | P1 | `gh api …/branches/production` → 404 ; `dokploy/docker-compose.yml:247` | Aucune version jamais publiée | Deploy du Compose impossible (branche introuvable) ; état du serveur inconnu | `proposer`, `publier --simulation`, `publier` (§ 11) | `versions.ps1 etat` → VERSIONS_A_JOUR | Action |
| INF-03 | P1 | `wisal-Deploy/dokploy/supervision/config.yaml:113-122` | Supervision qui sonde `/health/ready`, absent du backend déclaré | `api-pret` en 404, puis alerte | Publier le backend avant le Deploy du Compose (§ 11) | Gatus `api-pret` vert après publication | Action |
| VID-1 | P1 | `wisal-Deploy/dokploy/statique/Caddyfile:33-40` | CORS vidéo sans les origines de recette `test.` et `admin-test.` | Vidéos sous-titrées noires en recette | Origines ajoutées (#8) | `tests/tester-statique.sh` STATIQUE_TEST_OK ; `main` d'origine KO | Corrigé |
| SEC-02 | P2 | `wisal-backend/src/shared/utils/logger.ts:5-22`, `:39` | Jeton de désinscription (contient l'e-mail) en clair dans les journaux | Donnée personnelle dans les journaux | `safeLogUrl` masque `t=`, `REDACT_PATHS` (#62) | `tests/securite.test.ts` (journaux) | Corrigé |
| SEC-03 | P2 | `wisal-backend/e2e/package-lock.json` | 6 vulnérabilités (basic-ftp, extract-zip, zod 3) | Outillage e2e seulement, absent de l'image | puppeteer-core 26, `clickCount` → `count` (#63) | osv-scanner : 0 ; triple clic vérifié avec Chrome | Corrigé |
| INF-04 | P2 | `wisal-Deploy/dokploy/docker-compose.yml:46-117` | Variables `VISUELS_*`, `SDCPP_*` et `OPENAI_*` non transmises | Studio non configurable | Variables avec défaut sûr (#8) | `tests/verifier-env-api.py` ENV_API_OK | Corrigé |
| INF-05 | P2 | `wisal-backend/src/modules/health/health.service.ts:36-43` | Outbox en échec définitif invisible pour `/health/ready` | Droit OpenFGA perdu sans alerte | État `en_echec` si des messages `failed` existent sur 24 h | `tests/sante.test.ts` (nouveau cas) | Proposé |
| INF-06 | P2 | `wisal-Deploy/dokploy/docker-compose.yml:309-314` ; `wisal-backend/src/worker.ts:104-115` | Sonde du worker `kill -0 1` ; files BullMQ non mesurées | Worker figé non détecté | Fichier de battement et retard de la file des e-mails | Sonde du compose et test santé | Proposé |
| INF-07 | P2 | `wisal-Deploy/dokploy/docker-compose.yml:560` ; `supervision/config.yaml:35-47` | Alertes conditionnées à `SUPERVISION_ALERT_EMAIL` et à Resend | Aucune alerte si la variable est vide | Vérifier dans Dokploy ; sonde externe (§ 14.3) | Alerte d'essai | Action |
| INF-14 | P2 | `wisal-Deploy/tests/verifier-config.py:35-41` | Tests inexécutables sans Docker | Aucun contrôle possible sur le poste | Repli `compose_sans_docker.py` comparé en CI (#9) | `tests/tester-compose-sans-docker.py` 16/16 | Corrigé |
| VID-2 | P2 | `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:149`, `:158` | Sous-titres retirés puis renvoyés avec la même adresse `?v=1` (cache immutable) | Sous-titres périmés dans le navigateur | Version gardée en négatif, incrément en base (#61) | `tests/mediatheque.test.ts` (`?v=3`) | Corrigé |
| VIS-2 | P2 | `wisal-backend/src/config/env.schema.ts:107` | Délai de 120 s probablement trop court pour sd.cpp sur CPU (INFERRED) | Échecs systématiques et appels coûteux | Mesurer sur le serveur cible (guide § 8.1) | Mesure réelle | Action |
| IMG-1 | P2 | `wisal-front/src/components/ui/variant-image.tsx:20-30` | Pas de repli vers `src` quand une variante manque | Image cassée | `VariantImage` client avec état de repli | e2e avec variantes en 404 | Proposé |
| IMG-2 | P2 | `wisal-front/src/components/…/gallery-view.tsx:79-154`, `blocks.tsx:277,466,555` | Erreur avant hydratation non rattrapée ; galerie et blocs sans `onError` | Image cassée | Même correction qu'IMG-1 | e2e | Proposé |
| A1 | P2 | `wisal-front/src/components/account/account-shell.tsx:62-64`, `designbuild/project-form.tsx:214` | Paramètres (`?ville=`…) perdus à la connexion | Préremplissage des « Étapes suivantes » perdu | `pathWithSearch()` (#41) | `src/lib/__tests__/login-href.test.ts` | Corrigé |
| A2 | P2 | `wisal-backend/drizzle/0039_contenu_seed.sql:11` ; `wisal-front/src/lib/content/menus.ts:30,53` | Lien « Nos badges » absent du pied de page publié | Page `/badges-de-confiance` orpheline | Ajout dans l'admin : Contenus › Menus › Pied de page | `footer a[href="/badges-de-confiance"]` compté 1 fois | Action |
| A3 | P2 | `wisal-admin/src/components/cms/studio-visuel.tsx:18-24`, `:179` | Bouton « Lancer » actif sans fournisseur | 503 sans explication | Bouton désactivé avec la raison affichée (#35, doublon #36 fermé) | `src/__tests__/studio-visuel.test.tsx` | Corrigé |
| A4 | P2 | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:58-66` | Pastille « IA » promise mais non affichée | Image IA indiscernable d'une photo réelle | Pastille quand `origine === 'ia'` (décision d'interface) | Rendu de la grille avec un média IA | Action |
| INF-08 | P3 | `wisal-Deploy/docs/09-deploiement.md:627`, `:704-707` | Restauration de la base `umami` absente | Restauration incomplète | § 13 et § 13.4 complétés (#9) | Relecture | Corrigé |
| INF-09 | P3 | `wisal-Deploy/docs/09-deploiement.md:192,538,571,838,844` | Guide en retard sur les textes légaux | Faux échec de recette (J0 n° 18) | Textes alignés (#9) | Relecture | Corrigé |
| INF-10 | P3 | `wisal-Deploy/docs/09-deploiement.md:824` | § 16 numéroté deux fois | Lisibilité | Renumérotation (#9) | Relecture | Corrigé |
| INF-11 | P3 | `wisal-Deploy/dokploy/docker-compose.yml:121-392` | Durcissement inégal des services tiers ; aucune limite CPU | Surface d'attaque, emballement CPU | `cap_drop` et `cap_add` minimal, `cpus:` | Recette sur le serveur | Proposé |
| INF-12 | P3 | `wisal-backend/src/app.ts:102` ; `wisal-Deploy/dokploy/traefik/wisal.yml:61-67` | Sondes de santé publiques et non limitées | Charge sur la base (INFERRED) | Limite Traefik sur `/health` | Test de charge léger | Proposé |
| INF-13 | P3 | `wisal-backend/src/shared/middlewares/rateLimit.ts:313-322` | Limite du Studio en fail-open si Redis tombe | Appels payants non limités (INFERRED) | Mode `closed` | Test Redis en panne | Proposé |
| INF-15 | P3 | `wisal-Deploy/tests/tester-secrets.sh`, `tester-umami.sh` | Tests shell non portables sous Windows | Contrôles locaux partiels | Constat ; la CI Linux fait foi | — | Proposé |
| INF-16 | P3 | `wisal-Deploy/scripts/versions.sh:199-216` | Un second `retour` sans argument revient à la version retirée | Erreur de manipulation | Documenté ; ignorer les commits de retour | `tests/tester-versions.sh` | Proposé |
| INF-17 | P3 | `wisal-Deploy/scripts/versions.sh:121-140` | `ci_verte` accepte un statut combiné en échec | Publication malgré une « ci-locale » en échec | Refuser `failure` et `error` | `tests/tester-versions.sh` | Proposé |
| SEC-04 | P3 | `wisal-backend/.github/workflows/securite.yml:58` (idem front et admin) | La CI n'analyse que le lockfile racine | Vulnérabilités e2e invisibles (cause de SEC-03) | Boucle sur `git ls-files '*package-lock.json'` ; en attendant, `securite-locale.ps1` | osv par lockfile | Proposé |
| SEC-05 | P3 | `wisal-backend/src/app.ts:102`, `:136` | `/health*` hors de la limite globale | Charge (INFERRED) | Refus depuis Internet dans Traefik | Appel externe → 403 | Proposé |
| SEC-06 | P3 | `wisal-Deploy/dokploy/docker-compose.yml:121-369` | Conteneurs tiers sans `cap_drop` | Surface d'attaque | `cap_drop: [ALL]` et `cap_add` minimal | Recette | Proposé |
| SEC-07 | P3 | `wisal-backend/src/shared/middlewares/csrf.ts:13-21` | Jeton CSRF non lié à la session | Cookie tossing (faible) | HMAC de la session ou préfixe `__Host-` | Test CSRF | Proposé |
| SEC-08 | P3 | `wisal-front/src/lib/csp.ts:53` | CSP `'unsafe-inline'` | Compromis documenté | Aucun à court terme | — | Proposé |
| SEC-09 | P3 | `wisal-{front,backend,admin}/.github/workflows/ci.yml:6,8` | `paths-ignore` incompatible avec un contrôle obligatoire | PR de documentation bloquées | Fusion `--admin` (§ 15) | — | Proposé |
| SEC-10 | P3 | `wisal-Deploy/dokploy/traefik/wisal.yml:185-189` | Admin ouvert à toute IP | Atténué par la 2FA obligatoire | Restreindre aux IP fixes du cabinet | — | Proposé |
| SEC-11 | P3 | `wisal-platform` (outil `wisal audit`) | Routeur de santé marqué « non monté » à tort | Index incomplet (routes `/health*`) | Corriger la détection | `reports/index.json` | Proposé |
| VID-3 | P3 | `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:146-149` | Course sur la version des sous-titres | Même `?v=` pour deux envois | Incrément SQL (#61) | `tests/mediatheque.test.ts` | Corrigé |
| VID-4 | P3 | `wisal-backend/src/modules/mediatheque/video.ts:36` | Largeur impaire refusée par libx264 | Envoi 853×480 refusé | `trunc(iw/2)*2` (#61) | `tests/mediatheque.test.ts` (852×480) | Corrigé |
| VID-5 | P3 | `wisal-front/src/components/content/video-courte.tsx:52-91` | Pas d'`onError` ; focus perdu après « Lire » | Cadre noir ; clavier désorienté | `onError` vers l'affiche ; `focus()` | Test composant | Proposé |
| VID-6 | P3 | `wisal-front/src/components/content/video-courte.tsx:90` | `kind="subtitles"` au lieu de `captions` | Accessibilité (WCAG 1.2.2) | `kind="captions"` | `video-courte.test.ts` | Proposé |
| VID-7 | P3 | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:268` | Aperçu admin sans `<track>` | Sous-titres non prévisualisables | Ajouter `<track>` et `crossOrigin` | Test composant | Proposé |
| VID-8 | P3 | `wisal-backend/tests/mediatheque.test.ts:141-144` | Tests manquants (`+faststart`, droits) | Couverture | En partie fait (#61, #8) | — | Proposé |
| VID-9 | P3 | `wisal-backend/src/db/schema/contenu.ts:41` | Commentaire « muette » périmé | Documentation | Corriger le commentaire | — | Proposé |
| VID-10 | P3 | `wisal-backend/src/modules/mediatheque/captions.ts:20-25` | Blocs `STYLE` WebVTT conservés (INFERRED) | Faible | Retirer les blocs `STYLE` | Test `parseVtt` | Proposé |
| VID-11 | P3 | `wisal-Deploy/dokploy/statique/Caddyfile:50-51` | OPTIONS → 405 sur `media` (INFERRED) | Aucun aujourd'hui | À surveiller | — | Proposé |
| VIS-3 | P3 | `wisal-backend/src/modules/visuels/visuels.service.ts:213-218` | Reprise d'une génération `en_cours` sans débit du budget | Dépense au-delà du budget (rare) | Compter l'essai avant l'appel | Test du worker | Proposé |
| VIS-4 | P3 | `wisal-backend/src/modules/visuels/visuels.service.ts:133-160` | Mise en file après la transaction | Budget consommé sans image | Passer en `echec` si la mise en file échoue | Test Redis en panne | Proposé |
| VIS-5 | P3 | `wisal-backend/src/modules/visuels/fournisseurs.ts:136-141` | Téléchargement OpenAI sans borne de taille | Mémoire du worker | Contrôle `content-length` ou flux borné | Test | Proposé |
| IMG-3 | P3 | `wisal-front/src/components/ui/variant-image.tsx:22` | Ni `preload` ni `fetchPriority` pour `priority` | LCP (INFERRED) | `ReactDOM.preload`, `fetchPriority` | Lighthouse | Proposé |
| IMG-4 | P3 | `wisal-backend/src/modules/stockage/stockage.reprise.ts:86-94` | Reprise sans mise à jour de `variants` | `srcset` incohérent | Mettre à jour `variants` | Test de reprise | Proposé |
| IMG-5 | P3 | `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:55-56`, `:169` | Variantes supprimées avant l'écriture des nouvelles | 404 transitoires | Écrire d'abord, supprimer ensuite | Test | Proposé |
| IMG-6 | P3 | `wisal-Deploy/dokploy/statique/Caddyfile` | « 404 servie en immutable » | Aucun : **infirmé par l'exécution** (404 sans `Cache-Control`) | Aucune | `tests/tester-statique.sh` | Infirmé |
| IMG-7 | P3 | `wisal-Deploy/dokploy/statique/Caddyfile` | « MIME `.avif` non garanti » | Aucun : **infirmé** (`image/avif` servi) | Assertion ajoutée (#8) | `tests/tester-statique.sh` | Infirmé |
| IMG-8 | P3 | `wisal-front/src/components/…/gallery-view.tsx:121` | Miniatures de 64 px avec `srcset` | Poids inutile | Ne pas passer `variants` | Mesure réseau | Proposé |
| CTR-1 | P3 | `wisal-admin/src/components/cms/media-library.tsx:10-31` | `MediaItem` sans `origine`, `variants`… | Provenance IA invisible (voir A4) | Compléter le type | Typecheck et test | Proposé |
| CTR-2 | P3 | `wisal-admin/src/app/(admin)/cms/medias/page.tsx:19` | Type `Detail` incohérent | Typage | `Omit<MediaItem,'usages'>` | Typecheck | Proposé |
| CTR-3 | P3 | `wisal-backend/src/modules/listings/listings.service.ts:240` | 10 photos encodées en parallèle (INFERRED) | Pic CPU et mémoire | Concurrence limitée à 2 | Mesure | Proposé |
| A5 | P3 | `wisal-admin/src/app/(admin)/statistiques/page.tsx:82-91` | « Actualiser » sans message d'échec | Échec silencieux | `useAction` ou `catch` | Test avec échec de l'API | Proposé |
| A6 | P3 | `wisal-admin/src/components/crm/first-response.tsx:77` | Message « réservé aux responsables » pour toute erreur | Message trompeur | Distinguer le cas 403 | Test | Proposé |
| A7 | P3 | `wisal-admin/src/app/(admin)/crm/page.tsx:76` | Compteur de colonne limité aux demandes chargées | Sous-estimation | Total par étape côté API | Test | Proposé |
| A8 | P3 | `wisal-admin/…/societe-tab.tsx:21,78`, `parametres/page.tsx:212-214` | Contrôles de l'admin plus souples que l'API (INFERRED) | Erreur tardive (400) | Aligner les validations | Test de formulaire | Proposé |
| A9 | P3 | `wisal-admin/src/components/cms/studio-visuel.tsx:136` | Réglage `visuels.budget` sans écran (INFERRED) | Plafond modifiable par l'API seulement | Écran de réglage | — | Proposé |
| A10 | P3 | `wisal-backend/src/modules/listings/listings.service.ts:559` | Favori expiré marqué « disponible » (INFERRED) | Lien vers une fiche 404 | `available` tient compte de `expiresAt` | Test des favoris | Proposé |
| TST-1 | P3 | `wisal-backend/tests/import-order.test.ts` | Échec sous Windows (`node --import tsx`), identique sur `main` | Suite locale non verte sous Windows | Rendre le test portable | Suite sous Windows | Proposé |
| TST-2 | P3 | `wisal-backend/tests/stockage/stockage.test.ts` | `EBUSY` au nettoyage sous Windows, identique sur `main` | Idem | Fermer les fichiers avant `unlink` | Idem | Proposé |
| TST-3 | P3 | `wisal-backend/tests/authz-sync.test.ts` | `spawn npx ENOENT` sous Windows, identique sur `main` | Idem | `shell: true` ou `npx.cmd` | Idem | Proposé |
| TST-4 | P3 | `wisal-backend/tests/stockage/stockage.test.ts:98` | Test instable : l'image de test est un bruit gaussien aléatoire, et la séquence de 3 octets `GPS` apparaît par hasard dans le WebP compressé dans environ 1,9 % des exécutions (environ 160 ko par image, soit 2 × 160 000 / 2^24). Échec observé sur la CI de `main` (run 51176206973, 1re tentative), test inchangé par la mission | CI rouge sans défaut réel | Chercher des marqueurs longs et uniques (`Telephone`, `Salma`) au lieu de `GPS` ; l'absence d'EXIF est déjà vérifiée par `metadata().exif` | Le test reste vert sur plusieurs centaines d'exécutions | Proposé |

**Bilan :**
- **1 P0**, corrigé ;
- **5 P1** : 2 corrigés (INF-01, VID-1), 3 demandent une action humaine (SEC-01, INF-02, INF-03) ;
- **15 P2** : 7 corrigés, 4 proposés, 4 demandent une action humaine ;
- **48 P3** : 5 corrigés, 41 proposés, 2 infirmés.

Ces chiffres sont recomptés à partir du tableau ci-dessus.

## 13. Modifications effectuées

**Dans les applications**, toutes par PR, puis tests locaux de l'arbre exact, puis fusion :
- **wisal-backend :**
  - `src/modules/visuels/*`, `src/config/env.schema.ts`, `env.schema.json`, `src/modules/content/errors.generated.ts`, `.env.example`, `docs/00-decisions.md` (#61) ;
  - `src/modules/mediatheque/mediatheque.service.ts`, `video.ts` (#61) ;
  - `src/shared/utils/logger.ts`, `tests/securite.test.ts` (#62) ;
  - `e2e/package.json`, `e2e/package-lock.json` et 16 scripts e2e (#63).
- **wisal-admin :** `src/components/cms/studio-visuel.tsx`, `src/__tests__/studio-visuel.test.tsx` (#35).
- **wisal-front :**
  - `src/lib/session.ts`, `src/components/account/account-shell.tsx`, `src/components/designbuild/project-form.tsx` ;
  - `src/lib/__tests__/login-href.test.ts` (#41).
- **wisal-Deploy :**
  - `dokploy/docker-compose.yml`, `dokploy/env.exemple`, `dokploy/recette/env.exemple`, `dokploy/statique/Caddyfile` (#8) ;
  - `scripts/versions.sh`, `scripts/versions.ps1`, `tests/compose_sans_docker.py`, `tests/tester-compose-sans-docker.py`, `tests/tester-versions.sh`, `tests/tester-statique.sh` (#8 et #9) ;
  - `docs/09-deploiement.md` (#8 et #9).

**Dans wisal-platform :**
- `config/reference.json` et les 4 sous-modules alignés sur les nouveaux `main` ;
- `reports/index.json`, `reports/AUDIT.md`, `docs/**` (diagrammes, domaines, intégrations) régénérés ;
- ce rapport.

**Outillage local de la mission** (`%USERPROFILE%\wisal\outils-stab\`, hors dépôt) :
- oracles G1 à G9 ;
- `tester-integration.mjs`, pour les tests de l'arbre exact (tranches, comparaison avec `main`, journaux) ;
- `fusionner.mjs`, pour une fusion stricte (CLEAN, tête testée, arbre identique) ;
- `securite-locale.ps1`, pour gitleaks et osv-scanner sur tous les lockfiles, sans GitHub Actions ;
- `protection-main*.json`, pour les protections proposées.

## 14. PR créées

**Créées pendant la mission**, toutes sur des branches `fix/stab-*` :
- https://github.com/bicher20/wisal-backend/pull/61 : fusionnée
- https://github.com/bicher20/wisal-backend/pull/62 : fusionnée
- https://github.com/bicher20/wisal-backend/pull/63 : fusionnée
- https://github.com/bicher20/wisal-admin/pull/35 : fusionnée
- https://github.com/bicher20/wisal-admin/pull/36 : fermée (doublon de #35, commentée)
- https://github.com/bicher20/wisal-front/pull/41 : fusionnée
- https://github.com/bicher20/wisal-Deploy/pull/8 : fusionnée
- https://github.com/bicher20/wisal-Deploy/pull/9 : fusionnée

**Ordre de fusion appliqué :**
1. backend #61, #62, #63 ;
2. admin #35 ;
3. site #41 ;
4. Deploy #8, puis #9.

Chaque fusion a été précédée d'une intégration locale réussie de l'arbre exact et d'un état CLEAN. Après chaque série, l'arbre de `main` était identique à l'arbre testé.

## 15. Points nécessitant votre intervention

**Autorisations à donner (actions irréversibles ou extérieures) :**
1. **Protection de `main`** (SEC-01), proposée mais non appliquée :
   - PR obligatoire avec 0 approbation ;
   - contrôles exigés `qualite`, `secrets`, `dependances` (pour Deploy : `deploiement`, `secrets`) ;
   - `strict:false`, pas de push forcé ni de suppression ;
   - `enforce_admins:false`, pour garder une porte de secours en cas de quota.

   Commandes, à lancer dans PowerShell sans droits administrateur :
   ```powershell
   gh api --method PUT repos/bicher20/wisal-front/branches/main/protection   --input "$env:USERPROFILE\wisal\outils-stab\protection-main.json"
   gh api --method PUT repos/bicher20/wisal-backend/branches/main/protection --input "$env:USERPROFILE\wisal\outils-stab\protection-main.json"
   gh api --method PUT repos/bicher20/wisal-admin/branches/main/protection   --input "$env:USERPROFILE\wisal\outils-stab\protection-main.json"
   gh api --method PUT repos/bicher20/wisal-Deploy/branches/main/protection  --input "$env:USERPROFILE\wisal\outils-stab\protection-main-deploy.json"
   ```
   Retour arrière : `gh api --method DELETE repos/bicher20/<dépôt>/branches/main/protection`. `wisal-platform` ne peut pas être protégé avec l'offre gratuite.
2. **Publication en recette**, puis en production (§ 11) : commit des fichiers de versions, `publier`, Deploy dans Dokploy. Sauvegarde obligatoire avant les migrations 0053 à 0058.

**Accès externe nécessaire (non disponible pendant la mission) :**
3. **Dokploy et serveur :**
   - conteneurs réellement en service et version servie ;
   - variables (`SUPERVISION_ALERT_EMAIL`, `WISAL_BRANCHE_APPLIS=recette` pour la recette, `BACKUP_RESTIC_PASSWORD`) ;
   - dernière sauvegarde réussie ;
   - alerte Gatus d'essai ;
   - existence du projet de recette.
4. **Studio visuel réel :** installer un `sd-server` (stable-diffusion.cpp), mesurer sa durée en 1024 px et 4 étapes, puis renseigner `SDCPP_URL`, `SDCPP_API_KEY` et `VISUELS_DELAI_MS`. Ne jamais activer `openai` sans avoir fixé un coût et un plafond.

**Décisions métier ou juridiques :**
5. **ALL MEDICAL :** déclarations CNDP, ICE et IF, relecture par un avocat, boîtes `contact@` et `donnees@`, `seed-legal`, durées de conservation (§ 11).
6. **A2 :** ajouter « Nos badges » au pied de page dans l'admin.
7. **A4 :** décider de la pastille « IA » dans la médiathèque.
8. **Médias de démonstration :**
   - valider (ou non) les 5 images de `visuels/lot-1` ;
   - écouter la vidéo (voix off, mixage) avant toute importation.

   Ils restent en brouillon.

**Limites de cette vérification :**
9. Les écrans de l'admin connecté (CRM, médiathèque, Studio, statistiques) ont été audités par le code, mais **pas parcourus en réel** : il n'existe aucun compte d'équipe de démonstration. À faire en recette.
10. Un test backend est instable (TST-4) : à corriger dans une PR, pour éviter les relances de CI qui consomment le quota.
