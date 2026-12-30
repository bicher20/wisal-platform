# Carte des dépendances

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Dépendances entre modules du backend (imports statiques), puis dossiers du site et de l'admin vers les modules d'API qu'ils appellent. Une flèche « A → B » signifie : modifier B peut casser A.

## Backend : module → modules importés

| Module | Dépend de | Est utilisé par |
|---|---|---|
| academy | audit, authz, confiance, consents, content, emails, leads, listings, notifications, organizations, payments, search, settings, shared, tags, taxonomy | account, admin-content, content, seo, taxonomy |
| account | academy, audit, auth, authz, career, consents, content, credits, designbuild, documents, emails, leads, listings, notifications, organizations, projets, shared, supply, transfer, uploads | admin-content, automations, career, equip, immo, transfer |
| admin | audit, auth, authz, emails, leads, mfa, organizations, search, shared, team-notifications |  |
| admin-content | academy, account, audit, auth, authz, career, consents, content, designbuild, documents, emails, equip, immo, leads, listings, notifications, organizations, privacy, search, settings, shared, supply, tags, transfer, uploads | career, equip, listings, stats, supply |
| ads | audit, authz, leads, mediatheque, shared |  |
| alerts | career, content, emails, geo, immo, listings, shared, transfer |  |
| auth | audit, authz, content, credits, emails, leads, mfa, organizations, settings, shared | account, admin, admin-content, designbuild, equip, immo, leads, newsletter, shared, stats, supply |
| authz | settings, shared | academy, account, admin, admin-content, ads, auth, automations, career, chat, cms, consents, content, credits, demo, designbuild, documents, emails, equip, finance, geo, health, lab, leads, listings, media, mediatheque, moderation, organizations, outbox, payments, privacy, promotions, seo, settings, stats, stockage, supply, tags, taxonomy, team-notifications, transfer, uploads, visuels |
| automations | account, audit, authz, career, cms, confiance, documents, emails, leads, listings, media, newsletter, notifications, settings, shared, stats, stockage, taxonomy, team-notifications | emails |
| career | account, admin-content, audit, authz, consents, content, credits, documents, emails, leads, listings, notifications, organizations, search, settings, shared, tags, taxonomy | account, admin-content, alerts, automations, content, documents, seo, taxonomy |
| chat | audit, authz, emails, notifications, shared, team-notifications |  |
| cms | audit, authz, content, emails, leads, media, mediatheque, shared, site, uploads | automations, emails, media, seo, supply |
| consents | audit, authz, content, emails, leads, notifications, search, shared, team-notifications | academy, account, admin-content, career, designbuild, emails, equip, finance, immo, leads, organizations, projets, supply, transfer |
| content | academy, audit, authz, career, designbuild, equip, finance, immo, lab, leads, settings, shared, tags, transfer | academy, account, admin-content, alerts, auth, career, cms, consents, designbuild, emails, equip, finance, immo, lab, leads, listings, media, newsletter, notifications, payments, projets, promotions, settings, shared, site, stats, supply, tags, transfer |
| credits | audit, authz, leads, notifications, payments, settings, shared | account, auth, career, payments |
| demo | audit, authz, confiance, documents, shared, uploads |  |
| designbuild | audit, auth, authz, confiance, consents, content, documents, emails, leads, notifications, organizations, search, settings, shared, tags, taxonomy, uploads | account, admin-content, content, documents, leads, seo, taxonomy |
| documents | audit, authz, career, designbuild, finance, lab, listings, settings, shared, transfer | account, admin-content, automations, career, demo, designbuild, finance, lab, leads, listings, privacy, stockage, transfer |
| emails | audit, authz, automations, cms, consents, content, leads, notifications, search, settings, shared | academy, account, admin, admin-content, alerts, auth, automations, career, chat, cms, consents, designbuild, geo, lab, leads, newsletter, organizations, outbox, payments, settings, supply, team-notifications |
| equip | account, admin-content, audit, auth, authz, confiance, consents, content, leads, listings, notifications, search, settings, shared, taxonomy, uploads | admin-content, content, projets, seo |
| finance | authz, consents, content, documents, leads, settings, shared, taxonomy | content, documents, leads, projets, taxonomy |
| geo | audit, authz, emails, notifications, search, settings, shared, team-notifications | alerts, immo, listings, settings |
| health | authz, outbox, shared |  |
| immo | account, auth, consents, content, geo, leads, listings, shared, taxonomy, uploads | admin-content, alerts, content, taxonomy |
| lab | audit, authz, confiance, content, documents, emails, notifications, organizations, search, shared, taxonomy, uploads | content, documents, seo, taxonomy |
| leads | audit, auth, authz, consents, content, designbuild, documents, emails, finance, notifications, organizations, projets, search, settings, shared, stats, tags, taxonomy, team-notifications | academy, account, admin, admin-content, ads, auth, automations, career, cms, consents, content, credits, designbuild, emails, equip, finance, immo, listings, maintenance, moderation, projets, promotions, stats, supply, transfer, visuels |
| listings | admin-content, audit, authz, confiance, content, documents, geo, leads, notifications, organizations, payments, promotions, search, settings, shared, tags, transfer, uploads | academy, account, admin-content, alerts, automations, career, documents, equip, immo, moderation, organizations, projets, promotions, search, seo, transfer, uploads |
| maintenance | audit, leads, settings, shared |  |
| media | audit, authz, cms, content, mediatheque, search, shared, tags, taxonomy | automations, cms, seo |
| mediatheque | audit, authz, search, settings, shared, stockage, uploads | ads, cms, media, seo, stockage, visuels |
| mfa | audit, organizations, shared | admin, auth |
| moderation | audit, authz, leads, listings, promotions, search, shared |  |
| newsletter | auth, content, emails, shared | automations |
| notifications | content, shared | academy, account, admin-content, automations, career, chat, consents, credits, designbuild, emails, equip, geo, lab, leads, listings, organizations, outbox, payments, promotions, supply, transfer |
| organizations | audit, authz, consents, emails, listings, notifications, projets, settings, shared, team-notifications | academy, account, admin, admin-content, auth, career, designbuild, lab, leads, listings, mfa, projets |
| outbox | audit, authz, emails, notifications, shared, team-notifications | health |
| payments | audit, authz, content, credits, emails, notifications, search, settings, shared, stats, team-notifications | academy, credits, listings, promotions, site, supply |
| privacy | audit, authz, documents, settings, shared, transfer | admin-content, settings |
| projets | confiance, consents, content, equip, finance, leads, listings, organizations, settings, shared, stats, taxonomy | account, leads, organizations, settings, stats, supply |
| promotions | audit, authz, confiance, content, leads, listings, notifications, payments, settings, shared | listings, moderation |
| search | listings, shared | academy, admin, admin-content, career, consents, designbuild, emails, equip, geo, lab, leads, listings, media, mediatheque, moderation, payments, supply, tags |
| seo | academy, audit, authz, career, cms, confiance, designbuild, equip, lab, listings, media, mediatheque, settings, shared, supply, tags |  |
| settings | audit, authz, content, emails, geo, privacy, projets, shared, site | academy, admin-content, auth, authz, automations, career, content, credits, designbuild, documents, emails, equip, finance, geo, leads, listings, maintenance, mediatheque, organizations, payments, privacy, projets, promotions, seo, shared, site, stats, stockage, supply, team-notifications, transfer, uploads, visuels |
| shared | auth, content, settings | academy, account, admin, admin-content, ads, alerts, auth, authz, automations, career, chat, cms, consents, content, credits, demo, designbuild, documents, emails, equip, finance, geo, health, immo, lab, leads, listings, maintenance, media, mediatheque, mfa, moderation, newsletter, notifications, organizations, outbox, payments, privacy, projets, promotions, search, seo, settings, site, stats, stockage, supply, tags, taxonomy, team-notifications, transfer, uploads, visuels |
| site | content, payments, settings, shared | cms, settings, supply |
| stats | admin-content, audit, auth, authz, content, leads, projets, settings, shared | automations, leads, payments, projets, supply |
| stockage | audit, authz, documents, mediatheque, settings, shared, uploads | automations, mediatheque |
| supply | admin-content, audit, auth, authz, cms, consents, content, emails, leads, notifications, payments, projets, search, settings, shared, site, stats, tags, taxonomy, uploads | account, admin-content, seo |
| tags | audit, authz, confiance, content, search, shared, uploads | academy, admin-content, career, content, designbuild, leads, listings, media, seo, supply, taxonomy |
| taxonomy | academy, audit, authz, career, designbuild, finance, immo, lab, shared, tags, transfer | academy, automations, career, designbuild, equip, finance, immo, lab, leads, media, projets, supply, transfer |
| team-notifications | audit, authz, emails, settings, shared | admin, automations, chat, consents, geo, leads, organizations, outbox, payments |
| transfer | account, audit, authz, consents, content, documents, leads, listings, notifications, settings, shared, taxonomy, uploads | account, admin-content, alerts, content, documents, listings, privacy, taxonomy |
| uploads | audit, authz, listings, settings, shared | account, admin-content, cms, demo, designbuild, equip, immo, lab, listings, mediatheque, stockage, supply, tags, transfer, visuels |
| visuels | audit, authz, leads, mediatheque, settings, shared, uploads |  |

