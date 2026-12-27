# Design system de Wisal

Référence unique du site et de l'admin. Les valeurs font foi dans le code : `wisal-front/src/app/globals.css` pour le site, `wisal-admin/src/components/providers.tsx` pour l'admin. Un document qui dit autre chose est périmé.

**Caractère.** Clair, posé, humain. Fond blanc, marine pour les titres, sarcelle pour agir. L'air et la hiérarchie portent la qualité, pas les effets. Interdits : dégradés, halos, texte coloré en dégradé, cartes dans des cartes, emojis, animations rebondissantes.

## 1. Identité
- Logo officiel Wisal.ma. Marine `#02315F` et sarcelle `#06A8A2` en viennent.
- **Polices : Lexend pour les titres, Inter pour le texte.** Hébergées par Wisal, aucun appel extérieur. Figtree et Bricolage Grotesque, citées dans d'anciens documents, ne sont plus utilisées. Textes légaux en arabe : IBM Plex Sans Arabic.
- Icônes : Phosphor, une seule famille. Pas de mode sombre.

## 2. Couleurs
Contraste calculé depuis les valeurs du CSS (27/12/2026). Seuil : 4,5 pour un texte.

| Rôle | Variable | Valeur | Contraste |
|---|---|---|---|
| Texte courant | `--foreground` | `#1F2A37` | 14,5 sur blanc |
| Texte secondaire | `--muted` | `#4B5563` | 7,6 sur blanc |
| Texte discret, aide | `--muted-2` | `#5B6472` | 6,0 sur blanc, 5,6 sur gris |
| Titres | `--brand-ink` | `#02315F` | 13,1 sur blanc |
| Boutons, liens, succès | `--accent` | `#067C77` | 5,1 sur blanc, 4,75 sur gris, 4,5 sur sarcelle clair |
| Survol du bouton | `--accent-hover` | `#05635F` | |
| Décor seulement, jamais du texte | `--teal` | `#06A8A2` | 2,95 sur blanc |
| Erreur, action définitive | `--danger` | `#B42318` | 6,6 sur blanc |
| Avertissement | `--warning` | `#9A5B00` | 4,9 sur son fond |
| Fond de page | `--background` | `#FFFFFF` | |
| Section alternée, encart | `--surface-alt` (`bg-page`) | `#F6F8FB` | |
| Champ | `--field-background` | `#F5F7FA`, bordure `#E3E8EF` | |

**Rubriques.** Un ton doux par rubrique (`--tone-<rubrique>` et `-soft`), réservé à l'icône et à l'étiquette. Six tons pour douze rubriques, de 4,5 à 7,9 sur leur fond. Une couleur n'est jamais la seule information : toujours une icône ou un mot avec elle.

## 3. Typographie

| Usage | Taille (téléphone → ordinateur) | Style |
|---|---|---|
| Titre du bandeau d'accueil | 2,75 → 4 rem | Lexend 700 |
| Titre d'une fiche | 2 → 2,5 rem | Lexend 700 |
| Titre d'une page de l'espace | 1,75 → 2,125 rem | Lexend 700 |
| Titre de section | 1,25 → 1,5 rem | Lexend 700, marine |
| Texte d'introduction | 1,0625 rem | Inter, interligne large, 68 caractères au plus |
| Texte courant | 0,9375 à 1 rem | Inter |
| Prix et chiffres importants | 1,25 à 1,875 rem | Lexend 700 |
| Libellé de champ | 0,9375 rem | Inter 600, marine |
| Aide, mention | 0,8125 à 0,875 rem | Inter, `--muted-2` |
| Erreur | 0,875 rem | `--danger`, phrase complète sous le champ |

Montants : `1 200 000 MAD`, espace insécable. Donnée absente : la ligne disparaît, ou « Non précisé » dans un tableau de comparaison.

