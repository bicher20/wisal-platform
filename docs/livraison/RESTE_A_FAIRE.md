# Ce qui reste à faire

Mis à jour le 27/12/2026. Criticité : **P0** bloque la mise en production, **P1** à faire avant ou juste après la recette, **P2** amélioration, **P3** plus tard.

## 1. Décisions du responsable

| Sujet | Criticité | Pourquoi | Recommandation | Clos quand |
|---|---|---|---|---|
| **CVthèque** | P1 | Un candidat « visible » ouvre nom, téléphone et CV à tout recruteur payant, sans accord pour lui, et sans retour en arrière. C'est la décision du 23/12, mais elle contredit la règle « un accord par partenaire » | Le recruteur envoie une demande nommée ; le candidat accepte ou refuse ; le retrait referme l'accès | Une réponse écrite, puis environ un lot API et site |
| Images d'ambiance | P1 | Créées par IA, étiquetées « Illustration ». Une validation humaine est obligatoire | Les regarder dans la PR du site ; remplacer par de vraies photos dès que possible | Accord dans la PR |
| Lieu et durée de la mesure d'audience | P1 | Page légale : serveur dans l'Union européenne, 25 mois. Un ancien document disait autre chose | Faire valider par ALL MEDICAL avec la déclaration CNDP | Validation écrite |
| Réponse « sous 2 h ouvrées » | P2 | Promesse affichée, désormais mesurée par le CRM | La retirer si le délai réel ne la tient pas en recette | Un mois de mesures |

## 2. Bloqué par un élément extérieur

| Sujet | Criticité | Il manque | Responsable | Clos quand |
|---|---|---|---|---|
| **Paiement par carte (CMI)** | P0 pour la carte seulement | Documentation officielle et mode test. L'API ne peut pas encore prouver qu'un rappel vient de la banque. Sans cela : signature, origine, vérification de serveur à serveur, montant, devise, annulation et remboursement restent à confirmer | Responsable, puis technique | Essais du CMI réussis, puis `CMI_ENABLED=true`. D'ici là, le paiement est **coupé** ; le paiement à la livraison fonctionne |
| **Serveur** | P0 | Un serveur dédié et son adresse | Responsable | `wisal-doctor` affiche WISAL PRÊT |
| **E-mails réels** | P0 | Compte Resend et sa clé, saisie par le responsable | Responsable | E-mail d'essai reçu en recette |
| Sauvegarde externe | P0 | Espace de stockage hors du serveur | Responsable | Restauration réussie depuis cette copie |
| Relecture juridique | P0 | Avis d'un avocat, ICE, IF, récépissés CNDP | ALL MEDICAL | Textes validés et publiés |
| Photos réelles | P1 | Annonces, produits, réalisations, équipe | Annonceurs, équipe | Données d'exemple supprimées |

## 3. À faire après la fusion des PR

| Sujet | Criticité | Détail |
|---|---|---|
| Parcours Chrome obligatoires | P1, **avant le 04/01/2027** | Dans `wisal-backend/e2e/parcours/accords.mjs`, passer `projets`, `choix` et `choixEquipe` à `exige: true`. Après cette date, la CI de l'API échoue si ce n'est pas fait |
| Versions de recette | P1 | `versions.sh proposer --recette`, puis `publier --recette` |
| Références de `wisal-platform` | P1 | Pointeurs vers les commits de `main` |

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
