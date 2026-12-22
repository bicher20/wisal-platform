# Carte des dépendances

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@5d4c41c, wisal-front@f4c9415, wisal-admin@c3e63d5, wisal-Deploy@ae52227). Ne pas modifier à la main : relancer `wisal graph`.

Dépendances entre modules du backend (imports statiques), puis dossiers du site et de l'admin vers les modules d'API qu'ils appellent. Une flèche « A → B » signifie : modifier B peut casser A.

## Backend : module → modules importés

| Module | Dépend de | Est utilisé par |
|---|---|---|
| academy | audit, authz, content, emails, leads, listings, notifications, payments, settings, shared, tags, taxonomy | admin-content, content, taxonomy |
| account | audit, auth, authz, career, content, credits, listings, notifications, shared | admin-content, automations |
| admin | audit, auth, authz, emails, mfa, shared, team-notifications |  |
| admin-content | academy, account, audit, auth, authz, career, content, designbuild, documents, emails, equip, immo, leads, listings, notifications, settings, shared, supply, tags, transfer, uploads | career, equip, supply |
| ads | audit, authz, leads, shared |  |
| alerts | career, emails, geo, immo, listings, shared, transfer |  |
| auth | audit, authz, content, credits, emails, leads, mfa, settings, shared | account, admin, admin-content, designbuild, equip, immo, leads, newsletter, shared, supply |
| authz | settings, shared | academy, account, admin, admin-content, ads, auth, automations, career, chat, cms, content, credits, demo, designbuild, emails, equip, finance, geo, lab, leads, listings, media, mediatheque, moderation, organizations, outbox, payments, promotions, seo, settings, stockage, supply, tags, taxonomy, team-notifications, transfer |
| automations | account, audit, authz, cms, emails, leads, listings, media, newsletter, notifications, settings, shared, stockage, team-notifications | emails, stockage |
| career | admin-content, audit, authz, content, credits, documents, emails, leads, listings, notifications, settings, shared, tags, taxonomy | account, admin-content, alerts, content, taxonomy |
| chat | audit, authz, emails, notifications, shared, team-notifications |  |
| cms | audit, authz, emails, leads, media, mediatheque, shared, uploads | automations, emails, seo, supply |
| content | academy, audit, authz, career, designbuild, equip, finance, immo, lab, leads, shared, tags, transfer | academy, account, admin-content, auth, career, designbuild, emails, equip, finance, immo, lab, leads, listings, media, newsletter, notifications, payments, promotions, shared, supply, tags, transfer |
| credits | audit, authz, leads, notifications, payments, settings, shared | account, auth, career, payments |
| demo | audit, authz, documents, shared |  |
| designbuild | audit, auth, authz, content, documents, emails, leads, notifications, settings, shared, tags, taxonomy, uploads | admin-content, content, taxonomy |
| documents | settings, shared | admin-content, career, demo, designbuild, finance, lab, leads, listings, stockage, transfer |
| emails | audit, authz, automations, cms, content, leads, settings, shared | academy, admin, admin-content, alerts, auth, automations, career, chat, cms, designbuild, geo, lab, leads, newsletter, settings, supply, team-notifications |
| equip | admin-content, audit, auth, authz, content, leads, listings, notifications, settings, shared, taxonomy, uploads | admin-content, content |
| finance | authz, content, documents, leads, settings, shared, taxonomy | content, taxonomy |
| geo | audit, authz, emails, notifications, settings, shared, team-notifications | alerts, immo, listings, settings |
| health | shared |  |
| immo | auth, content, geo, listings, shared, taxonomy, uploads | admin-content, alerts, content, taxonomy |
| lab | audit, authz, content, documents, emails, notifications, shared, taxonomy, uploads | content, taxonomy |
| leads | audit, auth, authz, content, documents, emails, notifications, settings, shared, tags, team-notifications | academy, admin-content, ads, auth, automations, career, cms, content, credits, designbuild, emails, equip, finance, listings, maintenance, moderation, promotions, supply, transfer |
| listings | audit, authz, content, documents, geo, leads, notifications, payments, promotions, settings, shared, tags, uploads | academy, account, admin-content, alerts, automations, career, equip, immo, moderation, promotions, transfer |
| maintenance | audit, leads, settings, shared |  |
| media | audit, authz, content, shared, tags, taxonomy | automations, cms |
| mediatheque | audit, authz, settings, shared, uploads | cms, stockage |
| mfa | audit, shared | admin, auth |
| moderation | audit, authz, leads, listings, promotions, shared |  |
| newsletter | auth, content, emails, shared | automations |
| notifications | content, shared | academy, account, admin-content, automations, career, chat, credits, designbuild, equip, geo, lab, leads, listings, payments, promotions, transfer |
| organizations | audit, authz, shared |  |
| outbox | authz, shared |  |
| payments | audit, authz, content, credits, notifications, settings, shared | academy, credits, listings, promotions, supply |
| promotions | audit, authz, content, leads, listings, notifications, payments, settings, shared | listings, moderation |
| seo | audit, authz, cms, settings, shared, tags |  |
| settings | audit, authz, emails, geo, shared | academy, admin-content, auth, authz, automations, career, credits, designbuild, documents, emails, equip, finance, geo, leads, listings, maintenance, mediatheque, payments, promotions, seo, shared, stockage, supply, team-notifications, transfer, uploads |
| shared | auth, content, settings | academy, account, admin, admin-content, ads, alerts, auth, authz, automations, career, chat, cms, content, credits, demo, designbuild, documents, emails, equip, finance, geo, health, immo, lab, leads, listings, maintenance, media, mediatheque, mfa, moderation, newsletter, notifications, organizations, outbox, payments, promotions, seo, settings, stockage, supply, tags, taxonomy, team-notifications, transfer, uploads |
| stockage | audit, authz, automations, documents, mediatheque, settings, shared, uploads | automations |
| supply | admin-content, audit, auth, authz, cms, content, emails, leads, payments, settings, shared, tags, taxonomy, uploads | admin-content |
| tags | audit, authz, content, shared | academy, admin-content, career, content, designbuild, leads, listings, media, seo, supply, taxonomy |
| taxonomy | academy, audit, authz, career, designbuild, finance, immo, lab, shared, tags, transfer | academy, career, designbuild, equip, finance, immo, lab, media, supply, transfer |
| team-notifications | audit, authz, emails, settings, shared | admin, automations, chat, geo, leads |
| transfer | audit, authz, content, documents, leads, listings, notifications, settings, shared, taxonomy, uploads | admin-content, alerts, content, taxonomy |
| uploads | settings, shared | admin-content, cms, designbuild, equip, immo, lab, listings, mediatheque, stockage, supply, transfer |