## wisal-front : dossier → modules d'API appelés

| Dossier | Modules |
|---|---|
| `src/app/apercu` | cms |
| `src/app/espace` | academy, account, alerts, chat, credits, designbuild, equip, finance, immo, lab, leads, listings, payments, supply, transfer |
| `src/components/academy` | academy |
| `src/components/account` | account, automations, career, chat, organizations |
| `src/components/alerts` | alerts |
| `src/components/annonces` | promotions |
| `src/components/auth` | auth |
| `src/components/cabinet` | designbuild, projets |
| `src/components/career` | career, projets |
| `src/components/consents` | consents |
| `src/components/designbuild` | designbuild |
| `src/components/equip` | equip |
| `src/components/espace` | equip |
| `src/components/finance` | finance |
| `src/components/immo` | immo, listings |
| `src/components/introuvable.tsx` | academy, account, admin, admin-content, ads, alerts, auth, automations, career, chat, cms, consents, content, credits, demo, designbuild, documents, emails, equip, finance, geo, immo, lab, leads, media, mediatheque, newsletter, notifications, organizations, payments, projets, promotions, search, seo, settings, site, stats, stockage, supply, tags, taxonomy, transfer, visuels |
| `src/components/lab` | lab |
| `src/components/media` | newsletter |
| `src/components/promotions` | promotions |
| `src/components/publish` | immo |
| `src/components/supply` | payments, supply |
| `src/components/tags` | tags |
| `src/components/transfer` | leads, transfer |
| `src/lib/academy` | academy |
| `src/lib/career` | career, cms |
| `src/lib/consents.ts` | academy, consents |
| `src/lib/content` | cms, content, seo |
| `src/lib/designbuild` | designbuild |
| `src/lib/equip` | equip |
| `src/lib/finance` | finance |
| `src/lib/geo` | geo |
| `src/lib/immo` | immo |
| `src/lib/lab` | lab |
| `src/lib/legal` | cms |
| `src/lib/maps` | geo |
| `src/lib/media` | media |
| `src/lib/notifications.ts` | notifications |
| `src/lib/search` | search |
| `src/lib/seo` | academy, career, cms, content, designbuild, equip, immo, lab, media, seo, supply, transfer |
| `src/lib/session-refresh.ts` | auth |
| `src/lib/session.ts` | auth |
| `src/lib/site` | site |
| `src/lib/stats` | auth, stats, supply, transfer |
| `src/lib/supply` | supply |
| `src/lib/tags` | tags |
| `src/lib/transfer` | transfer |
| `src/lib/upload` | stockage |
| `src/lib/usages.ts` | account |
| `src/proxy.ts` | media, seo |

