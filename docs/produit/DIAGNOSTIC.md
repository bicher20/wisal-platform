# Diagnostics produit, technique et UX — premier passage V5 (22/12/2026)

> **Sources.** Le code des quatre dépôts (main à jour du 22/12, après les fusions des PR backend #49 et #51, admin #30, front #34 et #35, Deploy #4) et l'index
> `wisal-platform` (`wisal audit`). S'y ajoutent 28 captures réelles du site local prises avec Playwright, en desktop
> 1440×900 et en mobile 390×844 émulé (`outils-v5/capturer.mjs`, mesures dans `wisal-video/assets/ecrans/mesures.json`).
>
> **Avertissement.** Toutes les annonces visibles en local sont des données de démonstration marquées « Exemple ».
> Les temps de chargement relevés (2 à 7 s) viennent du **serveur de développement** Next.js : ils ne mesurent pas la production.

## A. Diagnostic produit

**Situation réelle.** Wisal n'est pas un annuaire à construire : c'est déjà une plateforme large et cohérente.
- 12 rubriques publiques complètes, avec liste, fiche et formulaire. On les trouve dans `wisal-front/src/app` : immo, transfer,
  finance, equip, career, academy, design, build, supply, campus, lab, media.
- Un espace personnel déjà riche (`wisal-front/src/app/espace`) : annonces, favoris, alertes, demandes, messages,
  notifications, projets, profil, commandes, crédits, Academy, candidatures.
- Un CRM interne de leads (`wisal-backend/src/modules/leads`), avec relances datées depuis la PR #49.
- Une médiathèque, un CMS par blocs et une modération.

Le produit **existe**. Ce qui lui manque, c'est le **lien entre les besoins** et la **matière visuelle**.

| Constat | Preuve dans le code | Conséquence |
|---|---|---|
| Les rubriques ne se répondent pas | La fiche d'annonce `wisal-front/src/app/immo/annonce/[slug]/page.tsx` contient galerie, carte, contact, favori et signalement, mais aucun lien vers financement, aménagement ou équipement | Le visiteur qui trouve un local doit tout recommencer ailleurs : l'écosystème n'est pas perçu |
| « Mes projets de cabinet » ne couvre que l'aménagement et les travaux | `wisal-front/src/app/espace/projets/page.tsx` monte `MyProjects` de `components/designbuild` ; le backend n'expose que les projets `designbuild` | Le parcours transversal « Mon projet de cabinet » reste à construire, mais il peut **étendre** ce socle plutôt qu'en créer un second |
| Toute l'imagerie est illustrative | Fiches d'annonce, produits, articles, rubriques : des aplats vectoriels reviennent sur toutes les captures, et la cession affiche « Photo non communiquée » | L'image ne rassure pas encore : c'est la priorité du système média (voir ARCHITECTURE_MEDIA.md) |
| La mesure d'audience existe, mais hors de main | `integration-2026-12-21` contient Umami sans cookie, des événements métier et un écran Statistiques dans l'admin (entonnoirs, recherche interne, Core Web Vitals) | Ne pas reconstruire l'analytics : **intégrer cette branche** (voir la section B, Git) |
| Les promesses de l'accueil ne sont pas reliées à une mesure | Accueil : « Réponse sous 2 h ouvrées », « Annonceurs vérifiés », « 12 rubriques », « 0 MAD » | « 2 h » est un engagement de service : il faut le mesurer dans le CRM (délai de première réponse) avant de l'afficher en chiffre |

**Wisal Practice.** Le code ne contient rien sur ce sujet, ce qui est conforme à la consigne. La validation du marché
(questionnaire, liste d'attente) peut s'appuyer sur `POST /api/leads` et le CRM existants, sans nouveau logiciel : voir le lot L-PRACTICE.

## B. Diagnostic technique

**Forces mesurées** (sources : `wisal audit` et les CI) :
- 617 routes, dont les 320 routes admin sont toutes protégées ;
- 105 tables avant L8, 55 migrations (0000 à 0054) ;
- 22 tâches de fond BullMQ ;
- environ 612 tests d'API sur une vraie base en CI ;
- CI verte sur main pour les 4 dépôts, avec analyse des secrets (gitleaks) et des dépendances (osv-scanner) ;
- règle « rien en dur » : tous les textes du site passent par le dictionnaire du CMS ;
- traitement d'image déjà en place : sharp produit une grande variante WebP et une vignette 480×360
  (`wisal-backend/src/modules/uploads/images.ts`) ;
- vidéo déjà en place : la médiathèque transcode avec ffmpeg en MP4 + affiche WebP
  (`wisal-backend/src/modules/mediatheque/video.ts`), et le site lit YouTube et Vimeo par façade
  (`wisal-front/src/components/content/video-facade.tsx`).

**Faiblesses et risques :**

| Point | Détail | Priorité |
|---|---|---|
| Recherche en `ILIKE` sans index (avant le 22/12) | `wisal-backend/src/modules/listings/listings.service.ts` ; tsvector calculé à la volée dans `media.service.ts` | **Traité** : lot L8 fusionné le 22/12 (backend #51, front #35) : pg_trgm, unaccent, tsvector, `wisal-backend/drizzle/0054_recherche_postgres.sql` ; performance sur volume réel non mesurée |
| Aucun test de parcours en CI | Les 62 scripts de `wisal-backend/e2e` se lancent seulement à la main | P1 : lot L4, PR en cours |
| Sonde de santé incomplète | `/health/live` ne vérifie ni la base ni Redis ; si Redis tombe, le limiteur de débit bloque probablement toute l'API (INFERRED) | P1 |
| Variantes d'image insuffisantes | 2 tailles seulement (grande et 480×360), pas d'AVIF, pas de `srcset` intermédiaire | P2 : lot L-IMG-VARIANTES |
| 64 routes sans consommateur | Mesuré par `wisal audit` | P3 : revue |
| Erreur 401 en console sur chaque page anonyme | `GET /api/auth/me` (`wisal-front/src/lib/session.ts`) : 2 erreurs console par page dans toutes les captures | P3 : bruit qui masque les vraies erreurs |

**Git : divergence `main` / `integration-2026-12-21`.** Mesuré le 22/12 avec `git rev-list --count` (commits propres à la branche / commits de main absents de la branche) :

| Dépôt | integration → main | main → integration | Fusion simulée (`git merge-tree`) |
|---|---|---|---|
| wisal-front | 6 | 16 | conflits : `package.json`, `package-lock.json` |
| wisal-backend | 8 | 13 | conflits : `docs/00-decisions.md`, `drizzle/meta/_journal.json`, `src/app.ts`, `content.registry.ts`, `supply.service.ts`, **`drizzle/meta/0053_snapshot.json`** (deux migrations 0053 différentes : `0053_juridique_contact` côté branche, `0053_crm_relances` côté main), `deploy/dokploy/tests/tester-runner.sh` supprimé d'un côté, modifié de l'autre |
| wisal-admin | 6 | 8 | sans conflit |
| wisal-Deploy | 5 | 10 | conflits : `ci.yml`, `docker-compose.yml`, `README`, `wisal-doctor.sh`, deux tests |

La branche porte trois fonctionnalités : statistiques (Umami), juridique et contact (identité ALL MEDICAL, WhatsApp,
textes légaux FR et AR), et le déplacement du déploiement vers wisal-Deploy.
**Elle n'est pas fusionnée.** Il faut d'abord renuméroter sa migration en 0055 (main contient désormais 0053 CRM et 0054 recherche)
et la régénérer avec `npm run db:generate`. Le texte juridique doit aussi être validé par ALL MEDICAL. Décision à prendre : lot L-INTEG.

**Production.** Rien n'est déployé : les DNS de wisal.ma ne résolvent pas. `wisal-Deploy/versions.env` est inchangé
depuis le 20/12. Les versions ne se modifient que par `scripts/versions.sh proposer|publier|retour`.

## C. Diagnostic UX/UI

Direction artistique respectée partout : fond blanc, navy #02315F, teal #067C77, Lexend et Inter, Phosphor, rayons et ombres maîtrisés.
**Aucun débordement horizontal** sur les 28 captures (13 pages, en desktop et en mobile réel émulé).

Une première série de captures montrait un débordement en mobile : c'était un artefact de Chrome headless, dont la largeur
de fenêtre minimale est d'environ 500 px. Ce n'est **pas** un bug du site.

| Rubrique | Ce qui existe (vu et lu) | Priorité d'amélioration |
|---|---|---|
| Immobilier dentaire | Filtres, tri, « À la une » séparé des résultats et marqué sponsorisé, fiche avec galerie, carte « position approximative », contact, favori, signalement, barre de contact mobile | P1 : bloc « Étapes suivantes » (financement, aménagement, équipement) ; badge de carte « Vérifié » ambigu → « Annonceur vérifié » comme sur la fiche (`wisal-front/src/components/immo/listing-card.tsx`) |
| Cession et reprise | Anonymat, engagement de confidentialité, filtres CA, fauteuils et prix, estimation en 1 minute | P2 : remplacer « Photo non communiquée » par un visuel de rubrique (illustration déclarée) plutôt qu'un vide |
| Financement | Simulateur crédit et leasing, mensualité, dépôt de dossier | P1 : ponts vers le simulateur depuis les fiches immo et cession (montant prérempli, avec l'accord de l'utilisateur) |
| Équipement | Catalogue, occasion vérifiée, comparateur (`wisal-front/src/app/equip/comparer`), filtres | P2 : photos produit réelles des fournisseurs (jamais générées) |
| Emploi et recrutement | Filtres métier, ville, contrat, expérience, CVthèque, candidatures | P3 |
| Formation et Academy | Catalogue, sessions, inscriptions, organisme vérifié | P3 : rien qui justifie un LMS ; vidéo de présentation possible |
| Aménagement et design | Parcours de demande en 3 étapes, professionnels, portfolio | P2 : avant/après **réels** seulement (img-comparison-slider) |
| Travaux et construction | Demande de devis, professionnels vérifiés | P2 : même traitement que l'aménagement |
| Fournitures et Supply | Boutique, panier, suivi de commande, promotions | P3 |
| Campus | Page dédiée aux étudiants et jeunes diplômés : stages et premiers emplois, profil étudiant visible des recruteurs choisis, guides pour s'installer | P3 : relier les guides « s'installer » au futur projet de cabinet |
| Laboratoires | Annuaire, filtres, bon de travail numérique | P3 |
| Actualités et guides | Rubriques thématiques (guides, actualités, s'installer, gestion, équipement, réglementation), recherche d'articles, article à la une ; visuels encore génériques | P2 : imagerie éditoriale (le premier cas d'usage légitime des images générées) et liens vers les rubriques concernées |

**Parcours prioritaires :**
1. Recherche (L8).
2. Pont immobilier → financement → aménagement (L-ETAPES).
3. Projet de cabinet transversal (L-PROJET).
4. Imagerie éditoriale (L-MEDIA).
5. Statuts de confiance explicites (L-CONFIANCE).

**Statuts de confiance.** Le schéma les distingue déjà :
- `organizations.verification_status` : annonceur ;
- `users.professional_verified_at` : professionnel ;
- `products.verified_by_wisal` : occasion contrôlée ;
- le statut de modération de l'annonce.

L'interface les résume en un « Vérifié » générique sur certaines cartes. Il faut nommer chaque statut et ne pas en créer de nouveau.
