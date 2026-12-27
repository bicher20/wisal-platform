# Validation de la qualité

27/12/2026. Ce document couvre la mission Wisal Discover. La campagne précédente (pannes, restauration, 12 domaines, sécurité) reste dans [`reports/VALIDATION_PREPRODUCTION.md`](../../reports/VALIDATION_PREPRODUCTION.md).

**Rien n'a tourné sur un vrai serveur.** Chaque ligne dit où l'essai a eu lieu.

## 1. Versions essayées

| Dépôt | `main` au départ | Version essayée | PR |
|---|---|---|---|
| wisal-backend | `0cec01e` | `42dd485` | #90 et #91 |
| wisal-front | `49519d5` | `da78fad` | #52 |
| wisal-admin | `0c50ad5` | `d50ed39` | #50 |
| wisal-Deploy | `726148e` | `2286f8e` | #22 |
| wisal-platform | `da4efc0` | cette PR | ce dossier |

La PR #91 a reçu ensuite `3729f3f` et `dd4d2e1` (outils de mesure), `379a945` (dix crédits offerts) et `1b0c572` : les lignes d'historique écrites ensemble portaient la même heure et pouvaient s'afficher dans le désordre. Trouvé par un échec de la CI, corrigé avec un essai qui échoue sans la correction. Le site a reçu `dd977c0` (message quand les crédits manquent).

Après fusion de l'API, les parcours du site et de l'admin ont été rejoués avec elle avant leur propre fusion : verts.

### Versions fusionnées
| Dépôt | `main` | Contrôles GitHub sur `main` |
|---|---|---|
| wisal-backend | `e6f0343`, puis `9e004aa` (parcours obligatoires, sans changement de l'API) | Verts sur `e6f0343` ; #92 verte avant fusion |
| wisal-front | `38a235e` | Verts |
| wisal-admin | `29e3551` | Verts |
| wisal-Deploy | `1489a9e`, puis `a676db1` (versions de recette) | Verts sur `1489a9e` ; #23 verte avant fusion |

Ces versions ont aussi démarré ensemble avec les images et le Compose de production, sur un poste, avec des comptes fictifs : tous les services sains, toutes les migrations appliquées sur une base déjà remplie, paiement par carte coupé. **Ce n'est pas un vrai serveur** : ni certificats publics, ni e-mails réels.

## 2. Essais automatiques

| Type | Quoi | Où | Résultat |
|---|---|---|---|
| Unitaire et intégration | API : règles, base réelle, droits, migrations | Linux, CI | 1 732 sur 1 732 |
| Unitaire et composants | Site | Linux | 797 sur 797 |
| Unitaire et composants | Admin | Linux | 691 sur 691 |
| Règles de code, types, construction | Les trois applications | Linux, CI | Verts |
| Droits | Chaque route, chaque rôle de l'équipe | Linux | 13 sur 13 |
| Migrations | 0064 à 0066 sur base vide et sur base déjà remplie ; retour arrière | Linux, local | Vert. Toutes les migrations appliquées, 21 demandes conservées |
| Navigateur | 13 parcours complets, dont le projet de cabinet sur téléphone | Chrome, Linux | 13 sur 13, et 12 sur 12 avec les anciens écrans |
| Navigateur, sur GitHub | Les trois nouvelles branches ensemble | Chrome, CI | 13 sur 13 ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52034286162)) |
| Accessibilité | axe-core, WCAG 2.2 A et AA, douze écrans en deux tailles | Chrome, local | 0 défaut sur 24 vues. Témoin fautif bien détecté |
| Déploiement | Configuration, `wisal-doctor`, certificats, antivirus, sauvegarde | CI | Verts |
| Secrets, dépendances | gitleaks, osv-scanner | CI | Verts dans les cinq dépôts |

Chaque défaut corrigé a son essai. Retirer la correction pour voir l'essai échouer a été fait pendant la campagne précédente, pas systématiquement pendant celle-ci.

## 3. Relectures indépendantes
Deux agents qui n'avaient rien écrit ont relu l'API, puis le site et l'admin.

| Relecture | Constats | État |
|---|---|---|
| API | 7, aucun critique. Le plus sensible : un visiteur pouvait deviner qu'une adresse a un compte | Corrigés |
| Site et admin | 13. Le plus gênant : le formulaire en étapes se bloquait après rechargement et retour | Corrigés |
| Suite complète | 1 régression : un compteur en panne bloquait tous les e-mails | Corrigée |

## 4. Sécurité : les 16 points

| N° | Point | État |
|---|---|---|
| 1 | Rappel CMI | **Bloqué** : documentation manquante. Paiement coupé par un interrupteur |
| 2 | Paiements annulés, doublés, tardifs | Tenu |
| 3 | Sessions du site et de l'admin | Corrigé. Essayé dans Chrome seulement |
| 4 | Accès aux documents privés | Tenu : droit relu à chaque ouverture |
| 5 | Photos et documents d'un compte supprimé | Tenu |
| 6 | Réglages Google et quotas | Tenu |
| 7 | Plafond des générations d'images | Tenu |
| 8 | Quota d'e-mails en envois simultanés | Corrigé |
| 9 | Signalements et gestes du CRM rejoués | Corrigé |
| 10 | Annulations et remboursements | Tenu |
| 11 | Fichiers envoyés | Tenu |
| 12 | Liens signés | Tenu |
| 13 | Fin des droits après retrait d'un accord | Tenu |
| 14 | Pièces d'un compte supprimé ou suspendu | Tenu. E-mails nominatifs coupés |
| 15 | Routes publiques sensibles | Corrigé : limites par adresse |
| 16 | Limites sans bloquer les lectures | Corrigé. Vérifié : vingt-quatre ouvertures à la suite dans l'admin, aucun blocage |

