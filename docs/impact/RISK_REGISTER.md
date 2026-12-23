# Registre des risques techniques

Constatés dans le code au point de référence. Gravité : élevée / moyenne / faible. Fiabilité : VERIFIED (preuve directe) ou INFERRED.

| # | Risque | Gravité | Fiabilité | Preuve | Atténuation proposée |
|---|---|---|---|---|---|
| R1 | Le contrôle de santé Docker de l'API (`/health/live`) ne teste ni la base ni Redis : une API sans base reste « healthy » | élevée | VERIFIED | `wisal-backend/src/modules/health/health.routes.ts:15`, `wisal-Deploy/dokploy/docker-compose.yml:283` | sonde externe sur `/health` (PR Gatus #4) ; envisager une sonde de disponibilité distincte |
| R2 | Redis indisponible : files de tâches arrêtées ; la création d'une demande attend Redis avant de répondre (demande enregistrée, visiteur sans confirmation, envois en double possibles) ; connexion et codes de vérification refusés en 503 | élevée | VERIFIED | `wisal-backend/src/modules/leads/leads.service.ts:147`, `wisal-backend/src/shared/jobs/redis.ts:7`, `wisal-backend/src/shared/middlewares/rateLimit.ts:11` | correctif A09-3 en cours, non livré : délai court à la mise en file ; supervision de `/health/ready` (`wisal-Deploy/dokploy/supervision/config.yaml:115`) |
| R3 | Worker arrêté : droits OpenFGA nouveaux non appliqués (outbox), e-mails et SLA suspendus | élevée | VERIFIED | `wisal-backend/src/worker.ts:104` | supervision du worker (PR #4), alerte sur l'âge de l'outbox |
| R4 | Contrat d'API implicite (ni OpenAPI ni client typé) : un renommage casse le site ou l'admin sans erreur de compilation | élevée | VERIFIED | `docs/integrations/API_CONSUMERS.md` | tests de parcours (roadmap L4) ; à terme OpenAPI produit depuis Zod |
| R5 | Tables partagées entre domaines (`listings`, `leads`, `pro_profiles`) | moyenne | VERIFIED | `wisal-backend/src/db/schema.ts:486` | toujours lancer `wisal impact` ; tests par rubrique |
| R6 | Une file BullMQ unique (`leads`) pour la plupart des tâches : une tâche lente retarde les SLA | moyenne | VERIFIED | `wisal-backend/src/modules/leads/leads.jobs.ts:16` | files séparées (SLA, e-mails, maintenance) |
| R7 | ~~Doublon du dossier de déploiement entre le backend et wisal-Deploy~~ **résolu le 22/12/2026** : l'intégration (backend #52) a supprimé le dossier du backend ; wisal-Deploy est la seule source | — | VERIFIED | `wisal-Deploy/tests/tester-runner.sh` | aucune |
| R8 | Cycle d'imports `automations.ops.ts` ↔ `stockage.lifecycle.ts` | faible | VERIFIED | `wisal-backend/src/modules/automations/automations.ops.ts:33` | extraire la partie commune |
| R9 | Routes sans consommateur trouvé (nombre et liste dans le document cité) : code mort possible ou appel non détecté | faible | VERIFIED (absence d'appel statique) | `docs/integrations/API_CONSUMERS.md` | vérifier une à une avant toute suppression |
| R10 | Non déployé : comportement en production (Traefik, certificats, CMI réel, sauvegarde externe) non vérifiable | élevée | VERIFIED | `wisal-Deploy/docs/09-deploiement.md:820` | recette `test.wisal.ma` (roadmap L10) |
| R11 | Données de santé pseudonymisées dans `lab_orders` (référence patient, dents, empreintes) | moyenne | VERIFIED | `wisal-backend/src/db/schema/lab.ts:79` | déclaration CNDP, durée de conservation |
| R12 | Messages de deux commits de fusion pollués (« hint: … ») | faible | VERIFIED | `docs/audits/POST_PUSH_AUDIT.md` | aucune (réécriture d'historique exclue) |
