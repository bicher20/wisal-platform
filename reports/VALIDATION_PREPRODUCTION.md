# Validation avant préproduction de Wisal

**Date :** 26/12/2026. **Poste :** Mac Apple Silicon, Docker sous Colima (6 cœurs, 8 Go), conteneurs Linux.
**Auteur :** Claude (coordination), sept lots d'essais, chacun revérifié par un agent qui n'en était pas l'auteur, puis deux relectures indépendantes de l'ensemble.

Statuts : **PASS** exécuté et vert, **PARTIAL** exécuté en partie, **FAIL** rouge, **BLOCKED** impossible ici, **NOT RUN** non exécuté.

## A. Synthèse exécutive

**État réel.** Les trois applications passent leur suite complète et les 12 parcours Chrome sur les mêmes versions. La pile de production (Compose de Dokploy) démarre en local avec des identifiants fictifs. Aucun serveur n'a encore reçu Wisal.

**Avis : prêt pour une recette. Pas encore prêt pour la production**, faute de preuves qui ne peuvent s'obtenir que sur le serveur réel et avec la CMI (voir plus bas).

**Maturité technique.** Élevée pour les droits, la confidentialité, les pannes et la sauvegarde : ces points ont été essayés de façon hostile. Moyenne pour l'exploitation : jamais tournée sur un vrai serveur.

**Revue visuelle.** Vingt-deux pages publiques, dont l'accueil et les 12 rubriques, vues sur téléphone (390 px) et ordinateur ; 53 écrans de l'admin mesurés. Accueil refait par projet, listes plus denses, collection de dessins originaux là où il n'y a pas de photo. Restent à fournir par le responsable : témoignages et partenaires réels.

**Revue métier.** Les 12 parcours Chrome vont de la demande à son suivi par l'équipe ou le partenaire dans les rubriques qui en reçoivent (Campus et Actualités sont consultées). Constats par effet attendu : 1) sans destinataire réglé, une nouvelle demande n'est annoncée à personne (le tableau de bord le signale) ; 2) sans commercial ni règle d'attribution, les demandes restent non attribuées ; 3) publier demande un compte, la page le dit maintenant. À confirmer par de vrais utilisateurs.

**Points critiques résolus**
- P0 : prix de cession masqué, retrouvable en essayant des valeurs.
- P0 : paiement CMI, message signé détournable vers une autre commande, et montant modifiable.
- P1 : CV et dossiers encore lisibles juste après un retrait ou un départ ; membre retiré qui retrouvait ses droits ; valeurs personnelles dans les journaux ; mémoire de l'API (arrêt brutal à 1 Go) ; service des photos qui ne démarrait pas en production ; sauvegarde incomplète qui pouvait effacer un fichier à la restauration.
- Avant la production (API #89) : pièces privées coupées dès le retrait de l'accès ; photos et reventes d'un compte supprimé retirées ; envoi qui pouvait recevoir une erreur 502 par une connexion fermée trop tôt.
- Trouvé en regardant les pages : le site refusait toutes les images des articles et inspirations dès que les médias sont à la racine d'un domaine, donc avec `media.wisal.ma`.

**Ouverts, avec décision du responsable**
| Sujet | Recommandation |
|---|---|
| Rappel de la CMI : l'API ne distingue pas le serveur de la banque du navigateur du client (ARG-4) | Garder le paiement par carte désactivé jusqu'à la documentation de la CMI |
| Site et admin ouverts ensemble : 4 renouvellements simultanés en 24 h ferment les sessions (D-10) | Surveiller en recette |

**Risques avant préproduction :** aucun bloquant connu. **Risques avant production :** paiement CMI réel jamais essayé ; vrais Resend, Let's Encrypt et stockage externe jamais essayés avec un vrai compte ou serveur. Levés depuis : antivirus (vrai ClamAV), certificats (vrai Traefik, autorité d'essai de Let's Encrypt), charge jusqu'à 400 utilisateurs et endurance d'une heure (section D).

**Actions prioritaires**
1. Commander le serveur dédié et dérouler le guide `docs/09-deploiement.md` de `wisal-Deploy`, recette d'abord.
2. Régler les destinataires des e-mails de l'équipe dès la première connexion à l'admin : sans eux, une nouvelle demande n'est annoncée à personne.
3. Obtenir de la CMI le mode test et la réponse à ARG-4.
4. Faire essayer la recette par 5 à 8 praticiens et partenaires.

**Critères de fin de mission**
| N° | Critère | État |
|---|---|---|
| 1 | Corrections prioritaires testées | Oui |
| 2 | Problèmes Linux traités | Oui |
| 3 | Bootstrap fonctionnel | Oui |
| 4 | Environnement Docker reproductible | Oui |
| 5 | Cinq dépôts validés individuellement | Oui, réserves en section B |
| 6 | Parcours critiques couverts | Oui, 12 parcours |
| 7 | Principales pannes exécutées | Oui |
| 8 | P0 et P1 historiques revérifiés | Oui |
| 9 | Permissions et confidentialité | Oui |
| 10 | Sauvegarde et restauration réelles | Oui, en local, petit volume ; envoi S3 essayé avec un serveur local seulement |
| 11 | Intégration des cinq dépôts sur versions identifiées | Oui |
| 12 | Pointeurs vers les versions validées | Oui : `main` des quatre dépôts, code identique aux versions essayées |
| 13 | Revue indépendante terminée | Oui |
| 14 | Risques résiduels documentés | Oui |
| 15 | Scripts de reproduction | Oui |

## B. Tableau de validation

| Contrôle | Front | Backend | Admin | Deploy | Platform |
|---|---|---|---|---|---|
| Lint | PASS | PASS | PASS | PASS (shellcheck) | PASS (shellcheck des scripts) |
| Types | PASS | PASS | PASS | NOT RUN (sans objet) | NOT RUN (sans objet) |
| Build | PASS | PASS | PASS | PARTIAL (images construites, sauf Photon) | NOT RUN (sans objet) |
| Unit tests | PASS (748/748) | PASS (1636/1636) | PASS (645/645) | PASS (versions 234, doctor 123, runner 38, secrets 20) | PASS |
| Integration | PASS | PASS | PASS | PASS (pile complète en local) | PASS (audit, impact, sync-check) |
| E2E | PASS (12 parcours) | PASS (12 parcours) | PASS (12 parcours) | NOT RUN (serveur réel) | NOT RUN (sans objet) |
| Security | PASS | PASS | PASS | PASS | PARTIAL (relecture) |
| Performance | PARTIAL (décalages, pas de charge) | PASS (400 utilisateurs, une heure en continu) | PARTIAL (décalages) | NOT RUN | NOT RUN |
| Linux | PASS | PASS | PASS | PASS | PASS |
| Docker | PASS | PASS | PASS | PASS | PASS |

Kit Windows : **PASS** sur GitHub (Windows Server 2022, PowerShell 5.1) ; non essayé sur un poste réel. XSS, SSRF et cookies de production : **PARTIAL** (lecture et essais existants).

## C. Registre des problèmes

Branches : `mission/finale` (API), `mission/ecrans` (site et admin), `mission/restauration` (Deploy). « Corrigé » : corrigé, essai de preuve vert, vérifié par un tiers.

#### ARG-1 · P0 · wisal-backend · corrigé : 864e5cc, complété par a01d3d8
- **Emplacement :** src/modules/payments/cmi.ts (verifyHash)
- **Défaut :** Le hash du CMI couvre les valeurs triées par nom de champ, pas les noms. Un client peut renommer les champs d'un message signé sans changer leur ordre : la signature reste juste. Une référence de paiement saisie dans l'adresse ou la ville devient alors « oid », et un nom comme « 4000 » devient le montant.
- **Reproduction :** tests/argent-paiements.test.ts, « Signature du CMI ». Cas 1 : le retour signé d'une petite commande payée fait passer une commande de 4 000 MAD à « payé ». Cas 2 : sans aucun paiement, le formulaire signé par Wisal lui-même sert de rappel « payé » (si la livraison accepte une ville libre). Réponse obtenue : ACTION=POSTAUTH.
- **Impact :** Commande confirmée sans être payée, depuis un simple navigateur et sans connaître la clé du magasin. Vaut pour tout objet payable dont le montant peut être reproduit.
- **Correction :** verifyHash refuse un message signé qui contient une autre référence de paiement que « oid ». La vraie référence reste toujours parmi les valeurs signées, donc le détournement se voit, y compris si elle est cachée en entités HTML. docs/securite.md mis à jour.
- **Preuve :** tests/argent-paiements.test.ts : 2 essais rouges avant, verts après, rouges correctif retiré.
- **Risque résiduel :** Le vrai CMI n'a pas été joué : vérifier en mode test que ses rappels renvoient bien « oid » et passent. Un client qui saisit lui-même une autre référence Wisal dans ses coordonnées verra son propre paiement refusé.

#### CONF-01 · P0 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/leads/leads.service.ts (joinRepeated), src/modules/leads/leads.routes.ts (POST /api/leads)
- **Défaut :** Le prix de cession masqué se vérifiait par essais. Une demande recopiée à la main rejoint la vraie si toutes ses données sont égales, prix compris, et rend alors la même référence.
- **Reproduction :** Compte repreneur : POST /api/transfer/listings/:id/finance, noter la référence. Puis POST /api/leads avec rubric finance, type financement_reprise, même annonce et même ville, data { purpose, listingTitle, askingPrice: &lt;essai>, askingPriceVisible: false, personalContribution: null }. Même référence : le prix est juste. Référence différente : il est faux.
- **Impact :** Tout compte connecté pouvait confirmer le prix exact d'une cession confidentielle. Les prix sont souvent ronds, donc peu d'essais suffisent ; chaque essai faux créait aussi une demande dans le CRM.
- **Correction :** askingPrice et askingPriceVisible envoyés par le navigateur sont ignorés (clientLeadData) ; seul le serveur les écrit. Commit 683a840.
- **Preuve :** tests/cession-prix-fuites.test.ts, « demande recopiée avec un prix deviné »
- **Risque résiduel :** Un second envoi de « Financer cette reprise » après un changement de prix ouvre une nouvelle demande : on peut savoir que le prix a changé, pas son montant.

#### CONF-02 · P1 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/listings/listings.service.ts (assertCanEdit), src/modules/transfer/transfer.service.ts (assertRoomAccess), src/modules/career/career.service.ts (assertCanManageApplications, isApplicantOf)
- **Défaut :** Après un départ, un changement de rôle ou un droit de recruteur retiré, l'accès restait ouvert tant que la file n'avait pas transmis le retrait à OpenFGA, sans limite si le worker est arrêté.
- **Reproduction :** Retirer un administrateur de la structure sans faire passer la file, puis lire avec son compte la fiche de cession, le dossier, la candidature et le lien du CV : tout répond 200, avec le prix masqué.
- **Impact :** Une personne partie lisait encore le prix masqué, le dossier de cession, les candidatures et les CV.
- **Correction :** Le droit accordé par OpenFGA est confirmé en base (stillActsFor, mayEdit). Le dossier de cession ne retombe plus sur le droit hérité de l'annonce. Commit 683a840.
- **Preuve :** tests/cession-prix-fuites.test.ts (« administrateur parti ») et tests/cv-acces-coupe.test.ts (départ, changement de rôle)
- **Risque résiduel :** Les droits retirés à un membre de l'équipe Wisal, et ceux de Lab et Academy, passent encore par la seule file. Le décor d'un essai de cession-acces donnait un droit sans adhésion en base : il utilise maintenant joinOrg, vérifications inchangées.

#### CONF-03 · P1 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/documents/files.routes.ts (GET /api/files/:token)
- **Défaut :** L'adresse signée d'un CV restait valable jusqu'à 5 minutes après le retrait de la candidature, un départ, un changement de rôle ou le remplacement du CV.
- **Reproduction :** Le recruteur demande le lien du CV ; le candidat retire sa candidature ; le recruteur ouvre l'ancien lien : 200 et le fichier.
- **Impact :** CV téléchargeable après retrait du consentement.
- **Correction :** Le droit est relu à chaque téléchargement d'un CV (assertCanReadCv). Commit 683a840, décision datée dans docs/00-decisions.md. Elle remplace, pour les CV seulement, le risque accepté le 24/12/2026 (R9) : à faire confirmer par le responsable du projet.
- **Preuve :** tests/cv-acces-coupe.test.ts
- **Risque résiduel :** Les autres pièces gardent la règle des 5 minutes : voir CONF-07.

#### CONF-04 · P1 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/mediatheque/mediatheque.service.ts (cleanupUnused, deleteAsset), cms.service.ts, ads.routes.ts
- **Défaut :** Le ménage et la suppression comptaient les utilisations sans verrou : un média choisi pendant leur passage était effacé alors que le contenu enregistré le citait.
- **Reproduction :** Enregistrer un brouillon qui cite un média ancien et inutilisé, sans valider la transaction, puis lancer cleanupUnused : le média est supprimé.
- **Impact :** Image ou vidéo cassée sur une page ou une publicité, fichier perdu. Fenêtre courte, médias de plus de 24 h seulement.
- **Correction :** L'enregistrement retient les médias cités (retenirMedias) ; le ménage et la suppression recomptent sous verrou. Média déjà supprimé : 409 MEDIA_GONE, rien n'est écrit. Commit 3a2abd0.
- **Preuve :** tests/medias-course.test.ts
- **Risque résiduel :** Les réglages, modèles d'e-mail, menus et textes du dictionnaire qui citent un média ne le retiennent pas pendant leur enregistrement ; une fois enregistrés, ils le protègent. L'écran d'admin affiche le message du nouveau code 409, non essayé dans l'admin.

#### D-01 · P1 · wisal-backend · corrigé localement
- **Emplacement :** src/shared/utils/logger.ts, src/app.ts
- **Défaut :** Toute erreur de base journalisée écrivait les valeurs de la requête : message, pile et champ params de Drizzle, champ detail de PostgreSQL. Selon la requête : adresse e-mail, téléphone, empreinte du mot de passe.
- **Reproduction :** Sérialiser une DrizzleQueryError avec le format par défaut de pino : l'adresse apparaît en clair (dbg.log, premier passage). En service : double inscription simultanée, ou base coupée pendant une écriture.
- **Impact :** Données personnelles et empreintes dans les journaux, surtout pendant une panne où chaque requête échoue.
- **Correction :** safeError : garde la requête, le code et la contrainte, masque les valeurs. Commit 9cb93f9.
- **Preuve :** tests/logger.test.ts, « erreur de la base : la requête et le code, jamais les valeurs ». Échec sans correction montré par dbg.log, pas par l'essai lui-même (il importe la nouvelle fonction).
- **Risque résiduel :** Un appel logger.error({ err }) sans texte recopierait le message brut dans « msg » : aucun trouvé dans src. Les journaux déjà écrits en recette ne sont pas nettoyés.

#### D-02 · P1 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/auth/auth.service.ts, src/modules/auth/session.service.ts
- **Défaut :** Une connexion commencée avec l'ancien mot de passe aboutissait après sa réinitialisation : requête en cours, ou étape du code (e-mail ou application) ouverte jusqu'à 10 minutes plus tôt. Même défaut pour un compte désactivé pendant la connexion : la session restait en base, non révoquée.
- **Reproduction :** tests/acces-simultanes.test.ts sur la candidate : 200 au lieu de 401 dans les trois cas (avant.log).
- **Impact :** Une personne qui réinitialise son mot de passe pour chasser un intrus pouvait le garder connecté. La requête en cours exige une coïncidence de quelques millisecondes ; l'étape du code exige aussi ce code.
- **Correction :** Mot de passe et statut relus sous verrou à l'ouverture de la session ; l'étape signée porte une empreinte du mot de passe. Commit 0ac5dfe.
- **Preuve :** tests/acces-simultanes.test.ts, trois premiers essais.
- **Risque résiduel :** À la mise en ligne, une connexion arrêtée à l'étape du code doit être recommencée (10 minutes au plus).

#### D1 · P1 · wisal-backend · corrigé : b2f8f2e, complété par db67f97
- **Emplacement :** src/shared/middlewares/reception.ts (nouveau), 11 fichiers de routes, src/shared/utils/file-attente.ts
- **Défaut :** Rien ne bornait les fichiers reçus en mémoire en même temps (multer.memoryStorage).
- **Reproduction :** pdf.mjs memoire sur le code d'avant : 40 documents de 24 Mo ensemble, API à 1753 Mo pour 1 Go permis.
- **Impact :** Quelques comptes connectés suffisent à faire tuer l'API par le système, pour tout le monde.
- **Correction :** Budget commun de 240 Mo réservé d'après la taille annoncée ; budget plein : attente de 90 s au plus, puis 503 SERVICE_BUSY. MEMOIRE_MO passe de 768 à 1024 Mo, limite réelle du compose.
- **Preuve :** tests/reception.test.ts et e2e/pannes/pdf.mjs (1753 Mo avant, 844 après)
- **Risque résiduel :** Des envois très lents et très gros peuvent occuper le budget : les autres envois reçoivent alors 503, l'API reste debout. Les vidéos n'ont pas été mesurées.

#### D2 · P1 · wisal-backend · corrigé : af679f6, complété par db67f97
- **Emplacement :** Dockerfile
- **Défaut :** La mémoire prise par le traitement des photos n'était pas rendue au système (réserves de glibc, une par fil).
- **Reproduction :** 40 photos de 12 Mpx traitées par lots de 10 avec processImage : pic 881 Mo, 801 Mo gardés ensuite.
- **Impact :** Quelques annonces publiées avec dix photos laissent l'API près de sa limite ; un PDF ensuite peut la faire tuer.
- **Correction :** ENV MALLOC_ARENA_MAX=2 dans l'image : pic 583 Mo, environ 430 Mo gardés, même vitesse.
- **Preuve :** e2e/pannes/pdf.mjs, qui lit les ENV du Dockerfile : 555 Mo pour 40 photos de téléphone, 894 Mo pour 80 images de bruit
- **Risque résiduel :** Images de pur bruit : 894 Mo, marge d'environ 130 Mo. L'image Docker n'a pas été construite.

#### PF-1 · P1 · wisal-backend · corrigé localement
- **Emplacement :** scripts/contrat-consommateurs.mjs:142 (appelants) ; révélé par wisal-front #50, src/components/transfer/sell-form.tsx:54
- **Défaut :** Une fonction déclarée dans un composant (« post » du formulaire de cession) est confondue avec la fonction du même nom d'un autre fichier (lien-accords.tsx). Le script annonce une route absente qui existe.
- **Reproduction :** node scripts/contrat-consommateurs.mjs api.contrat.json .travail/f50 : APPELS_SANS_ROUTE 1, code 1, quel que soit le contrat de l'API.
- **Impact :** Dès la fusion de #50, le contrôle obligatoire « contrat » échoue sur toutes les PR et sur main de l'API : plus de fusion ni d'image publiée.
- **Correction :** Une fonction locale à un bloc cache les autres du même nom. Commit 0eaaeb7, branche locale mission/contrat-fonction-locale (.travail/p-contrat). Correctif prêt : .wisal-test/resultats/plateforme/contrats/0001-Contr-le-des-appels-une-fonction-d-clar-e-dans-un-co.patch ; il s'applique à b83, b85 et b-candidate, pas à b86 seule.
- **Preuve :** tests/contrat-consommateurs.test.ts : 12 sur 12 avec, 1 échec sur 12 sans (vitest lancé sur le poste, sans la préparation globale de la base). eslint 0, tsc 0. Les vraies routes absentes de a48 restent signalées.
- **Risque résiduel :** Pas encore dans la candidate. Suite complète de l'API non rejouée ; l'essai dans le banc Linux n'a pas pu passer (file d'attente).

