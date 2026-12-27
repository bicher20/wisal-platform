# Registre des 31 problèmes UX

Source : « Audit visuel et UX de Wisal Discover » du 27/12/2026. L’audit a été fait sur la version locale de `main` (site `38a235e`, API `9e004aa`, admin `29e3551`), donc sur le code de départ de cette mission.

Reproduction : 125 vues prises dans Chrome aux cinq formats, avec un compte fictif. « Capture » : dossier [`ux/captures`](ux/captures/README.md), préfixes `avant` et `apres`.

Statuts possibles : À examiner, Reproduit, Non reproduit, Corrigé, Corrigé partiellement, Bloqué extérieurement, Reporté avec justification.

| ID | Priorité | Problème | Dépôts | Statut |
|---|---|---|---|---|
| [UX-001](#ux-001) | P1 | Deux entrées pour « Mon projet de cabinet » | front | Corrigé |
| [UX-002](#ux-002) | P1 | Aucune photo réelle dans les catalogues | backend, front, admin | Corrigé partiellement |
| [UX-003](#ux-003) | P1 | Badges « vérifié » et « sponsorisé » sur des exemples | backend, front, admin | Corrigé |
| [UX-004](#ux-004) | P1 | Carte indisponible qui laisse un vide | front | Corrigé partiellement |
| [UX-005](#ux-005) | P1 | Compteurs contradictoires | backend, front | Corrigé |
| [UX-006](#ux-006) | P1 | Gratuit et payant non expliqués | front, backend | Corrigé |
| [UX-007](#ux-007) | P1 | Ni « en cours » ni « bloqué » | backend, front, admin | Corrigé |
| [UX-008](#ux-008) | P1 | Pas de prochaine action désignée | backend, front | Corrigé |
| [UX-009](#ux-009) | P1 | Aucune étape administrative | backend, front, admin | Corrigé partiellement |
| [UX-010](#ux-010) | P1 | Personne d’identifiable derrière Wisal | front, backend | Corrigé partiellement |
| [UX-011](#ux-011) | P1 | Bouton WhatsApp sur des commandes | front, backend | Corrigé |
| [UX-012](#ux-012) | P2 | Menu de l’espace trop long | front | Corrigé |
| [UX-013](#ux-013) | P2 | Étapes absentes de l’accueil mobile | front | Corrigé |
| [UX-014](#ux-014) | P2 | Résultats immobiliers trop bas | front | Corrigé |
| [UX-015](#ux-015) | P2 | Deux menus redondants | front, backend | Corrigé |
| [UX-016](#ux-016) | P2 | « Publier une annonce » réservé à l’immobilier | front | Corrigé |
| [UX-017](#ux-017) | P2 | Brouillon repris sans avertissement | front | Corrigé |
| [UX-018](#ux-018) | P2 | Suite d’une demande mal décrite | backend, front, admin | Corrigé |
| [UX-019](#ux-019) | P2 | Montant de financement prérempli | front | Corrigé |
| [UX-020](#ux-020) | P2 | Phrases techniques | front, backend | Corrigé |
| [UX-021](#ux-021) | P3 | Troisième carte isolée | front | Corrigé |
| [UX-022](#ux-022) | P2 | Textes à 12 px, pages longues | front | Corrigé partiellement |
| [UX-023](#ux-023) | P2 | Même promesse sur quatre pages | front, backend | Corrigé |
| [UX-024](#ux-024) | P3 | Vocabulaire et repères | front, backend | Corrigé |
| [UX-025](#ux-025) | P3 | Durée en deux unités | front | Corrigé |
| [UX-026](#ux-026) | P3 | Prix absent mis en valeur | front, backend | Corrigé |
| [UX-027](#ux-027) | P3 | Bandes défilantes peu finies | front | Corrigé |
| [UX-028](#ux-028) | P3 | Connexion proposée à un connecté | front | Corrigé |
| [UX-029](#ux-029) | P3 | Page 404 toujours pour une annonce | front | Corrigé |
| [UX-030](#ux-030) | P2 | Surface exigée sans local | front, backend | Corrigé |
| [UX-031](#ux-031) | P2 | Résultat caché sous le formulaire | front | Corrigé |

## UX-001
**Deux entrées pour « Mon projet de cabinet »** · P1 · front

- **Page et composant** : `/mon-projet`, `/espace/projets` ; `site-header.tsx`, `entree-publique.tsx`
- **Reproduction** : Compte connecté avec un projet : `/mon-projet` propose encore de tout recommencer
- **Cause** : Le lien de l’en-tête ne regarde ni la session ni les projets
- **Correction** : Le lien mène à la création, au projet en cours ou à la liste, selon la session et les projets. `/mon-projet` redirige un compte connecté sans créer de projet d’office.
- **Essais** : Parcours 1, 5, 6 ; essais du site
- **Capture** : `avant-mon-projet-connecte`, `apres-mon-projet`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-002
**Aucune photo réelle dans les catalogues** · P1 · backend, front, admin

- **Page et composant** : Cartes et fiches immo, équipement, fournitures
- **Reproduction** : 15 mentions « 3 photos » sur `/immo`, toutes des dessins
- **Cause** : Les exemples enregistrent des dessins dans les tables de photos ; l’API ne connaît pas l’origine d’une image
- **Correction** : Origine enregistrée pour chaque image. Les dessins des exemples sont reclassés en illustrations et ne sont plus ni servis ni comptés. « Photo à venir » ; cadre réduit si aucune annonce n’a de photo.
- **Essais** : `tests/confiance.test.ts` ; mise à jour d’une base remplie
- **Capture** : `avant-immobilier`, `apres-immobilier`
- **Blocage externe** : Vraies photos à obtenir, avec droits écrits
- **Statut** : Corrigé partiellement

## UX-003
**Badges « vérifié » et « sponsorisé » sur des exemples** · P1 · backend, front, admin

- **Page et composant** : Cartes et fiches de toutes les rubriques
- **Reproduction** : `/immo` : 13 badges « vérifié » et 4 mentions de sponsoring pour 18 exemples ; `/career` : 18 sur 18
- **Cause** : `publicCard` renvoie `verified` sans regarder `isExample` ; même chose pour les mises en avant
- **Correction** : Une règle unique dans l’API : un contenu, un compte ou une structure d’exemple n’est jamais vérifié ni sponsorisé.
- **Essais** : Essai générique sur les lectures publiques, qui échoue sans la correction
- **Capture** : `avant-immobilier`, `apres-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-004
**Carte indisponible qui laisse un vide** · P1 · front

- **Page et composant** : `map-frame.tsx`, `results-map.tsx`
- **Reproduction** : « Carte momentanément indisponible » à 1280 et 1440
- **Cause** : Essai local sans clé Google ni tuiles : le cadre reste affiché en cas d’échec
- **Correction** : Sans fournisseur, ou sans réponse en douze secondes : pas de colonne, liste élargie, quartier en texte. Trouvé en plus : le guide d’installation n’indiquait pas l’adresse des fonds de carte, donc le navigateur les aurait refusés. Corrigé.
- **Essais** : Image du site construite avec et sans l’adresse ; carte essayée avec un fond factice
- **Capture** : `avant-immobilier`, `apres-immobilier`
- **Blocage externe** : Vraie carte à voir sur le serveur
- **Statut** : Corrigé partiellement

## UX-005
**Compteurs contradictoires** · P1 · backend, front

- **Page et composant** : Accueil, `/immo`, `/transfer`, `/career` ; `searchListings`, `/api/seo/counts`
- **Reproduction** : 18 à l’accueil, 15 dans la rubrique
- **Cause** : La recherche retire de son total les annonces « À la une »
- **Correction** : Une seule condition pour l’accueil, le total et la liste. Trouvé en plus : Cession, Emploi et les pages par ville perdaient les annonces « À la une » sans les montrer.
- **Essais** : Accueil, page et liste réelle comparés dans cinq rubriques
- **Capture** : `avant-accueil`, `apres-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-006
**Gratuit et payant non expliqués** · P1 · front, backend

- **Page et composant** : Accueil, `/career`, `/espace/credits`
- **Reproduction** : Aucune page de tarifs
- **Cause** : Prix dans les réglages de l’API, montrés seulement dans l’espace
- **Correction** : Page Tarifs lue dans les réglages de l’API ; promesse de gratuité reformulée ; rappel sur la page Emploi.
- **Essais** : Parcours 16
- **Capture** : `avant-credits`, `apres-tarifs`
- **Blocage externe** : Prix notés « provisoires » : à confirmer
- **Statut** : Corrigé

## UX-007
**Ni « en cours » ni « bloqué »** · P1 · backend, front, admin

- **Page et composant** : `projets.steps.ts`, `cabinet_project_steps`
- **Reproduction** : Création : trois réponses. Projet enregistré : six états calculés, sans « bloqué »
- **Cause** : `mark` n’accepte que `done` et `skipped`
- **Correction** : « En cours » et « Bloqué », avec motif et précision. Le plus récent l’emporte entre ce que dit la personne et ce que disent ses demandes.
- **Essais** : Parcours Chrome 13 ; essais de priorité
- **Capture** : `avant-projet-detail`, `apres-projet-bloque`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-008
**Pas de prochaine action désignée** · P1 · backend, front

- **Page et composant** : `/mon-projet`, page du projet
- **Reproduction** : Absente de l’assistant public ; **présente** sur un projet enregistré, avec une raison pauvre
- **Cause** : L’audit n’avait aucun projet enregistré
- **Correction** : « Votre prochaine étape » : action, raison, date du fait, pièces à préparer quand le système les connaît. Aucune durée, faute de source.
- **Essais** : Parcours 9 à 11
- **Capture** : `avant-projet-detail`, `apres-projet-detail`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-009
**Aucune étape administrative** · P1 · backend, front, admin

- **Page et composant** : Moteur du projet
- **Reproduction** : Étape absente pour les quatre types de projet
- **Cause** : Jamais prévue
- **Correction** : Étape « Démarches et autorisations » suivable. La liste se publie dans l’admin, avec un relecteur et une source par point. Elle est vide et non publiée.
- **Essais** : Non publié par défaut ; publication refusée sans relecteur
- **Capture** : `avant-mon-projet`, `apres-projet-detail`
- **Blocage externe** : Validation par un professionnel compétent
- **Statut** : Corrigé partiellement

## UX-010
**Personne d’identifiable derrière Wisal** · P1 · front, backend

- **Page et composant** : Pied de page, accueil
- **Reproduction** : Aucune page « Qui sommes-nous »
- **Cause** : Contenu jamais fourni
- **Correction** : Page « Qui sommes-nous », modifiable. Équipe, partenaires et chiffres masqués tant qu’ils sont vides.
- **Essais** : Blocs vides non affichés
- **Capture** : `avant-accueil`, `apres-qui-sommes-nous`
- **Blocage externe** : Contenus réels à fournir
- **Statut** : Corrigé partiellement

## UX-011
**Bouton WhatsApp sur des commandes** · P1 · front, backend

- **Page et composant** : `whatsapp-button.tsx`
- **Reproduction** : Présent sur les formulaires, l’assistant et l’espace, à 360 et 390
- **Cause** : Bouton fixe de 56 px, sans règle de contexte
- **Correction** : Retiré des formulaires, parcours et de l’espace. Ailleurs, réduit et effacé au-dessus d’une commande ou en descendant.
- **Essais** : Aucun recouvrement sur 192 positions mesurées, à trois largeurs
- **Capture** : `avant-projet-detail`, `apres-equipement`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-012
**Menu de l’espace trop long** · P2 · front

- **Page et composant** : `account-shell.tsx`
- **Reproduction** : Compte praticien : le menu dépasse 800 px
- **Cause** : Seize entrées de même niveau
- **Correction** : Quatre entrées fixes, trois groupes repliables selon le profil et l’activité. Défile dans son cadre.
- **Essais** : Parcours 25, Échap compris
- **Capture** : `avant-espace`, `apres-espace`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-013
**Étapes absentes de l’accueil mobile** · P2 · front

- **Page et composant** : Accueil
- **Reproduction** : Carte absente à 390
- **Cause** : Masquée sous 640 px
- **Correction** : Carte compacte sur téléphone ; page du projet réordonnée.
- **Essais** : Vues à 360 et 390
- **Capture** : `avant-accueil`, `apres-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-014
**Résultats immobiliers trop bas** · P2 · front

- **Page et composant** : `/immo`, `filters.tsx`
- **Reproduction** : Première annonce ordinaire vers 1 170 px à 1280 (audit)
- **Cause** : Filtres sur deux lignes et mise en avant sur deux rangées
- **Correction** : Filtres essentiels sur une ligne, une seule mise en avant avant les résultats.
- **Essais** : Première annonce ordinaire vers 630 px à 1280 (environ 1 170 avant)
- **Capture** : `avant-immobilier`, `apres-immobilier`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-015
**Deux menus redondants** · P2 · front, backend

- **Page et composant** : `site-header.tsx`, menus du CMS
- **Reproduction** : Les douze rubriques sont déjà dans « Par besoin »
- **Cause** : Deux menus distincts dans le CMS
- **Correction** : Un seul menu « Rubriques », avec les descriptions. Un menu personnalisé par l’équipe n’est pas écrasé.
- **Essais** : Base neuve, installée et personnalisée
- **Capture** : `avant-accueil`, `apres-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-016
**« Publier une annonce » réservé à l’immobilier** · P2 · front

- **Page et composant** : En-tête
- **Reproduction** : Le bouton mène à `/immo/publier`
- **Cause** : Lien fixe
- **Correction** : `/publier` demande le type ; les droits viennent de la même source que l’API.
- **Essais** : Essais par profil
- **Capture** : `avant-accueil`, `apres-publier`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-017
**Brouillon repris sans avertissement** · P2 · front

- **Page et composant** : `lib/cabinet/brouillon.ts`
- **Reproduction** : Lu dans le code et vu par l’audit (C11)
- **Cause** : Une seule clé de brouillon, quel que soit le type
- **Correction** : Un brouillon par type et par compte ; « Continuer » ou « Recommencer ».
- **Essais** : Parcours 7 et 8
- **Capture** : `avant-projet-nouveau`, `apres-brouillon-repris`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-018
**Suite d’une demande mal décrite** · P2 · backend, front, admin

- **Page et composant** : `/espace/demandes`, formulaires, CRM
- **Reproduction** : Deux façons de dire le délai et la transmission
- **Cause** : Délai écrit en dur dans une dizaine de textes ; la règle est pourtant dans les réglages
- **Correction** : Une suite unique, lue dans les évènements réels, identique pour le client et l’équipe. Délai lu dans les réglages, heure limite donnée.
- **Essais** : Parcours 12, 13, 17
- **Capture** : `avant-demandes`, `apres-demande-suivi`
- **Blocage externe** : Horaires promis à confirmer
- **Statut** : Corrigé

## UX-019
**Montant de financement prérempli** · P2 · front

- **Page et composant** : `request-flow.tsx`
- **Reproduction** : 500 000 MAD sans saisie
- **Cause** : Valeur de repli écrite dans le formulaire
- **Correction** : Champ vide sans simulation ; valeur reprise annoncée et modifiable.
- **Essais** : Parcours 14 et 15, Chrome 7
- **Capture** : `avant-demande-financement`, `apres-demande-financement`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-020
**Phrases techniques** · P2 · front, backend

- **Page et composant** : `etapes-suivantes.tsx`
- **Reproduction** : « Le simulateur n’est pas prérempli » (audit C07)
- **Cause** : Textes écrits pour décrire le système
- **Correction** : Phrases réécrites ; une location propose de financer travaux et équipement.
- **Essais** : Essais selon vente ou location
- **Capture** : `avant-fiche-local`, `apres-fiche-local`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-021
**Troisième carte isolée** · P3 · front

- **Page et composant** : Accueil, `/immo`
- **Reproduction** : Vu à 768 et 1280 (audit C05, C20)
- **Cause** : Nombre d’éléments impair dans une grille à deux colonnes
- **Correction** : Bande défilante sur tablette, trois colonnes sur ordinateur.
- **Essais** : Vue à 768
- **Capture** : `avant-immobilier`, `apres-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-022
**Textes à 12 px, pages longues** · P2 · front

- **Page et composant** : Cartes, `/transfer`, `/career`
- **Reproduction** : Textes sous 14 px à 390 : 158 sur Cession, 131 sur Emploi ; Emploi mesure 8 189 px
- **Cause** : `text-xs` très utilisé, liste non paginée sur téléphone
- **Correction** : 14 px au moins dans les écrans repris ; emploi paginé. Restent des étiquettes à 12 px et des textes de formulaires. Cession et Équipement sont plus longues sur téléphone, car le texte a grandi.
- **Essais** : Textes sous 14 px à 390 : 131 → 0 sur Emploi, 158 → 0 sur Cession
- **Capture** : `avant-emploi`, `apres-emploi`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé partiellement

## UX-023
**Même promesse sur quatre pages** · P2 · front, backend

- **Page et composant** : `/`, `/mon-projet`, `/espace`, `/espace/projets`
- **Reproduction** : Vue sur l’accueil et `/mon-projet`
- **Cause** : Texte repris d’une page à l’autre
- **Correction** : Promesse gardée sur l’accueil seulement.
- **Essais** : Recherchée sur les vues capturées
- **Capture** : `avant-mon-projet`, `apres-mon-projet`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-024
**Vocabulaire et repères** · P3 · front, backend

- **Page et composant** : Commandes, Campus, en-tête
- **Reproduction** : « Boutique Supply », Campus sans fil d’Ariane (audit C23)
- **Cause** : Pas de lexique
- **Correction** : Lexique unique, fil d’Ariane de Campus, logo aligné.
- **Essais** : Lecture des écrans
- **Capture** : `avant-campus`, `apres-accueil`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-025
**Durée en deux unités** · P3 · front

- **Page et composant** : `simulator.tsx`
- **Reproduction** : Champ en mois, repères en années
- **Cause** : Unité du calcul montrée telle quelle
- **Correction** : Tout en années, mois en complément. Mêmes calculs entre site et API.
- **Essais** : Valeurs de référence communes
- **Capture** : `avant-financement`, `apres-financement`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-026
**Prix absent mis en valeur** · P3 · front, backend

- **Page et composant** : `transfer-card.tsx`
- **Reproduction** : « Prix communiqué sur dossier » domine la carte
- **Cause** : Même style que le prix
- **Correction** : Ville, chiffre d’affaires et fauteuils d’abord ; absence de prix en second. Trouvé en plus : l’ordre du plan du site trahissait un changement de prix masqué. Corrigé.
- **Essais** : `cession-prix-independance` : rien ne change quand le prix masqué change
- **Capture** : `avant-cession`, `apres-cession`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-027
**Bandes défilantes peu finies** · P3 · front

- **Page et composant** : `/immo`, `/equip`, `/supply`
- **Reproduction** : Bande collée au bord à 390 (audit C06)
- **Cause** : Marges et étiquettes non alignées
- **Correction** : Marge et hauteur d’étiquettes constantes, fondu tant qu’il reste à voir.
- **Essais** : Mesuré à 390
- **Capture** : `avant-equipement`, `apres-equipement`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-028
**Connexion proposée à un connecté** · P3 · front

- **Page et composant** : `/connexion`, `/inscription`
- **Reproduction** : Formulaire affiché avec une session valide
- **Cause** : La page ne regarde pas la session
- **Correction** : Vers l’espace ou la page demandée, si elle est sur le site ; « Changer de compte ».
- **Essais** : Parcours 5, adresse extérieure ignorée
- **Capture** : `avant-connexion-connecte`, `apres-espace`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-029
**Page 404 toujours pour une annonce** · P3 · front

- **Page et composant** : `not-found.tsx`
- **Reproduction** : Texte d’annonce sur `/une-page-inexistante`
- **Cause** : Une seule page pour tout
- **Correction** : Texte neutre ; « plus en ligne » seulement si l’API le confirme, sans rien dire d’une cession.
- **Essais** : Parcours 24, code 404
- **Capture** : `avant-introuvable`, `apres-introuvable`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-030
**Surface exigée sans local** · P2 · front, backend

- **Page et composant** : `project-form.tsx`, `designbuild.schema.ts`
- **Reproduction** : Champs obligatoires même avec « Je cherche encore un local » (code lu)
- **Cause** : Obligation sans condition, site et API
- **Correction** : Surface et fauteuils facultatifs sans local trouvé ; une seule règle, dans l’API.
- **Essais** : Refus et acceptation côté API
- **Capture** : `avant-demande-amenagement`, `apres-demande-amenagement`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé

## UX-031
**Résultat caché sous le formulaire** · P2 · front

- **Page et composant** : `/mon-projet` à 390
- **Reproduction** : Page de 2 488 px, parcours en bas
- **Cause** : Colonne de droite placée après
- **Correction** : Résumé compact en haut de l’écran, annoncé sans bavardage.
- **Essais** : Vues à 390 ; rôles vérifiés, pas de vrai lecteur d’écran
- **Capture** : `avant-mon-projet`, `apres-mon-projet`
- **Blocage externe** : aucun connu
- **Statut** : Corrigé
