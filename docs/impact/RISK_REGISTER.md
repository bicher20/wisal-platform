# Registre des risques techniques

Constatés dans le code au point de référence. Gravité : élevée / moyenne / faible. Fiabilité : VERIFIED (preuve directe) ou INFERRED.

| # | Risque | Gravité | Fiabilité | Preuve | Atténuation proposée |
|---|---|---|---|---|---|
| R1 | Le contrôle de santé Docker de l'API (`/health/live`) ne teste ni la base ni Redis : une API sans base reste « healthy » | élevée | VERIFIED | `wisal-backend/src/modules/health/health.routes.ts:9`, `wisal-Deploy/dokploy/docker-compose.yml:258` | sonde externe sur `/health` (PR Gatus #4) ; envisager une sonde de disponibilité distincte |
| R2 | Redis indisponible : files de tâches arrêtées et, probablement, toutes les requêtes `/api` en erreur (limiteurs adossés à Redis sans `passOnStoreError`) | élevée | VERIFIED / INFERRED | `wisal-backend/src/shared/middlewares/rateLimit.ts:10` | décider explicitement du comportement en panne (fail-open sur le limiteur global ?) |
| R3 | Worker arrêté : droits OpenFGA nouveaux non appliqués (outbox), e-mails et SLA suspendus | élevée | VERIFIED | `wisal-backend/src/worker.ts:95` | supervision du worker (PR #4), alerte sur l'âge de l'outbox |
| R4 | Contrat d'API implicite (ni OpenAPI ni client typé) : un renommage casse le site ou l'admin sans erreur de compilation | élevée | VERIFIED | `docs/integrations/API_CONSUMERS.md` | tests de parcours (roadmap L4) ; à terme OpenAPI produit depuis Zod |
| R5 | Tables partagées entre domaines (`listings`, `leads`, `pro_profiles`) | moyenne | VERIFIED | `wisal-backend/src/db/schema.ts:486` | toujours lancer `wisal impact` ; tests par rubrique |
| R6 | Une file BullMQ unique pour 19 tâches : une tâche lente retarde les SLA | moyenne | VERIFIED | `wisal-backend/src/modules/leads/leads.jobs.ts:16` | files séparées (SLA, e-mails, maintenance) |
| R7 | Doublon `wisal-backend/deploy/` et `wisal-Deploy` : correctifs à appliquer deux fois | moyenne | VERIFIED | `wisal-backend/deploy/dokploy/tests/tester-runner.sh:43`, `wisal-Deploy/tests/tester-runner.sh:48` | fusionner la branche d'intégration (supprime `deploy/`) |
| R8 | Cycle d'imports `automations.ops.ts` ↔ `stockage.lifecycle.ts` | faible | VERIFIED | `wisal-backend/src/modules/automations/automations.ops.ts:1` | extraire la partie commune |
| R9 | 64 routes sans consommateur trouvé : code mort possible ou appel non détecté | faible | VERIFIED (absence d'appel statique) | `docs/integrations/API_CONSUMERS.md` | vérifier une à une avant toute suppression |
| R10 | Non déployé : comportement en production (Traefik, certificats, CMI réel, sauvegarde externe) non vérifiable | élevée | VERIFIED | `wisal-Deploy/docs/09-deploiement.md:746` | recette `test.wisal.ma` (roadmap L10) |
| R11 | Données de santé pseudonymisées dans `lab_orders` (référence patient, dents, empreintes) | moyenne | VERIFIED | `wisal-backend/src/db/schema/lab.ts:79` | déclaration CNDP, durée de conservation |
| R12 | Messages de deux commits de fusion pollués (« hint: … ») | faible | VERIFIED | `docs/audits/POST_PUSH_AUDIT.md` | aucune (réécriture d'historique exclue) |
