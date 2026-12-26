# Registre des risques techniques

Constatés dans le code au point de référence. Gravité : élevée / moyenne / faible. Fiabilité : VERIFIED (preuve directe) ou INFERRED.

| # | Risque | Gravité | Fiabilité | Preuve | Atténuation proposée |
|---|---|---|---|---|---|
| R1 | Le contrôle de santé Docker de l'API (`/health/live`) ne teste ni la base ni Redis : une API sans base reste « healthy » | élevée | VERIFIED | `wisal-backend/src/modules/health/health.routes.ts:15`, `wisal-Deploy/dokploy/docker-compose.yml:292` | sonde externe sur `/health` (PR Gatus #4) ; envisager une sonde de disponibilité distincte |
| R2 | Redis indisponible : files de tâches arrêtées (e-mails et SLA repris à son retour) ; connexion et codes de vérification refusés en 503 | élevée | VERIFIED | `wisal-backend/src/shared/jobs/producteur.ts:16`, `wisal-backend/src/shared/middlewares/rateLimit.ts:11` | délai court à la mise en file (A09-3, livré) ; supervision de `/health/ready` (`wisal-Deploy/dokploy/supervision/config.yaml:116`) |
| R3 | Worker arrêté : droits OpenFGA nouveaux non appliqués (outbox), e-mails et SLA suspendus | élevée | VERIFIED | `wisal-backend/src/worker.ts:70` | supervision du worker (PR #4), alerte sur l'âge de l'outbox |
| R4 | Pas de client typé : un corps de requête ou un champ de réponse non couvert par le contrat casse le site ou l'admin sans erreur de compilation | moyenne | VERIFIED | `wisal-backend/docs/contrat-api.md` | contrat OpenAPI et contrôle des appels en CI (livrés) ; schémas de réponse à étendre |
| R5 | Tables partagées entre domaines (`listings`, `leads`, `pro_profiles`) | moyenne | VERIFIED | `wisal-backend/src/db/schema.ts:495` | toujours lancer `wisal impact` ; tests par rubrique |
| R6 | Une file BullMQ unique (`leads`) pour la plupart des tâches : une tâche lente retarde les SLA | moyenne | VERIFIED | `wisal-backend/src/modules/leads/leads.jobs.ts:18` | files séparées (SLA, e-mails, maintenance) |
| R7 | ~~Doublon du dossier de déploiement entre le backend et wisal-Deploy~~ **résolu le 22/12/2026** : l'intégration (backend #52) a supprimé le dossier du backend ; wisal-Deploy est la seule source | — | VERIFIED | `wisal-Deploy/tests/tester-runner.sh` | aucune |
| R8 | ~~Cycle d'imports `automations.ops.ts` ↔ `stockage.lifecycle.ts`~~ **résolu** ; reste un cycle entre les fichiers de `src/db/schema/` | faible | VERIFIED | `reports/AUDIT.md` | aucune (déclarations Drizzle qui se référencent) |
| R9 | Routes sans consommateur trouvé (nombre et liste dans le document cité) : code mort possible ou appel non détecté | faible | VERIFIED (absence d'appel statique) | `docs/integrations/API_CONSUMERS.md` | vérifier une à une avant toute suppression |
| R10 | Non déployé : comportement en production (Traefik, certificats, CMI réel, sauvegarde externe) non vérifiable | élevée | VERIFIED | `wisal-Deploy/docs/09-deploiement.md:1066` | recette `test.wisal.ma` (roadmap L10) |
| R11 | Données de santé pseudonymisées dans `lab_orders` (référence patient, dents, empreintes) | moyenne | VERIFIED | `wisal-backend/src/db/schema/lab.ts:79` | déclaration CNDP, durée de conservation |
| R12 | Messages de deux commits de fusion pollués (« hint: … ») | faible | VERIFIED | `docs/audits/POST_PUSH_AUDIT.md` | aucune (réécriture d'historique exclue) |
