# Livrables V5 : produit, UX, médias, vidéo (premier passage, 22/12/2026)

> **Suite du 27/12/2026 :** le projet de cabinet, la nouvelle navigation, le CRM et le dossier de livraison sont dans [`docs/livraison`](../livraison/RAPPORT_FINAL_PRODUIT.md). Ce dossier-ci garde l'historique du premier passage.

| Livrable | Document | Vérification |
|---|---|---|
| A. Diagnostic produit<br>B. Diagnostic technique<br>C. Diagnostic UX/UI | [DIAGNOSTIC.md](DIAGNOSTIC.md) | `node outils-v5/verifier-diagnostic.mjs` : les 12 rubriques, la divergence Git remesurée et les chemins cités existent |
| D. Plan de transformation | [PLAN_TRANSFORMATION.md](PLAN_TRANSFORMATION.md) | `verifier-plan.mjs` : priorités, dépendances, absence de cycle |
| E. Architecture média | [ARCHITECTURE_MEDIA.md](ARCHITECTURE_MEDIA.md) | `verifier-architectures.mjs` |
| F. Architecture vidéo | [ARCHITECTURE_VIDEO.md](ARCHITECTURE_VIDEO.md) | `verifier-architectures.mjs` |
| G. Démonstrations | voir ci-dessous | `verifier-video.mjs` et revue visuelle (`video/REVIEW.md`) |
| H. Registre open source | [REGISTRE_OPEN_SOURCE_V5.md](REGISTRE_OPEN_SOURCE_V5.md) | `verifier-registre-v5.mjs` : licences comparées à l'API GitHub |
| I. Plan de tests et tracking | [TRACKING_ET_TESTS.md](TRACKING_ET_TESTS.md) | `verifier-tracking-tests.mjs` |
| J. Documentation | ce dossier | Les décisions **validées** iront dans `docs/00-decisions.md` des dépôts applicatifs ; ici, ce sont des propositions |

## G. Démonstrations

### Vidéo : réalisée, rendue et contrôlée

Projet source : `video/` (HyperFrames 0.10.61).

| Format | Fichier | Dimensions | Taille |
|---|---|---|---|
| 16:9 | `video/renders/wisal-projet-16x9.mp4` | 1920×1080 | 2,53 Mo |
| 9:16 | `video/renders/wisal-projet-9x16.mp4` | 1080×1920 | 2,56 Mo |
| Web 16:9 | `video/renders/wisal-projet-16x9-web.mp4` | 720p | 0,27 Mo |
| Web 9:16 | `video/renders/wisal-projet-9x16-web.mp4` | 1280p | 0,25 Mo |

- Durée : 14,8 s, sans son.
- Les versions web sont accompagnées de leurs affiches WebP.
- Images de contrôle décodées depuis les MP4 : `video/renders/controle/`.

### Images : non générées, blocage documenté

Aucune clé d'API d'images n'est disponible, et le poste n'a pas de GPU NVIDIA.
Le détail et les moyens de débloquer sont dans [ARCHITECTURE_MEDIA.md § 6](ARCHITECTURE_MEDIA.md).

### Captures réelles du site

28 captures : 13 pages en desktop et en mobile émulé, plus la fiche d'une annonce.
Fichiers : `video/assets/ecrans/`. Mesures : `mesures.json`.