#### RESTAU-1 · P1 · wisal-Deploy · corrigé localement
- **Emplacement :** dokploy/statique/Dockerfile
- **Défaut :** Le service statique ne démarre pas avec le durcissement du Compose : le binaire Caddy officiel porte la capacité cap_net_bind_service=ep, que cap_drop ALL interdit.
- **Reproduction :** Lancer l'image caddy épinglée avec --cap-drop ALL : « exec /usr/bin/caddy: operation not permitted ». Dans la pile, le conteneur redémarre en boucle et media.wisal.ma et tiles.wisal.ma répondent 502.
- **Impact :** Toutes les photos, vidéos et cartes hors service dès le premier déploiement. L'essai existant lançait Caddy hors Docker et ne le voyait pas.
- **Correction :** setcap -r /usr/bin/caddy dans l'image. tester-statique.sh construit l'image et la lance durcie ; étape ajoutée à ci.yml.
- **Preuve :** tests/tester-statique.sh : KO avec le Dockerfile d'origine, STATIQUE_TEST_OK avec la correction ; media 200 par Traefik.
- **Risque résiduel :** Constaté en arm64 ; à confirmer en amd64 par la CI. L'étape de CI n'a pas tourné sur GitHub.

#### RESTAU-2 · P1 · wisal-Deploy · corrigé : 3033e0f, complété par 24e41fa
- **Emplacement :** dokploy/sauvegarde/sauvegarde.sh, dokploy/sauvegarde/restaurer.sh
- **Défaut :** Un fichier illisible fait échouer la nuit, mais restic garde une photographie étiquetée « nocturne » sans ce fichier. « latest » la choisit, et « wisal-restauration fichiers » (--delete) efface le fichier du volume.
- **Reproduction :** Fichier root en 600 dans storage/private ; wisal-sauvegarde (code 1) ; wisal-restauration fichiers sans identifiant : le fichier a disparu (pannes.log).
- **Impact :** Perte définitive d'un document jamais sauvegardé, sans avertissement au moment de restaurer.
- **Correction :** Photographie réétiquetée « incomplete » : visible dans la liste, jamais prise par « latest », rotation à part ; la restaurer ne retire aucun fichier. Guide 13.4 complété.
- **Preuve :** tester-sauvegarde.sh, section « 9 ter » : KO avec les scripts d'origine, ok corrigés ; vérifié aussi avec l'image reconstruite (pannes3.log A).
- **Risque résiduel :** Un fichier illisible fait toujours échouer chaque nuit (alerte) jusqu'à sa correction. L'essai est sauté s'il est lancé en root.

