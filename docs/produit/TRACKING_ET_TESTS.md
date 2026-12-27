# Tracking (taxonomie, vie privée) et plan de tests (livrable I)

> **Remplacé le 27/12/2026.** Ce document est la proposition du 22/12. Les noms d'évènements de la section 2 n'ont jamais été utilisés. Font foi : le catalogue `wisal-backend/src/modules/stats/stats.catalog.ts` (liste blanche) et `wisal-backend/docs/rubriques/statistiques.md` (définitions exactes).
>
> Deux points de la section 4 contredisaient le code et la page légale : la mesure est conservée **25 mois** (réglable) et non 13, et les données sont sur un serveur **dans l'Union européenne**, donc hors du Maroc. À valider par ALL MEDICAL avant la mise en ligne, avec la déclaration à la CNDP.

## 1. Trois couches séparées

| Couche | Outil | Contenu | Où |
|---|---|---|---|
| A. Analyse produit | Umami, sans cookie (branche `integration-2026-12-21`, lot L-INTEG) | Événements anonymes agrégés : catégorie, filtre, étape | Base Umami dédiée (`stats.wisal.ma`) |
| B. Historique opérationnel | Tables métier existantes | Demande créée, affectée, recontactée ; annonce publiée | `lead_events` (`wisal-backend/src/modules/leads`), statuts des annonces |
| C. Audit de sécurité | `audit()` (`wisal-backend/src/modules/audit`) | Qui a modifié une donnée, un statut ou un droit, et quand | Table d'audit, accès réservé |

Un événement Umami ne contient **jamais** d'identifiant d'utilisateur, d'e-mail ni de texte saisi.
Les événements `lead_*` appartiennent à la couche B : ils sont dérivés de `lead_events`, et non envoyés depuis le navigateur.

## 2. Taxonomie des événements

Règles de nommage : `objet_action` en snake_case, au passé, en anglais technique. Les propriétés sont des **énumérations ou des nombres bornés**.

