# Contre-recette et corrections, 27 au 30/12/2026

Quatre vérificateurs automatiques neufs ont rejoué l'application locale dans Chrome. L'auteur du développement a contrôlé leurs constats : ce n'est donc pas un audit indépendant.

## Résultat
16 problèmes UX sur 31 validés, 15 partiellement, aucun resté tel quel. Des 26 annoncés « Corrigé » dans le [registre](REGISTRE_UX_31_PROBLEMES.md), 16 sont confirmés. Restent partiels : 005, 006, 007, 008, 011, 018, 019, 021, 024, 026, en plus de 002, 004, 009, 010, 022.

## Défauts graves, corrigés

| Défaut | Cause | Preuve |
|---|---|---|
| Le site s'arrêtait faute de mémoire | Une minuterie de 30 minutes par visite retenait toute la requête | Cinq mille ouvertures sous 768 Mo, 0 échec |
| Réponse annoncée mais absente, accord et démarches mal décrits | Textes | `tests/contre-recette.test.ts` |
| Profils d'exemple vendus 1 crédit | Non signalés par l'API | Déblocage refusé sans débit |
| Rappel : heure de l'équipe après celle du client | Deux réglages séparés | La plus proche l'emporte |
| Tableau de bord bloqué pour un rôle limité | Demande refusée relancée sans fin | 1 appel refusé au lieu de 319 |
| Titres absents à 1280 dans l'admin | Colonne sans largeur | 280 px |
| Réglage « double authentification obligatoire » ignoré par l'écran | L'admin ne le lisait pas | Essais API et admin |

## Référencement et articles
- 11 articles publiés par `node dist/scripts/seed-articles.js`, avec des photos de Wikimedia Commons créditées.
- Sujets choisis d'après les suggestions de Google au Maroc. **Aucun volume de recherche n'a été mesuré** : il faut un compte Google Ads ou Search Console.
- Toutes les adresses du plan du site contrôlées : titre, description, adresse canonique, image de partage, données structurées, 230 liens. Aucun défaut restant.

## Reste à faire
- Aide réelle quand une étape est bloquée ; budget et date sans effet sur le parcours.
- « Professionnels vérifiés » et « Chaque annonce est relue » : promesses à rendre vraies ou à retirer.
- Campus : 9 événements sur 15 introuvables. Cession : recherches comptées comme cabinets à céder.
- Mobile : listes longues, comparateur, « Se connecter » trop bas.
- Photos réelles des annonces, équipe, partenaires, démarches relues par un professionnel.
- Non essayés : Safari, Firefox, vrai téléphone, lecteur d'écran, vraie carte, vrais e-mails, vrai serveur.