**Accords.** Chaque formulaire a été vérifié. Une exception, décidée par le responsable le 27/12/2026 : la CVthèque ([`RESTE_A_FAIRE.md`](RESTE_A_FAIRE.md)). Essai : dix CV ouverts, le onzième refusé sans rien révéler, puis ouvert après l'ajout d'un pack.

## 5. Performance

Machine GitHub de 4 cœurs, base, API et générateur de charge ensemble. **Ces chiffres comparent des versions ; ils ne prédisent pas la production.**

### Ancienne et nouvelle API, même machine
50 000 annonces, passages alternés, toutes les routes de lecture mesurées, seules puis à 20 utilisateurs ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52037567354)). C'est la seule comparaison valable : d'une exécution à l'autre, les machines GitHub vont du simple au double.

| Constat | Résultat |
|---|---|
| Réponses | Identiques à l'octet près sur 44 adresses publiques |
| Pages publiques | Pas de ralentissement au-delà du bruit de la machine |
| CRM : indicateurs, route seule | 102 ms avant, 147 ms après. Objectif tenu |
| Statistiques : entonnoirs, route seule | 13 ms avant, 19 ms après. Objectif tenu |
| Recherche immobilière par texte et suggestions | **Objectif manqué, avant comme après.** Texte à 20 utilisateurs : 95 % des réponses sous 720 à 900 ms |

### Montée en charge
50 000 annonces, cinq comptes d'équipe ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52041123090)). Aucune erreur.

| Utilisateurs simulés | Requêtes par seconde, `main` | Nouvelle API | 95 % des réponses sous, `main` | Nouvelle API |
|---|---|---|---|---|
| 50 | 69,6 | 64,4 | 0,8 s | 1,0 s |
| 100 | 70,4 | 65,1 | 2,0 s | 2,1 s |
| 200 | 72,3 | 65,9 | 4,0 s | 4,6 s |
| 400 | 71,8 | 65,9 | 8,8 s | 9,8 s |

- Même modèle de processeur, mais deux exécutions distinctes : l'écart d'environ 8 % est indicatif. Les indicateurs du CRM et les entonnoirs, plus longs à calculer, peuvent en expliquer une partie.
- Une première exécution, sur un processeur plus lent, avait plafonné à 45 requêtes par seconde.
- Le débit plafonne dès 50 utilisateurs simulés, avant comme après. À refaire sur le vrai serveur.

- **Endurance :** une heure à 50 utilisateurs, 152 062 requêtes, aucune erreur, 95 % des réponses sous 1,9 s, mémoire stable ([exécution](https://github.com/bicher20/wisal-backend/actions/runs/52041119881)).
- **Premier essai d'endurance échoué** : 14 885 refus sur 232 166. L'outil faisait passer le travail de toute l'équipe par un seul compte, au-delà de la nouvelle limite de 3 000 lectures par quart d'heure. L'outil répartit maintenant ce travail sur cinq comptes ; la limite n'a pas changé.
- **Pages, en local :** la page du projet s'affiche en 0,4 à 0,6 s.
- **Images :** les cinq ambiances pèsent de 29 à 68 Ko.

## 6. Écrans
64 comparaisons dans [`CAPTURES_AVANT_APRES`](CAPTURES_AVANT_APRES/README.md). 88 vues relevées en 1 440 et 390 px : aucun défilement horizontal.

## 7. Recette : les 15 étapes demandées
La procédure détaillée est dans `wisal-Deploy/docs/09-deploiement.md`. Elle n'est pas recopiée ici.

| Étape | Où | Déjà essayé |
|---|---|---|
| 1 Installation, 2 Configuration | Étapes 1 à 8 | Non, serveur réel requis |
| 3 Démarrage, 4 Services | Étape 9, § 9 | Pile complète en local |
| 5 Base | § 11.3 et 11.4 | Base vide et base remplie |
| 6 Santé | § 10 et 20 | `wisal-doctor`, 125 contrôles |
| 7 Utilisateur | § 17 | 13 parcours Chrome |
| 8 E-mail | § 10, n° 9 et 10 | Boîte locale seulement |
| 9 Stockage, 10 Pièces jointes | § 10, n° 13 et 14 | En local |
| 11 Antivirus | § 10, n° 14 | Vrai ClamAV, en CI |
| 12 Sauvegarde, 13 Restauration | § 13 | En CI, petit volume |
| 14 Certificats | § 10, n° 7 | Vrai Traefik, autorité d'essai, en CI |
| 15 Retour arrière | § 12 | Scripts essayés, pas de serveur |

## 8. Ce qui n'a pas été vérifié
- Un vrai serveur, de vrais e-mails, un vrai paiement, un stockage extérieur.
- Safari, Firefox, un vrai téléphone.
- Un lecteur d'écran.
- De vrais utilisateurs. C'est la preuve qui manque le plus.
