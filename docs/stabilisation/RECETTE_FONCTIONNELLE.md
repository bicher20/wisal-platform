# Recette fonctionnelle

27/12/2026. Pile locale séparée, images et Compose de production, comptes fictifs. La base venait de la version précédente, déjà remplie, puis mise à jour.

| N° | Parcours demandé | Résultat | Preuve |
|---|---|---|---|
| 1 | Visiteur qui découvre Wisal | OK | Accueil, puis assistant public |
| 2 | Visiteur qui cherche un local | OK | Accueil, page et liste réelle donnent le même nombre |
| 3 | Visiteur qui consulte un équipement | OK | Ni fausse photo, ni badge |
| 4 | Professionnel qui crée un compte | OK | Parcours Chrome 1 |
| 5 | Utilisateur déjà connecté | OK | Vers l'espace ; adresse extérieure ignorée |
| 6 | Créer un projet | OK | Parcours Chrome 13, sur téléphone |
| 7, 8 | Reprendre un brouillon, changer de type | OK | « Continuer » ou « Recommencer » ; l'autre type part vide |
| 9, 10, 11 | Étape en cours, bloquée, terminée | OK | L'aide au déblocage devient la prochaine étape |
| 12, 13 | Ajouter puis retrouver une demande | OK | Dans « Mes demandes » et dans le projet |
| 14, 15 | Financement avec et sans simulation | OK | Montant repris et annoncé, ou champ vide |
| 16 | Crédits | OK | Dix offerts, packs lus dans les réglages |
| 17, 18, 19 | Équipe : ouvrir, affecter, rappel | OK | Même étape côté client et côté équipe |
| 20, 21 | Document : équipe oui, autre compte non | OK | 200, 403 et 401 ; le lien seul ne suffit pas |
| 22 | Annonce fictive | OK | Aucune preuve de confiance |
| 23 | Annonce réelle | OK | Parcours Chrome 3 : publiée avec une photo, relue, en ligne |
| 24 | Page inexistante | OK | Code 404, texte neutre |
| 25 | Menus sur téléphone | OK | Défilement interne, Échap |

**Parcours Chrome du dépôt** : tous verts avec les trois nouvelles versions réunies ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52106232435)). Deux scénarios décrivaient les anciens écrans et ont été mis à jour ; le parcours du projet vérifie en plus une étape bloquée puis reprise.

**Aucun envoi réel** : e-mails gardés dans la boîte locale, carte coupée.
