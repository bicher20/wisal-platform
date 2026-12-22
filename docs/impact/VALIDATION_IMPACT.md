# Validation du moteur d'impact (22/12/2026)

Cinq scénarios imposés, exécutés par `wisal impact` sur la référence. **Vérité terrain** établie à la main en lisant le code (grep des écritures, des appels `/api` et des formulaires), indépendamment du moteur, puis contrôlée automatiquement (rappel). La **précision** des « fichiers directement touchés » a été jugée à la main, fichier par fichier.

## Résultats

| Scénario | Éléments | Rappel (vérité terrain) | Fichiers directs | Précision jugée des fichiers directs |
|---|---|---|---|---|
| Ajouter un champ à une annonce immobilière | 818 | 11/11 | 15 | ≈ 7/15 |
| Modifier un statut du CRM interne | 574 | 10/10 | 9 | 8/9 |
| Modifier un contrat API de l'Academy | 191 | 10/10 | 3 | 3/3 |
| Changer le mécanisme d'upload d'images | 534 | 7/7 | 12 | ≈ 7/12 |
| Modifier une configuration Docker utilisée par plusieurs services | 21 | 5/5 | 5 | 4/5 |

## Faux positifs constatés (fichiers directs)

- **Champ immobilier** : `listings.delete.ts`, `listings.revalidate.ts`, `promotions.service.ts`, `promotions.payments.ts`, `geo.schema.ts` touchent la table `listings` sans être concernés par l'ajout d'une colonne facultative ; `favorites.routes.ts`, `promotions.routes.ts`, `geo.routes.ts`, `leads.schema.ts` sont des routes du domaine qui atteignent `listings` sans en exposer les colonnes. Pertinents seulement pour un renommage ou un champ obligatoire.
- **Statut CRM** : `crm_labels` (`schema/tags.ts`) est retenu parce qu'il possède une colonne de statut ; les étiquettes ne sont pas des étapes du pipeline.
- **Upload d'images** : `documents/*` (documents privés, PDF, antivirus) et `mediatheque/video.ts` relèvent de l'upload en général, pas des images.
- **Docker** : `traefik/wisal.yml` n'est concerné que si la configuration touchée est le routage.

## Oublis constatés puis corrigés

Pendant la validation, deux oublis du moteur ont été détectés par l'oracle et corrigés :
1. les services appelés directement par les routes d'un domaine n'étaient pas listés (`academy.service.ts` manquait pour le contrat Academy) ;
2. les modules importés par un consommateur de l'API (modèle de formulaire `wisal-front/src/lib/publish/form.ts`, qui n'appelle pas l'API lui-même) n'étaient pas listés.

Deux défauts de **classement** ont aussi été corrigés : un utilitaire transverse appelé par une route (`wisal-backend/src/shared/middlewares/probe.ts`) apparaissait comme fichier direct, ainsi que des fichiers d'autres domaines qui écrivent la table (désormais en « Indirectly affected », avec la condition explicite).

## Limites connues

- **Sections larges** : backend et frontend contiennent beaucoup d'éléments de score 1 ou 2 (lecture lointaine, appels à profondeur ≥ 2). Les tableaux sont triés par pertinence et le JSON contient tout ; la lecture doit commencer par les sections « Directly affected files », « Database » et « API ».
- **Granularité colonne** : le moteur raisonne par table, pas par colonne (sauf colonnes de statut) : il ne sait pas quels lecteurs utilisent réellement une colonne donnée.
- **Méthodes et chemins dynamiques** : 63 appels du site et 32 de l'admin sont rattachés en INFERRED (méthode calculée, chemin construit) ; ils peuvent pointer vers plusieurs routes candidates.
- **Hors champ de l'analyse** : SQL brut, clés de dictionnaire « rien en dur », contenus du CMS, variables lues ailleurs que dans `env.ts`, comportements des services externes.
- **Vocabulaire** : seuls les mots de `config/domaines.json` sont reconnus ; enrichir ce fichier quand une demande n'est pas comprise.