## wisal-admin : dossier → modules d'API appelés

| Dossier | Modules |
|---|---|
| `src/app/(admin)` | academy, account, admin, admin-content, ads, automations, career, chat, cms, consents, content, credits, demo, designbuild, documents, emails, equip, geo, immo, lab, leads, media, mediatheque, moderation, organizations, payments, projets, promotions, seo, settings, stats, supply, tags, taxonomy, team-notifications, transfer |
| `src/app/connexion` | auth |
| `src/app/securite` | auth |
| `src/components/accounts` | admin, admin-content, leads |
| `src/components/admin-shell.tsx` | chat, team-notifications |
| `src/components/cms` | mediatheque, visuels |
| `src/components/content` | academy, admin-content, designbuild, lab, leads, taxonomy |
| `src/components/crm` | consents, designbuild, leads, settings |
| `src/components/devices.tsx` | account |
| `src/components/documents-list.tsx` | finance |
| `src/components/equip` | equip |
| `src/components/geo` | geo |
| `src/components/identity-decision.tsx` | organizations |
| `src/components/notification-warnings.tsx` | team-notifications |
| `src/components/ops` | admin-content, stockage |
| `src/components/rubrics` | admin-content, moderation |
| `src/components/settings` | settings |
| `src/components/stats` | stats |
| `src/components/supply` | supply |
| `src/components/tags` | tags |
| `src/lib/display.ts` | content |
| `src/lib/maps` | geo |
| `src/lib/session-refresh.ts` | auth |
| `src/lib/session.ts` | auth |
| `src/lib/staff.ts` | admin, leads |

