# Registre open source V5 : retenus, écartés, à tester (livrable H)

## Comment lire ce registre

- La colonne « Licence GitHub » reprend **exactement** l'identifiant SPDX renvoyé par l'API GitHub le 22/12/2026. Elle est vérifiée par `outils-v5/verifier-registre-v5.mjs`.
- `NOASSERTION` signifie que la licence est mixte. Le fichier LICENSE a été lu, et la colonne « Détail » le résume.
- Les entrées déjà validées sont dans `wisal-backend/docs/OPEN_SOURCE_REGISTER.md` et ne sont pas répétées ici : Gatus, YARL, Playwright, axe-core, etc.

## Registre

| Outil | Dépôt | Version | Licence GitHub | Détail | Statut | Usage et raison |
|---|---|---|---|---|---|---|
| HyperFrames | heygen-com/hyperframes | 0.10.61 | Apache-2.0 | — | retenu | Vidéos de marque en HTML/GSAP, rendu déterministe. Démonstration rendue et contrôlée. Télémétrie coupée. Vit dans `video/` du dépôt central, jamais dans le site. Maintenance : équipe Wisal (tech). |
| FFmpeg | — (ffmpeg.org, build gyan.dev) | 9.1 | — | LGPL/GPL selon le build ; utilisé comme exécutable, sans lien statique | retenu | Encodage web, affiches, `ffprobe`. Déjà utilisé par la médiathèque. |
| Sharp | lovell/sharp | 0.35.6 | Apache-2.0 | — | retenu | Déjà dans le backend. Étendre aux variantes 480/960/1600, AVIF + WebP (lot L-IMG-VARIANTES). |
| ComfyUI | Comfy-Org/ComfyUI | v0.49.0 | GPL-3.0 | Appelé par HTTP comme service séparé, sans modification ni embarquement | à tester | Seulement avec un GPU NVIDIA. Licence de chaque modèle à vérifier une par une. Bloqué sur ce poste (GPU Intel, sans CUDA). |
| Motion Canvas | motion-canvas/motion-canvas | 3.17.2 | MIT | Dernière version publiée en 12/2024 | à tester | Schémas pédagogiques en TypeScript, seulement si HyperFrames ne convient pas. |
| Remotion | remotion-dev/remotion | 4.0.551 | NOASSERTION | « Remotion License » : gratuite jusqu'à 3 salariés, licence d'entreprise au-delà | écarté | Coût de licence probable pour ALL MEDICAL ; HyperFrames couvre le besoin. |
| img-comparison-slider | sneas/img-comparison-slider | 8.x | MIT | — | à tester | Avant/après **authentiques** des portfolios d'aménagement (lot L-AVANT-APRES). |
| background-removal-js | imgly/background-removal-js | — | AGPL-3.0 | Copyleft réseau | écarté | Détourage côté navigateur : l'AGPL imposerait de publier le code du site qui l'intègre. Sans besoin avéré. |
| Umami | umami-software/umami | v3.5.1 | MIT | — | retenu | Déjà intégré dans `integration-2026-12-21` (sans cookie, événements, écran admin). À fusionner (lot L-INTEG) ; ne rien reconstruire. |
| PostHog | PostHog/posthog | — | NOASSERTION | MIT hors du dossier `ee/` (licence d'entreprise) | écarté | Référence fonctionnelle seulement. Umami couvre les événements et les entonnoirs, et un second outil doublerait la collecte. |
| OpenReplay | openreplay/openreplay | v2.0.0 | NOASSERTION | AGPL-3.0 par défaut, `ee/` sous licence propre, quelques dossiers MIT | écarté | La relecture de sessions n'est pas justifiée aujourd'hui (loi 09-08 : proportionnalité) ; jamais sur les espaces authentifiés. |
| Formbricks | formbricks/formbricks | 6.3.1 | NOASSERTION | AGPL-3.0 hors de `packages/js` et `surveys` (MIT) et de `modules/ee` (licence propre) | à tester | Questionnaire Wisal Practice. **D'abord** le formulaire de leads existant ; Formbricks seulement si les questionnaires se multiplient. |
| GrowthBook | growthbook/growthbook | v5.2.2 | NOASSERTION | MIT hors des dossiers `enterprise` | à tester | Expérimentation, à un stade ultérieur (phase 4), quand le trafic le permettra. |
| Meilisearch | meilisearch/meilisearch | — | NOASSERTION | MIT + OpenLDAP, édition Entreprise sous BUSL-1.1 | écarté | Pas de second moteur sans un banc d'essai qui montre un gain sur PostgreSQL pg_trgm + tsvector (lot L8). |
| GlitchTip | gitlab.com/glitchtip | — | — | Projet hébergé sur GitLab ; le miroir GitHub est abandonné (2022) | à tester | Remontée d'erreurs auto-hébergée. Licence à relire sur GitLab avant toute adoption. |
| playwright-core | microsoft/playwright | 1.66.1 | Apache-2.0 | — | retenu | Outil de capture et d'audit (`outils-v5/capturer.mjs`). Utilise le Chrome du poste ; aucun navigateur téléchargé. |
| stable-diffusion.cpp | leejet/stable-diffusion.cpp | master-96eeca1 | MIT | Binaire Windows Vulkan publié par le projet, empreinte SHA-256 vérifiée ; utilisé comme exécutable ou serveur HTTP séparé | retenu | Génération d'images **locale**, sans clé ni GPU NVIDIA : il tourne sur la puce graphique Intel (Vulkan). Fournisseur `sdcpp` du module visuels, et serveur `sd-server` sur une machine dédiée. |
| FLUX.1-schnell (GGUF Q4_0) | hf.co/city96/FLUX.1-schnell-gguf | Q4_0 | — | Apache-2.0 (fiche Hugging Face), dépôt sans restriction d'accès ; décodeur `ae.safetensors` pris dans hf.co/lodestones/Chroma (Apache-2.0, sans restriction) | retenu | Modèle d'image à 4 étapes, usage commercial permis. Images de démonstration générées sur ce poste (environ 13 min par image 1024×576 sous charge). |
| Kokoro-82M | hf.co/hexgrad/Kokoro-82M | v1.0 | — | Apache-2.0 (fiche Hugging Face) ; voix française `ff_siwis` | retenu | Voix off locale, appelée par `hyperframes tts`. Aucune donnée envoyée à un service externe. |
| kokoro-onnx | thewh1teagle/kokoro-onnx | 0.6.1 | MIT | Dépend d'espeak-ng (GPL-3.0) pour la phonétisation, utilisé comme outil local : le son produit n'est pas couvert par la GPL, et rien n'est redistribué | retenu | Moteur ONNX de Kokoro sur processeur, installé dans un environnement Python dédié (`%LOCALAPPDATA%\wisal-ia\tts`). |
| espeak-ng | espeak-ng/espeak-ng | 1.x (espeakng-loader 0.2.4) | GPL-3.0 | Outil local de production, jamais embarqué dans les applications Wisal | retenu | Phonétisation française pour Kokoro, nécessaire à la voix off locale ; outil de production seulement, rien n'est redistribué. |
| Parakeet TDT 0.6B v3 | hf.co/nvidia/parakeet-tdt-0.6b-v3 | v3 | — | CC-BY-4.0 (fiche Hugging Face) ; usage interne de contrôle | retenu | Transcription locale (`hyperframes transcribe`), qui vérifie que la voix générée est intelligible (36 mots sur 37 au premier essai ; « Wisal » corrigé en écriture phonétique). |
| sherpa-onnx | k2-fsa/sherpa-onnx | — | Apache-2.0 | — | retenu | Moteur d'exécution de Parakeet, installé par HyperFrames. |
| Musique « Corporate company introduction video » | freesound.org/s/524308 (Bertsz) | — | — | CC0 1.0 (domaine public), trouvée via l'API Openverse | retenu | Fond musical de la vidéo de démonstration. Aucune attribution requise ; la source est tout de même citée. |
| MusicGen | facebookresearch/audiocraft | — | MIT | Code sous MIT, mais **poids CC-BY-NC-4.0** (usage non commercial) | écarté | Musique générée localement : les poids interdisent un usage commercial. |

## Coûts

Aucun outil **retenu** n'ajoute de coût récurrent : tout est auto-hébergé ou local. Le seul coût variable envisagé est celui de
l'API d'images OpenAI. Il est conditionné à une clé fournie par Wisal et plafonné : voir ARCHITECTURE_MEDIA.md, § 6 et 7.
