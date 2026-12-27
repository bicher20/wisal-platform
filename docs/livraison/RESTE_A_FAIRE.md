# Ce qui reste à faire

Mis à jour le 27/12/2026. Criticité : **P0** bloque la mise en production, **P1** à faire avant ou juste après la recette, **P2** amélioration, **P3** plus tard.

Suite du 27/12/2026 : l'audit UX, ses corrections et ses propres points ouverts sont dans [`docs/stabilisation`](../stabilisation/README.md).

## 1. Décisions du responsable

Prises par Marouane le 27/12/2026 :

| Sujet | Décision | État |
|---|---|---|
| CVthèque | **10 crédits offerts** à l'inscription, 1 crédit par CV. Au-delà : achat d'un pack, ou contact avec l'équipe. Pas d'accord candidat par candidat : le candidat choisit lui-même d'être visible, et voit qui l'a débloqué | Fait (API #91, site #52). Exception assumée à « un accord par partenaire » |
| Images d'ambiance | Les cinq images sont acceptées, avec l'étiquette « Illustration » | Clos. De vraies photos restent préférables |
| Juridique, dont la mesure d'audience | Validé, d'après le responsable. Aucun document n'a été versé au dépôt | Clos côté décision |

Encore ouverte :

| Sujet | Criticité | Pourquoi | Recommandation | Clos quand |
|---|---|---|---|---|
| Réponse « sous 2 h ouvrées » | P2 | Promesse affichée, désormais mesurée par le CRM | La retirer si le délai réel ne la tient pas en recette | Un mois de mesures |

## 2. Bloqué par un élément extérieur

| Sujet | Criticité | Il manque | Responsable | Clos quand |
|---|---|---|---|---|
| **Paiement par carte (CMI)** | P0 pour la carte seulement | Documentation officielle et mode test. L'API ne peut pas encore prouver qu'un rappel vient de la banque. Sans cela : signature, origine, vérification de serveur à serveur, montant, devise, annulation et remboursement restent à confirmer | Responsable, puis technique | Essais du CMI réussis, puis `CMI_ENABLED=true`. D'ici là, le paiement est **coupé** ; le paiement à la livraison fonctionne |
| **Serveur** | P0 | Un serveur dédié et son adresse | Responsable | `wisal-doctor` affiche WISAL PRÊT |
| **E-mails réels** | P0 | Compte Resend et sa clé, saisie par le responsable | Responsable | E-mail d'essai reçu en recette |
| Sauvegarde externe | P0 | Espace de stockage hors du serveur | Responsable | Restauration réussie depuis cette copie |
| Mentions légales à remplir | P0 | Textes validés d'après le responsable. Restent l'ICE, l'IF et les numéros de récépissé CNDP à saisir dans l'admin | ALL MEDICAL | Mentions complètes et publiées |
| Photos réelles | P1 | Annonces, produits, réalisations, équipe | Annonceurs, équipe | Données d'exemple supprimées |

## 3. Avant la mise en production

| Sujet | Criticité | Détail |
|---|---|---|
| Installer la recette | P0 | Dès qu'un serveur existe : procédure de `wisal-Deploy/docs/09-deploiement.md` |
| Choisir la version de production | P0 | `versions.sh proposer --depuis-recette`, une fois la recette validée. `versions.env` désigne encore une ancienne version |

## 4. Produit

| Sujet | Criticité | Impact | Dépend de |
|---|---|---|---|
| Essai par 5 à 8 praticiens et partenaires | P1 | Seul moyen de savoir si le parcours est vraiment simple | Recette en ligne |
| Démarches marocaines (autorisations, statut, CNSS) dans le projet | P1 | Une étape importante de l'installation n'est pas couverte | Contenu relu par un professionnel |
| Budget par poste et calendrier type | P2 | Répond à la première question d'un futur installé | Données marocaines validées |
| Demande de devis pour plusieurs produits de catégories différentes | P2 | Équiper un cabinet dépasse une catégorie | — |
| Réalisations décrites (ville, surface, année) | P2 | Mieux juger un professionnel | Données des professionnels |
| État de chaque pièce du dossier de financement | P2 | Moins de dossiers incomplets | — |
| Conseiller nommé sur le projet | P2 | Accompagnement plus humain | Accord de chaque conseiller |
| Vidéos d'explication | P2 | La seule vidéo existante montre les anciens écrans. À tourner une fois les écrans validés en recette : « Suivre son projet », « Demander un devis », « Céder en confidentialité » | Recette |
| Arabe | P3 | Seuls les textes légaux existent en arabe. Le site a été décidé en français le 17/12 | Décision |
| Espace de vente autonome pour les fournisseurs | P3 | Aujourd'hui, l'équipe saisit leurs produits | Décision commerciale |
| Wisal Practice | P3 | Hors périmètre | — |

## 5. Technique

| Sujet | Criticité | Détail |
|---|---|---|
| Recherche immobilière par texte à grand volume | P2 | Avec 50 000 annonces, elle dépasse son objectif de temps, avant comme après cette mission. À reprendre si le vrai volume s'en approche |
| Mesure de charge sur le vrai serveur | P1 | Les mesures faites viennent d'une machine GitHub. Workflow « Mesures », option `montee` |
| Safari et Firefox | P1 | Essais faits dans Chrome. À vérifier en recette : session ouverte sur le site et l'admin, vidéos, formulaires |
| Lecteur d'écran | P1 | Libellés et ordre relus dans le code, pas essayés avec VoiceOver ou NVDA |
| Limites de débit | P2 | 3 000 lectures et 600 écritures par quart d'heure : estimées, à ajuster avec les vrais chiffres |
| Demandes closes d'un seul côté avant cette version | P2 | Non corrigées automatiquement ; se règlent au prochain geste de l'équipe |
| Bouton « Retour » du navigateur | P2 | Ne prévient pas qu’un long formulaire sera perdu : Next.js ne le permet pas. Dans un formulaire en étapes, il ramène d’abord à l’étape précédente |
| `pdf-lib` | P2 | Plus de nouvelle version depuis juillet 2024. À remplacer si une faille paraît |
| Cycles d'imports | P3 | Un dans l'API (schéma de base), deux dans le site. Sans effet connu |