#### ARG-2 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/payments/payments.service.ts (handleCallback)
- **Défaut :** Si la connexion à PostgreSQL tombe pendant la validation, la transaction peut avoir réussi alors que l'API répond FAILURE à la banque.
- **Reproduction :** tests/argent-paiements.test.ts, « réponse de la base perdue après validation » : base « paid », banque FAILURE.
- **Impact :** Commande payée chez Wisal, mais non encaissée par la banque.
- **Correction :** Après une erreur, l'état est relu sous verrou. Si cette même capture est bien enregistrée, l'API répond POSTAUTH ; sinon l'erreur reste un refus.
- **Preuve :** Même essai : rouge avant, vert après, rouge correctif retiré.
- **Risque résiduel :** Si la base reste injoignable à la relecture, la réponse est encore FAILURE : à rapprocher avec l'espace marchand du CMI.

#### ARG-3 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/supply/supply.service.ts, src/modules/supply/supply.emails.ts, src/modules/academy/academy.payments.ts
- **Défaut :** Les suites d'un paiement (demande au CRM, e-mails) partent après la validation et n'étaient jamais reprises si l'API s'arrêtait à ce moment. Un second rappel de la banque ne les relançait pas.
- **Reproduction :** État laissé par un arrêt juste après la capture, puis passage de la tâche payments-expire : 0 demande et 0 e-mail.
- **Impact :** Client débité sans confirmation, équipe et organisme non prévenus.
- **Correction :** La tâche payments-expire reprend, de 5 minutes à 24 heures après le paiement, les commandes et inscriptions payées dont les suites manquent. « Commande reçue » a une clé d'unicité.
- **Preuve :** tests/argent-paiements.test.ts et tests/academy-inscriptions.test.ts, « API arrêtée juste après la capture » : deux passages, un seul envoi ; rouges correctifs retirés.
- **Risque résiduel :** Au-delà de 24 heures sans worker, pas de reprise. Academy : un arrêt entre la demande au CRM et l'e-mail n'est pas repris.

#### ARG-4 · P2 · wisal-backend · décision requise
- **Emplacement :** src/modules/payments/payments.routes.ts (/callback et /ok)
- **Défaut :** Le retour du navigateur porte les mêmes paramètres signés que le rappel serveur, et /callback ne distingue pas l'expéditeur. Si le rappel de la banque n'arrive jamais, le client peut poster lui-même ces paramètres : Wisal passe à « payé » alors que la banque n'a pas reçu l'ordre d'encaisser.
- **Reproduction :** Déduit de la lecture du code et du faux CMI (e2e/fake-cmi.mjs), qui poste les mêmes paramètres aux deux adresses. Scénario non joué, vrai CMI non testé.
- **Impact :** Commande livrée sans encaissement. Suppose que le rappel de la banque ait échoué avant l'expiration du paiement.
- **Correction :** Proposition : filtrer /callback sur les adresses IP du CMI, ou rapprocher chaque jour les paiements avec l'espace marchand. À décider avec le client et le CMI.
- **Preuve :** Aucun.
- **Risque résiduel :** Entier tant que la décision n'est pas prise.

#### CONF-05 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/account/account.service.ts (anonymizeAccount), src/modules/emails/emails.adresse.ts
- **Défaut :** Après suppression d'un compte, le contenu des e-mails envoyés à d'autres (recruteur, équipe) gardait son nom jusqu'à 30 jours dans le journal. Deux suppressions simultanées étaient aussi exécutées deux fois.
- **Reproduction :** Postuler à une offre, supprimer le compte, chercher le nom dans email_deliveries.payload. Envoyer deux DELETE /api/account en même temps : deux entrées account.deleted au journal.
- **Impact :** Données personnelles encore lisibles par l'équipe après l'effacement demandé.
- **Correction :** Contenu effacé s'il porte le nom ou l'adresse confirmée ; la seconde suppression attend la première et ne refait rien. Commit f358527.
- **Preuve :** tests/compte-traces.test.ts
- **Risque résiduel :** Un e-mail encore en attente d'envoi garde son contenu jusqu'à la purge de 30 jours. Un homonyme perd au plus la possibilité d'un renvoi.

#### CONF-06 · P2 · wisal-backend · corrigé : API #89
- **Emplacement :** src/modules/account/account.service.ts (anonymizeAccount)
- **Défaut :** Les photos des annonces d'un compte supprimé ne sont pas effacées : l'annonce est archivée, ses fichiers restent dans la zone publique. Constat par lecture du code, non reproduit par un essai.
- **Reproduction :** Publier une annonce avec photo, garder l'adresse de la photo, supprimer le compte, rouvrir l'adresse.
- **Impact :** Des photos de locaux peuvent rester accessibles à qui connaît l'adresse. Le texte légal annonce des « annonces archivées sans coordonnées » et ne parle pas des photos.
- **Correction :** Photos d'annonces, de reventes et de fiches (laboratoire, professionnel) effacées avec le compte, lignes et fichiers, reprise la nuit. Ses reventes, qui restaient en ligne, quittent le site.
- **Preuve :** tests/compte-photos.test.ts, 7 essais ; ils échouent sans la correction, sauf les garde-fous
- **Risque résiduel :** Une copie réduite peut vivre quelques heures dans le cache d'images du site.

#### CONF-07 · P2 · wisal-backend · corrigé : API #89
- **Emplacement :** src/modules/documents/files.routes.ts
- **Défaut :** Pour le dossier de cession, les projets, le financement et les laboratoires, une adresse signée reste valable jusqu'à 5 minutes après le retrait de l'accès. Risque accepté le 24/12/2026 (décision R9), non modifié.
- **Reproduction :** Repreneur accepté : obtenir le lien d'une pièce ; le cédant ferme l'accès ; ouvrir l'ancien lien dans les 5 minutes. Lu dans le code et la décision, non exécuté ici.
- **Impact :** Une pièce confidentielle peut encore être téléchargée pendant quelques minutes, par le compte qui a demandé le lien seulement.
- **Correction :** Droit relu à chaque ouverture d'une adresse signée, pour tous les dossiers ; type inconnu refusé (documents.access.ts).
- **Preuve :** tests/documents-acces-relu.test.ts, 5 essais ; ils échouent sans la correction
- **Risque résiduel :** Aucun connu.

#### D-03 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/account/account.service.ts, changePassword
- **Défaut :** Deux défauts simultanés. Session renouvelée par un autre onglet pendant le changement : la personne était déconnectée partout. Changement fait avec l'ancien mot de passe pendant une réinitialisation : il l'écrasait.
- **Reproduction :** tests/acces-simultanes.test.ts sur la candidate : 0 session ouverte au lieu de 1 ; 204 au lieu de 400 (avant.log).
- **Impact :** Déconnexion inattendue, ou mot de passe choisi par un intrus qui remplace celui du titulaire.
- **Correction :** Toute la connexion en cours est gardée (famille de sessions), et l'écriture exige que le mot de passe vérifié soit encore le bon. Commit 0ac5dfe.
- **Preuve :** tests/acces-simultanes.test.ts, essais 4 et 5.
- **Risque résiduel :** Aucun connu.

#### D-04 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/admin-content/admin-accounts.service.ts, updateUser
- **Défaut :** Adresse changée par l'équipe : un code « mot de passe oublié » envoyé à l'ancienne boîte restait valable avec la nouvelle adresse, et les anciens appareils restaient de confiance.
- **Reproduction :** tests/acces-simultanes.test.ts sur la candidate : réinitialisation acceptée (200) avec le code de l'ancienne boîte (avant.log).
- **Impact :** Reprise du compte par qui lit l'ancienne boîte et connaît la nouvelle adresse, dans les 10 minutes.
- **Correction :** Codes échus, appareils oubliés et sessions fermées dans la même transaction que le changement. Commits 0ac5dfe et 78a94c1.
- **Preuve :** tests/acces-simultanes.test.ts, « adresse changée par l'équipe ».
- **Risque résiduel :** Après un changement d'adresse, le client reçoit un code à sa prochaine connexion.

#### D-05 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/organizations/organizations.members.ts (lockMembers), src/modules/account/account.service.ts (anonymizeAccount)
- **Défaut :** La liste des membres pouvait dater d'avant l'attente du verrou, et une structure sans membre n'était pas verrouillée. Un propriétaire pouvait supprimer son compte pendant qu'un membre arrivait.
- **Reproduction :** tests/acces-simultanes.test.ts sur la candidate : suppression acceptée (204 au lieu de 409), recruteur refusé à tort (400 NOT_MEMBER), seconde désignation de propriétaire qui n'attend pas la première (avant.log).
- **Impact :** Structure avec un membre mais un propriétaire supprimé ; deux propriétaires possibles sur une structure sans membre.
- **Correction :** Verrou de la structure pris avant la lecture de la liste, et contrôle refait sous ce verrou à la suppression du compte. Commit 0ac5dfe.
- **Preuve :** tests/acces-simultanes.test.ts, groupe « liste des membres lue avant l'attente du verrou ».
- **Risque résiduel :** L'acceptation verrouille maintenant les personnes avant la structure pour éviter un interblocage avec la suppression de compte : raisonné, sans essai dédié.

#### D-06 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/shared/middlewares/errorHandler.ts, src/db/panne.ts
- **Défaut :** Une valeur que PostgreSQL refuse (caractère nul, nombre trop grand, date hors calendrier, choix inconnu) ou un lien vers une ligne absente donnait « Erreur interne » (500).
- **Reproduction :** GET /api/immo/listings?minSurface=2147483648 ou ?q=%00, sans compte. 95 couples route/valeur dans avant2.log.
- **Impact :** Tout robot peut remplir les journaux d'erreurs et déclencher de fausses alertes. Côté équipe, créer un produit dans une catégorie absente affiche « Erreur interne ».
- **Correction :** 400 INVALID_VALUE ou 409 LINKED_ITEM_MISSING, journalisé en avertissement. Commit 7070180.
- **Preuve :** tests/matrice-droits.test.ts, groupe « valeurs que la base ne sait pas lire » : en échec sur la candidate, vert après.
- **Risque résiduel :** Un vrai bogue du code qui produirait ces mêmes codes PostgreSQL sera en avertissement et non en erreur.

#### D-09 · P2 · wisal-backend · corrigé : API #89
- **Emplacement :** src/modules/geo/geocoding.routes.ts, PUT /api/admin/geo/settings
- **Défaut :** Tout membre de l'équipe, même simple « staff » ou rédacteur, peut changer le fournisseur de cartes et les plafonds Google, sans borne haute. Les autres réglages exigent can_manage_settings (super admin).
- **Reproduction :** Matrice : avec le seul rôle staff, la route n'est pas refusée (garde can_access_admin). La hausse réelle d'un plafond n'a pas été jouée : lue dans le schéma (nombre entier, minimum 0, aucun maximum).
- **Impact :** Dépense Google possible par erreur ou par un compte d'équipe peu privilégié compromis. Le geste est journalisé.
- **Correction :** can_manage_settings exigé sur PUT /api/admin/geo/settings ; restriction déclarée dans api.ruptures.json.
- **Preuve :** tests/maps.test.ts et tests/matrice-droits.test.ts ; échec sans la correction
- **Risque résiduel :** Aucun connu.

