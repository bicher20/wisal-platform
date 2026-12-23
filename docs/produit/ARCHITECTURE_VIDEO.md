# Architecture vidéo : HyperFrames (livrable F)

## 1. Ce qui existe et que l'on réutilise

| Élément | Où | Rôle |
|---|---|---|
| Médiathèque vidéo | `wisal-backend/src/modules/mediatheque/video.ts` (ffmpeg : MP4 et affiche WebP), `wisal-backend/src/modules/mediatheque/mediatheque.service.ts` | Publication des MP4 produits : **pas de second stockage** |
| Façade YouTube / Vimeo | `wisal-front/src/components/content/video-facade.tsx` | Vidéos longues hébergées sur une plateforme ; chargement au clic, aucun lecteur tiers au premier affichage |
| Blocs CMS | CMS par blocs (`wisal-backend/src/modules/cms`) | Une vidéo de la médiathèque s'insère comme un média |

On n'ajoute **aucun lecteur**. Les courtes vidéos auto-hébergées utilisent un `<video>` natif :
- `preload="none"`, affiche WebP, `muted playsinline` ;
- pas de lecture automatique avec son ;
- avec `prefers-reduced-motion`, l'affiche reste fixe ;
- les vidéos longues passent par la façade existante.

## 2. Choix de l'outil

| Outil | Licence (vérifiée sur GitHub le 22/12) | Décision |
|---|---|---|
| HyperFrames 0.10.61 (`heygen-com/hyperframes`) | Apache-2.0 | **Retenu** : HTML, CSS et GSAP rendus image par image en MP4 déterministe, édités dans le code. Les deux formats de la démonstration sont rendus et contrôlés. |
| Motion Canvas 3.17.2 | MIT | À tester pour les schémas pédagogiques en TypeScript ; dernière version publiée en 12/2024 |
| Remotion 4.0.551 | Licence propre (« Remotion License ») : gratuite pour les particuliers et les entreprises d'au plus 3 salariés, licence d'entreprise payante au-delà | **Écarté** par défaut : la taille d'ALL MEDICAL est à confirmer, et HyperFrames couvre le besoin sans React |
| FFmpeg 9.1 (build gyan.dev, portable) | LGPL/GPL selon le build | Retenu pour l'encodage web, les affiches et le contrôle (`ffprobe`). Déjà utilisé par la médiathèque |

HyperFrames **compose et rend** ; il ne **génère pas** de séquences réalistes. Une séquence filmée générée par IA demanderait
un autre service ou un workflow ComfyUI vidéo sur GPU. Rien de tel n'est disponible aujourd'hui, et l'on n'en fabrique pas.

## 3. Espace de production

Le projet vidéo vit dans `video/` du dépôt central (public), **jamais dans le site**. Aucune dépendance vidéo n'entre dans wisal-front.

```
video/
  index.html          composition 16:9 (1920×1080, 30 i/s)
  9x16/index.html     même film en 9:16 (1080×1920), mêmes id ; assets recopiés par sync-9x16.ps1 (une racine par dossier)
  assets/film.js      chronologie GSAP commune (aucune horloge, aucun aléa, aucun appel réseau)
  assets/fonts/       Lexend et Inter, copiées depuis wisal-front/src/fonts
  assets/ecrans/      captures réelles (outils-v5/capturer.mjs)
  SPEC.md             brief chiffré : look, mouvement, plans, contrôle qualité
  REVIEW.md           revue et contrôle du dernier rendu
  renders/            MP4 de livraison, déclinaisons web et affiches
```

**Rendre la vidéo modifiable.**
- Les textes sont des variables (`data-composition-variables`), modifiables dans le Studio ou en ligne de commande :
  `npx hyperframes render --variables '{"l0":"Local"}'`.
- La même chronologie sert aux deux formats.
- Pour des séries (une vidéo par rubrique), utiliser `render --batch lignes.json` avec un fichier de valeurs par vidéo.

## 4. Pipeline (13 étapes)

| Étapes | Contenu |
|---|---|
| 1 à 3 | **Objectif, script et storyboard** dans `SPEC.md` : une idée, des plans chiffrés, une liste d'interdits. |
| 4 | **Visuels.** Captures réelles de l'interface, d'abord en local, puis en recette dès qu'elle existe. Les images générées passent par l'architecture média ; aucune image ne représente une annonce réelle. |
| 5 et 6 | **Scènes et animation** : `index.html` et `vertical.html`, avec la règle d'un mouvement principal par plan. |
| 7 et 8 | **Voix et musique.** Voix : `hyperframes tts --voice ff_siwis` (Kokoro-82M en local, Apache-2.0 ; environnement Python `%LOCALAPPDATA%\wisal-ia\tts`, variable `HYPERFRAMES_PYTHON`). Contrôle : `hyperframes transcribe` (Parakeet en local) compare le texte reconnu au script, et les horodatages mot à mot calent les animations. Écrire les noms propres phonétiquement si besoin (« Ouissal »). Musique : piste CC0 ou CC BY (API Openverse) ; MusicGen est écarté (poids non commerciaux). **Une écoute humaine reste obligatoire avant publication.** Sous-titres : à produire depuis la même transcription pour les vidéos plus longues ; ici, les textes à l'écran portent déjà le message. |
| 9 | **Prévisualisation** : `npx hyperframes preview --background`. |
| 10 | **Rendu** : `npx hyperframes render --quality delivery -o renders/x.mp4` et `-c vertical.html`. |
| 11 | **Contrôle qualité** : `node outils-v5/verifier-video.mjs` (dimensions, durée, codec, images extraites du début, du milieu et de la fin), puis inspection visuelle des planches. `REVIEW.md` est mis à jour. |
| 12 | **Optimisation.** FFmpeg H.264 en CRF 28, `+faststart`, 720p (ou 1280p en vertical). Mesuré : 0,27 Mo et 0,25 Mo, contre 2,5 Mo pour le master. |
| 13 | **Publication.** Envoi du MP4 web dans la médiathèque, qui produit sa propre affiche, puis insertion par bloc CMS. Les versions réseaux sociaux restent hors du site. |

## 5. Prérequis mesurés sur ce poste (sans droits administrateur)

- **Node.js** : version 26.15. Le minimum requis est 22.19.
- **FFmpeg** : 9.1, installé en portable dans `%LOCALAPPDATA%\Programs\ffmpeg` après vérification de l'empreinte SHA-256 publiée par gyan.dev.
- **Chrome** : chrome-headless-shell est téléchargé par HyperFrames.
- **Durées de rendu** : 55 s pour 14,8 s de vidéo en 16:9, et 47 s en 9:16.
- **Docker** est absent : le rendu reproductible `--docker` reste à faire sur une machine qui l'a.
- **Télémétrie** coupée par `HYPERFRAMES_NO_TELEMETRY=1`. Aucun compte HeyGen, aucun rendu dans le cloud.

## 6. Formats

| Format | Résolution | Usage |
|---|---|---|
| 16:9 | 1920×1080 | Présentations et tutoriels |
| 9:16 | 1080×1920 | Réseaux sociaux |
| 1:1 | 1080×1080 | Seulement pour un besoin marketing identifié, par une troisième composition qui réutilise `film.js` |
| Web | 720p ou 1280p, CRF 28, sans son si la vidéo est muette | Intégration au site |
