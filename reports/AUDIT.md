# Audit automatique

Commits : wisal-backend@0cec01e, wisal-front@49519d5, wisal-admin@0c50ad5, wisal-Deploy@726148e

| Indicateur | Valeur |
|---|---|
| Routes montées | 670 (routeurs non montés : 1) |
| Routes /api/admin sans contrôle de droit identifié | 0 |
| Tables / types énumérés / migrations | 112 / 64 / 64 |
| Tâches du worker (dont file `leads`) | 29 (25) |
| Pages du site / écrans de l'admin | 105 / 60 |
| Services du Compose | 14 |
| Appels /api front (VERIFIED / INFERRED / UNKNOWN) | 255 / 77 / 0 |
| Appels /api admin (VERIFIED / INFERRED / UNKNOWN) | 387 / 69 / 0 |
| Routes sans consommateur dans le site ni l'admin | 66 |
| Cycles d'imports backend | 1 |
| Cycles d'imports front | 2 |
| Cycles d'imports admin | 0 |

## Cycles d'imports (backend)

- `wisal-backend/src/db/schema/envois.ts` → `wisal-backend/src/db/schema/visuels.ts` → `wisal-backend/src/db/schema/automations.ts` → `wisal-backend/src/db/schema/admin-content.ts` → `wisal-backend/src/db/schema/tags.ts` → `wisal-backend/src/db/schema/supply.ts` → `wisal-backend/src/db/schema/payments.ts` → `wisal-backend/src/db/schema/designbuild.ts` → `wisal-backend/src/db/schema/lab.ts` → `wisal-backend/src/db/schema/media.ts` → `wisal-backend/src/db/schema/academy.ts` → `wisal-backend/src/db/schema/career.ts` → `wisal-backend/src/db/schema/notif.ts` → `wisal-backend/src/db/schema/taxonomy.ts` → `wisal-backend/src/db/durcissement.ts` → `wisal-backend/src/db/schema.ts` → `wisal-backend/src/db/client.ts`

## Cycles d'imports (front)

- `wisal-front/src/components/auth/register-flow.tsx` → `wisal-front/src/components/auth/google-complete.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx` → `wisal-front/src/components/career/espace/matching.tsx` → `wisal-front/src/components/career/espace/recruiter.tsx`
