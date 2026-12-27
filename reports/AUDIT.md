# Audit automatique

Commits : wisal-backend@aba6f17, wisal-front@e44e1f1, wisal-admin@1577adf, wisal-Deploy@a9efd8b

| Indicateur | Valeur |
|---|---|
| Routes montées | 695 (routeurs non montés : 1) |
| Routes /api/admin sans contrôle de droit identifié | 0 |
| Tables / types énumérés / migrations | 116 / 64 / 71 |
| Tâches du worker (dont file `leads`) | 30 (26) |
| Pages du site / écrans de l'admin | 112 / 60 |
| Services du Compose | 14 |
| Appels /api front (VERIFIED / INFERRED / UNKNOWN) | 267 / 79 / 0 |
| Appels /api admin (VERIFIED / INFERRED / UNKNOWN) | 390 / 73 / 1 |
| Routes sans consommateur dans le site ni l'admin | 58 |
| Cycles d'imports backend | 2 |
| Cycles d'imports front | 2 |
| Cycles d'imports admin | 0 |

## Cycles d'imports (backend)

- `wisal-backend/src/db/schema/envois.ts` → `wisal-backend/src/db/schema/visuels.ts` → `wisal-backend/src/db/schema/automations.ts` → `wisal-backend/src/db/schema/admin-content.ts` → `wisal-backend/src/db/schema/tags.ts` → `wisal-backend/src/db/schema/supply.ts` → `wisal-backend/src/db/schema/payments.ts` → `wisal-backend/src/db/schema/designbuild.ts` → `wisal-backend/src/db/schema/lab.ts` → `wisal-backend/src/db/schema/media.ts` → `wisal-backend/src/db/schema/academy.ts` → `wisal-backend/src/db/schema/career.ts` → `wisal-backend/src/db/schema/notif.ts` → `wisal-backend/src/db/schema/projets.ts` → `wisal-backend/src/db/schema/taxonomy.ts` → `wisal-backend/src/db/durcissement.ts` → `wisal-backend/src/db/schema.ts` → `wisal-backend/src/db/client.ts`
- `wisal-backend/src/modules/projets/projets.budget.ts` → `wisal-backend/src/modules/equip/equip.service.ts` → `wisal-backend/src/modules/projets/projets.load.ts` → `wisal-backend/src/modules/listings/listings.service.ts` → `wisal-backend/src/modules/projets/projets.service.ts` → `wisal-backend/src/modules/leads/leads.service.ts`

## Cycles d'imports (front)

- `wisal-front/src/components/auth/register-flow.tsx` → `wisal-front/src/components/auth/google-complete.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx` → `wisal-front/src/components/career/espace/matching.tsx` → `wisal-front/src/components/career/espace/recruiter.tsx`
