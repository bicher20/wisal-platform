# REVIEW — « Un projet, un seul endroit » (22/12/2026)

## Choix créatifs
- Explainer de 14,8 s sur une seule idée : un projet de cabinet = plusieurs demandes reliées, au même endroit.
- Médium : **vraies captures** du site Wisal (serveur local, données marquées « Exemple »). Aucune image générée,
  aucun chiffre, aucun témoignage inventé.
- Storylines non construites :
  - un tutoriel « publier une annonce » : il faudrait un compte et des captures de l'espace personnel ;
  - un film « Cession confidentielle ».

## Mesuré
- **Contrôle HyperFrames** (`hyperframes check`) : `ok: true` pour index.html et vertical.html.
- **Contrôle des rendus** (`outils-v5/verifier-video.mjs`, verdict VIDEO_OK) :
  - h264, 30 images/s, 14,80 s, 444 images, dimensions identiques aux attributs de chaque composition ;
  - 16:9 en 1920×1080 (2,53 Mo), 9:16 en 1080×1920 (2,56 Mo) ;
  - déclinaisons web 720p et 1280p à CRF 28 avec faststart : 0,27 et 0,25 Mo, soit 10 à 11 % de l'original ;
  - affiche WebP produite.
- **Audio** : aucune piste, volontairement (voir plus bas). Il n'y a donc rien à mesurer.

## Inspecté visuellement
Images décodées depuis les MP4 aux instants 0,5 / 4,88 / 7,40 / 10,66 / 14,40 s : `renders/controle/planche-*.png`.
- Textes entiers et lisibles dans les deux formats ; un seul mot d'accent par plan ; aucune capture déformée.
- Corrigé avant le rendu :
  - le punch-in 16:9 coupait la barre de recherche : origine du zoom recalculée ;
  - l'indicateur du serveur de développement Next.js apparaissait dans les captures : il est masqué ;
  - la phrase finale tenait sur 3 lignes en 9:16 : elle est passée à 68 px ;
  - la tenue de la phrase finale était trop courte (2,0 s) : elle dure maintenant 2,3 s.

## Plan le plus faible
- **Plan 3 en 16:9.** Les cinq pages sont trop petites pour qu'on lise l'interface ; seuls les libellés portent l'idée.
  Avec plus de temps, chaque page serait agrandie tour à tour à son arrivée, sur le principe « l'objet devient le monde ».
- **P2, version 9:16 à environ 7,4 s.** Le zoom ×1,08 rogne le haut du logo dans le téléphone.

## Avertissements conservés
- `first_frame_empty` : **faux positif constaté**. La capture de l'image 0 montre « Ouvrir un cabinet, ».
- `nested_structure_needs_subcomposition` et `timeline_track_too_dense` : quatre plans dans un seul fichier, qui partagent
  `assets/film.js`. Le découpage en sous-compositions est prévu pour le modèle réutilisable (voir l'architecture vidéo).
- `audio_none` : aucune musique sous licence vérifiée n'est disponible sur ce poste. On n'ajoute pas de son à la légère :
  il faut d'abord valider une source de musique (droits) et une voix off, de préférence avec la voix d'une personne de l'équipe.

## Non vérifié
- Lecture sur de vrais téléphones et réseaux sociaux.
- Rendu Docker reproductible (`render --docker`) : Docker n'est pas disponible sur ce poste.
