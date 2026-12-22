# Droits et autorisations

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@8dbb7f7, wisal-front@44feaac, wisal-admin@7710c9a, wisal-Deploy@438bcdf). Ne pas modifier à la main : relancer `wisal graph`.

Modèle OpenFGA : `wisal-backend/authz/model.fga`. Les droits sont toujours contrôlés par l'API ; l'admin masque seulement les écrans (SECTION_PERMISSIONS).

## Type user

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|

Source : `wisal-backend/authz/model.fga:5`

## Type role

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `assignee` | [user] | 0 | 0 |

Source : `wisal-backend/authz/model.fga:8`

## Type platform

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `super_admin` | [user] | 0 | 0 |
| `moderator` | [user, role#assignee] or super_admin | 0 | 0 |
| `sales` | [user, role#assignee] or super_admin | 0 | 0 |
| `editor` | [user, role#assignee] or super_admin | 0 | 0 |
| `notifications_manager` | [user, role#assignee] or super_admin | 0 | 0 |
| `staff` | [user, role#assignee] or super_admin or moderator or sales or editor or notifications_manager | 0 | 0 |
| `can_access_admin` | staff | 79 | 0 |
| `can_manage_users` | super_admin | 12 | 0 |
| `can_manage_settings` | super_admin | 5 | 1 |
| `can_moderate` | moderator | 19 | 0 |
| `can_manage_leads` | sales | 26 | 15 |
| `can_edit_content` | editor | 75 | 1 |
| `can_manage_catalog` | editor or sales | 41 | 2 |
| `can_manage_notifications` | notifications_manager | 21 | 0 |
| `can_manage_promotions` | sales or moderator | 5 | 0 |
| `can_manage_orders` | sales | 11 | 0 |
| `can_manage_payments` | super_admin | 1 | 0 |
| `can_supervise_lab` | moderator | 1 | 0 |
| `can_supervise_career` | sales or moderator | 4 | 0 |
| `can_manage_tags` | editor or moderator | 9 | 0 |
| `can_manage_taxonomy` | editor or moderator | 11 | 0 |
| `can_manage_content` | moderator | 26 | 18 |
| `can_manage_wisal_content` | editor or moderator | 45 | 0 |
| `can_purge_content` | super_admin | 1 | 0 |
| `can_manage_accounts` | moderator | 16 | 0 |
| `can_erase_accounts` | super_admin | 1 | 0 |
| `can_view_audit` | moderator | 1 | 0 |
| `can_view_stats` | sales or moderator | 11 | 0 |

Source : `wisal-backend/authz/model.fga:13`

## Type organization

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `platform` | [platform] | 0 | 0 |
| `owner` | [user] | 0 | 0 |
| `admin` | [user] or owner | 0 | 0 |
| `member` | [user] or admin | 0 | 0 |
| `recruiter` | [user] or admin | 0 | 0 |
| `can_view` | member or staff from platform | 0 | 0 |
| `can_manage` | admin or moderator from platform | 0 | 6 |
| `can_manage_members` | owner or super_admin from platform | 0 | 0 |
| `can_verify` | moderator from platform | 0 | 0 |

Source : `wisal-backend/authz/model.fga:59`

## Type listing

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `platform` | [platform] | 0 | 0 |
| `organization` | [organization] | 0 | 0 |
| `owner` | [user] | 0 | 0 |
| `can_edit` | owner or admin from organization or moderator from platform | 0 | 0 |
| `can_moderate` | moderator from platform | 19 | 0 |
| `can_view_private` | can_edit | 0 | 0 |
| `can_manage_applications` | owner or admin from organization or recruiter from organization or super_admin from platform | 0 | 0 |
| `can_delete` | owner | 0 | 0 |

Source : `wisal-backend/authz/model.fga:75`

## Type data_room

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `deal` | [listing] | 0 | 0 |
| `viewer` | [user] | 0 | 0 |
| `can_view` | viewer or can_edit from deal | 0 | 0 |
| `can_manage` | can_edit from deal | 0 | 6 |

Source : `wisal-backend/authz/model.fga:90`

## Type document

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `room` | [data_room] | 0 | 0 |
| `organization` | [organization] | 0 | 0 |
| `owner` | [user] | 0 | 0 |
| `can_read` | owner or can_view from room or can_manage from organization | 0 | 0 |
| `can_delete` | owner or can_manage from room | 0 | 0 |

Source : `wisal-backend/authz/model.fga:98`

## Type lead

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `platform` | [platform] | 0 | 0 |
| `requester` | [user] | 0 | 0 |
| `assignee` | [user] | 0 | 0 |
| `can_view` | requester or assignee or sales from platform | 0 | 0 |
| `can_manage` | assignee or sales from platform | 0 | 6 |

Source : `wisal-backend/authz/model.fga:107`

## Type lab_order

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `platform` | [platform] | 0 | 0 |
| `lab` | [organization] | 0 | 0 |
| `dentist` | [user] | 0 | 0 |
| `can_work` | member from lab | 0 | 0 |
| `can_participate` | dentist or member from lab | 0 | 0 |
| `can_view` | can_participate or moderator from platform or sales from platform | 0 | 0 |

Source : `wisal-backend/authz/model.fga:116`

## Type product

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `owner` | [user] | 0 | 0 |
| `can_delete` | owner | 0 | 0 |

Source : `wisal-backend/authz/model.fga:127`

## Type course

| Relation | Définition | Routes (montage) | Routes (handler) |
|---|---|---|---|
| `organization` | [organization] | 0 | 0 |
| `can_delete` | admin from organization | 0 | 0 |

Source : `wisal-backend/authz/model.fga:133`

## Routes par authentification

- aucune : 94 routes
- facultative : 21 routes
- obligatoire : 524 routes

Routes `/api/admin` avec un contrôle de droit identifié : 340 / 340.

## Écrans de l'admin (affichage)

| Préfixe | Droits (l'un suffit) | Source |
|---|---|---|
| `/crm` | can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` |
| `/statistiques` | can_view_stats | `wisal-admin/src/lib/permissions.ts:16` |
| `/moderation/a-la-une` | can_manage_promotions | `wisal-admin/src/lib/permissions.ts:17` |
| `/moderation` | can_moderate | `wisal-admin/src/lib/permissions.ts:18` |
| `/verifications` | can_moderate | `wisal-admin/src/lib/permissions.ts:19` |
| `/immo` | can_manage_content | `wisal-admin/src/lib/permissions.ts:21` |
| `/transfer` | can_manage_content | `wisal-admin/src/lib/permissions.ts:22` |
| `/career` | can_manage_content | `wisal-admin/src/lib/permissions.ts:23` |
| `/academy` | can_manage_content, can_manage_wisal_content | `wisal-admin/src/lib/permissions.ts:24` |
| `/equip` | can_manage_catalog | `wisal-admin/src/lib/permissions.ts:25` |
| `/media` | can_edit_content | `wisal-admin/src/lib/permissions.ts:26` |
| `/lab` | can_moderate, can_supervise_lab | `wisal-admin/src/lib/permissions.ts:27` |
| `/design-build` | can_manage_leads | `wisal-admin/src/lib/permissions.ts:28` |
| `/credits` | can_manage_leads | `wisal-admin/src/lib/permissions.ts:30` |
| `/quartiers` | can_edit_content | `wisal-admin/src/lib/permissions.ts:31` |
| `/supply/commandes` | can_manage_orders | `wisal-admin/src/lib/permissions.ts:32` |
| `/supply/devis` | can_manage_orders | `wisal-admin/src/lib/permissions.ts:33` |
| `/supply/reglages` | can_manage_settings | `wisal-admin/src/lib/permissions.ts:34` |
| `/supply` | can_manage_catalog | `wisal-admin/src/lib/permissions.ts:35` |
| `/paiements` | can_manage_orders, can_manage_payments | `wisal-admin/src/lib/permissions.ts:36` |
| `/cms/categories` | can_manage_taxonomy | `wisal-admin/src/lib/permissions.ts:37` |
| `/cms/tags` | can_manage_tags | `wisal-admin/src/lib/permissions.ts:38` |
| `/cms` | can_edit_content | `wisal-admin/src/lib/permissions.ts:39` |
| `/publicites` | can_edit_content | `wisal-admin/src/lib/permissions.ts:40` |
| `/utilisateurs` | can_manage_accounts, can_manage_users | `wisal-admin/src/lib/permissions.ts:41` |
| `/equipe` | can_manage_users | `wisal-admin/src/lib/permissions.ts:42` |
| `/emails` | can_manage_notifications, can_manage_settings | `wisal-admin/src/lib/permissions.ts:43` |
| `/corbeille` | can_manage_content, can_manage_wisal_content, can_purge_content | `wisal-admin/src/lib/permissions.ts:44` |
| `/audit` | can_view_audit, can_manage_users | `wisal-admin/src/lib/permissions.ts:45` |
| `/parametres` | can_manage_settings | `wisal-admin/src/lib/permissions.ts:46` |
| `/donnees-exemple` | can_manage_users | `wisal-admin/src/lib/permissions.ts:47` |
