# Registre open source

Vérifié le 27/12/2026 : versions lues dans les `package-lock.json` et les images de `wisal-Deploy`, licence et dernière activité lues sur l'API de GitHub. Études détaillées des candidats : `wisal-backend/docs/OPEN_SOURCE_REGISTER.md` et [`REGISTRE_OPEN_SOURCE_V5.md`](../produit/REGISTRE_OPEN_SOURCE_V5.md).

**Cette mission n'ajoute aucune dépendance aux applications.** Aucun outil retenu n'est payant.

## 1. Bibliothèques des applications

| Solution | Dépôt | Licence | Version | Activité | Utilité | Limite ou remplacement |
|---|---|---|---|---|---|---|
| Next.js | vercel/next.js | MIT | 16.5.3 | 26/12/2026 | Site et admin | Versions majeures à suivre |
| React | facebook/react | MIT | 19.3.1 | 25/12/2026 | Interfaces | — |
| HeroUI | heroui-inc/heroui | Apache-2.0 | 3.2.9 | 26/12/2026 | Champs, boutons, fenêtres accessibles du site | Restylé en un seul endroit ; base React Aria, remplaçable composant par composant |
| Tailwind CSS | tailwindlabs/tailwindcss | MIT | 4.3.3 | 09/12/2026 | Styles du site, par variables | — |
| Phosphor Icons | phosphor-icons/react | MIT | 2.1.10 | 06/01/2026 | Icônes | Peu de versions en 2026 ; fichiers SVG, sans risque |
| TanStack Query | TanStack/query | MIT | 5.108.7 | 26/12/2026 | Lecture et cache des données | — |
| nuqs | 47ng/nuqs | MIT | 2.10.3 | 23/12/2026 | Filtres dans l'adresse | — |
| MapLibre GL, PMTiles | maplibre/maplibre-gl-js, protomaps/PMTiles | BSD-3-Clause | 5.24.2, 4.5.0 | 26 et 21/12/2026 | Carte hébergée par Wisal | Repli de Google Maps |
| Lightbox | igordanchenko/yet-another-react-lightbox | MIT | 3.33.2 | 26/12/2026 | Photos en plein écran | Un seul mainteneur |
| Ant Design, ProComponents | ant-design/ant-design, ant-design/pro-components | MIT | 6.7.4, 3.0.0 | 26/12/2026 | Admin | — |
| Tiptap | ueberdosis/tiptap | MIT | 3.35.2 | 25/12/2026 | Éditeur de texte du CMS | Extensions payantes non utilisées |
| dnd kit | clauderic/dnd-kit | MIT | 6.3.1 | 21/12/2026 | Glisser des cartes du CRM | Version suivante en préparation |
| Express | expressjs/express | MIT | 5.3.0 | 01/12/2026 | API | — |
| Zod | colinhacks/zod | MIT | 4.6.7 | 23/12/2026 | Validation, contrat d'API | — |
| Drizzle ORM | drizzle-team/drizzle-orm | Apache-2.0 | 0.45.4 | 25/12/2026 | Base de données, migrations | Avant la 1.0 : lire les notes à chaque montée |
| BullMQ | taskforcesh/bullmq | MIT | 6.7.15 | 26/12/2026 | Tâches de fond | Version Pro payante non utilisée |
| sharp | lovell/sharp | Apache-2.0 | 0.35.6 | 22/12/2026 | Images AVIF et WebP | — |
| PDFKit, pdf-lib | foliojs/pdfkit, Hopding/pdf-lib | MIT | 0.17.2, 1.17.1 | 26/12/2026, **17/07/2024** | Création et lecture de PDF | **pdf-lib n'évolue plus** : à remplacer si une faille paraît. Lecture isolée et bornée en mémoire |
| OpenFGA (client) | openfga/js-sdk | Apache-2.0 | 0.9.8 | 25/12/2026 | Droits | — |
| Vitest | vitest-dev/vitest | MIT | 5.1.2 | 26/12/2026 | Essais | — |

## 2. Services du serveur

| Solution | Licence | Version | Utilité | Point d'attention |
|---|---|---|---|---|
| PostgreSQL, PostGIS | PostgreSQL, GPL-2.0 | 16, 3.5 | Données, géographie | Service séparé : la GPL ne touche pas le code de Wisal |
| Redis | RSALv2 ou SSPLv1 | 7.4 | Files, limites | Usage interne permis. Interdit de le revendre comme service géré. Remplaçant : Valkey (BSD) |
| OpenFGA | Apache-2.0 | 1.18.1 | Droits | — |
| Traefik, Dokploy | MIT, mixte | 3.6, selon l'installation | Entrée HTTPS, déploiement | Dokploy : cœur Apache-2.0, fonctions d'entreprise à part, non utilisées |
| Caddy | Apache-2.0 | 2.10 | Fichiers publics | — |
| ClamAV | GPL-2.0 | 1.4 | Antivirus | Service séparé |
| Gatus | Apache-2.0 | 5.38.0 | Supervision | — |
| Umami | MIT | 3.5.1 | Mesure sans cookie | — |
| restic | BSD-2-Clause | selon l'image | Sauvegardes chiffrées | — |
| Photon | Apache-2.0 | 1.3.0 | Recherche d'adresses | Données OpenStreetMap : attribution obligatoire |

Toutes les images extérieures du serveur sont fixées par empreinte.

## 3. Outils de production et de contrôle

| Solution | Licence | Utilité |
|---|---|---|
| stable-diffusion.cpp (`master-1307-0a45f1e`) | MIT | Images d'ambiance, sur le poste, sans coût ni envoi de données |
| FLUX.1-schnell Q4, T5, CLIP-L, décodeur | Apache-2.0 | Modèles d'images. Usage commercial permis. Empreintes vérifiées au téléchargement |
| HyperFrames, FFmpeg | Apache-2.0, LGPL ou GPL | Vidéos courtes. Jamais embarqués dans le site |
| Puppeteer, axe-core | Apache-2.0, MPL-2.0 | Parcours et accessibilité |
| gitleaks, osv-scanner, ShellCheck | MIT, Apache-2.0, GPL-3.0 | Secrets, failles, scripts |

## 4. Domaines étudiés pendant cette mission

| Domaine | Décision | Raison |
|---|---|---|
| Parcours guidés, formulaires dynamiques | Rien d'ajouté | Le composant de formulaire garde déjà la saisie et les erreurs. Une bibliothèque de formulaires doublerait HeroUI |
| Gestion de projet | Rien d'ajouté | Quatre petites tables de liens suffisent. Un outil de tâches aurait créé une seconde application |
| CRM, tableaux | Rien d'ajouté | ProComponents couvre listes, filtres et vues |
| Client d'API généré | Écarté pour l'instant | Le contrat OpenAPI est déjà comparé aux appels du site et de l'admin en CI. Un client généré toucherait des centaines d'appels pour le même contrôle |
| Mesure | Umami conservé | Les évènements manquants ont été ajoutés |
| Tests visuels | Rien d'ajouté | Captures avant et après par script. Une comparaison au pixel près casserait à chaque texte modifié dans l'admin |
| Recherche | PostgreSQL conservé | Pas de second moteur sans besoin mesuré |

## 5. Règle d'adoption
Licence lue dans le dépôt, activité récente, failles connues, poids, facilité de retrait, coût. Écartés d'office : AGPL dans le code livré au navigateur, licence non commerciale, service payant sans accord du responsable.