## Infrastructure

| Service | Construit depuis / image | Dépend de | Réseaux | Volumes |
|---|---|---|---|---|
| postgres | ./postgres |  | backend | pgdata:/var/lib/postgresql/data |
| redis | redis:7.4-alpine@sha256:7f7d30b7fdd09467bac58198a1f166dd69789d348d4fe859cccb20e0cf287fbe |  | backend | redisdata:/data |
| openfga-migrate | openfga/openfga:v1.18.1@sha256:efde89d24487da1a8bc37d85b61341f1fb7024943a1ded65f4b7d51a75666688 | postgres | backend |  |
| openfga | openfga/openfga:v1.18.1@sha256:efde89d24487da1a8bc37d85b61341f1fb7024943a1ded65f4b7d51a75666688 | postgres, openfga-migrate | backend |  |
| clamav | clamav/clamav:1.4@sha256:e52e6f2993b54546561fc1f574e5ceba98c05f1b09fc74471f54297cabb3f89b |  | default | clamdb:/var/lib/clamav |
| api | https://github.com/bicher20/wisal-backend.git#${WISAL_BRANCHE_APPLIS:-production} | postgres, redis, openfga, clamav | default, backend, dokploy-network | storage:/app/storage |
| worker | https://github.com/bicher20/wisal-backend.git#${WISAL_BRANCHE_APPLIS:-production} | api | default, backend, dokploy-network | storage:/app/storage, sauvegardes:/sauvegardes:ro |
| statique | ./statique | api | dokploy-network | storage:/srv/storage:ro, ${TILES_HOST_DIR:-/srv/wisal/maps/public}:/srv/maps |
| photon | ../photon |  | default | photondata:/photon |
| umami-init | ./umami | postgres | backend |  |
| umami | ${UMAMI_IMAGE:-ghcr.io/umami-software/umami:3.5.1@sha256:3a7d6bc4a873db874c0674fd38cddb2507d416dc7beccacd19e2d196d02222a0} | umami-init | backend, dokploy-network |  |
| umami-admin | wisal-umami-init:dokploy${WISAL_SUFFIXE:-} | umami | backend |  |
| sauvegarde | ./sauvegarde | postgres, api, umami-init | default, backend | storage:/donnees/storage:ro, sauvegardes:/sauvegardes, ${BACKUP_NFS_HOST_DIR:-/srv/wisal/externe}:/externe |
| supervision | ./supervision |  | default | supervision:/data |

## Configuration partagée du Compose

- `x-logging` (&logging) : postgres, redis, openfga-migrate, openfga, clamav, api, worker, statique, photon, umami-init, umami, umami-admin, sauvegarde, supervision — `wisal-Deploy/dokploy/docker-compose.yml:26`
- `x-hardening` (&hardening) : postgres, redis, openfga-migrate, openfga, clamav, photon — `wisal-Deploy/dokploy/docker-compose.yml:33`
- `x-sans-capacites` (&sans-capacites) : api, worker, statique, umami-init, umami, umami-admin, sauvegarde, supervision — `wisal-Deploy/dokploy/docker-compose.yml:41`
- `x-backend-env` (&backend-env) : api, worker — `wisal-Deploy/dokploy/docker-compose.yml:49`
- `services.api` (&construction-api) : api, worker — `wisal-Deploy/dokploy/docker-compose.yml:266`
