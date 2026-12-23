# Audit automatique

Commits : wisal-backend@8dbb7f7, wisal-front@44feaac, wisal-admin@7710c9a, wisal-Deploy@438bcdf

| Indicateur | Valeur |
|---|---|
| Routes montées | 639 (routeurs non montés : 1) |
| Routes /api/admin sans contrôle de droit identifié | 0 |
| Tables / types énumérés / migrations | 107 / 64 / 59 |
| Tâches du worker (dont file `leads`) | 24 (21) |
| Pages du site / écrans de l'admin | 102 / 58 |
| Services du Compose | 14 |
| Appels /api front (VERIFIED / INFERRED / UNKNOWN) | 245 / 74 / 0 |
| Appels /api admin (VERIFIED / INFERRED / UNKNOWN) | 355 / 34 / 0 |
| Routes sans consommateur dans le site ni l'admin | 65 |
| Cycles d'imports backend | 2 |
| Cycles d'imports front | 2 |
| Cycles d'imports admin | 0 |

## Cycles d'imports (backend)

- `wisal-backend/src/db/schema/visuels.ts` → `wisal-backend/src/db/schema/automations.ts` → `wisal-backend/src/db/schema/admin-content.ts` → `wisal-backend/src/db/schema/tags.ts` → `wisal-backend/src/db/schema/supply.ts` → `wisal-backend/src/db/schema/payments.ts` → `wisal-backend/src/db/schema/designbuild.ts` → `wisal-backend/src/db/schema/lab.ts` → `wisal-backend/src/db/schema/media.ts` → `wisal-backend/src/db/schema/academy.ts` → `wisal-backend/src/db/schema/career.ts` → `wisal-backend/src/db/schema/notif.ts` → `wisal-backend/src/db/schema/taxonomy.ts` → `wisal-backend/src/db/schema.ts`
- `wisal-backend/src/modules/automations/automations.ops.ts` → `wisal-backend/src/modules/stockage/stockage.lifecycle.ts`

## Cycles d'imports (front)

- `wisal-front/src/components/auth/register-flow.tsx` → `wisal-front/src/components/auth/google-complete.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx` → `wisal-front/src/components/career/espace/matching.tsx` → `wisal-front/src/components/career/espace/recruiter.tsx`
