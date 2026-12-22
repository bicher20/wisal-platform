# Domaine : Fournitures

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@3eb5739, wisal-front@362709f, wisal-admin@cde8fbb, wisal-Deploy@293b23c). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/supply`, `/api/admin/supply` ; modules `supply`, `payments`. Tout le reste est déduit du code.

## Vue d'ensemble

- 53 routes (33 d'administration), 17 tables propres, 6 pages du site, 7 écrans d'admin, 0 tâches, 12 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : supply_reviews, supply_cart_items, supply_carts, supply_order_events, supply_order_items, supply_orders, supply_promo_codes, supply_promo_usages, supply_variants, payment_events, payments, lead_events, leads, notifications, outbox, lead_routing_rules, supply_wishlist, supply_quotes, taxonomy_terms, audit_logs, supply_products, tag_links, supply_price_tiers, content_trash, supply_product_images, supply_flash_sale_products, supply_flash_sales, supply_shipping_cities.

## Pages du site

- `/espace/commandes` — `wisal-front/src/app/espace/commandes/page.tsx`
- `/supply/commande/[code]` — `wisal-front/src/app/supply/commande/[code]/page.tsx`
- `/supply` — `wisal-front/src/app/supply/page.tsx`
- `/supply/panier` — `wisal-front/src/app/supply/panier/page.tsx`
- `/supply/suivi` — `wisal-front/src/app/supply/suivi/page.tsx`
- `/supply/[slug]` — `wisal-front/src/app/supply/[slug]/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/commandes/page.tsx`
- `wisal-front/src/components/supply/buy-box.tsx`
- `wisal-front/src/components/supply/cart-context.tsx`
- `wisal-front/src/components/supply/checkout.tsx`
- `wisal-front/src/components/supply/order-view.tsx`
- `wisal-front/src/components/supply/quote.ts`
- `wisal-front/src/components/supply/reviews.tsx`
- `wisal-front/src/lib/seo/not-found-proxy.ts`
- `wisal-front/src/lib/supply/data.ts`

## Écrans de l'admin

- `/supply/avis` — `wisal-admin/src/app/(admin)/supply/avis/page.tsx`
- `/supply/categories` — `wisal-admin/src/app/(admin)/supply/categories/page.tsx`
- `/supply/commandes` — `wisal-admin/src/app/(admin)/supply/commandes/page.tsx`
- `/supply/devis` — `wisal-admin/src/app/(admin)/supply/devis/page.tsx`
- `/supply/produits` — `wisal-admin/src/app/(admin)/supply/produits/page.tsx`
- `/supply/promotions` — `wisal-admin/src/app/(admin)/supply/promotions/page.tsx`
- `/supply/reglages` — `wisal-admin/src/app/(admin)/supply/reglages/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/supply/meta` | aucune |  | `wisal-backend/src/modules/supply/supply.routes.ts:71` |
| GET | `/api/supply/products` | aucune |  | `wisal-backend/src/modules/supply/supply.routes.ts:75` |
| GET | `/api/supply/products/:slug` | facultative | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:80` |
| POST | `/api/supply/products/:slug/reviews` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:86` |
| GET | `/api/supply/cart` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:91` |
| POST | `/api/supply/cart/items` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:94` |
| POST | `/api/supply/cart/merge` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:97` |
| POST | `/api/supply/checkout/totals` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:101` |
| POST | `/api/supply/checkout` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:105` |
| GET | `/api/supply/orders` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:111` |
| GET | `/api/supply/orders/:code` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:114` |
| POST | `/api/supply/orders/:code/cancel` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:119` |
| POST | `/api/supply/orders/:code/pay` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:122` |
| GET | `/api/supply/orders/:code/recu.pdf` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:125` |
| GET | `/api/supply/wishlist` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:149` |
| POST | `/api/supply/wishlist/:productId` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:152` |
| DELETE | `/api/supply/wishlist/:productId` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:155` |
| GET | `/api/supply/quotes` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:160` |
| POST | `/api/supply/quotes` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:163` |
| GET | `/api/supply/quotes/:id/pdf` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:167` |
| GET | `/api/admin/supply/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:200` |
| POST | `/api/admin/supply/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:203` |
| PATCH | `/api/admin/supply/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:206` |
| DELETE | `/api/admin/supply/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:209` |
| GET | `/api/admin/supply/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:214` |
| POST | `/api/admin/supply/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:218` |
| GET | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:225` |
| PATCH | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:228` |
| DELETE | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:236` |
| POST | `/api/admin/supply/products/:id/restore` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:240` |
| POST | `/api/admin/supply/products/:id/variants` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:244` |
| PATCH | `/api/admin/supply/variants/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:247` |
| POST | `/api/admin/supply/products/:id/images` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:250` |
| PUT | `/api/admin/supply/products/:id/images/order` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:255` |
| DELETE | `/api/admin/supply/products/:id/images/:imageId` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:259` |
| GET | `/api/admin/supply/promos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:264` |
| POST | `/api/admin/supply/promos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:267` |
| PUT | `/api/admin/supply/promos/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:270` |
| GET | `/api/admin/supply/flash-sales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:273` |
| POST | `/api/admin/supply/flash-sales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:276` |
| PUT | `/api/admin/supply/flash-sales/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:279` |
| GET | `/api/admin/supply/shipping-cities` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:282` |
| POST | `/api/admin/supply/shipping-cities` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:285` |
| PUT | `/api/admin/supply/shipping-cities/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:288` |
| DELETE | `/api/admin/supply/shipping-cities/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:291` |
| GET | `/api/admin/supply/reviews` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:295` |
| PATCH | `/api/admin/supply/reviews/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:298` |
| GET | `/api/admin/supply/quotes` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:310` |
| GET | `/api/admin/supply/quotes/:id` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:313` |
| GET | `/api/admin/supply/quotes/:id/pdf` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:316` |
| GET | `/api/admin/supply/orders` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:321` |
| GET | `/api/admin/supply/orders/:code` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:324` |
| POST | `/api/admin/supply/orders/:code/status` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:327` |

