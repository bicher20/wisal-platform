# Revue du lot d'images n° 1 (22/12/2026), statut : proposé, non publié

**Génération**
- Outil : stable-diffusion.cpp (master-96eeca1), backend Vulkan, sur la puce graphique Intel du poste, en mode `sd-cli` (le serveur résident saturait les 15,5 Go de mémoire).
- Modèle : FLUX.1-schnell en Q4_0, 4 étapes, CFG 1, échantillonneur euler. Graine fixée pour chaque image (reproductible).
- Script : `outils-v5/ia/generer-visuels.mjs`. Le guide de style est dans `wisal-platform/docs/produit/ARCHITECTURE_MEDIA.md`, § 4.
- Durée : 683 à 905 s par image. Le poste était chargé par 7 agents et des compilations : sur un poste libre, on peut attendre environ 5 min.
- Vérification automatique : `node outils-v5/verifier-visuels.mjs` → VISUELS_OK (dimensions, image non vide, métadonnées, statut).

| Image | Usage prévu | Constat | Décision proposée |
|---|---|---|---|
| `accueil-16x9.png` (1024×576) | Image éditoriale de l'accueil | Salle d'attente crédible : fenêtres, comptoir en chêne, fauteuils navy, mur en zellige blanc, olivier. Lumière naturelle, aucune personne | Bonne pour l'accueil, à légender « Illustration » |
| `rubrique-laboratoires-4x3.png` (960×720) | Bandeau de la rubrique Laboratoires | Établi plausible : arcades en plâtre, couronnes, instruments. **Un technicien flou est apparu** malgré la consigne « hors champ » (masque, flou, aucun patient). La lampe ressemble un peu à une caméra | Acceptable en bandeau ; à régénérer si l'on veut un établi sans personne |
| `concept-cabinet-4x3.png` (960×720) | Concept d'aménagement | Palette respectée (mur navy, chêne, blanc), scialytique et unit crédibles ; **géométrie du fauteuil approximative** | Seulement comme « illustration de concept », jamais pour présenter un équipement |
| `espace-formation-16x9.png` (1024×576) | Salle de formation Academy | Conforme : tables, verres d'eau, carnets, écran vierge, chaises navy, lumière du jour | Bonne |
| `accueil-mobile-9x16.png` (576×1024) | Déclinaison mobile de l'accueil | Belle composition verticale (fauteuil navy, olivier, zellige) ; **un fragment de tête est coupé au bord gauche** | P2 : recadrer à droite ou régénérer avec une autre graine |

**Règles de fiabilité respectées**
- Aucun patient, aucune donnée de santé, aucun logo, aucun texte lisible inventé.
- Aucune image ne représente une annonce, un produit ou une réalisation réels.

**Avant toute publication**
- Validation humaine par l'équipe Wisal.
- Texte alternatif saisi.
- Passage dans la médiathèque (WebP et variantes), avec `origine = ia`.