## wisal-front : dossier → modules d'API appelés

| Dossier | Modules |
|---|---|
| `src/app/apercu` | cms |
| `src/app/espace` | academy, account, alerts, auth, chat, credits, equip, finance, immo, lab, leads, listings, payments, supply, transfer |
| `src/components/academy` | academy |
| `src/components/account` | automations, chat |
| `src/components/alerts` | alerts |
| `src/components/auth` | auth |
| `src/components/career` | career |
| `src/components/designbuild` | designbuild |
| `src/components/equip` | equip |
| `src/components/espace` | equip |
| `src/components/finance` | finance |
| `src/components/immo` | immo, listings, promotions |
| `src/components/lab` | lab |
| `src/components/media` | newsletter |
| `src/components/promotions` | promotions |
| `src/components/publish` | immo |
| `src/components/supply` | payments, supply |
| `src/components/tags` | tags |
| `src/components/transfer` | leads, transfer |
| `src/lib/academy` | academy |
| `src/lib/api.ts` | auth |
| `src/lib/career` | career, cms |
| `src/lib/content` | cms, content, seo |
| `src/lib/designbuild` | designbuild |
| `src/lib/equip` | equip |
| `src/lib/finance` | auth, finance |
| `src/lib/geo` | geo |
| `src/lib/immo` | immo |
| `src/lib/lab` | auth, lab |
| `src/lib/legal` | cms |
| `src/lib/maps` | geo |
| `src/lib/media` | media |
| `src/lib/notifications.ts` | notifications |
| `src/lib/seo` | academy, career, cms, content, designbuild, equip, immo, lab, media, seo, supply, transfer |
| `src/lib/session.ts` | auth |
| `src/lib/supply` | auth, supply |
| `src/lib/tags` | tags |
| `src/lib/transfer` | transfer |
| `src/lib/upload` | stockage |
| `src/proxy.ts` | media, seo |