## Services backend (fonctions appelées par les routes)

- shopMeta() — `wisal-backend/src/modules/supply/supply.service.ts:97`
- searchCatalog() — `wisal-backend/src/modules/supply/supply.service.ts:159`
- getProduct() — `wisal-backend/src/modules/supply/supply.service.ts:211`
- tagsOfOne() — `wisal-backend/src/modules/tags/tags.service.ts:70`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:19`
- addReview() — `wisal-backend/src/modules/supply/supply.service.ts:786`
- getCart() — `wisal-backend/src/modules/supply/supply.service.ts:354`
- setCartItem() — `wisal-backend/src/modules/supply/supply.service.ts:360`
- mergeCart() — `wisal-backend/src/modules/supply/supply.service.ts:379`
- checkoutTotals() — `wisal-backend/src/modules/supply/supply.service.ts:432`
- placeOrder() — `wisal-backend/src/modules/supply/supply.service.ts:458`
- myOrders() — `wisal-backend/src/modules/supply/supply.service.ts:611`
- findOrderForViewer() — `wisal-backend/src/modules/supply/supply.service.ts:604`
- orderView() — `wisal-backend/src/modules/supply/supply.service.ts:577`
- cancelByCustomer() — `wisal-backend/src/modules/supply/supply.service.ts:642`
- payAgain() — `wisal-backend/src/modules/supply/supply.service.ts:657`
- getSetting() — `wisal-backend/src/modules/settings/settings.service.ts:347`
- renderPdf() — `wisal-backend/src/modules/supply/supply.pdf.ts:36`
- textOf() — `wisal-backend/src/modules/content/content.service.ts:147`
- wishlist() — `wisal-backend/src/modules/supply/supply.service.ts:795`
- toggleWish() — `wisal-backend/src/modules/supply/supply.service.ts:809`
- myQuotes() — `wisal-backend/src/modules/supply/supply.service.ts:887`
- createQuote() — `wisal-backend/src/modules/supply/supply.service.ts:819`
- getQuote() — `wisal-backend/src/modules/supply/supply.service.ts:834`
- categoryTree() — `wisal-backend/src/modules/supply/supply.service.ts:91`
- createCategory() — `wisal-backend/src/modules/supply/supply.admin.ts:33`
- updateCategory() — `wisal-backend/src/modules/supply/supply.admin.ts:39`
- deleteCategory() — `wisal-backend/src/modules/supply/supply.admin.ts:46`
- adminListProducts() — `wisal-backend/src/modules/supply/supply.admin.ts:133`
- resolveStaffTags() — `wisal-backend/src/modules/tags/tags.service.ts:130`
- createProduct() — `wisal-backend/src/modules/supply/supply.admin.ts:62`
- setContentTags() — `wisal-backend/src/modules/tags/tags.service.ts:164`
- adminGetProduct() — `wisal-backend/src/modules/supply/supply.admin.ts:152`
- updateProduct() — `wisal-backend/src/modules/supply/supply.admin.ts:86`
- trashSupplyProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:124`
- restoreSupplyProduct() — `wisal-backend/src/modules/admin-content/admin-content.catalog.ts:135`
- addVariant() — `wisal-backend/src/modules/supply/supply.admin.ts:101`
- updateVariant() — `wisal-backend/src/modules/supply/supply.admin.ts:120`
- addImages() — `wisal-backend/src/modules/supply/supply.admin.ts:176`
- reorderImages() — `wisal-backend/src/modules/supply/supply.admin.ts:203`

