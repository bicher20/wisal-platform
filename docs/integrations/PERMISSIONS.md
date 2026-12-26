# Droits et autorisations

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@0cec01e, wisal-front@49519d5, wisal-admin@0c50ad5, wisal-Deploy@726148e). Ne pas modifier à la main : relancer `wisal graph`.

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
| `can_access_admin` | staff | 81 | 0 |
| `can_manage_users` | super_admin | 13 | 0 |
| `can_manage_settings` | super_admin | 7 | 1 |
| `can_moderate` | moderator | 19 | 0 |
| `can_manage_leads` | sales | 28 | 15 |
| `can_edit_content` | editor | 75 | 1 |
| `can_manage_catalog` | editor or sales | 40 | 0 |
| `can_manage_notifications` | notifications_manager | 21 | 0 |
| `can_manage_promotions` | sales or moderator | 5 | 0 |
| `can_manage_orders` | sales | 12 | 0 |
| `can_manage_payments` | super_admin | 1 | 0 |
| `can_supervise_lab` | moderator | 1 | 0 |
| `can_supervise_career` | sales or moderator | 4 | 0 |
| `can_manage_tags` | editor or moderator | 9 | 0 |
| `can_manage_taxonomy` | editor or moderator | 11 | 0 |
| `can_manage_content` | moderator | 27 | 18 |
| `can_manage_wisal_content` | editor or moderator | 46 | 0 |
| `can_purge_content` | super_admin | 1 | 0 |
| `can_manage_accounts` | moderator | 18 | 0 |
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
| `can_manage` | admin or moderator from platform | 0 | 4 |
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
| `can_manage` | can_edit from deal | 0 | 4 |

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
| `can_manage` | assignee or sales from platform | 0 | 4 |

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

- aucune : 101 routes
- facultative : 21 routes
- obligatoire : 548 routes

Routes `/api/admin` avec un contrôle de droit identifié : 351 / 351.

## Écrans de l'admin (affichage)

| Préfixe | Droits (l'un suffit) | Source |
|---|---|---|
| `/crm` | can_manage_leads | `wisal-admin/src/lib/permissions.ts:15` |
| `/statistiques` | can_view_stats | `wisal-admin/src/lib/permissions.ts:16` |
| `/moderation/a-la-une` | can_manage_promotions | `wisal-admin/src/lib/permissions.ts:17` |
| `/moderation/a-attribuer` | can_manage_content | `wisal-admin/src/lib/permissions.ts:18` |
| `/moderation` | can_moderate | `wisal-admin/src/lib/permissions.ts:19` |
| `/verifications` | can_moderate | `wisal-admin/src/lib/permissions.ts:20` |
| `/immo` | can_manage_content | `wisal-admin/src/lib/permissions.ts:22` |
| `/transfer` | can_manage_content, can_manage_leads | `wisal-admin/src/lib/permissions.ts:24` |
| `/career` | can_manage_content, can_edit_content, can_supervise_career | `wisal-admin/src/lib/permissions.ts:25` |
| `/academy` | can_manage_content, can_manage_wisal_content | `wisal-admin/src/lib/permissions.ts:26` |
| `/equip/produits` | can_manage_catalog, can_moderate | `wisal-admin/src/lib/permissions.ts:28` |
| `/equip` | can_manage_catalog | `wisal-admin/src/lib/permissions.ts:29` |
| `/media` | can_edit_content | `wisal-admin/src/lib/permissions.ts:30` |
| `/lab` | can_moderate, can_supervise_lab | `wisal-admin/src/lib/permissions.ts:31` |
| `/design-build` | can_manage_leads, can_moderate, can_edit_content | `wisal-admin/src/lib/permissions.ts:32` |
| `/credits` | can_manage_leads | `wisal-admin/src/lib/permissions.ts:34` |
| `/quartiers` | can_edit_content | `wisal-admin/src/lib/permissions.ts:35` |
| `/supply/commandes` | can_manage_orders | `wisal-admin/src/lib/permissions.ts:36` |
| `/supply/devis` | can_manage_orders | `wisal-admin/src/lib/permissions.ts:37` |
| `/supply/reglages` | can_manage_settings | `wisal-admin/src/lib/permissions.ts:38` |
| `/supply` | can_manage_catalog | `wisal-admin/src/lib/permissions.ts:39` |
| `/paiements` | can_manage_orders, can_manage_payments | `wisal-admin/src/lib/permissions.ts:40` |
| `/cms/categories` | can_manage_taxonomy | `wisal-admin/src/lib/permissions.ts:41` |
| `/cms/tags` | can_manage_tags | `wisal-admin/src/lib/permissions.ts:42` |
| `/cms` | can_edit_content | `wisal-admin/src/lib/permissions.ts:43` |
| `/publicites` | can_edit_content | `wisal-admin/src/lib/permissions.ts:44` |
| `/utilisateurs` | can_manage_accounts, can_manage_users | `wisal-admin/src/lib/permissions.ts:45` |
| `/equipe` | can_manage_users | `wisal-admin/src/lib/permissions.ts:46` |
| `/emails` | can_manage_notifications, can_manage_settings | `wisal-admin/src/lib/permissions.ts:47` |
| `/corbeille` | can_manage_content, can_manage_wisal_content, can_purge_content | `wisal-admin/src/lib/permissions.ts:48` |
| `/audit` | can_view_audit, can_manage_users | `wisal-admin/src/lib/permissions.ts:49` |
| `/parametres` | can_manage_settings | `wisal-admin/src/lib/permissions.ts:50` |
| `/donnees-exemple` | can_manage_users | `wisal-admin/src/lib/permissions.ts:51` |
