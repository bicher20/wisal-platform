# Architecture média : génération et gestion des images (livrable E)

## 1. Ce qui existe et que l'on réutilise

| Élément | Où | Rôle dans la génération |
|---|---|---|
| Médiathèque | `wisal-backend/src/modules/mediatheque/mediatheque.service.ts`, table `media_assets` (`wisal-backend/src/db/schema/contenu.ts`) avec `alt`, point focal, `version`, dimensions | **Destination unique** des images validées. Pas de second système de médias |
| Encodage | `wisal-backend/src/modules/uploads/images.ts` (sharp : grande variante WebP `maxPx` et vignette 480×360, sans métadonnées) | Toute image générée repasse par `processImage` : même format, même nettoyage EXIF |
| Écrans admin | `wisal-admin/src/app/(admin)/media`, `wisal-admin/src/app/(admin)/cms/medias` | Le « studio visuel » est un onglet de la médiathèque, pas une application à part |
| Droits | `requireRelation('can_edit_content')` sur `/api/admin/mediatheque` (`wisal-backend/src/modules/mediatheque/mediatheque.routes.ts`) | Même permission pour lancer une génération et pour valider |
| Files de tâches | BullMQ (`wisal-backend/src/shared/jobs/queues.ts`, `wisal-backend/src/modules/leads/leads.jobs.ts`) | Une file `visuels` de plus, sur le même modèle (essais, backoff, rétention) |
| Journal | `audit()` (`wisal-backend/src/modules/audit`) | Chaque génération, validation ou publication est tracée |

## 2. Abstraction `ImageGenerationProvider`

```ts
// wisal-backend/src/modules/visuels/provider.ts (proposé)
export interface ImageGenerationProvider {
  readonly id: 'openai' | 'comfyui' | 'factice';
  generer(demande: {
    prompt: string;              // construit à partir d'un modèle de prompt versionné, jamais saisi librement côté site public
    format: '16:9' | '4:3' | '1:1' | '9:16';
    variantes: 1 | 2 | 3 | 4;
    graine?: number;             // reproductibilité quand le fournisseur la permet
    signal: AbortSignal;         // délai maximal
  }): Promise<{ fichiers: Buffer[]; modele: string; parametres: Record<string, unknown>; coutEstime?: number }>;
}
```

| Fournisseur | Usage | Conditions |
|---|---|---|
| `factice` | CI et tests | Image déterministe générée par sharp (aplat + texte du format). **Aucune API payante en CI.** |
| `openai` | Production, recommandé pour démarrer | Appel **côté serveur seulement**. Clé dans les secrets Dokploy (`OPENAI_API_KEY`), jamais dans le front ni dans les journaux. Modèles, prix et conditions à revérifier sur la documentation officielle **le jour de l'intégration**. Rien n'est supposé configuré. |
| `comfyui` | Option auto-hébergée | Seulement si un GPU NVIDIA est disponible. API HTTP locale vers un serveur séparé : ComfyUI est en GPL-3.0, on l'**appelle** sans l'embarquer ni le modifier, donc aucune obligation de redistribution pour Wisal. Chaque modèle a sa propre licence, à vérifier par modèle. |

## 3. Chaîne de traitement

