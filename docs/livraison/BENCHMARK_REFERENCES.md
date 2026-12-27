# Références étudiées et ce que Wisal en a fait

Consultation le 26/12/2026, pages publiques seulement, sur ordinateur et téléphone. Aucun formulaire rempli, aucun compte créé. Les espaces connectés n'ont pas été vus. Les chiffres affichés par ces sites ne sont pas repris ici : ce sont leurs déclarations.

## 1. Ce que chaque référence apporte

| Référence | Pages vues | À retenir |
|---|---|---|
| [Konibo](https://konibo.fr/) | Accueil, offre | Parcours de création et de reprise distincts ; interlocuteur unique ; contenu du rendez-vous annoncé |
| [Espace Santé](https://www.espacesante.co.ma/) (Maroc) | Accueil, conseil, conception, immobilier, fournisseurs | Partir de la situation du praticien ; étapes dans l'ordre ; rôle de l'équipe et rôle du praticien séparés |
| [Ideal Practices](https://idealpractices.com/) | Accueil, méthode | Étapes groupées par phases, une ligne de résumé, détail à déplier |
| [Lyne Medical](https://www.lynemedical.com/fr/ouvrir-cabinet-dentaire/) (Maroc) | Ouvrir un cabinet, financement | Démarches marocaines dans le parcours ; budget en quelques choix |
| [Odontis](https://odontis.fr/) | Accueil, annuaires, simulateur | Informations saisies une seule fois ; aperçu réduit du résultat à côté du texte |
| [Distamed](https://distamed.ma/) (Maroc) | Accueil, fiche produit, devis | Fiche produit sobre : caractéristiques clés en tête, encadré de devis, photo sur fond neutre |
| [CareStack](https://carestack.com/) | Accueil, nouveaux cabinets | Source et hypothèses écrites sous chaque chiffre |
| [Oryx](https://www.oryxdental.com/features-overview) | Fonctions | Montrer un morceau d'interface plutôt qu'une icône |
| [GOV.UK Design System](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) (ajout) | Tâches multiples, étape par étape | Peu de statuts, « terminé » discret, action à faire mise en avant |
| [hemea](https://www.hemea.com/) (ajout) | Accueil | Comparer deux ou trois devis ; grandes photos, peu de couleurs |

## 2. Matrice

| Référence | Pratique | Intérêt pour Wisal | Adaptation | Écran | Statut |
|---|---|---|---|---|---|
| GOV.UK, Ideal Practices | Tâches par phase, statut par tâche | Voir où en est le projet | Huit étapes, état déduit des vraies demandes | `/espace/projets/[id]` | **Fait** |
| GOV.UK | Une action mise en avant | Éviter le tableau de bord chargé | Une prochaine action avec sa raison | `/espace`, page du projet | **Fait** |
| Konibo, Ideal Practices | Création et reprise distinctes | Étapes utiles différentes | Quatre types de projet | Création | **Fait** |
| Espace Santé | Partir de la situation | Aider qui ne sait pas par où commencer | Page sans compte, trois écrans | `/mon-projet`, accueil | **Fait** |
| Odontis | Saisir une fois | Ville, surface, budget redemandés partout | Le projet préremplit les formulaires, modifiables | Tous les formulaires | **Fait** |
| Odontis, Oryx | Aperçu du produit | Montrer plutôt que décrire | Aperçu avec les vrais composants, marqué « Exemple » | `/mon-projet` | **Fait** |
| Distamed | Fiche produit hiérarchisée | Catalogue professionnel | Caractéristiques, vendeur, garantie, devis | `/equip/[slug]` | **Fait** |
| hemea | Comparer les devis | Choisir sans ouvrir chaque PDF | Montant, délai, validité alignés, puis « Je retiens » | Demande d'aménagement | **Fait** |
| hemea, Distamed | Grandes images, peu de teintes | Wisal était surtout dessiné | Ambiances photographiques étiquetées ; cartes sur fond neutre | Accueil, Aménagement, Travaux, projet | **Fait en partie** : photos réelles à fournir |
| Espace Santé | Qui fait quoi | Clarifier le rôle de Wisal | Déroulement d'une demande | Fiche de professionnel | **Fait en partie** : pas dans chaque étape du projet |
| Espace Santé | État de chaque pièce du dossier | Moins de dossiers incomplets | Fournie ou manquante, sans pronostic | Financement | À faire |
| Distamed | Devis de plusieurs catégories | Équiper tout un cabinet | Une demande pour plusieurs produits | `/equip` | À faire |
| hemea | Réalisations décrites | Juger sur des chantiers comparables | Ville, surface, année par réalisation | Fiche de professionnel | À faire |
| Konibo, Ideal Practices | Interlocuteur nommé | Humaniser | Conseiller affecté, avec son accord | Page du projet | Décision de l'équipe |
| Lyne Medical | Démarches marocaines | Aucune étape ne les couvre | Guides relus et datés, cases à cocher | Page du projet, guides | Contenu à valider |
| Lyne Medical | Budget par poste | Première question d'un futur installé | Fourchettes avec hypothèses visibles | Page du projet | Données marocaines à valider |
| CareStack | Source sous les chiffres | Crédibilité | Source obligatoire dans le bloc « Chiffres » | CMS | À faire |

## 3. Écarté

| Pratique | Raison |
|---|---|
| Chiffres sans source, gains garantis, taux d'acceptation bancaire | Invérifiable. Wisal n'accorde pas de crédit |
| Fenêtre à l'arrivée, page floutée avant le choix des cookies | Gêne la lecture et pousse au consentement |
| Résultat bloqué contre des coordonnées | Le compte sert à enregistrer, pas à lire |
| Pourcentage global d'avancement, score de compatibilité | Précision trompeuse. « 2 étapes réglées sur 8 » suffit |
| Clé en main, séquestre des travaux | Autre métier : Wisal met en relation |
| Témoignages, logos de partenaires | Seulement avec des avis réels et autorisés |
| Agenda, dossier patient, facturation | Futur Wisal Practice, hors périmètre |
