# Registre des 31 problèmes UX

Source : « Audit visuel et UX de Wisal Discover » du 27/12/2026. L’audit a été fait sur la version locale de `main` (site `38a235e`, API `9e004aa`, admin `29e3551`), donc sur le code de départ de cette mission.

Reproduction : 125 vues prises dans Chrome aux cinq formats, avec un compte fictif. « Capture » : dossier [`ux/captures`](ux/captures), préfixes `avant` et `apres`.

Statuts possibles : À examiner, Reproduit, Non reproduit, Corrigé, Corrigé partiellement, Bloqué extérieurement, Reporté avec justification.

| ID | Priorité | Problème | Dépôts | Statut |
|---|---|---|---|---|
| [UX-001](#ux-001) | P1 | Deux entrées pour « Mon projet de cabinet » | front | Reproduit |
| [UX-002](#ux-002) | P1 | Aucune photo réelle dans les catalogues | backend, front, admin | Reproduit |
| [UX-003](#ux-003) | P1 | Badges « vérifié » et « sponsorisé » sur des exemples | backend, front, admin | Reproduit |
| [UX-004](#ux-004) | P1 | Carte indisponible qui laisse un vide | front | Reproduit |
| [UX-005](#ux-005) | P1 | Compteurs contradictoires | backend, front | Reproduit |
| [UX-006](#ux-006) | P1 | Gratuit et payant non expliqués | front, backend | Reproduit |
| [UX-007](#ux-007) | P1 | Ni « en cours » ni « bloqué » | backend, front, admin | Reproduit |
| [UX-008](#ux-008) | P1 | Pas de prochaine action désignée | backend, front | Reproduit |
| [UX-009](#ux-009) | P1 | Aucune étape administrative | backend, front, admin | Reproduit |
| [UX-010](#ux-010) | P1 | Personne d’identifiable derrière Wisal | front, backend | Reproduit |
| [UX-011](#ux-011) | P1 | Bouton WhatsApp sur des commandes | front, backend | Reproduit |
| [UX-012](#ux-012) | P2 | Menu de l’espace trop long | front | Reproduit |
| [UX-013](#ux-013) | P2 | Étapes absentes de l’accueil mobile | front | Reproduit |
| [UX-014](#ux-014) | P2 | Résultats immobiliers trop bas | front | Reproduit |
| [UX-015](#ux-015) | P2 | Deux menus redondants | front, backend | Reproduit |
| [UX-016](#ux-016) | P2 | « Publier une annonce » réservé à l’immobilier | front | Reproduit |
| [UX-017](#ux-017) | P2 | Brouillon repris sans avertissement | front | Reproduit |
| [UX-018](#ux-018) | P2 | Suite d’une demande mal décrite | backend, front, admin | Reproduit |
| [UX-019](#ux-019) | P2 | Montant de financement prérempli | front | Reproduit |
| [UX-020](#ux-020) | P2 | Phrases techniques | front, backend | Reproduit |
| [UX-021](#ux-021) | P3 | Troisième carte isolée | front | Reproduit |
| [UX-022](#ux-022) | P2 | Textes à 12 px, pages longues | front | Reproduit |
| [UX-023](#ux-023) | P2 | Même promesse sur quatre pages | front, backend | Reproduit |
| [UX-024](#ux-024) | P3 | Vocabulaire et repères | front, backend | Reproduit |
| [UX-025](#ux-025) | P3 | Durée en deux unités | front | Reproduit |
| [UX-026](#ux-026) | P3 | Prix absent mis en valeur | front, backend | Reproduit |
| [UX-027](#ux-027) | P3 | Bandes défilantes peu finies | front | Reproduit |
| [UX-028](#ux-028) | P3 | Connexion proposée à un connecté | front | Reproduit |
| [UX-029](#ux-029) | P3 | Page 404 toujours pour une annonce | front | Reproduit |
| [UX-030](#ux-030) | P2 | Surface exigée sans local | front, backend | Reproduit |
| [UX-031](#ux-031) | P2 | Résultat caché sous le formulaire | front | Reproduit |

## UX-001
**Deux entrées pour « Mon projet de cabinet »** · P1 · front

- **Page et composant** : `/mon-projet`, `/espace/projets` ; `site-header.tsx`, `entree-publique.tsx`
- **Reproduction** : Compte connecté avec un projet : `/mon-projet` propose encore de tout recommencer
- **Cause** : Le lien de l’en-tête ne regarde ni la session ni les projets
- **Modification envisagée** : Destination selon la session et les projets ; anciennes adresses gardées
- **Essais** : Visiteur, sans projet, un projet, plusieurs, brouillon
- **Capture** : `avant-mon-projet-connecte`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-002
**Aucune photo réelle dans les catalogues** · P1 · backend, front, admin

- **Page et composant** : Cartes et fiches immo, équipement, fournitures
- **Reproduction** : 15 mentions « 3 photos » sur `/immo`, toutes des dessins
- **Cause** : Les exemples enregistrent des dessins dans les tables de photos ; l’API ne connaît pas l’origine d’une image
- **Modification envisagée** : Origine de chaque image en base ; « Photo à venir » ; compteur exact
- **Essais** : Illustration jamais servie ni comptée
- **Capture** : `avant-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-003
**Badges « vérifié » et « sponsorisé » sur des exemples** · P1 · backend, front, admin

- **Page et composant** : Cartes et fiches de toutes les rubriques
- **Reproduction** : `/immo` : 13 badges « vérifié » et 4 mentions de sponsoring pour 18 exemples ; `/career` : 18 sur 18
- **Cause** : `publicCard` renvoie `verified` sans regarder `isExample` ; même chose pour les mises en avant
- **Modification envisagée** : Une règle unique, dans l’API
- **Essais** : Essai qui parcourt les réponses publiques
- **Capture** : `avant-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-004
**Carte indisponible qui laisse un vide** · P1 · front

- **Page et composant** : `map-frame.tsx`, `results-map.tsx`
- **Reproduction** : « Carte momentanément indisponible » à 1280 et 1440
- **Cause** : Essai local sans clé Google ni tuiles : le cadre reste affiché en cas d’échec
- **Modification envisagée** : Colonne retirée, liste élargie, quartier en texte
- **Essais** : Avec fournisseur, sans, en panne
- **Capture** : `avant-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-005
**Compteurs contradictoires** · P1 · backend, front

- **Page et composant** : Accueil, `/immo`, `/transfer`, `/career` ; `searchListings`, `/api/seo/counts`
- **Reproduction** : 18 à l’accueil, 15 dans la rubrique
- **Cause** : La recherche retire de son total les annonces « À la une »
- **Modification envisagée** : Une seule règle : annonces visibles, mises en avant comprises
- **Essais** : Compteur comparé à la liste réelle
- **Capture** : `avant-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-006
**Gratuit et payant non expliqués** · P1 · front, backend

- **Page et composant** : Accueil, `/career`, `/espace/credits`
- **Reproduction** : Aucune page de tarifs
- **Cause** : Prix dans les réglages de l’API, montrés seulement dans l’espace
- **Modification envisagée** : Page « Tarifs et fonctionnement » lue dans les réglages
- **Essais** : Prix changé dans l’admin, page changée
- **Capture** : `avant-credits`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-007
**Ni « en cours » ni « bloqué »** · P1 · backend, front, admin

- **Page et composant** : `projets.steps.ts`, `cabinet_project_steps`
- **Reproduction** : Création : trois réponses. Projet enregistré : six états calculés, sans « bloqué »
- **Cause** : `mark` n’accepte que `done` et `skipped`
- **Modification envisagée** : Étendre `mark`, avec la raison du blocage
- **Essais** : Priorités entre marque et demandes réelles
- **Capture** : `avant-projet-detail`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-008
**Pas de prochaine action désignée** · P1 · backend, front

- **Page et composant** : `/mon-projet`, page du projet
- **Reproduction** : Absente de l’assistant public ; **présente** sur un projet enregistré, avec une raison pauvre
- **Cause** : L’audit n’avait aucun projet enregistré
- **Modification envisagée** : « Votre prochaine étape » : action, raison, ce qu’il faut préparer
- **Essais** : Aucune étape terminée proposée ; projet bloqué
- **Capture** : `avant-projet-detail`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-009
**Aucune étape administrative** · P1 · backend, front, admin

- **Page et composant** : Moteur du projet
- **Reproduction** : Étape absente pour les quatre types de projet
- **Cause** : Jamais prévue
- **Modification envisagée** : Étape suivable ; contenu sourcé mais **non publié** tant qu’un professionnel ne l’a pas validé
- **Essais** : Non publié par défaut
- **Capture** : `avant-mon-projet`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-010
**Personne d’identifiable derrière Wisal** · P1 · front, backend

- **Page et composant** : Pied de page, accueil
- **Reproduction** : Aucune page « Qui sommes-nous »
- **Cause** : Contenu jamais fourni
- **Modification envisagée** : Page administrable ; blocs vides masqués
- **Essais** : Rien d’affiché si vide
- **Capture** : `avant-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-011
**Bouton WhatsApp sur des commandes** · P1 · front, backend

- **Page et composant** : `whatsapp-button.tsx`
- **Reproduction** : Présent sur les formulaires, l’assistant et l’espace, à 360 et 390
- **Cause** : Bouton fixe de 56 px, sans règle de contexte
- **Modification envisagée** : Retiré des parcours, réduit et discret ailleurs
- **Essais** : Recouvrement mesuré à l’écran
- **Capture** : `avant-projet-detail`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-012
**Menu de l’espace trop long** · P2 · front

- **Page et composant** : `account-shell.tsx`
- **Reproduction** : Compte praticien : le menu dépasse 800 px
- **Cause** : Seize entrées de même niveau
- **Modification envisagée** : Cinq usages, le reste replié
- **Essais** : Clavier, téléphone, profils
- **Capture** : `avant-espace`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-013
**Étapes absentes de l’accueil mobile** · P2 · front

- **Page et composant** : Accueil
- **Reproduction** : Carte absente à 390
- **Cause** : Masquée sous 640 px
- **Modification envisagée** : Version compacte
- **Essais** : 360 et 390
- **Capture** : `avant-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-014
**Résultats immobiliers trop bas** · P2 · front

- **Page et composant** : `/immo`, `filters.tsx`
- **Reproduction** : Première annonce ordinaire vers 1 170 px à 1280 (audit)
- **Cause** : Filtres sur deux lignes et mise en avant sur deux rangées
- **Modification envisagée** : Une ligne, « Plus de filtres », une seule mise en avant
- **Essais** : Position mesurée
- **Capture** : `avant-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-015
**Deux menus redondants** · P2 · front, backend

- **Page et composant** : `site-header.tsx`, menus du CMS
- **Reproduction** : Les douze rubriques sont déjà dans « Par besoin »
- **Cause** : Deux menus distincts dans le CMS
- **Modification envisagée** : Un seul menu, sans écraser une personnalisation
- **Essais** : Base neuve, installée, personnalisée
- **Capture** : `avant-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-016
**« Publier une annonce » réservé à l’immobilier** · P2 · front

- **Page et composant** : En-tête
- **Reproduction** : Le bouton mène à `/immo/publier`
- **Cause** : Lien fixe
- **Modification envisagée** : Choix du type d’abord
- **Essais** : Chaque type, visiteur et connecté
- **Capture** : `avant-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-017
**Brouillon repris sans avertissement** · P2 · front

- **Page et composant** : `lib/cabinet/brouillon.ts`
- **Reproduction** : Lu dans le code et vu par l’audit (C11)
- **Cause** : Une seule clé de brouillon, quel que soit le type
- **Modification envisagée** : Un brouillon par type et par compte, reprise annoncée
- **Essais** : Plusieurs brouillons en parallèle
- **Capture** : `avant-projet-nouveau`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-018
**Suite d’une demande mal décrite** · P2 · backend, front, admin

- **Page et composant** : `/espace/demandes`, formulaires, CRM
- **Reproduction** : Deux façons de dire le délai et la transmission
- **Cause** : Délai écrit en dur dans une dizaine de textes ; la règle est pourtant dans les réglages
- **Modification envisagée** : Une suite réelle, un délai lu dans les réglages
- **Essais** : Même état partout
- **Capture** : `avant-demandes`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-019
**Montant de financement prérempli** · P2 · front

- **Page et composant** : `request-flow.tsx`
- **Reproduction** : 500 000 MAD sans saisie
- **Cause** : Valeur de repli écrite dans le formulaire
- **Modification envisagée** : Champ vide sans vraie simulation
- **Essais** : Accès direct et depuis le simulateur
- **Capture** : `avant-demande-financement`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-020
**Phrases techniques** · P2 · front, backend

- **Page et composant** : `etapes-suivantes.tsx`
- **Reproduction** : « Le simulateur n’est pas prérempli » (audit C07)
- **Cause** : Textes écrits pour décrire le système
- **Modification envisagée** : Textes selon vente ou location
- **Essais** : Location : jamais l’achat du bien
- **Capture** : `avant-fiche-local`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-021
**Troisième carte isolée** · P3 · front

- **Page et composant** : Accueil, `/immo`
- **Reproduction** : Vu à 768 et 1280 (audit C05, C20)
- **Cause** : Nombre d’éléments impair dans une grille à deux colonnes
- **Modification envisagée** : Grille équilibrée
- **Essais** : 768 et 1280
- **Capture** : `avant-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-022
**Textes à 12 px, pages longues** · P2 · front

- **Page et composant** : Cartes, `/transfer`, `/career`
- **Reproduction** : Textes sous 14 px à 390 : 158 sur Cession, 131 sur Emploi ; Emploi mesure 8 189 px
- **Cause** : `text-xs` très utilisé, liste non paginée sur téléphone
- **Modification envisagée** : 14 px au moins, étiquettes limitées
- **Essais** : Mesure à l’écran
- **Capture** : `avant-emploi`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-023
**Même promesse sur quatre pages** · P2 · front, backend

- **Page et composant** : `/`, `/mon-projet`, `/espace`, `/espace/projets`
- **Reproduction** : Vue sur l’accueil et `/mon-projet`
- **Cause** : Texte repris d’une page à l’autre
- **Modification envisagée** : Gardée sur l’accueil ; titres d’action ailleurs
- **Essais** : Texte présent une seule fois
- **Capture** : `avant-mon-projet`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-024
**Vocabulaire et repères** · P3 · front, backend

- **Page et composant** : Commandes, Campus, en-tête
- **Reproduction** : « Boutique Supply », Campus sans fil d’Ariane (audit C23)
- **Cause** : Pas de lexique
- **Modification envisagée** : Lexique unique
- **Essais** : Termes interdits
- **Capture** : `avant-campus`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-025
**Durée en deux unités** · P3 · front

- **Page et composant** : `simulator.tsx`
- **Reproduction** : Champ en mois, repères en années
- **Cause** : Unité du calcul montrée telle quelle
- **Modification envisagée** : Années, mois en complément
- **Essais** : Calcul et arrondis
- **Capture** : `avant-financement`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-026
**Prix absent mis en valeur** · P3 · front, backend

- **Page et composant** : `transfer-card.tsx`
- **Reproduction** : « Prix communiqué sur dossier » domine la carte
- **Cause** : Même style que le prix
- **Modification envisagée** : Ville, chiffre d’affaires et fauteuils d’abord
- **Essais** : Aucune fuite du prix confidentiel
- **Capture** : `avant-cession`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-027
**Bandes défilantes peu finies** · P3 · front

- **Page et composant** : `/immo`, `/equip`, `/supply`
- **Reproduction** : Bande collée au bord à 390 (audit C06)
- **Cause** : Marges et étiquettes non alignées
- **Modification envisagée** : Marge et hauteurs constantes
- **Essais** : 360 et 390, clavier
- **Capture** : `avant-equipement`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-028
**Connexion proposée à un connecté** · P3 · front

- **Page et composant** : `/connexion`, `/inscription`
- **Reproduction** : Formulaire affiché avec une session valide
- **Cause** : La page ne regarde pas la session
- **Modification envisagée** : Vers l’espace, avec « changer de compte »
- **Essais** : Pas de boucle, adresse interne seulement
- **Capture** : `avant-connexion-connecte`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-029
**Page 404 toujours pour une annonce** · P3 · front

- **Page et composant** : `not-found.tsx`
- **Reproduction** : Texte d’annonce sur `/une-page-inexistante`
- **Cause** : Une seule page pour tout
- **Modification envisagée** : Texte neutre ; message d’annonce si elle a existé
- **Essais** : Codes HTTP
- **Capture** : `avant-introuvable`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-030
**Surface exigée sans local** · P2 · front, backend

- **Page et composant** : `project-form.tsx`, `designbuild.schema.ts`
- **Reproduction** : Champs obligatoires même avec « Je cherche encore un local » (code lu)
- **Cause** : Obligation sans condition, site et API
- **Modification envisagée** : Règle commune selon l’état du local
- **Essais** : Refus et acceptation côté API
- **Capture** : `avant-demande-amenagement`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit

## UX-031
**Résultat caché sous le formulaire** · P2 · front

- **Page et composant** : `/mon-projet` à 390
- **Reproduction** : Page de 2 488 px, parcours en bas
- **Cause** : Colonne de droite placée après
- **Modification envisagée** : Résumé compact et vivant
- **Essais** : Clavier, lecteur d’écran (rôles)
- **Capture** : `avant-mon-projet`
- **Blocage externe** : aucun connu
- **Statut** : Reproduit