| Étape | Traitement |
|---|---|
| 1. Demande | `POST /api/admin/visuels` : Zod valide le modèle de prompt, le format et le nombre de variantes ; `can_edit_content` est exigé. |
| 2. Garde-fous | Limite de débit par membre. **Budget mensuel** (réglage `visuels.budget`) : refus net au-delà. Liste de termes interdits : patient, avant/après, logos de marque, nom d'un prestataire réel. |
| 3. File | La tâche entre dans la file BullMQ `visuels`. Statut : `en_attente` → `en_cours` → `proposee` / `echec`. Suivi par polling sur `GET /api/admin/visuels/:id`. |
| 4. Exécution | Appel au fournisseur, avec un délai maximal par appel et 2 essais. |
| 5. Contrôles automatiques | Type MIME réel (sharp), dimensions conformes au format demandé, taille maximale, image non vide (écart-type des pixels au-dessus d'un seuil). |
| 6. Optimisation | `processImage` (WebP), puis variantes (lot L-IMG-VARIANTES). |
| 7. Stockage provisoire | Préfixe **privé** `visuels/brouillons/` : jamais servi au public avant validation. |
| 8. Validation humaine | Comparer les variantes, choisir, saisir le texte alternatif (obligatoire), valider ou rejeter avec un motif. |
| 9. Publication | Création d'un `media_asset` dans la médiathèque. Nouvelles colonnes : `origine` (`televerse` / `ia` / `capture`), `fournisseur`, `modele`, `prompt`, `parametres`, `droits`. Le CMS l'utilise comme n'importe quel média. |

## 4. Guide visuel des images Wisal

**Style.** Photographie éditoriale réaliste, à hauteur d'œil, en focale normale (équivalent 35 à 50 mm).
Lumière naturelle latérale, douce, d'environ 4000 à 5000 K. Aucun éclairage de studio froid.

**Palette.** Les couleurs de la marque apparaissent **dans le décor** : textiles navy #02315F, détails teal #067C77. Pas de filtre coloré.
Le blanc reste dominant, les murs sont clairs et le bois naturel.

**Sujets autorisés** (illustration éditoriale) :
- salle de soins moderne, accueil, bureau, salle de formation, laboratoire de prothèse ;
- mains d'un professionnel en gants, sans visage de patient ;
- équipe de dos ou floue.

Les lieux restent vécus, jamais vides ou aseptisés : un dossier ouvert, une blouse sur un dossier de chaise.

**Cadrages.**

| Format | Taille | Usage |
|---|---|---|
| 16:9 | 1920×1080 | Accueil, bandeaux |
| 4:3 | 1600×1200 | Rubriques |
| 1:1 | — | Vignettes |
| 9:16 | 1080×1920 | Mobile et réseaux sociaux |

Garder 30 % d'espace calme du côté du texte. Point focal renseigné dans la médiathèque.

**À éviter.**
- Effet « IA » : peau cireuse, symétrie parfaite, lumière dorée, flou d'arrière-plan exagéré.
- Instruments incohérents, mains déformées, texte ou écran lisible inventé.
- Logos de marques d'équipement.

**Contrôle dentaire spécifique.** Le fauteuil doit être plausible (crachoir, scialytique, tablette praticien), les instruments
sur un plateau et non flottants, les gants mis. Aucune anatomie montrée : aucune image clinique.

## 5. Règles de fiabilité (bloquantes)

- Une image générée n'illustre **jamais** :
  - une annonce immobilière ou une cession réelle ;
  - un produit en vente ;
  - une réalisation attribuée à un prestataire ;
  - un avant/après ;
  - un témoignage ;
  - une certification ou un logo.
- Elle sert aux **illustrations éditoriales** (accueil, rubriques, guides et actualités) et aux **concepts**.
  Elle est marquée `origine = ia` et légendée « Illustration » quand le contexte pourrait laisser croire à une photo réelle.
- Aucun patient, aucune donnée de santé dans un prompt.
- Le prompt est construit à partir de modèles versionnés ; aucune donnée personnelle n'est envoyée au fournisseur.

## 6. Démonstration demandée : blocage précis

Le lot de démonstration (accueil, rubrique, concept de cabinet, espace professionnel, déclinaison mobile) **n'a pas été généré**.
Constats faits sur ce poste le 22/12/2026 :

| Accès | Constat | Conséquence |
|---|---|---|
| API d'images OpenAI | `OPENAI_API_KEY` absente, au niveau utilisateur comme machine | Aucun appel possible ; aucune clé ne figure dans les dépôts, et il ne faut pas en chercher une ailleurs |
| ComfyUI en local | GPU « Intel(R) Graphics », 4 Go de mémoire partagée, sans CUDA ; poste sans droits administrateur | Génération GPU impossible. En CPU : environ 7 Go de modèles par point de contrôle, temps de l'ordre de plusieurs minutes par image et qualité non garantie : non retenu |
| Connecteurs de création (Adobe, Canva, Higgsfield, Magnific…) | Présents dans l'environnement de Claude mais **non authentifiés** | Exigeraient un compte de l'entreprise et ses conditions d'usage : décision à prendre par Wisal |

**Pour débloquer** (au choix) :
1. Fournir une clé d'API OpenAI de l'organisation, avec un plafond de dépenses défini côté OpenAI. Elle sert d'abord en local pour le lot de démonstration, puis passe dans les secrets Dokploy.
2. Mettre à disposition un serveur GPU NVIDIA (au moins 12 Go de VRAM) pour ComfyUI, avec un modèle dont la licence permet l'usage commercial.

Le fournisseur `factice`, le module `visuels` et l'écran d'administration peuvent être développés et testés **dès maintenant**,
sans clé : c'est le lot L-MEDIA, réalisable en CI.

## 7. Coûts connus

| Poste | Coût |
|---|---|
| Sharp (Apache-2.0), BullMQ (MIT), médiathèque | Aucun nouveau coût |
| OpenAI | Payant à l'image, selon la grille du jour, à plafonner par le budget mensuel de l'application **et** par la limite du compte |
| ComfyUI | Logiciel gratuit, mais coût du matériel ou de la location d'un GPU |
