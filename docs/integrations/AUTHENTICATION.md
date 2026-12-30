# Authentification et sessions

| Élément | Fonctionnement | Preuve |
|---|---|---|
| Mots de passe | Argon2id (paramètres OWASP) | `wisal-backend/src/modules/auth/password.ts:3` |
| Jetons | accès 15 min, renouvellement 30 jours, cookies httpOnly, `SameSite=Lax` ; cookie de renouvellement limité à `/api/auth` | `wisal-backend/src/modules/auth/cookies.ts:11`, `wisal-backend/src/modules/auth/cookies.ts:24` |
| Session | jeton vérifié **puis** session relue en base à chaque requête (révocation immédiate) | `wisal-backend/src/shared/middlewares/auth.ts:29` |
| CSRF | double envoi cookie + en-tête `X-CSRF-Token` sur toute écriture | `wisal-backend/src/shared/middlewares/csrf.ts:13` |
| Codes par e-mail (OTP) | aléatoire cryptographique, haché, 5 essais, 20 échecs par jour | `wisal-backend/src/modules/auth/otp.service.ts:13`, `wisal-backend/src/modules/auth/otp.service.ts:21` |
| Double authentification | TOTP + codes de secours ; **imposée à l'équipe côté API** (`MFA_REQUIRED`) et côté admin, sauf si le réglage `security.staffMfaRequired` est coupé | `wisal-backend/src/modules/authz/authz.service.ts:110`, `wisal-admin/src/components/admin-shell.tsx:211` |
| Limites de tentatives | globale sur `/api` : 3 000 lectures et 600 écritures par quart d'heure, par compte connecté ou sinon par adresse ; renforcées sur connexion, OTP, formulaires invités ; compteurs dans Redis | `wisal-backend/src/shared/middlewares/rateLimit.ts:192` |
| Connexion Google | jeton d'identité vérifié par les clés publiques de Google (`GOOGLE_JWKS_URL`) | `wisal-backend/src/config/env.schema.ts:80` |
| Site et admin | ne stockent aucun jeton (pas de localStorage) ; renouvellement sur 401 | `wisal-front/src/lib/session-refresh.ts:164`, `wisal-admin/src/lib/api.ts:108` |

Droits applicatifs (OpenFGA) : [`PERMISSIONS.md`](PERMISSIONS.md).