| Événement | Couche | Propriétés autorisées (format) | Finalité |
|---|---|---|---|
| search_performed | A | rubrique (enum des 12), nb_filtres (0–20), nb_resultats (tranche : 0, 1–10, 11–50, 50+), a_texte (bool) | Mesurer l'usage de la recherche et la richesse des filtres |
| search_no_results | A | rubrique (enum), filtres (liste de clés de filtres, sans valeurs), longueur_texte (tranche) | Repérer les recherches sans réponse, pour l'offre et la pertinence |
| category_viewed | A | rubrique (enum), source (enum : accueil, menu, lien_interne, externe) | Savoir quelles rubriques attirent et d'où l'on vient |
| filter_applied | A | rubrique (enum), filtre (clé : ville, prix, surface…), action (ajout, retrait) | Identifier les filtres utiles ou inutiles |
| listing_viewed | A | rubrique (enum), mise_en_avant (bool), exemple (bool) | Mesurer la consultation des fiches, sans identifiant d'annonce dans Umami |
| listing_favorited | A | rubrique (enum), action (ajout, retrait) | Mesurer l'intention d'achat ou de location |
| gallery_opened | A | rubrique (enum), nb_photos (tranche) | Évaluer la galerie plein écran (PR #34) |
| contact_started | A | rubrique (enum), cta (enum : visite, rappel, devis, candidature…) | Calculer le taux de démarrage d'une prise de contact |
| contact_submitted | A | rubrique (enum), cta (enum), consentement_partenaires (bool) | Mesurer la conversion par CTA |
| form_started | A | formulaire (enum des formulaires) | Ouvrir un entonnoir de formulaire |
| form_step_completed | A | formulaire (enum), etape (1–10) | Voir l'étape où l'on décroche |
| form_abandoned | A | formulaire (enum), derniere_etape (1–10), champ_en_erreur (clé de champ, sans valeur) | Repérer les points de friction |
| next_step_clicked | A | depuis (enum rubrique), vers (enum rubrique) | Mesurer le lot L-ETAPES : passages d'un besoin à l'autre |
| project_created | A | nb_besoins (1–10) | Mesurer l'adoption de « Mon projet de cabinet » |
| document_uploaded | A | type (enum : photo, pdf, stl), taille (tranche) | Usage des pièces jointes, sans nom de fichier |
| notification_opened | A | type (enum de notification) | Utilité des notifications |
| profile_completed | A | profil (enum : dentiste, etudiant, laboratoire, fournisseur, architecte…), taux (tranche de 25 %) | Qualité de l'onboarding |
| video_played | A | video (clé de média), pourcentage_vu (25, 50, 75, 100) | Vérifier qu'une vidéo apporte quelque chose avant d'en produire d'autres |
| academy_registration_started | A | format (enum : en_ligne, presentiel), gratuit (bool) | Mesurer le démarrage des inscriptions Academy (entonnoir) |
| academy_registration_completed | A | format (enum), gratuit (bool) | Mesurer les inscriptions terminées et le taux de conversion Academy |
| lead_assigned | B | rubrique, source, delai_affectation_min (nombre) | Pilotage du CRM, dérivé de `lead_events` |
| lead_contacted | B | rubrique, delai_premiere_reponse_min (nombre) | Mesurer l'engagement « réponse sous 2 h » (lot L-CRM-DELAI) |
| lead_qualified | B | rubrique, etape (enum du pipeline) | Calculer la conversion du pipeline |

## 3. Données interdites (jamais collectées par la couche A)

- Mots de passe, codes à usage unique, jetons.
- Données bancaires.
- Contenu brut des formulaires (messages, descriptions, texte libre de recherche).
- Messages privés.
- Documents personnels et noms de fichiers.
- Données de santé.
- Nom, e-mail, téléphone, adresse.
- Identifiant d'annonce ou d'utilisateur.
- Frappes clavier brutes.

La relecture de sessions (OpenReplay) est écartée.

## 4. Vie privée (loi 09-08, CNDP)

Ce qui suit est une base de travail **technique**, pas un avis juridique : la conformité doit être validée par ALL MEDICAL.

- **Information.** La branche d'intégration contient un paragraphe « Mesure d'audience » (FR et AR) dans les pages de confidentialité et de cookies. Il doit être relu par ALL MEDICAL avant la fusion.
- **Proportionnalité.** Umami sans cookie, IP non conservée, données agrégées. Pas de relecture de sessions.
- **Conservation.** Analytics : 13 mois au plus, durée à valider. Leads : durées de conservation actives dans la branche juridique. Audit : selon la politique de sécurité.
- **Accès.** Écran Statistiques réservé à l'équipe ; audit réservé aux administrateurs.
- **Transferts.** Umami est auto-hébergé : aucun transfert hors du Maroc pour l'analytics.
- **Déclaration.** Les traitements sont à déclarer à la CNDP par le responsable de traitement. Aucune intégration technique ne garantit à elle seule la conformité.

## 5. Plan de tests

**Socle existant :**
- environ 612 tests d'API sur une vraie base en CI ;
- 175 tests unitaires du site ;
- 62 scripts `e2e/` lancés à la main.

Le lot L4 ajoute les parcours en CI. Les parcours navigateur (Playwright) viendront ensuite dans un job dédié, qui démarrera la pile comme le kit local.

| N° | Parcours | Niveau | État |
|---|---|---|---|
| 1 | Découverte d'une catégorie | Navigateur | À faire (vérifier titre, filtres et cartes, en mobile et desktop) |
| 2 | Recherche et filtrage | API + navigateur | API : PR L8 (faute de frappe, accents, pertinence, filtres combinés) ; navigateur : à faire |
| 3 | Consultation d'une annonce | API + navigateur | Navigateur : à faire (galerie, carte, contact) |
| 4 | Ajout aux favoris | API | PR L4 (parcours « Favoris ») |
| 5 | Création d'une demande | API | PR L4 (« Lead Immobilier ») |
| 6 | Soumission d'un formulaire générique avec consentement | API | PR L4 (« Demande générique ») |
| 7 | Gestion d'une annonce (brouillon, modération, publication) | API | PR L4 (« Publication ») |
| 8 | Réception et traitement d'un lead | API | PR L4 |
| 9 | Affectation à un responsable | API | PR L4 |
| 10 | Mise à jour d'un statut | API | PR L4 |
| 11 | Gestion des autorisations (403, MFA_REQUIRED) | API | PR L4 (« Droits ») |
| 12 | Utilisation de l'espace personnel | Navigateur | À faire |
| 13 | Navigation mobile | Navigateur | Mesure faite (`outils-v5/capturer.mjs` : 13 pages, aucun débordement) ; à transformer en test |
| 14 | Galerie et médias | Navigateur | PR #34 fusionnée (tests unitaires) ; test navigateur à faire |
| 15 | Chargement et affichage des vidéos | Navigateur | À faire : `preload="none"`, affiche, aucun son automatique, `prefers-reduced-motion` |

**Génération d'images (lot L-MEDIA).** Tous les tests utilisent le fournisseur `factice`, **jamais d'API payante en CI** :
- **permissions** : 403 sans `can_edit_content` ;
- **validation** : Zod (format, nombre de variantes, termes interdits) ;
- **fichiers** : taille maximale, format réel vérifié par sharp, image vide refusée ;
- **pannes** : échec du fournisseur (statut `echec` et motif), délai dépassé (AbortSignal), budget épuisé (refus 402 ou 429) ;
- **tâche BullMQ** : essais et statuts ;
- **stockage** : brouillon privé non servi au public ;
- **publication** : `media_asset` créé avec `origine = ia`, texte alternatif obligatoire ;
- **sécurité** : clé absente de toutes les réponses et de tous les journaux.

**Vidéo.** `outils-v5/verifier-video.mjs` contrôle chaque rendu : dimensions et durée identiques à la composition,
codec, images extraites et version web plus légère.