## 4. Formes
- Cartes 24 px (`rounded-[var(--radius)]`), champs 16 px, boutons et étiquettes en pilule.
- Ombres douces teintées marine : `shadow-card` au repos, `shadow-raised` au survol, `shadow-float` pour ce qui flotte, `shadow-cta` sous le bouton principal.
- Espacements : multiples de 4 px. 16 à 20 px dans une carte sur téléphone, 24 à 32 px sur ordinateur. 40 px entre deux sections d'une fiche.
- Largeur : 1 200 px pour les fiches, 1 280 px pour l'espace, 1 440 px pour l'en-tête. Marges de 16, 24 puis 32 px.

## 5. Composants

| Besoin | Composant | Règle |
|---|---|---|
| Bouton | `Button` (HeroUI), lien en pilule | **Un seul bouton plein par écran.** Les autres : contour ou texte. 44 px au moins, 48 à 52 px pour l'action principale |
| Champ, liste, case | HeroUI restylé dans `globals.css`, `Label` de `ui/field-label` | Pas d'astérisque : les facultatifs disent « (facultatif) ». 48 px de haut |
| Formulaire | `forms/form.tsx` | Garde la saisie après une erreur, mène au premier champ refusé, prévient avant de quitter |
| Formulaire long | `designbuild/project-form.tsx` (modèle) | Étapes si les questions changent de sujet : titre, raison, progression, récapitulatif |
| Icône de rubrique | `ui/rubric-icon` | Même icône et même ton partout |
| Statut de confiance | `ui/statut-confiance` | Dit ce qui a été contrôlé. Jamais « Vérifié » seul |
| Exemple | `ui/example-badge` | Obligatoire sur toute donnée de démonstration |
| État d'une étape | `cabinet/etat-etape` | Icône et mot. Ce qui est réglé est discret, ce qui attend la personne ressort |
| Prochaine action | `cabinet/prochaine-action` | Une seule, avec sa raison réelle |
| Vide | `EmptyState`, `empty-state` | Dit pourquoi c'est vide et propose une action |
| Panne | `Unavailable`, `StaleNotice`, `LoadFailure` | Dit ce qui se passe, garde les données déjà lues, propose de réessayer |
| Photo absente | `ui/sans-photo`, `ui/photo-absente` | Dessin de la rubrique, jamais une fausse photo |
| Image | `ui/variant-image`, `next/image` | Largeurs 480, 960, 1 600, AVIF et WebP, texte alternatif |
| Définitif | `ui/confirm-button` ou fenêtre | Dit la conséquence avant le geste |

Avant d'en créer un, chercher dans `src/components/ui`. Deux composants qui se ressemblent deviennent un seul.

**Admin.** Composants antd et ProComponents, mêmes couleurs et mêmes polices, densité plus forte. Même règle : une action principale par écran, le définitif se confirme, « En retard » se compte en tête de colonne au lieu de crier sur chaque carte.

## 6. Téléphone et accessibilité
- Conçu d'abord à 390 px. Aucun défilement horizontal de la page ; un tableau large devient une liste ou défile dans son cadre.
- Zone à toucher de 44 px. Le clavier atteint tout, le focus se voit (`outline` de 2 px).
- Mouvement réduit respecté partout. Aucun contenu ne dépend d'une animation pour apparaître.
- Vidéo : jamais de son automatique, affiche, bouton pause.

## 7. Images
- Annonce, produit, réalisation, partenaire : photo réelle de son auteur, ou dessin « sans photo ».
- Image créée par IA : décor éditorial seulement, enregistrée avec `origine = ia`, mention « Illustration » visible. Jamais de patient, de logo ni de visage reconnaissable. Validation humaine avant publication.
- Un bandeau de l'accueil ou d'une rubrique se change dans l'admin (champ « Image » du bloc).

## 8. Textes
Vouvoiement, phrases courtes, un verbe d'action sur chaque bouton. Pas de superlatif ni de promesse non mesurée. Tous les textes viennent du dictionnaire et se modifient dans l'admin.
