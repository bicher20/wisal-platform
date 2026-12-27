# Recette visuelle

Captures brutes dans [`ux/captures`](ux/captures/README.md), nommées `avant` ou `apres`, page, format. « Avant » : version de `main`. « Après » : branche `stabilisation/ux`.

Formats : 360 × 800, 390 × 844, 768 × 889, 1280 × 800, 1440 × 900. Aucun débordement, aucune erreur de page.

| Mesure | Avant | Après |
|---|---|---|
| Badges « vérifié » sur `/immo`, exemples seulement | 13 | 0 |
| Mentions « N photos » sur des dessins, `/immo` à 1280 | 15 | 0 |
| Immobilier : accueil et page | 18 et 15 | 18 et 18 |
| Cession : accueil et page | 15 et 14 | 15 et 15 |
| Emploi : accueil et page | 19 et 18 | 19 et 19 |
| Textes sous 14 px à 390, Emploi | 131 | 0 |
| Textes sous 14 px à 390, Cession | 158 | 0 |
| Hauteur de `/career` à 390 | 8 189 px | 6 757 px |
| Hauteur de `/transfer` à 390 | 5 565 px | 6 909 px |
| Commandes recouvertes par le bouton WhatsApp | Oui (audit) | 0 sur 192 positions |

**Limite** : la page Cession est plus longue sur téléphone, car les textes ont grandi.

**Vitesse**, réseau mobile lent et processeur ralenti, médiane de trois passages :

| Page | Affichage principal, avant | Après | Poids, avant | Après |
|---|---|---|---|---|
| Accueil | 1,85 s | 1,87 s | 741 Ko | 738 Ko |
| Immobilier | 2,26 s | 2,24 s | 816 Ko | 743 Ko |
| Équipement | 1,73 s | 1,89 s | 722 Ko | 710 Ko |
| Emploi | 2,21 s | 2,24 s | 681 Ko | 684 Ko |

Pas de gain ni de perte nette. Sans vraies photos, ces poids ne disent rien du futur catalogue.

**Vidéo** : aucune. À tourner quand les écrans auront été validés en recette.
