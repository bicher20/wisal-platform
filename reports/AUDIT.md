# Audit automatique

Commits : wisal-backend@61544e3, wisal-front@8edc7f8, wisal-admin@1794fd1, wisal-Deploy@9891576

| Indicateur | Valeur |
|---|---|
| Routes montées | 668 (routeurs non montés : 1) |
| Routes /api/admin sans contrôle de droit identifié | 0 |
| Tables / types énumérés / migrations | 111 / 64 / 61 |
| Tâches du worker (dont file `leads`) | 28 (24) |
| Pages du site / écrans de l'admin | 105 / 60 |
| Services du Compose | 14 |
| Appels /api front (VERIFIED / INFERRED / UNKNOWN) | 256 / 75 / 0 |
| Appels /api admin (VERIFIED / INFERRED / UNKNOWN) | 382 / 69 / 0 |
| Routes sans consommateur dans le site ni l'admin | 67 |
| Cycles d'imports backend | 1 |
| Cycles d'imports front | 2 |
| Cycles d'imports admin | 0 |

## Cycles d'imports (backend)

- `wisal-backend/src/db/schema/visuels.ts` → `wisal-backend/src/db/schema/automations.ts` → `wisal-backend/src/db/schema/admin-content.ts` → `wisal-backend/src/db/schema/tags.ts` → `wisal-backend/src/db/schema/supply.ts` → `wisal-backend/src/db/schema/payments.ts` → `wisal-backend/src/db/schema/designbuild.ts` → `wisal-backend/src/db/schema/lab.ts` → `wisal-backend/src/db/schema/media.ts` → `wisal-backend/src/db/schema/academy.ts` → `wisal-backend/src/db/schema/career.ts` → `wisal-backend/src/db/schema/notif.ts` → `wisal-backend/src/db/schema/taxonomy.ts` → `wisal-backend/src/db/schema.ts`

## Cycles d'imports (front)

- `wisal-front/src/components/auth/register-flow.tsx` → `wisal-front/src/components/auth/google-complete.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx` → `wisal-front/src/components/career/espace/matching.tsx` → `wisal-front/src/components/career/espace/recruiter.tsx`
