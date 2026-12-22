# Wisal — vue d'ensemble du projet

**Wisal** est une plateforme B2B pour les professionnels du dentaire au Maroc. Modèle : gratuite pour les cabinets et les candidats, payée par les partenaires (fournisseurs, banques, agences, organismes) qui reçoivent des demandes qualifiées (`wisal-backend/AGENTS.md:6`). Éditeur : ALL MEDICAL SARL AU (`wisal-Deploy/LICENSE:1`). État au 22/12/2026 : **non mis en ligne** (aucun domaine `wisal.ma` ne se résout) ; dépôts publics depuis le 22/12/2026 (`wisal-backend/docs/00-decisions.md`).

## Trois couches produit

| Couche | État | Remarque |
|---|---|---|
| **Wisal Discover** (12 rubriques publiques, leads, CRM interne) | développé, non déployé | priorité actuelle |
| **Wisal Practice** (logiciel de gestion de cabinet) | non commencé (volontairement) | seul un questionnaire de recherche de marché est prévu (roadmap L11) |
| **Wisal Intelligence** (IA d'assistance) | non commencé | aucun conseil clinique autonome |

## Les douze domaines

Immobilier, Cession et reprise, Financement, Équipement, Emploi, Academy, Aménagement, Travaux, Fournitures, Campus, Laboratoires, Actualités : une fiche par domaine dans [`docs/domains/`](../domains/IMMOBILIER.md), générée depuis le code (pages, endpoints, tables, droits, tâches, tests).

## Chiffres mesurés (index du 22/12/2026)

Mesurés par `wisal audit` sur les commits de [`config/reference.json`](../../config/reference.json) : 617 routes d'API, 105 tables, 62 types énumérés, 53 migrations, 22 tâches de fond, 101 pages publiques, 57 écrans d'administration, 307 appels d'API dans le site et 375 dans l'admin (tous rattachés à une route), 10 services Docker. Valeurs à jour : `reports/AUDIT.md`.

## Documents de référence

- Décisions du projet (font foi) : `wisal-backend/docs/00-decisions.md`
- Audit du code des quatre dépôts : `wisal-backend/docs/WISAL_PROJECT_AUDIT.md`
- Registre open source : `wisal-backend/docs/OPEN_SOURCE_REGISTER.md`
- Roadmap (17 lots) : `wisal-backend/docs/ROADMAP.md`
- Mise en ligne : `wisal-Deploy/docs/09-deploiement.md`
