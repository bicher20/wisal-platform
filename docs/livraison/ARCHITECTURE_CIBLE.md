# Architecture de Wisal Discover

Ce qui est construit au 27/12/2026, puis ce qui est prévu plus tard. Détail généré depuis le code : [`docs/architecture`](../architecture/CROSS_REPOSITORY_ARCHITECTURE.md), [`docs/data`](../data/DATABASE_SCHEMA.md), [`reports/AUDIT.md`](../../reports/AUDIT.md).

## 1. Cinq dépôts, une responsabilité chacun

| Dépôt | Rôle | Ne fait jamais |
|---|---|---|
| `wisal-front` | Site public et espace personnel (Next.js) | Décider d'un droit ou d'un prix |
| `wisal-admin` | Outil de l'équipe (Next.js, antd) | Contourner une règle de l'API |
| `wisal-backend` | API, règles métier, données, tâches de fond | Afficher un écran |
| `wisal-Deploy` | Serveur, sauvegardes, supervision, versions en ligne | Contenir un secret |
| `wisal-platform` | Versions validées ensemble, documentation, outils | Contenir du code d'application |

Le contrat entre l'API et les deux interfaces est `api.contrat.json`. La CI refuse une rupture, et compare le contrat aux appels réels du site et de l'admin.

## 2. Projet de cabinet
Entité centrale : `cabinet_projects`. Elle ne garde que des **liens**, donc rien ne survit à un accord retiré ou à une annonce dépubliée.

```mermaid
flowchart LR
  P[Projet de cabinet] --> S[8 étapes : marque, date, note]
  P --> I[Éléments gardés : annonce, produit, professionnel, commande, offre, simulation]
  D[Demandes du CRM] -- rattachées par leur auteur --> P
  D --> R[Aménagement ou travaux : transmissions, devis, choix]
  D --> A[Accords, un par partenaire]
  D --> F[Pièces privées]
  P -. lecture seule, sans cession ni financement .-> M[Membres de la structure]
```

- L'état d'une étape et la prochaine action sont **calculés** à chaque lecture, jamais stockés.
- Plusieurs projets par personne (10 ouverts). Une demande appartient à un seul projet.
- Le partage avec sa structure est un choix du propriétaire. Il ne donne aucun droit à un partenaire.

## 3. CRM
- Toute demande est une ligne de `leads`, avec étape, responsable, échéance, rappel daté, priorité, motif de clôture.
- Une demande d'aménagement ou de travaux a en plus une ligne `project_requests`. Les deux changent **dans la même transaction**.
- « Transmise » n'est montré au client que si un envoi est enregistré.

## 4. Droits et documents
- Droits de l'équipe et des structures : OpenFGA, écrits par une file (`outbox`) dans la transaction métier.
- Lecture sensible : relue en base, car OpenFGA suit avec un léger retard.
- Documents privés : hors du dossier public, analysés par l'antivirus, ouverts par un lien court. Le droit est relu **à chaque ouverture**.

## 5. Accords
- Un accord = une personne, un partenaire nommé, une demande, un texte versionné, une date. Il se retire.
- Un visiteur qui utilise l'adresse d'un compte ne donne et ne retire rien au nom du titulaire.
- Le cédant d'un cabinet ne lit le nom et le message du repreneur qu'avec son accord.
- **Exception assumée : la CVthèque** (décision du 27/12/2026). Le candidat choisit d'être visible ; un crédit ouvre ses coordonnées et son CV à un recruteur ; il voit qui l'a débloqué. Dix crédits offerts, puis pack ou contact avec l'équipe.

## 6. Médias
Une seule médiathèque. `sharp` produit les largeurs 480, 960 et 1 600 en AVIF et WebP. Le studio visuel passe par une abstraction de fournisseur : `factice` en essai, `sdcpp` en local, autre moteur possible sans toucher au module. Une image créée par IA porte son origine et attend une validation humaine.

## 7. Mesure
Umami, sans cookie, sur le serveur de Wisal. Liste blanche d'évènements : tout ce qui n'y est pas est ignoré. Les conversions viennent de la base, jamais du navigateur.

## 8. Serveur
Dokploy, Docker Compose, Traefik (HTTPS), PostgreSQL et PostGIS, Redis, OpenFGA, ClamAV, Caddy (fichiers), Gatus (supervision), restic (sauvegardes). Une API et un worker séparés. Paiement par carte fermé par un interrupteur (`CMI_ENABLED`).

**Limite mesurée.** Une seule machine : au-delà, le processeur de PostgreSQL sature le premier. Voir [`VALIDATION_QUALITE.md`](VALIDATION_QUALITE.md).

## 9. Plus tard, sans reconstruire
| Besoin | Point d'appui déjà là |
|---|---|
| Wisal Practice (logiciel de cabinet) | Comptes, structures, droits et projets existent. Les données de patients iraient dans une base séparée |
| Plusieurs serveurs | Limites de débit et files déjà dans Redis. À faire avant : revoir les caches en mémoire (textes, taxonomie) et passer les fichiers sur un stockage S3 |
| Accompagnement par l'équipe | Le projet peut recevoir un conseiller affecté, comme une demande |
