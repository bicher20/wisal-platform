# Audit automatique

Commits : wisal-backend@9e004aa, wisal-front@38a235e, wisal-admin@29e3551, wisal-Deploy@a676db1

| Indicateur | Valeur |
|---|---|
| Routes montées | 690 (routeurs non montés : 1) |
| Routes /api/admin sans contrôle de droit identifié | 0 |
| Tables / types énumérés / migrations | 116 / 64 / 67 |
| Tâches du worker (dont file `leads`) | 30 (26) |
| Pages du site / écrans de l'admin | 109 / 60 |
| Services du Compose | 14 |
| Appels /api front (VERIFIED / INFERRED / UNKNOWN) | 264 / 77 / 0 |
| Appels /api admin (VERIFIED / INFERRED / UNKNOWN) | 394 / 70 / 0 |
| Routes sans consommateur dans le site ni l'admin | 74 |
| Cycles d'imports backend | 2 |
| Cycles d'imports front | 2 |
| Cycles d'imports admin | 0 |

## Cycles d'imports (backend)

- `wisal-backend/src/db/schema/envois.ts` → `wisal-backend/src/db/schema/visuels.ts` → `wisal-backend/src/db/schema/automations.ts` → `wisal-backend/src/db/schema/admin-content.ts` → `wisal-backend/src/db/schema/tags.ts` → `wisal-backend/src/db/schema/supply.ts` → `wisal-backend/src/db/schema/payments.ts` → `wisal-backend/src/db/schema/designbuild.ts` → `wisal-backend/src/db/schema/lab.ts` → `wisal-backend/src/db/schema/media.ts` → `wisal-backend/src/db/schema/academy.ts` → `wisal-backend/src/db/schema/career.ts` → `wisal-backend/src/db/schema/notif.ts` → `wisal-backend/src/db/schema/projets.ts` → `wisal-backend/src/db/schema/taxonomy.ts` → `wisal-backend/src/db/durcissement.ts` → `wisal-backend/src/db/schema.ts` → `wisal-backend/src/db/client.ts`
- `wisal-backend/src/modules/equip/equip.service.ts` → `wisal-backend/src/modules/projets/projets.load.ts` → `wisal-backend/src/modules/listings/listings.service.ts` → `wisal-backend/src/modules/projets/projets.service.ts` → `wisal-backend/src/modules/leads/leads.service.ts`

## Cycles d'imports (front)

- `wisal-front/src/components/auth/register-flow.tsx` → `wisal-front/src/components/auth/google-complete.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx` → `wisal-front/src/components/career/espace/matching.tsx` → `wisal-front/src/components/career/espace/recruiter.tsx`