#### E1 · P2 · wisal-front · corrigé localement
- **Emplacement :** src/lib/query-client.ts
- **Défaut :** Hors ligne, une écriture attendait sans message, bouton occupé, puis partait seule au retour du réseau.
- **Reproduction :** Fiche immobilière, couper le réseau, « Envoyer ma demande », rétablir (coupures.mjs, j3.log).
- **Impact :** La personne ne sait pas que rien n'est parti ; une demande abandonnée part plus tard.
- **Correction :** Écritures en networkMode « always » : échec immédiat avec le message du formulaire.
- **Preuve :** src/lib/__tests__/envoi-message.test.tsx (« Écriture hors ligne ») : échoue sans la correction ; coupures.mjs dans Chrome.
- **Risque résiduel :** Les lectures gardent le mode par défaut : hors ligne, elles attendent le retour du réseau.

#### E2 · P2 · wisal-front · corrigé localement
- **Emplacement :** src/app/espace/messages/[id]/thread.tsx ; src/components/lab/order-detail.tsx ; src/lib/use-message-box.ts
- **Défaut :** Messagerie et messages d'un bon : Entrée répétée envoyait plusieurs fois le même message ; le texte écrit pendant l'envoi était effacé.
- **Reproduction :** Réseau lent, écrire, Entrée trois fois : 3 messages enregistrés (j3.log).
- **Impact :** Messages en double chez l'équipe ou le laboratoire, saisie perdue.
- **Correction :** Un envoi à la fois ; seul le texte parti est retiré du champ.
- **Preuve :** envoi-message.test.tsx (messagerie et bon) : échoue sans la correction ; coupures.mjs dans Chrome pour la messagerie.
- **Risque résiduel :** Bon de laboratoire prouvé par essai unitaire, pas dans Chrome.

#### E3 · P2 · wisal-front · corrigé localement
- **Emplacement :** src/lib/use-message-box.ts ; src/lib/api.ts ; src/lib/session-refresh.ts
- **Défaut :** Réponse perdue puis même message renvoyé : deux messages. L'API accepte une clé d'envoi, le site ne l'envoyait pas.
- **Reproduction :** perdue.mjs, dernier point : 2 messages identiques (j8.log).
- **Impact :** Doublons après une coupure.
- **Correction :** Clé d'envoi par message, la même au nouvel essai, seulement si l'API annonce qu'elle l'accepte.
- **Preuve :** envoi-message.test.tsx (« Réponse perdue ») : échoue sans la correction ; perdue.mjs vert (j10.log).
- **Risque résiduel :** D'autres routes de l'API acceptent la clé (invitation, nouvelle structure, nouvelle conversation) : le site ne l'y envoie pas.