## wisal-admin : dossier → modules d'API appelés

| Dossier | Modules |
|---|---|
| `src/app/(admin)` | academy, account, admin, admin-content, ads, automations, career, chat, cms, content, credits, demo, designbuild, documents, emails, equip, geo, immo, lab, leads, media, mediatheque, moderation, organizations, payments, promotions, seo, settings, supply, tags, taxonomy, team-notifications, transfer |
| `src/app/connexion` | auth |
| `src/app/securite` | auth |
| `src/components/accounts` | admin-content |
| `src/components/admin-shell.tsx` | chat, team-notifications |
| `src/components/cms` | mediatheque |
| `src/components/content` | academy, admin-content, designbuild, lab, taxonomy |
| `src/components/crm` | leads |
| `src/components/documents-list.tsx` | finance |
| `src/components/equip` | equip |
| `src/components/geo` | geo |
| `src/components/notification-warnings.tsx` | team-notifications |
| `src/components/ops` | admin-content, settings, stockage |
| `src/components/rubrics` | moderation |
| `src/components/supply` | supply |
| `src/components/tags` | tags |
| `src/lib/api.ts` | auth |
| `src/lib/display.ts` | content |
| `src/lib/maps` | geo |
| `src/lib/session.ts` | auth |
| `src/lib/staff.ts` | admin, leads |

## Infrastructure

| Service | Construit depuis / image | Dépend de | Réseaux | Volumes |
|---|---|---|---|---|
| postgres | ./postgres |  | backend | pgdata:/var/lib/postgresql/data |
| redis | redis:7.4-alpine |  | backend | redisdata:/data |
| openfga-migrate | openfga/openfga:v1.18.1 | postgres | backend |  |
| openfga | openfga/openfga:v1.18.1 | postgres, openfga-migrate | backend |  |
| clamav | clamav/clamav:1.4 |  | default | clamdb:/var/lib/clamav |
| api | https://github.com/bicher20/wisal-backend.git#${WISAL_BRANCHE_APPLIS:-production} | postgres, redis, openfga, clamav | default, backend, dokploy-network | storage:/app/storage |
| worker | https://github.com/bicher20/wisal-backend.git#${WISAL_BRANCHE_APPLIS:-production} | api | default, backend, dokploy-network | storage:/app/storage, sauvegardes:/sauvegardes:ro |
| statique | ./statique | api | dokploy-network | storage:/srv/storage:ro, ${TILES_HOST_DIR:-/srv/wisal/maps/public}:/srv/maps |
| photon | ../photon |  | default | photondata:/photon |
| sauvegarde | ./sauvegarde | postgres, api | default, backend | storage:/donnees/storage:ro, sauvegardes:/sauvegardes, ${BACKUP_NFS_HOST_DIR:-/srv/wisal/externe}:/externe |
| supervision | ./supervision |  | default | supervision:/data |

## Configuration partagée du Compose

- `x-logging` (&logging) : postgres, redis, openfga-migrate, openfga, clamav, api, worker, statique, photon, sauvegarde, supervision — `wisal-Deploy/dokploy/docker-compose.yml:26`
- `x-hardening` (&hardening) : postgres, redis, openfga-migrate, openfga, clamav, photon — `wisal-Deploy/dokploy/docker-compose.yml:33`
- `x-sans-capacites` (&sans-capacites) : api, worker, statique, sauvegarde, supervision — `wisal-Deploy/dokploy/docker-compose.yml:38`
- `x-backend-env` (&backend-env) : api, worker — `wisal-Deploy/dokploy/docker-compose.yml:46`
- `services.api` (&construction-api) : api, worker — `wisal-Deploy/dokploy/docker-compose.yml:231`
