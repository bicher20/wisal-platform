# REVIEW : « Un projet, un seul endroit » (v2 avec voix et musique, 22/12/2026)

## Choix créatifs
- Explainer de 17,5 s sur une seule idée : un projet de cabinet, ce sont plusieurs demandes reliées, au même endroit.
- **Médium** : vraies captures du site Wisal (serveur local, données marquées « Exemple »). Aucune image générée, aucun chiffre ni témoignage inventé.
- **Voix** : Kokoro-82M en local (voix `ff_siwis`, Apache-2.0) ; texte dans `assets/voix/script.txt`. « Wisal » est écrit « Ouissal » pour la synthèse : il était épelé sinon.
- **Musique** : « Corporate company introduction video » de Bertsz (Freesound 524308), CC0 1.0. Volume 0,35, fondu d'entrée 0,6 s, fondu de sortie 1,8 s.
- **Plan 3** : chaque page apparaît quand la voix la nomme. Les horodatages viennent de la transcription de `v3.wav`.
- **Format 9:16** : sous-projet `9x16/` (une seule composition racine par dossier, exigence HyperFrames). Les assets y sont recopiés par `sync-9x16.ps1`. Mise en page calculée sur les zones sûres réelles de TikTok, Reels et Shorts (valeurs du code HyperFrames).

## Mesuré
- `hyperframes check` : `ok: true` dans les deux projets, **sans aucun avertissement** (hors conseils de structure).
- `outils-v5/verifier-video.mjs` → VIDEO_OK :
  - h264, 30 images/s, 17,50 s, 525 images ;
  - 16:9 en 1920×1080 (2,99 Mo), 9:16 en 1080×1920 ;
  - son AAC 48 kHz, loudness intégrée −16,4 LUFS ;
  - versions web à 0,50 et 0,43 Mo, avec affiches WebP.
- **Intelligibilité et synchronisation**, mesurées par transcription locale du MP4 final (Parakeet TDT 0.6B v3) :
  - 37 mots sur 37 reconnus par-dessus la musique, dont « WISAL » ;
  - les cartes apparaissent entre 0,04 et 0,12 s des mots qui les nomment (local 7,92 / 8,04 ; financement 8,80 / 8,84 ; aménagement 9,44 / 9,40 ; équipement 10,16 / 10,20 ; recrutement 11,04 / 11,08).

## Inspecté visuellement
Images décodées des MP4 (`renders/controle/`). **Corrigé** : en 9:16, au plan 3, chaque libellé tombait sous la carte voisine et se lisait comme sa légende (P0). Chaque libellé est maintenant posé sur sa propre carte.

## Non vérifié
- Écoute humaine : je mesure le son mais je ne l'entends pas. **Une personne de l'équipe doit écouter** la voix (naturel, accent) et le mixage voix/musique avant toute publication.
- Lecture sur de vrais téléphones et plateformes.
- Rendu reproductible `--docker` (pas de Docker sur ce poste).

## Plan le plus faible
Plan 3 en 16:9 : les pages sont petites, ce sont les libellés et la voix qui portent l'idée. Avec plus de temps, chaque page grandirait à son tour (« l'objet devient le monde »).
