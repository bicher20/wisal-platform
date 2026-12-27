# Décisions de la stabilisation UX

27/12/2026. Le détail daté est dans `wisal-backend/docs/00-decisions.md`, qui fait foi.

| Sujet | Décision | Pourquoi |
|---|---|---|
| Projet de cabinet | Étendre le moteur existant : deux marques de plus (`in_progress`, `blocked`), une étape `formalities` | L'audit n'avait vu que la création ; le moteur calculait déjà l'essentiel |
| Marque ou demande réelle | Le plus récent l'emporte. Une réponse reçue passe devant une vieille marque | Une réponse ne doit jamais être cachée |
| Raison d'un blocage | Lue par l'équipe seulement si une demande est liée au projet ; jamais par la structure | La personne le lit avant de l'écrire |
| Budget | Quatre natures : déclaré, estimation, devis, confirmé. Jamais additionnées | Un total mélangé serait faux |
| Dernière visite | Écrite par un envoi dédié, jamais par une lecture | Une lecture ne modifie rien |
| Images | Colonne `origine` sur les tables de photos | Pas de nouveau service ni de coût |
| Exemples | Une règle unique dans l'API (`modules/confiance`) | Un masquage à l'écran aurait laissé l'API mentir |
| Comptage | La condition de la liste sert aussi à l'accueil | Une seule vérité |
| Suivi des demandes | Une suite calculée depuis les évènements enregistrés (`leads.parcours.ts`) | Client et équipe voient la même chose |
| Délai de rappel | Réglage `leads.responseHours`, cité par les textes avec `{rappel}` | Changer le réglage change tous les textes |
| Tarifs | `GET /api/site/pricing`, lu dans les réglages | Aucun montant écrit dans le site |
| Navigation | Un menu dans le CMS ; les menus personnalisés sont respectés | L'équipe garde la main |

## Migrations

| N° | Contenu | Retour arrière |
|---|---|---|
| 0067 | États, motifs, montants prévus, étape des démarches, visites | Oui, avec perte de ces données |
| 0068 | Origine des images ; dessins des exemples reclassés | Oui |
| 0069 | Délai de rappel dans l'accueil et le financement | Oui |
| 0070 | Boutons d'en-tête, promesse de gratuité, page « Qui sommes-nous » | Oui |

L'ordre de 0069 puis 0070 compte : elles changent la même phrase de l'accueil.

## Mise en ligne
API et site **ensemble**. L'ancien site ne connaît pas l'étape des démarches : la page d'un projet y serait en erreur. Avant de revenir à l'ancienne API, lancer le retour arrière de 0069, sinon `{rappel}` s'affiche tel quel.

Aucune bibliothèque ajoutée.