#### E4 · P2 · wisal-front · corrigé localement
- **Emplacement :** src/lib/upload/send.ts
- **Défaut :** Envoi de pièce figé (financement, laboratoire) : attente sans fin, bouton de fin bloqué, pièce impossible à retirer.
- **Reproduction :** Bloquer POST /api/finance/requests/*/documents : écran encore bloqué après 150 s (j4.log).
- **Impact :** Dossier de financement impossible à terminer sans recharger.
- **Correction :** Envoi abandonné après deux minutes sans progrès ni réponse, avec le message existant.
- **Preuve :** src/lib/upload/__tests__/send.test.ts (« envoi figé ») : échoue sans la correction ; coupures.mjs dans Chrome (j7.log).
- **Risque résiduel :** Si l'API a reçu la pièce et que seule la réponse est figée, un nouvel essai peut l'enregistrer deux fois.

#### E5 · P2 · wisal-front et wisal-admin · corrigé localement
- **Emplacement :** site : src/lib/fuseau.ts, src/lib/academy/format.ts, src/lib/format.ts ; admin : src/lib/format.ts
- **Défaut :** Selon macOS, Node 22.24 et PostgreSQL du banc, le Maroc est à UTC+0 toute l'année depuis le 20/09/2026. Un navigateur aux données plus anciennes, comme le Chromium 149 du banc, ajoute une heure ; la fiche de formation a aussi une erreur d'hydratation.
- **Reproduction :** heures.mjs sur la version d'avant : session de 10:29 affichée 11:29 ; « 09:00 » saisi par l'organisme envoyé 08:00Z (j8.log).
- **Impact :** Participants convoqués à la mauvaise heure, sessions enregistrées une heure trop tôt.
- **Correction :** Dates à partir du 20/09/2026 1 h UTC lues en UTC, sur le site et dans l'admin.
- **Preuve :** src/lib/__tests__/fuseau.test.ts (site) et src/__tests__/heure-maroc.test.ts (admin) : échouent sans la correction ; heures.mjs 4/4.
- **Risque résiduel :** Date écrite en dur : à revoir si le Maroc change encore d'heure. Les champs de date de l'admin (publication programmée, « À la une », événements) utilisent l'heure du poste, non corrigée ni essayée.

#### E6 · P2 · wisal-admin · corrigé localement
- **Emplacement :** src/lib/labels.ts (PLATFORM_RELATIONS)
- **Défaut :** Le droit notifications_manager existe dans l'API mais n'était pas proposé dans « Équipe et rôles ».
- **Reproduction :** Équipe, « Inviter » : la liste des droits n'a pas « Notifications ».
- **Impact :** Droit impossible à donner depuis l'admin. Il pourrait aussi être perdu en modifiant un membre qui l'a : crainte tirée du code, non reproduite.
- **Correction :** Libellé « Notifications et e-mails » ajouté.
- **Preuve :** src/__tests__/droit-notifications.test.tsx : échoue sans la correction, sur l'absence du droit dans la liste.
- **Risque résiduel :** Le libellé est de moi, à valider.

#### E8 · P2 · wisal-backend · corrigé : API a85d48e, site c68f51e ; rejoué dans Chrome (1 puis 1)
- **Emplacement :** src/modules/lab/lab.routes.ts (POST /orders) et src/components/lab/order-form.tsx du site
- **Défaut :** Bon de laboratoire envoyé, réponse perdue, nouvel essai : deux bons créés.
- **Reproduction :** perdue.mjs, « Laboratoire, bon de travail avec pièce » : 1 puis 2 bons (j8.log, j10.log).
- **Impact :** Le laboratoire peut fabriquer deux fois le même travail.
- **Correction :** À faire : clé d'envoi sur cette route de l'API, puis envoyée par le formulaire du site.
- **Preuve :** perdue.mjs échoue aujourd'hui sur ce point.
- **Risque résiduel :** Entier tant que l'API n'est pas modifiée (hors de mes deux dossiers).

#### D3 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/server.ts
- **Défaut :** À SIGTERM, les connexions gardées ouvertes n'étaient jamais libres : l'API attendait 15 s puis sortait en code 1.
- **Reproduction :** pannes.mjs api-tuee sur le code d'avant : trois arrêts sur trois à 15 s, 11 connexions coupées, 4 demandes enregistrées sans réponse.
- **Impact :** À chaque mise en ligne : indisponibilité allongée et écritures coupées. Docker tue l'API à 10 s.
- **Correction :** Connection: close sur chaque réponse dès le signal, puis fermeture des connexions libres.
- **Preuve :** tests/arret-api.test.ts, rouge sans la correction ; sortie en 0,4 à 1,3 s, code 0
- **Risque résiduel :** Une connexion libre peut se fermer à l'instant où une requête y part. L'API reste injoignable 2,5 à 4 s pendant la relance.

#### D4 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/shared/email/mailer.ts, src/modules/emails/emails.worker.ts
- **Défaut :** Une panne de la base ou de la messagerie consommait les cinq essais d'un e-mail en deux minutes et demie. L'appel à Resend n'avait aucun délai.
- **Reproduction :** pannes.mjs postgres-long messagerie-longue sur le code d'avant : 50 accusés sur 61 et 20 sur 21 perdus.
- **Impact :** Accusés, reçus et alertes en attente perdus sans reprise automatique.
- **Correction :** Report sans compter d'essai (10 s à 5 min, pendant 23 h) ; appel abandonné après 20 s ; clé d'unicité inchangée. Un refus 4xx compte toujours.
- **Preuve :** tests/emails-attente.test.ts, trois essais rouges sans la correction ; les deux scénarios longs verts
- **Risque résiduel :** Au-delà de 23 h, l'e-mail passe en échec visible, à renvoyer depuis l'admin. Vrai Resend non essayé.

#### D5 · P2 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/leads/leads.service.ts
- **Défaut :** L'accusé du demandeur et l'alerte de l'équipe étaient créés après la validation de la demande.
- **Reproduction :** pannes.mjs (final2) : API tuée, 2 accusés manquants sur 217 ; PostgreSQL arrêté, 1 sur 178.
- **Impact :** Demande enregistrée sans accusé ni alerte à l'équipe avant le contrôle du délai.
- **Correction :** Accusé inscrit au journal des e-mails et notification de l'équipe écrite dans la transaction de la demande.
- **Preuve :** tests/demande-arret.test.ts, rouge sans la correction ; api-tuee deux fois et postgres-arrete sans aucun manquant (lead2)
- **Risque résiduel :** L'e-mail d'alerte à l'équipe part encore après la validation : il peut manquer, la notification dans l'admin reste.

#### PERF-1 · P2 · wisal-backend · corrigé : 125520d
- **Emplacement :** src/modules/leads/leads.service.ts, firstResponseStats, fonction group (`m.set(key(r), [...(m.get(key(r)) ?? []), r])`) ; présent aussi dans main et b85
- **Défaut :** Le regroupement par rubrique et par source recopie tout le tableau à chaque demande : coût quadratique, dans le processus unique de l'API. Pendant ce calcul, l'API ne répond à personne.
- **Reproduction :** GET /api/admin/crm/stats?from=2025-01-01&to=2026-12-31 avec une session d'équipe. 30 000 demandes : 550 ms ; 60 000 : 4,7 s ; 120 000 : 19,6 s. Pendant l'appel à 30 000 demandes, /health/live attend jusqu'à 449 ms (4 ms au repos). Regroupement seul, recopié à l'identique : 409 ms, 2,5 s et 13,2 s, contre moins de 5 ms avec un simple push et les mêmes groupes.
- **Impact :** Un membre de l'équipe ayant le droit CRM peut figer site et admin plusieurs secondes avec une longue période. L'admin ne propose que 7, 30 et 90 jours : à 30 000 demandes, 90 jours bloquent 62 ms. Le risque croît donc avec le volume, ou par un appel direct (aucune borne de période dans l'API).
- **Correction :** Non corrigé (lot de mesure). Ajouter au tableau existant (push) au lieu de le recopier ; borner éventuellement la période.
- **Preuve :** outils/regroupement.mjs → regroupement.txt ; outils/approfondir.mjs → approfondir/approfondir.json (« blocage », « croissance »)
- **Risque résiduel :** Même corrigé, toutes les demandes de la période sont chargées en mémoire : 119 ms de SQL pour 30 000.

#### PERF-2 · P2 · wisal-backend · corrigé : migration 0062
- **Emplacement :** src/db/schema.ts, table memberships : seule clé (user_id, organization_id) ; requêtes dans src/modules/admin-content/admin-accounts.service.ts, lignes 341 et 342
- **Défaut :** Aucun index ne commence par organization_id. Toute lecture des membres d'une structure parcourt la table entière, et l'export des structures le fait deux fois par ligne.
- **Reproduction :** GET /api/admin/accounts/organizations/export.csv avec 6 000 structures : 1 224 ms, dont 1 188 ms de SQL. Même requête avec un index sur memberships (organization_id), créé puis annulé : 1 170 → 13 ms. Lecture des membres d'une structure : 0,163 → 0,004 ms.
- **Impact :** Export admin lent, coût en structures × membres. Une lecture isolée reste rapide à ce volume, mais elle est faite dans beaucoup de modules et pour chaque suppression de structure (clé étrangère en cascade).
- **Correction :** Non corrigé : demande une migration, donc un accord. Index memberships (organization_id).
- **Preuve :** echelle-1/balayage.md ; approfondir/approfondir.json (« membres »)
- **Risque résiduel :** D'autres clés étrangères sans index sont listées dans approfondir.json ; effet non mesuré.

#### PERF-3 · P2 · wisal-backend · corrigé : 53e36c1 (8,5 → 0,7 ms par message, réponses identiques)
- **Emplacement :** src/modules/outbox/outbox.processor.ts, tuplesDepasses ; présent aussi dans main et b85
- **Défaut :** Pour chaque message, l'API déplie le JSON de tous les messages plus récents. Vider un arriéré coûte donc le carré de sa taille.
- **Reproduction :** Arriéré inséré, puis worker démarré : 500 messages à 249/s ; 5 000 à 161/s ; 20 000 à 38/s (16 536 encore en attente après 90 s). Durée moyenne de la requête : 0,33, 2,8 puis 19,9 ms.
- **Impact :** Après une longue panne d'OpenFGA ou une opération en masse, les droits (retraits compris) s'appliquent de plus en plus tard, et /health/ready peut déclarer l'API non prête au-delà de 300 s de retard. Sans effet au débit courant : 3 messages en attente au plus à 50 utilisateurs, et l'objectif de 5 000 en 5 min est tenu (36 s).
- **Correction :** Non corrigé. Pistes : une seule recherche des droits dépassés par lot, ou une clé de droit indexée ; à concevoir avec soin, car l'ordre des droits en dépend.
- **Preuve :** outils/approfondir.mjs → approfondir/approfondir.json (« outbox »)
- **Risque résiduel :** Le temps complet pour 20 000 messages n'a pas été mesuré (arrêt à 90 s).

#### PF-2 · P2 · wisal-platform · corrigé localement
- **Emplacement :** tools/extract.mjs (tâches et variables d'environnement)
- **Défaut :** L'API a déplacé ses tâches dans worker.jobs.ts et ses variables dans env.schema.ts ; l'outil ne les lisait plus et ne le disait pas.
- **Reproduction :** Avec les main du jour et les anciens outils, wisal audit donne « Tâches du worker : 4 (1) » au lieu de 29, et aucune variable lue ; fraicheur et validate ne le signalent pas.
- **Impact :** Rapports d'impact sans les tâches de fond (relances, paiements, purges) ; Resend, CMI et Google absents du schéma d'ensemble.
- **Correction :** Lecture de TACHES, du studio visuel, des mises en file « .ajouter » et de env.schema.ts ; fraicheur échoue si une tâche planifiée n'a pas de traitement trouvé. Commit c3080e3.
- **Preuve :** tools/tests/controles.test.mjs « tâches du worker… » : 22 sur 22 avec, 1 échec sans la correction d'extract.mjs.
- **Risque résiduel :** Lecture par expressions régulières : une autre réorganisation peut encore échapper, mais une tâche planifiée perdue est maintenant signalée.

#### PF-4 · P2 · wisal-front / wisal-backend · corrigé : 0fba783, 17edd16
- **Emplacement :** wisal-front #50 ; registre src/modules/content/content.registry.site-suite.ts
- **Défaut :** 13 clés de texte de #50 ne sont déclarées nulle part dans l'API : espace.profil.aucun_changement, form.immo.version_repere, form.immo.version_transaction_prix, form.immo.version_ville_position, site.commun.deux_versions (et _garder, _garder_nom, _la_votre, _reprendre, _reprendre_nom, _vide), site.commun.recharger, site.formation.texte_indisponible.
- **Reproduction :** Relever les clés tf('…') ajoutées par f50, puis les chercher dans b-candidate/src : 13 sur 52 absentes.
- **Impact :** Règle « rien en dur » (wisal-front/AGENTS.md:45) non respectée : ces textes ne devraient pas être modifiables dans l'admin (déduit du code, non essayé à l'écran). La CI du site est verte malgré cela.
- **Correction :** Déclarer ces 13 clés dans le registre de l'API, de préférence dans #85.
- **Preuve :** Aucun essai automatique ne compare les clés du site au registre ; à ajouter.
- **Risque résiduel :** Le texte par défaut du site s'affiche ; pas de blocage pour le visiteur.

#### PF-5 · P2 · wisal-backend · résolu dans la version réunie
- **Emplacement :** PR #83, #85 et #86, têtes GitHub
- **Défaut :** Les versions poussées ne se fusionnent pas ensemble : la candidate essayée repose sur des commits locaux.
- **Reproduction :** git merge-tree : #83 + #85 = 5 conflits (account.routes.ts, account.service.ts, admin-accounts.service.ts, admin-ops.routes.ts, payments.service.ts) ; #83 + #86 = 1 (docs/00-decisions.md).
- **Impact :** Fusionner les PR telles qu'elles sont sur GitHub donnerait un résultat différent de la candidate, avec une résolution refaite à la main.
- **Correction :** Pousser b83, b85 et b86 (décision du coordinateur), attendre une CI verte, puis fusionner dans l'ordre.
- **Preuve :** fusions.txt : aucun conflit entre les têtes locales, même arbre que la candidate avant ci/mesures.
- **Risque résiduel :** CI des nouveaux commits inconnue.

#### PF-6 · P2 · wisal-Deploy · résolu par la fusion de #83 avant Deploy
- **Emplacement :** dokploy/supervision/config.yaml:131-136 (main)
- **Défaut :** La sonde « openfga » demande checks.openfga dans /health/ready. L'API de main ne le renvoie pas : seule #83 l'ajoute.
- **Reproduction :** Recherche de « openfga » dans src/modules/health : aucun résultat sur main 61544e3, présent dans la candidate. Le commentaire du fichier annonce une sonde rouge avec une API plus ancienne.
- **Impact :** Déployer Deploy main avec une API sans #83 donnerait une alerte permanente.
- **Correction :** Mettre #83 en ligne avant ou avec cette supervision.
- **Preuve :** Lecture du code seulement ; Gatus non lancé.
- **Risque résiduel :** Disparaît avec l'ordre de fusion proposé.

#### PF-7 · P2 · wisal-Deploy · à faire : versions fixées après les fusions
- **Emplacement :** versions.env et versions-recette.env
- **Défaut :** Production et recette sont épinglées sur l'API a13995b du 20/12, 358 commits avant main. Elle n'a pas de env.schema.json : la CI de Deploy contrôle l'environnement en mode réduit.
- **Reproduction :** verifier-env-api.py avec a13995b : « contrôle des variables inconnues désactivé ».
- **Impact :** Une CI Deploy verte ne prouve pas que le compose convient à l'API qui sera livrée. Rien de la candidate n'est déployé par ces fichiers.
- **Correction :** Après les fusions : versions.sh proposer --recette, puis publier. Fichiers non touchés (interdit).
- **Preuve :** env/journal.txt : la candidate avec le compose #18 donne ENV_API_OK avec le contrôle complet.
- **Risque résiduel :** À refaire avec les commits finals.

#### RESTAU-3 · P2 · wisal-Deploy · corrigé localement
- **Emplacement :** dokploy/sauvegarde/sauvegarde.sh, boucle des destinations
- **Défaut :** Un échec sur la première destination (Storage Space) arrêtait le script avant la copie S3.
- **Reproduction :** Fichier config du dépôt abîmé et destination S3 réglée : arrêt sur le premier dépôt, aucun appel S3.
- **Impact :** La seconde copie n'est plus faite au moment où elle est la plus utile.
- **Correction :** Chaque destination est traitée à part ; la nuit reste un échec (code 1, alerte, pas de témoin).
- **Preuve :** tester-sauvegarde.sh, section « 9 ter », faux S3 local : KO avec les scripts d'origine, ok corrigés.
- **Risque résiduel :** Le faux S3 refuse tout : on prouve que la copie est tentée, pas une copie S3 réussie.

#### RESTAU-4 · P2 · wisal-backend · corrigé : f12121a, tests/textes-legaux-commande.test.ts (échoue sans)
- **Emplacement :** scripts/seed-legal.ts
- **Défaut :** À la première exécution (textes créés), le script affiche SEED_LEGAL_OK puis ne se termine jamais : la connexion Redis du producteur de files reste ouverte.
- **Reproduction :** Base sans textes légaux, puis node dist/scripts/seed-legal.js dans le conteneur api : plus de 10 minutes, puis code 124 avec une limite de 40 s ; la connexion encore ouverte est celle de Redis (legal.log). Une relance sans création se termine en 1 s.
- **Impact :** Étape 4 du premier déploiement : le terminal reste bloqué. Les textes sont bien publiés.
- **Correction :** Appeler fermerProducteur() après closeSiteQueue(). Essayé sur une copie du script compilé, non appliqué : dépôt hors de ce lot.
- **Preuve :** legal2.log : code 0 en 2 s avec l'appel ajouté.
- **Risque résiduel :** Les autres scripts qui mettent en file n'ont pas été passés en revue.

#### ARG-5 · P3 · wisal-backend · ouvert
- **Emplacement :** src/modules/emails/emails.service.ts (quotaDecision, recordSent)
- **Défaut :** Le plafond d'e-mails est lu avant l'envoi et compté après. Des envois simultanés passent donc ensemble au-delà du plafond.
- **Reproduction :** .wisal-test/resultats/m-argent/quota.test.ts : plafond 5, dix envois ensemble, 8 envoyés.
- **Impact :** Léger dépassement, limité au nombre d'envois simultanés du worker (10 au plus). Le compteur reste juste. Si Resend refuse, l'e-mail est reporté, sauf les codes.
- **Correction :** Non corrigé. Possible : réserver une place dans le compteur avant l'envoi et la rendre en cas d'échec, ou régler le plafond 10 sous la limite de Resend.
- **Preuve :** Sonde non versée au dépôt.
- **Risque résiduel :** Quelques e-mails au-delà du plafond réglé, à chaque fois qu'il est atteint.

#### D-07 · P3 · wisal-backend · corrigé localement
- **Emplacement :** src/shared/middlewares/rateLimit.ts, authLimitKey
- **Défaut :** À la seconde étape de connexion, un champ email ajouté au corps donnait un compteur neuf à chaque envoi.
- **Reproduction :** tests/rate-limit-auth.test.ts, nouvel essai : 3e envoi accepté au lieu de 429 sur la candidate (avant2.log).
- **Impact :** Faible : /auth/login/resend ne valide pas son corps, mais le délai de 60 s entre deux codes tient toujours.
- **Correction :** Le compte du défi signé passe avant l'e-mail du corps. Commit 2c6182a.
- **Preuve :** tests/rate-limit-auth.test.ts, « un email différent dans chaque envoi ne donne pas un compteur neuf ».
- **Risque résiduel :** La connexion par mot de passe reste limitée par couple IP et adresse, sans plafond par compte toutes IP confondues ; un appareil inconnu doit en plus fournir un code.

#### D-08 · P3 · wisal-backend · corrigé localement
- **Emplacement :** src/modules/auth/auth.service.ts, register
- **Défaut :** Inscription envoyée plusieurs fois en même temps : 500 pour les envois suivants.
- **Reproduction :** tests/acces-simultanes.test.ts sur la candidate : [202, 500, 500] (avant.log).
- **Impact :** « Erreur interne » sur un double clic, alors que le compte est créé ; la réponse différait aussi de la réponse générique.
- **Correction :** Le conflit sur l'adresse rend la réponse générique. Commit 0ac5dfe.
- **Preuve :** tests/acces-simultanes.test.ts, « inscription envoyée deux fois en même temps ».
- **Risque résiduel :** Aucun connu.

#### D-10 · P3 · wisal-backend · décision requise
- **Emplacement :** src/modules/auth/session.service.ts, REFRESH_REPLAYS_PER_DAY
- **Défaut :** Le site et l'admin partagent la session mais pas leur verrou de renouvellement. Deux renouvellements au même instant comptent comme une réponse perdue ; au 4e en 24 h, toute la connexion est fermée.
- **Reproduction :** Le 4e rejeu qui révoque est prouvé par session-renouvellement.test.ts. Le cas site et admin ouverts ensemble vient de la lecture de m-admin/src/lib/session-refresh.ts ; sa fréquence réelle n'est pas mesurée.
- **Impact :** Déconnexion possible, sans doute rare, d'un membre de l'équipe qui garde les deux ouverts.
- **Correction :** Non corrigé : la limite de 3 est une décision de sécurité (B5, E1). Pistes : ne pas compter un rejeu arrivé en moins d'une seconde, ou relever la limite pour l'équipe.
- **Preuve :** Aucun nouvel essai.
- **Risque résiduel :** À observer en préproduction dans le journal d'audit : action auth.refresh_replay_limit.

#### E7 · P3 · wisal-admin · corrigé localement
- **Emplacement :** src/app/globals.css ; src/app/(admin)/cms/tags/page.tsx ; src/components/providers.tsx ; src/lib/brand.ts
- **Défaut :** Pages plus larges que l'écran (Tags 743 px et Médiathèque 405 px pour 390 ; Paiements 1494 px pour 1360), noms de tags écrits une lettre par ligne, exemples de champ à 1,63:1 de contraste.
- **Reproduction :** visuel.mjs (j5.log, j10.log), capture de /cms/tags.
- **Impact :** Page qui glisse de côté, texte difficile à lire.
- **Correction :** Filtres et barres de tableau à la ligne, colonnes des tags revues, couleur plus foncée pour les exemples et le fil d'Ariane.
- **Preuve :** largeur.mjs 4/4 (j13.log de ce passage : essais/112241-largeur). Pas d'essai unitaire ; colonne des tags non revue sur capture.
- **Risque résiduel :** Faible.

#### E9 · P3 · wisal-backend · corrigé avec un compte (a85d48e) ; ouvert pour un signalement sans compte
- **Emplacement :** POST /api/alerts et POST /api/immo/listings/:id/report
- **Défaut :** Même cas pour une alerte de recherche et un signalement : deux enregistrements.
- **Reproduction :** perdue.mjs : 1 puis 2 (j10.log).
- **Impact :** Alerte en double pour la personne, signalement en double pour la modération.
- **Correction :** À faire : rejoindre l'alerte ou le signalement identique, ou clé d'envoi.
- **Preuve :** perdue.mjs échoue aujourd'hui sur ces deux points.
- **Risque résiduel :** Gêne limitée.

#### E10 · P3 · wisal-admin et wisal-front · site corrigé (49850a6) ; admin : voir ADM
- **Emplacement :** Écrans à tableau de l'admin ; site : /espace/notifications et /espace/pro au bureau
- **Défaut :** Admin : aucun titre h1, filtres sans libellé lu, tableaux défilants hors du clavier, contrastes de 1,8 à 3,4:1 sur des étiquettes et liens, décalages de page jusqu'à 0,44. Site : CLS 0,230 et 0,219 sur deux pages de l'espace.
- **Reproduction :** visuel.mjs (j10.log, j13.log).
- **Impact :** Admin difficile avec un lecteur d'écran, contenu qui bouge au chargement.
- **Correction :** Non faite : chantier d'ensemble, une partie vient des composants Ant Design.
- **Preuve :** visuel.mjs échoue aujourd'hui sur ces points.
- **Risque résiduel :** À décider : niveau d'accessibilité attendu pour l'outil interne.

#### E11 · P3 · wisal-front · corrigé : d18873f
- **Emplacement :** src/components/supply/checkout.tsx
- **Défaut :** Commande enregistrée mais réponse perdue : le site annonce une connexion impossible, et la personne reste sur /supply/panier sans confirmation.
- **Reproduction :** perdue.mjs, « Fournitures, commande sans compte » : une seule commande, page restée sur /supply/panier (j10.log).
- **Impact :** La personne peut croire que sa commande n'est pas passée.
- **Correction :** Non faite : dire que la commande est peut-être passée et renvoyer vers le suivi.
- **Preuve :** Aucun essai dédié ; constat lu dans perdue.mjs, qui vérifie seulement l'absence de doublon.
- **Risque résiduel :** Pas de double commande constatée.

#### D6 · P3 · wisal-backend · corrigé localement
- **Emplacement :** src/shared/storage/storage.ts
- **Défaut :** Stockage en lecture seule, absent ou plein : 500 « Erreur interne » pour les photos, et pour les documents hors disque plein.
- **Reproduction :** pannes.mjs stockage sur le code d'avant.
- **Impact :** Message trompeur, compté comme une erreur interne.
- **Correction :** 503 STORAGE_FULL avec le message déjà prévu ; la vraie cause est au journal.
- **Preuve :** tests/stockage/indisponible.test.ts, rouge sans la correction ; pannes.mjs stockage
- **Risque résiduel :** Le code STORAGE_FULL sert aussi à la lecture seule et au volume absent.

#### D7 · P3 · wisal-backend · corrigé localement
- **Emplacement :** src/shared/jobs/redis.ts, src/worker.ts
- **Défaut :** Redis arrêté : piles d'erreurs brutes en continu, hors du format structuré.
- **Reproduction :** pannes.mjs redis-arrete sur le code d'avant : 592 lignes hors JSON dans le worker pendant une courte panne.
- **Impact :** Journaux noyés pendant l'incident.
- **Correction :** Même erreur journalisée une fois par minute et par connexion, en JSON.
- **Preuve :** Contrôle « journal structuré, sans déluge » de pannes.mjs : 0 ligne hors JSON (b2, lead2). Pas d'essai unitaire.
- **Risque résiduel :** Aucun connu.

#### D8 · P3 · wisal-deploy · corrigé : 2d2f3c5
- **Emplacement :** dokploy/docker-compose.yml, service api
- **Défaut :** Pas de stop_grace_period pour l'API : Docker la tue après 10 s, alors qu'elle s'accorde 15 s et qu'un PDF peut demander plus.
- **Reproduction :** Lecture du compose : seule la section worker en a un (35 s). Non exécuté.
- **Impact :** Un gros envoi en cours pendant une mise en ligne est coupé.
- **Correction :** Ajouter stop_grace_period: 20s au service api. Non fait : hors de mon dossier.
- **Preuve :** Aucun
- **Risque résiduel :** Faible depuis D3 : l'arrêt dure environ une seconde hors gros envoi.

#### D9 · P3 · wisal-backend · décision requise
- **Emplacement :** src/db/client.ts (10 connexions, délai de 10 s)
- **Défaut :** Une table verrouillée longtemps occupe toutes les connexions : les pages sans rapport attendent aussi.
- **Reproduction :** pannes.mjs requete-lente : verrou exclusif sur leads et 30 demandes ; page publique en 18 s, profil en 28 s, demandes en 503 jusqu'à 28,9 s.
- **Impact :** Site très lent pendant un verrou exclusif prolongé (console SQL, maintenance). Retour seul ensuite.
- **Correction :** Non corrigé : un lock_timeout court ou un groupe de connexions à part changerait aussi les attentes voulues entre écritures.
- **Preuve :** pannes.mjs requete-lente (borne du script fixée à 31 s pour 30 demandes)
- **Risque résiduel :** Inchangé.

#### PERF-4 · P3 · wisal-backend · corrigé : migration 0062
- **Emplacement :** src/db/schema.ts, index de listings ; filtre lower(city) dans src/modules/listings/listings.service.ts, filterConditions
- **Défaut :** Le filtre par ville, le plus courant, n'a pas d'index adapté : il lit toutes les annonces en ligne de la rubrique.
- **Reproduction :** npx tsx e2e/mesures/plans.mts, piste « rubrique, lower(ville) et date » : SQL de l'immobilier 20,0 → 2,5 ms, emploi 12,2 → 2,0 ms, cession 6,2 → 1,1 ms, à 50 000 annonces.
- **Impact :** Processeur de PostgreSQL gaspillé sur une route très demandée. Les objectifs restent tenus : p95 48,8 ms à 50 utilisateurs sur cette machine.
- **Correction :** Non corrigé : migration, donc accord. Index partiel (rubric, lower(city), published_at desc, id desc) where status = 'published'.
- **Preuve :** echelle-1/plans.md, tableau « Avec et sans index »
- **Risque résiduel :** Coût de l'index à l'écriture non mesuré.

#### PERF-5 · P3 · wisal-backend · ouvert
- **Emplacement :** e2e/mesures/comparer.mjs et e2e/e2e-env.mjs (WORKER_LOG lu une seule fois à l'import)
- **Défaut :** L'outil de comparaison échoue dès qu'une route de l'équipe est demandée : au deuxième passage, il cherche le code de connexion dans le journal du premier.
- **Reproduction :** MESURES_ROUTES='CRM : liste' VERSION_A=b85 VERSION_B=candidate node e2e/mesures/comparer.mjs, outil non modifié → code 1, « code introuvable pour equipe.… dans …/0/worker.log ».
- **Impact :** Aucune comparaison possible des écrans CRM et admin avec le workflow « Mesures ». Les routes par défaut (texte et suggestions) fonctionnent.
- **Correction :** Non corrigé dans le dépôt. Contourné dans outils/comparer-lot.mjs par un lien fixe repointé à chaque passage.
- **Preuve :** comparaison/journal-outil-du-depot.log ; outils/preuve-outil-comparer-equipe.log
- **Risque résiduel :** Aucun effet sur le produit. L'outil ne neutralise pas non plus l'encart « À la une » de cession et d'emploi : de faux écarts y sont possibles.

#### PERF-6 · P3 · wisal-backend · ouvert
- **Emplacement :** src/modules/search/search.service.ts, suggestTitles, étape 2 (similarWords avec seuil relevé) ; propre à #86
- **Défaut :** Certaines saisies sont plus lentes qu'avant l'optimisation : « assis » prend 86 ms au lieu de 22.
- **Reproduction :** GET /api/search/suggest?q=assis, seul, échelle 1 : médiane 22,2 → 85,8 ms contre main, et 23,0 → 87,4 ms contre b85. Écart stable dans les deux comparaisons.
- **Impact :** Limité : réponse identique, sous l'objectif de 200 ms, et suggestions plus rapides dans l'ensemble (médiane × 0,29). C'est la seule des 8 saisies mesurées qui ralentit.
- **Correction :** Non corrigé. Cause probable, non prouvée : l'index trigramme rend beaucoup d'annonces d'emploi, hors des rubriques suggérées, qu'il faut revérifier.
- **Preuve :** comparaison/comparaison-main.md et comparaison-b85.md, tableau « Par adresse, seul »
- **Risque résiduel :** D'autres débuts de mots fréquents dans les offres d'emploi peuvent réagir de même ; seules 8 saisies ont été chronométrées.

#### PERF-7 · P3 · wisal-backend · ouvert
- **Emplacement :** src/modules/equip/equip.service.ts, lignes 157 à 163 (prix calculé par sous-requête) ; /api/admin/journal (compte par neuf ILIKE niés) ; /api/admin/content/listings
- **Défaut :** Des listes recalculent ou parcourent toute la table à chaque affichage : prix d'équipement calculé pour chaque produit dans le filtre et le tri, compte complet du journal, pages lointaines.
- **Reproduction :** Appels seuls, échelle 1 : /api/equip/products?minPrice=1000&maxPrice=50000&sort=price_desc 248 ms (6 000 produits) ; /api/admin/content/listings?limit=20&offset=40000 190 ms ; /api/admin/journal 96 ms (40 000 lignes).
- **Impact :** Acceptable aujourd'hui, mais croît avec le catalogue et le journal. La route d'équipement est publique.
- **Correction :** Non corrigé. Pistes : lire les coefficients une fois par jointure ; total plafonné ou estimé pour le journal.
- **Preuve :** echelle-1/balayage.{md,json}
- **Risque résiduel :** Non mesuré sous charge.

#### PF-3 · P3 · wisal-platform · corrigé localement
- **Emplacement :** tools/impact.mjs
- **Défaut :** « wisal impact "migration 0061" » rendait un rapport vide, code 0, sans dire que la migration est absente de la référence.
- **Reproduction :** ./wisal impact "migration 0061" avant c3080e3 : 2 éléments UNKNOWN.
- **Impact :** Un rapport vide peut être lu comme « aucun impact ».
- **Correction :** Une migration nommée par son numéro part de ses tables ; absente, elle est signalée. Commit c3080e3.
- **Preuve :** tools/tests/controles.test.mjs « impact d'une migration nommée »
- **Risque résiduel :** Le code de sortie reste 0 quand rien n'est reconnu.

#### PF-8 · P3 · wisal-Deploy · corrigé : 2d2f3c5
- **Emplacement :** dokploy/docker-compose.yml, x-backend-env (main et #18)
- **Défaut :** EMAIL_RATE_PER_SECOND, ajoutée par #86, n'est ni dans le compose, ni dans les env.exemple, ni dans le guide.
- **Reproduction :** Recherche de EMAIL_RATE dans d18 : aucun résultat ; verifier-env-api.py ne signale pas une variable facultative absente.
- **Impact :** La cadence reste à 5 par seconde : la régler dans Dokploy n'aurait aucun effet.
- **Correction :** L'ajouter au compose, aux deux env.exemple et au guide § 8, après #86.
- **Preuve :** Aucun à ce jour.
- **Risque résiduel :** Faible : le défaut de 5 est sous la limite de 10 citée dans le code.

#### ST-1 · P3 · wisal-backend · corrigé : a85d48e
- **Emplacement :** AGENTS.md:8 ; src/worker.ts:26
- **Défaut :** Documentation périmée : « Quatre dépôts privés » ; le commentaire de worker.ts annonce « plus tard » des relances et alertes déjà en place.
- **Reproduction :** gh repo view : les cinq dépôts sont PUBLIC.
- **Impact :** Un contributeur peut croire que le code n'est pas visible et y écrire une donnée sensible.
- **Correction :** Corriger la phrase et le commentaire.
- **Preuve :** Sans objet
- **Risque résiduel :** Aucun

#### ST-2 · P3 · wisal-Deploy · corrigé : 2d2f3c5
- **Emplacement :** AGENTS.md:31
- **Défaut :** Impose une CI locale par /home/claude/tools-ci/ci-local.sh, chemin hors du dépôt, « tant qu'Actions est bloqué ». Actions tourne.
- **Reproduction :** gh pr checks 18 : contrôles exécutés le 24/12.
- **Impact :** Consigne impossible à suivre.
- **Correction :** Retirer ou réécrire la règle.
- **Preuve :** Sans objet
- **Risque résiduel :** Aucun

#### ST-3 · P3 · wisal-backend · ouvert
- **Emplacement :** leads.service.ts:949 staffIdsExist ; payments.service.ts:90 formForPending ; crm-labels.service.ts:78 leadHasLabel ; supply.schema.ts:127 ORDER_TRANSITIONS ; geo.normalize.ts:39 containsArabic
- **Défaut :** Code mort : 14 exports de src/ ne sont cités nulle part ailleurs, essais compris.
- **Reproduction :** Recherche du mot entier dans le dépôt : une seule mention pour les cinq cités.
- **Impact :** ORDER_TRANSITIONS et formForPending font croire à des règles de commande et de paiement appliquées là.
- **Correction :** Supprimer après relecture.
- **Preuve :** tsc et suite complète après suppression
- **Risque résiduel :** Un usage par nom calculé échapperait à la recherche.

#### ST-4 · P3 · wisal-front / wisal-admin · site corrigé (35689e0)
- **Emplacement :** front : maps/use-map-viewport.ts (fichier entier), lib/rubrics.ts:24 PRIMARY_NAV, lib/tags/data.ts:36 getTagSitemap ; admin : query-state.tsx:31 isForbidden
- **Défaut :** Code mort dans le site et l'admin.
- **Reproduction :** Une seule mention de chaque nom dans son dépôt ; use-map-viewport n'est importé nulle part.
- **Impact :** Entretien inutile.
- **Correction :** Supprimer.
- **Preuve :** tsc et build
- **Risque résiduel :** Faible

#### ST-5 · P3 · wisal-front · ouvert
- **Emplacement :** src/components/publish/publish-wizard.tsx:41
- **Défaut :** PublishWizard fait 550 lignes dans une seule fonction ; 22 fonctions du site dépassent 150 lignes.
- **Reproduction :** Mesure par l'analyseur TypeScript.
- **Impact :** Écran central (publication, saisie gardée) difficile à relire et à corriger sans régression.
- **Correction :** Découper par étape, hors de cette mission.
- **Preuve :** Essais existants du formulaire
- **Risque résiduel :** Aucun à court terme

#### ST-6 · P3 · wisal-admin · ouvert
- **Emplacement :** src/app/(admin)/cms/pages/[id]/page.tsx:39
- **Défaut :** CmsEditor fait 396 lignes ; 10 fonctions de l'admin dépassent 150 lignes.
- **Reproduction :** Mesure par l'analyseur TypeScript.
- **Impact :** Brouillon, conflits et publication mêlés dans une seule fonction.
- **Correction :** Séparer lecture, enregistrement et affichage.
- **Preuve :** page-edition.test.tsx
- **Risque résiduel :** Aucun à court terme

#### ST-7 · P3 · wisal-platform · ouvert
- **Emplacement :** tools/extract.mjs, routeurs
- **Défaut :** L'audit compte « routeurs non montés : 1 » : c'est health.routes.ts, bien monté dans app.ts mais créé par une fonction. Les routes /health manquent donc au registre.
- **Reproduction :** index.json, unmountedRouters : health.routes.ts#router ; app.ts contient app.use('/health', healthRouter).
- **Impact :** Fausse alerte et registre des routes incomplet.
- **Correction :** Suivre « const x = createX() ».
- **Preuve :** À écrire
- **Risque résiduel :** Aucun pour les applications

#### RESTAU-5 · P3 · wisal-Deploy · corrigé localement
- **Emplacement :** dokploy/sauvegarde/Dockerfile
- **Défaut :** ARG TARGETARCH=amd64 l'emporte sur l'architecture donnée par BuildKit : image arm64 contenant restic amd64.
- **Reproduction :** Construire sur arm64 : restic version affiche linux/amd64.
- **Impact :** Aucun sur un serveur amd64 ; émulation ou panne sur arm64.
- **Correction :** ARG TARGETARCH sans valeur par défaut.
- **Preuve :** Après reconstruction : linux/arm64. Pas d'essai automatique ajouté.
- **Risque résiduel :** Une construction sans BuildKit s'arrêterait avec « architecture non prise en charge ».

#### RESTAU-6 · P3 · wisal-Deploy · corrigé localement
- **Emplacement :** dokploy/sauvegarde/restaurer.sh, action fichiers
- **Défaut :** Si restic échouait en route, le script s'arrêtait avant de rétablir le propriétaire et sans message propre.
- **Reproduction :** Lecture du code. Observé seulement après un arrêt brutal : 33 éléments hors uid 1000.
- **Impact :** Des fichiers peuvent rester illisibles pour l'API jusqu'à la relance.
- **Correction :** Propriétaire rétabli même en échec, message « EN PARTIE » et consigne de relancer.
- **Preuve :** Aucun essai propre à cette branche. Un kill -9 laisse toujours des fichiers hors uid 1000 ; la relance les corrige (pannes3.log C).
- **Risque résiduel :** Message d'échec partiel non exercé.

#### RESTAU-7 · P3 · wisal-Deploy · corrigé : 24e41fa
- **Emplacement :** dokploy/sauvegarde/sauvegarde.sh, échantillon hebdomadaire
- **Défaut :** Les noms de fichiers avec espace sont coupés (awk $NF), donc jamais comparés.
- **Reproduction :** Fichier « cv nom é عربي.pdf » : la liste donne « عربي.pdf », ignoré sans message.
- **Impact :** Faible : contrôle par échantillon seulement ; ces fichiers sont bien sauvegardés et restaurés.
- **Correction :** Lire le chemin entier au lieu du dernier champ.
- **Preuve :** Observé dans la pile (« ABSENT: عربي.pdf »).
- **Risque résiduel :** Aucun sur la sauvegarde elle-même.

#### Défauts trouvés par les relecteurs indépendants

| Réf. | Priorité | Défaut | État |
|---|---|---|---|
| N-01 à N-09 | P1 (N-05, N-06), P2, P3 (N-08) | Défauts de concurrence sur comptes, membres et invitations, trouvés par la contre-expertise du lot droits. | corrigés : ab33f9c, 94b5537, 78a94c1 |
| ARG-P0-bis | P0 | Le client pouvait renommer « amount » un champ signé (code pays 504) : payer 504 MAD une commande de 4 000 MAD. | corrigé : a01d3d8 |
| ARG-P1-bis | P1 | Un rappel de la banque avec HASHPARAMSVAL était refusé : tous les paiements par carte auraient échoué avec un CMI qui envoie ce champ. | corrigé : a01d3d8 ; à confirmer en mode test du CMI |
| REL-P2-1 | P2 | Personne partie : suppression définitive d’une annonce reprise par la structure. | corrigé : 125520d, tests/reunion-lots.test.ts |
| REL-P2-2 | P2 | Inscription payée : la reprise après un arrêt doublait la demande ou perdait les e-mails. | corrigé : 125520d |
| REL-P2-3 | P2 | Un geste de l’équipe pendant la suppression d’un compte rétablissait ses données. | corrigé : 125520d |
| REL-P3 | P3 | Trois interblocages, une demande et une structure créées pendant la suppression d’un compte, image de partage supprimée au même instant. | corrigés : 125520d |
| CHARGE-1 | P2 | L’API fermait une connexion inactive après 5 s, Traefik la réutilise jusqu’à 90 s : un envoi au mauvais instant recevait une erreur 502. Trouvé par la montée en charge (2 coupures sur 15 715). | corrigé : API #89, tests/arret-api.test.ts ; aucune erreur ensuite sur 86 869 requêtes |
| PROD-1 | P2 | Les reventes de matériel d’un compte supprimé restaient en ligne, sans vendeur. | corrigé : API #89, tests/compte-photos.test.ts |
| PROD-2 | P3 | Annonce ou revente dans la corbeille, compte supprimé, puis restaurée par l’équipe : revenait en ligne. | corrigé : API #89 |
| RUN-1 | P2 | tester-runner.sh ne connaissait pas les parcours appelés : la CI de Deploy serait devenue rouge à la mise à jour des versions. | corrigé : 91f54ed, contrôle négatif joué |


### Limites structurelles relevées, sans refonte
- Fonctions très longues : assistant de publication du site (550 lignes), éditeur de pages de l'admin (396).
- Une dizaine de fonctions sans usage dans l'API (ST-3).
- Une seule instance de l'API et une seule base : le processeur est la première limite sous charge (celui de PostgreSQL dans la montée en charge, section D).

### Recherche de solutions open source
Aucune nouvelle brique retenue. Les limites trouvées se corrigeaient dans le code ou avec PostgreSQL déjà en place. Aucune dépense engagée.

## D. Performance

Mesures de ce poste (base, API, tâches de fond et générateur de charge sur la même machine) : elles comparent des versions, elles ne prédisent pas la production. Données fictives : 50 000 annonces, 30 000 demandes.

| Mesure | 5 util. | 20 util. | 50 util. | 50 sans pause |
|---|---|---|---|---|
| Débit (requêtes/s) | 9,0 | 37,6 | 93,1 | 207 |
| Moyenne (ms) | 38,7 | 25,3 | 26,6 | 241 |
| Médiane (ms) | 25,0 | 11,8 | 13,2 | 237 |
| p95 (ms) | 112 | 87,4 | 87,8 | 486 |
| p99 (ms) | 150 | 135 | 139 | 732 |
| Erreurs | 0 | 0 | 0 | 0 |
| Processeur API (% d'un cœur) | 10,8 | 19,6 | 38,6 | 102 |
| Mémoire API au plus (Mo) | 220 | 236 | 259 | 298 |

- **Avant et après, à 20 utilisateurs (p95) :** tri du CRM par délai 602 → 124 ms ; suggestions 200 → 96 ; recherche avec faute 271 → 111. Réponses identiques sur 740 adresses.
- **Après ces mesures :** file des droits 8,5 → 0,7 ms par message avec 20 000 messages en attente ; statistiques du CRM qui ne figent plus l'API (non remesuré sous charge) ; index par ville et par structure.
- **Montée en charge** (machine GitHub de 4 cœurs, tout ensemble, API à 1 Go, deux minutes par palier au volume de la première année) :

| Utilisateurs, 5 000 annonces | Requêtes/s | p50 (ms) | p95 | p99 | Erreurs |
|---|---|---|---|---|---|
| 50 | 97 | 10 | 56 | 87 | 0 |
| 100 | 187 | 21 | 113 | 195 | 0 |
| 200 | 218 | 407 | 774 | 1 093 | 0 |
| 400 | 215 | 1 368 | 2 448 | 3 132 | 0 |

  Avec 50 000 annonces : plafond à 72 requêtes/s, p95 de 838 ms à 50 utilisateurs et 1 975 ms à 100, aucune erreur. La limite est le processeur de PostgreSQL. À refaire sur le vrai serveur : workflow « Mesures », `montee`.
- **Endurance :** une heure à 50 utilisateurs sur le code final, 285 601 requêtes (79 par seconde), p95 de 520 ms, p99 de 860 ms, aucune erreur. Mémoire de l'API de 216 à 230 Mo, stable sur les vingt dernières minutes ; worker de 171 à 174 Mo hors tâches périodiques, 190 au plus haut.
- **E-mails :** cadence tenue à 4,91 par seconde pour 5 demandés, reprise en 1 s après un arrêt brutal, aucun double.
- **Restent lents, acceptables aujourd'hui :** liste d'équipement triée par prix (248 ms), page 2 000 des annonces dans l'admin (190 ms).

## E. Sécurité

- **Accès :** toutes les routes essayées avec chaque rôle, et les identifiants d'un compte présentés par un autre. Prix masqué cherché dans les réponses des 295 routes de lecture, pour 9 profils.
- **Sessions :** renouvellement simultané, rejeu, révocation, changement et réinitialisation de mot de passe, double authentification.
- **OpenFGA :** anciens messages, retraits et octrois simultanés, arrêt puis retour. Jamais d'accès accordé par défaut ; refus 503 en 6 secondes au plus.
- **Fichiers :** PDF piégés, bombes, tronqués ; 90 vérifications.
- **Dépendances :** `npm audit --omit=dev` de l'API sans vulnérabilité. **Secrets :** gitleaks en CI ; deux alertes passées du site étaient des jetons inventés pour des essais.
- **Isolation :** bases sur un réseau interne, aucun port publié, conteneurs sans droits, système de fichiers en lecture seule.
- **Antivirus :** vrai ClamAV, image de production : EICAR nu, dans un .docx et dans un PDF, 50 Mo, dix envois ensemble ; l'API refuse le CV infecté.
- **Certificats et routage :** vrai Traefik, fichiers de production, autorité d'essai de Let's Encrypt : 12 noms, renouvellement, panne de l'autorité, refus, débit. Rejoué à chaque PR de Deploy.
- **Limites :** pas de test d'intrusion externe, politique de sécurité du site avec scripts en ligne autorisés (contrainte de Next.js, documentée).

## F. État des PR et des commits

Versions essayées ensemble :

| Dépôt | Branche | Commit essayé | Commit de `main` (pointeur du sous-module) |
|---|---|---|---|
| wisal-backend | correctif/avant-production | `61ce8706e4c527d2efa32d0074f238bcbe57e369` | `0cec01eb785b03a202929901ed4aabd875404727` |
| wisal-front | refonte/accueil-et-cartes | `16a91d222c33016dd9bc69db4435399174be355b` | `49519d5e762b11b4ac3444f46c74b263e0ebfa3a` |
| wisal-admin | refonte/icones-cartes | `08d38d70de84d6d1a8a8ce7fe5da67ff508c1d74` | `0c50ad501e5a63df4b1b3ea7e038e34a0e71aa57` |
| wisal-Deploy | correctif/essais-reels | `8fa9e31c9d39a2e697c2478fc0f6409fe45db1c8` | `726148e58c6a13d6fdb896841c9cc44907d6684e` |

- **PR fusionnées, dans l'ordre :** API #83, #85, #86, #87 (validation), #88 (accueil), #89 (avant la production) ; site #50, #51 ; admin #48, #49 ; Deploy #18, #19 (versions), #20 (essais réels), #21 (recette). Par « merge commit », `main` vert entre deux fusions d'un même dépôt.
- **Dépendances :** l'admin a besoin de #85 ; Deploy a besoin de #83 (sonde OpenFGA, délai de base).
- **Migrations :** 0061 (contraintes, clés d'envoi), 0062 (trois index), 0063 (accueil livré, seulement s'il n'a jamais été modifié). Retour arrière écrit et essayé pour les trois.
- **CI :** `main` était verte dans les cinq dépôts avant les fusions. Les rouges de #83, #86 et Deploy #18 sont expliqués et corrigés.

- **Après les fusions :** toutes ces PR sont fusionnées, plus aucune en attente de cette mission. La CI de `main` est verte après chaque fusion. Le code de `main` est identique, fichier pour fichier, à celui qui a été essayé ; dans Deploy, seuls `versions-recette.env` et une phrase du guide ont changé ensuite.
- **Recette :** `versions-recette.env` désigne les trois commits de `main` ci-dessus. Les anciennes versions qu'il désignait avaient une CI rouge. `versions.env` (production) n'a pas été touché : il se remplit depuis la recette une fois celle-ci validée (`versions.sh proposer --depuis-recette`).
- **Serveur :** aucun déploiement n'a eu lieu.

## G. Procédure de reproduction

Depuis `wisal-platform`, les cinq dépôts côte à côte. Commandes jouées le 26/12/2026.

```sh
# Préparation : outils, Colima, services et bases de test (relançable)
scripts/wisal-test-bootstrap.sh --check
scripts/wisal-test-bootstrap.sh --setup

# Suite complète d'un dépôt sous Linux : lint, types, essais unitaires et d'intégration, build
scripts/banc/suite.sh ../wisal-backend 3
scripts/banc/suite.sh ../wisal-front 2
scripts/banc/suite.sh ../wisal-admin 2

# Un seul essai
scripts/banc/banc.sh ../wisal-backend 'npx vitest run tests/reunion-lots.test.ts'

# 12 parcours Chrome (API, site, admin)
scripts/banc/parcours.sh ../wisal-backend ../wisal-front ../wisal-admin

# Pannes et performance : modes d'emploi dans wisal-backend/e2e/README.md (e2e/pannes, e2e/mesures)

# Toute l'application en local, réglages de production, identifiants fictifs
scripts/local/wisal-local.sh demarrer     # site 3000, admin 3200, API 4000, e-mails 8025
scripts/local/wisal-local.sh etat
scripts/local/wisal-local.sh journaux api
scripts/local/wisal-local.sh arreter

# Journaux et nettoyage des essais (aperçu d'abord)
scripts/wisal-test-bootstrap.sh --logs
scripts/wisal-test-cleanup.sh
scripts/wisal-test-cleanup.sh --arreter
```

Les bases sont créées et migrées par ces commandes. Les résultats vont dans `.wisal-test/resultats/`, hors des dépôts.

### Valeurs à remplacer avant un vrai serveur
| Valeur | Où l'obtenir |
|---|---|
| Secrets internes (base, Redis, OpenFGA, sessions, jetons, Umami, sauvegarde) | `wisal-Deploy/scripts/generer-secrets.sh`, jamais ceux du local |
| `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET` | compte Resend |
| `CMI_CLIENT_ID`, `CMI_STORE_KEY`, `CMI_GATEWAY_URL` | contrat CMI ; vides tant que ARG-4 est ouvert |
| `WISAL_GITHUB_TOKEN` | jeton GitHub en lecture seule |
| `GOOGLE_CLIENT_ID` et clés de cartes | console Google (facultatif) |
| Stockage externe des sauvegardes | Storage Space ou S3 |
| `EMAIL_REDIRECT_TO` | recette seulement : votre adresse |
| Destinataires des alertes de l'équipe | écran Notifications de l'admin |
