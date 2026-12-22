# Audit automatique

Commits : wisal-backend@5d4c41c, wisal-front@f4c9415, wisal-admin@c3e63d5, wisal-Deploy@ae52227 · 2026-12-22T12:41:00.504Z

| Indicateur | Valeur |
|---|---|
| Routes montées | 617 (routeurs non montés : 0) |
| Routes /api/admin sans contrôle de droit identifié | 0 |
| Tables / types énumérés / migrations | 105 / 62 / 54 |
| Tâches du worker | 23 |
| Appels /api front (VERIFIED / INFERRED / UNKNOWN) | 243 / 63 / 0 |
| Appels /api admin (VERIFIED / INFERRED / UNKNOWN) | 342 / 32 / 0 |
| Routes sans consommateur dans le site ni l'admin | 64 |
| Cycles d'imports backend | 2 |
| Cycles d'imports front | 2 |
| Cycles d'imports admin | 0 |

## Cycles d'imports (backend)

- `wisal-backend/src/db/schema/automations.ts` → `wisal-backend/src/db/schema/admin-content.ts` → `wisal-backend/src/db/schema/tags.ts` → `wisal-backend/src/db/schema/supply.ts` → `wisal-backend/src/db/schema/payments.ts` → `wisal-backend/src/db/schema/designbuild.ts` → `wisal-backend/src/db/schema/lab.ts` → `wisal-backend/src/db/schema/media.ts` → `wisal-backend/src/db/schema/academy.ts` → `wisal-backend/src/db/schema/career.ts` → `wisal-backend/src/db/schema/notif.ts` → `wisal-backend/src/db/schema/taxonomy.ts` → `wisal-backend/src/db/schema.ts`
- `wisal-backend/src/modules/automations/automations.ops.ts` → `wisal-backend/src/modules/stockage/stockage.lifecycle.ts`

## Cycles d'imports (front)

- `wisal-front/src/components/auth/register-flow.tsx` → `wisal-front/src/components/auth/google-complete.tsx`
- `wisal-front/src/components/career/espace/cvtheque.tsx` → `wisal-front/src/components/career/espace/matching.tsx` → `wisal-front/src/components/career/espace/recruiter.tsx`