## Tables et relations

- supply_products — `wisal-backend/src/db/schema/supply.ts:31`
- supply_product_images — `wisal-backend/src/db/schema/supply.ts:56`
- supply_variants — `wisal-backend/src/db/schema/supply.ts:73`
- supply_price_tiers — `wisal-backend/src/db/schema/supply.ts:99`
- supply_promo_codes — `wisal-backend/src/db/schema/supply.ts:113`
- supply_flash_sales — `wisal-backend/src/db/schema/supply.ts:136`
- supply_flash_sale_products — `wisal-backend/src/db/schema/supply.ts:148`
- supply_shipping_cities — `wisal-backend/src/db/schema/supply.ts:162`
- supply_carts — `wisal-backend/src/db/schema/supply.ts:174`
- supply_cart_items — `wisal-backend/src/db/schema/supply.ts:186`
- supply_orders — `wisal-backend/src/db/schema/supply.ts:205`
- supply_order_items — `wisal-backend/src/db/schema/supply.ts:244`
- supply_order_events — `wisal-backend/src/db/schema/supply.ts:265`
- supply_promo_usages — `wisal-backend/src/db/schema/supply.ts:284`
- supply_reviews — `wisal-backend/src/db/schema/supply.ts:300`
- supply_wishlist — `wisal-backend/src/db/schema/supply.ts:318`
- supply_quotes — `wisal-backend/src/db/schema/supply.ts:336`

Clés étrangères :

- supply_product_images.product_id → supply_products
- supply_variants.product_id → supply_products
- supply_price_tiers.variant_id → supply_variants
- supply_flash_sale_products.flash_sale_id → supply_flash_sales
- supply_flash_sale_products.product_id → supply_products
- supply_carts.user_id → users
- supply_cart_items.cart_id → supply_carts
- supply_cart_items.variant_id → supply_variants
- supply_orders.user_id → users
- supply_orders.promo_code_id → supply_promo_codes
- supply_order_items.order_id → supply_orders
- supply_order_items.product_id → supply_products
- supply_order_items.variant_id → supply_variants
- supply_order_events.order_id → supply_orders
- supply_order_events.actor_id → users
- supply_promo_usages.promo_code_id → supply_promo_codes
- supply_reviews.product_id → supply_products
- supply_reviews.user_id → users
- supply_wishlist.user_id → users
- supply_wishlist.product_id → supply_products
- supply_quotes.user_id → users

## Droits

`can_manage_catalog`, `can_manage_orders`

## Tâches asynchrones

—

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:228`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).

## Tests

- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/securite.test.ts`
- API `wisal-backend/tests/seo.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-backlog-final.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/seed-supply.mts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/__tests__/supply-format.test.ts`
- admin `wisal-admin/src/__tests__/rubrics.test.ts`

## Dépendances envers les autres domaines

—

