# Plan de transformation priorisé — V5 (22/12/2026)

## Échelle de priorité

| Niveau | Sens |
|---|---|
| **P0** | Blocage critique |
| **P1** | Forte valeur immédiate |
| **P2** | Amélioration importante |
| **P3** | Évolution ultérieure |

Chaque lot est relié à un résultat observable par l'utilisateur ou par l'équipe. Les lots ont été classés selon six critères :
impact utilisateur, impact commercial, impact opérationnel, difficulté, risque et coût. Les dépendances se lisent dans la colonne « Dépend de ».

Aucun P0 n'est ouvert. Rien n'est en production, la CI est verte sur les 4 dépôts et aucune faille connue n'est exploitable sur main.
Le P0 potentiel (la collision de migrations 0053) est traité comme une **condition** du lot L-INTEG.

## Lots

| Lot | Priorité | Dépôts | Résultat utilisateur | Dépend de | État |
|---|---|---|---|---|---|
| L8 | P1 | backend, front | Une recherche avec faute ou sans accent trouve l'annonce, triée par pertinence, avec filtres actifs visibles et suggestions | — | **Fusionné** le 22/12 (backend #51, front #35), CI verte : 618 tests d'API |
| L4 | P1 | backend | Un tunnel de demande cassé (lead, droits, favoris, publication, consentement) fait échouer la CI | — | **Fusionné** le 22/12 (backend #50) : 16 tests de parcours en CI ; bug des favoris trouvé puis corrigé (#53) |
| L-INTEG | P1 | backend, front, admin, Deploy | La mesure d'audience Umami, l'écran Statistiques et les pages juridiques arrivent sur main sans casser la base | L4 | **Fusionné** le 22/12 (backend #52, admin #31, front #36, Deploy #5) ; migration de données renumérotée 0055 ; **textes juridiques v1 à valider par ALL MEDICAL avant la production** |
| L-ETAPES | P1 | front, backend | Depuis une fiche immobilière ou de cession, le visiteur passe au financement, à l'aménagement ou à l'équipement en un clic, avec le contexte (ville, montant) prérempli sous son contrôle | L8 | **Fusionné** le 22/12 (backend #56, front #39) |
| L-CONFIANCE | P1 | front, backend | Chaque badge dit ce qui a été vérifié : annonceur vérifié, professionnel vérifié, occasion contrôlée, annonce modérée, exemple | — | **Fusionné** le 22/12 (backend #58, front #38) ; page « Nos badges » |
| L-SANTE | P1 | backend, Deploy | La supervision détecte une base ou un Redis indisponible ; l'API dégrade proprement si Redis tombe | — | **Fusionné** le 22/12 (backend #57, Deploy #7) ; à déployer dans l'ordre API puis supervision |
| L-MEDIA | P1 | backend, admin | L'équipe produit des visuels éditoriaux cohérents, validés par un humain avant publication dans la médiathèque | L-IMG-VARIANTES | **Fusionné** le 22/12 (backend #59, admin #34) ; génération locale validée (lot n° 1, FLUX.1-schnell) |
| L-IMG-VARIANTES | P2 | backend, front | Les images se chargent à la bonne taille sur mobile (srcset 480/960/1600, AVIF + WebP) | — | **Fusionné** le 22/12 (backend #60, front #40) ; reprise des anciennes photos à lancer à la main |
| L-VIDEO | P2 | platform, front | Les vidéos explicatives se produisent depuis un modèle HyperFrames versionné et se publient par la médiathèque existante | — | **Fusionné** le 22/12 (backend #55, admin #32, front #37, Deploy #6) ; vidéo de démonstration avec voix et musique rendue |
| L-PROJET | P2 | front, backend, admin | « Mon projet de cabinet » regroupe les demandes immobilier, financement, aménagement, équipement et recrutement d'un même projet, avec étapes restantes | L-ETAPES, L4 | À concevoir en étendant `espace/projets` (aujourd'hui limité à designbuild) |
| L-TRACKING | P2 | front, backend, admin | L'équipe voit ce qui est cherché, les recherches sans résultat et les formulaires abandonnés, sans donnée personnelle | L-INTEG | Taxonomie prête (TRACKING_ET_TESTS.md) |
| L-CRM-DELAI | P2 | backend, admin | Le CRM mesure le délai de première réponse ; « Réponse sous 2 h » n'est affiché que s'il est tenu | L-INTEG | **Fusionné** le 22/12 (backend #54, admin #33) |
| L-AVANT-APRES | P2 | front | Les portfolios d'aménagement montrent un avant/après authentique fourni par le professionnel | L-IMG-VARIANTES | À faire (img-comparison-slider, MIT) |
| L-PRACTICE | P3 | front, backend | Les praticiens intéressés par Wisal Practice rejoignent une liste d'attente qualifiée (questionnaire) traitée dans le CRM existant | L-TRACKING | À faire, sans logiciel de cabinet |
| L-IA-TRI | P3 | backend, admin | Le CRM suggère la rubrique et signale les demandes incomplètes, validé par l'équipe ; aucune donnée personnelle envoyée à un tiers sans base légale | L-CRM-DELAI | À étudier |
| L-ROUTES | P3 | backend | Les 64 routes sans consommateur sont justifiées ou retirées | — | Revue |

## Phases

1. **Phase 1 — fiabiliser et mesurer.** Lots L8, L4, L-SANTE, L-CONFIANCE, puis L-INTEG.
2. **Phase 2 — relier les besoins.** Lots L-ETAPES, L-PROJET, L-TRACKING et L-CRM-DELAI.
3. **Phase 3 — matière visuelle.** Lots L-IMG-VARIANTES, L-MEDIA, L-VIDEO et L-AVANT-APRES, après validation du workflow d'images.
4. **Phase 4 — intelligence progressive.** Lots L-PRACTICE, L-IA-TRI et L-ROUTES.
