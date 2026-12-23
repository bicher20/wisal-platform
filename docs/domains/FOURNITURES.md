# Domaine : Fournitures

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@8dbb7f7, wisal-front@44feaac, wisal-admin@7710c9a, wisal-Deploy@438bcdf). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/supply`, `/api/admin/supply` ; modules `supply`, `payments`. Tout le reste est déduit du code.

## Vue d'ensemble

- 53 routes (33 d'administration), 17 tables propres, 102 pages du site, 7 écrans d'admin, 0 tâches, 14 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : supply_reviews, supply_cart_items, supply_carts, supply_order_events, supply_order_items, supply_orders, supply_promo_codes, supply_promo_usages, supply_variants, payment_events, payments, lead_events, leads, notifications, outbox, lead_routing_rules, supply_wishlist, supply_quotes, taxonomy_terms, audit_logs, supply_products, tag_links, supply_price_tiers, content_trash, supply_product_images, supply_flash_sale_products, supply_flash_sales, supply_shipping_cities.

## Pages du site

- `/academy/[slug]` — `wisal-front/src/app/academy/[slug]/page.tsx`
- `/academy` — `wisal-front/src/app/academy/page.tsx`
- `/academy/theme/[slug]` — `wisal-front/src/app/academy/theme/[slug]/page.tsx`
- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/ar/[slug]` — `wisal-front/src/app/ar/[slug]/page.tsx`
- `/badges-de-confiance` — `wisal-front/src/app/badges-de-confiance/page.tsx`
- `/build/devis` — `wisal-front/src/app/build/devis/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/build/pro/[slug]` — `wisal-front/src/app/build/pro/[slug]/page.tsx`
- `/campus/evenements/[slug]` — `wisal-front/src/app/campus/evenements/[slug]/page.tsx`
- `/campus` — `wisal-front/src/app/campus/page.tsx`
- `/candidats` — `wisal-front/src/app/candidats/page.tsx`
- `/career/[slug]` — `wisal-front/src/app/career/[slug]/page.tsx`
- `/career/metier/[slug]` — `wisal-front/src/app/career/metier/[slug]/page.tsx`
- `/career` — `wisal-front/src/app/career/page.tsx`
- `/career/ville/[city]` — `wisal-front/src/app/career/ville/[city]/page.tsx`
- `/cgv` — `wisal-front/src/app/cgv/page.tsx`
- `/conditions/accepter` — `wisal-front/src/app/conditions/accepter/page.tsx`
- `/conditions` — `wisal-front/src/app/conditions/page.tsx`
- `/confidentialite` — `wisal-front/src/app/confidentialite/page.tsx`
- `/connexion` — `wisal-front/src/app/connexion/page.tsx`
- `/cookies` — `wisal-front/src/app/cookies/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/design/pro/[slug]` — `wisal-front/src/app/design/pro/[slug]/page.tsx`
- `/design/projet` — `wisal-front/src/app/design/projet/page.tsx`
- `/equip/[slug]` — `wisal-front/src/app/equip/[slug]/page.tsx`
- `/equip/categorie/[slug]` — `wisal-front/src/app/equip/categorie/[slug]/page.tsx`
- `/equip/comparer` — `wisal-front/src/app/equip/comparer/page.tsx`
- `/equip/occasion` — `wisal-front/src/app/equip/occasion/page.tsx`
- `/equip` — `wisal-front/src/app/equip/page.tsx`
- `/espace/academy/organisateur/[id]` — `wisal-front/src/app/espace/academy/organisateur/[id]/page.tsx`
- `/espace/academy/organisateur/nouvelle` — `wisal-front/src/app/espace/academy/organisateur/nouvelle/page.tsx`
- `/espace/academy/organisateur` — `wisal-front/src/app/espace/academy/organisateur/page.tsx`
- `/espace/academy` — `wisal-front/src/app/espace/academy/page.tsx`
- `/espace/alertes` — `wisal-front/src/app/espace/alertes/page.tsx`
- `/espace/annonces` — `wisal-front/src/app/espace/annonces/page.tsx`
- `/espace/career/candidatures` — `wisal-front/src/app/espace/career/candidatures/page.tsx`
- `/espace/career/candidatures-recues/[id]` — `wisal-front/src/app/espace/career/candidatures-recues/[id]/page.tsx`
- `/espace/career/cvtheque` — `wisal-front/src/app/espace/career/cvtheque/page.tsx`
- `/espace/career/offres/[id]` — `wisal-front/src/app/espace/career/offres/[id]/page.tsx`
- `/espace/career/offres/nouvelle` — `wisal-front/src/app/espace/career/offres/nouvelle/page.tsx`
- `/espace/career/offres` — `wisal-front/src/app/espace/career/offres/page.tsx`
- `/espace/career` — `wisal-front/src/app/espace/career/page.tsx`
- `/espace/career/profil` — `wisal-front/src/app/espace/career/profil/page.tsx`
- `/espace/cessions/[id]` — `wisal-front/src/app/espace/cessions/[id]/page.tsx`
- `/espace/cessions/demandes` — `wisal-front/src/app/espace/cessions/demandes/page.tsx`
- `/espace/cessions` — `wisal-front/src/app/espace/cessions/page.tsx`
- `/espace/commandes` — `wisal-front/src/app/espace/commandes/page.tsx`
- `/espace/credits` — `wisal-front/src/app/espace/credits/page.tsx`
- `/espace/demandes/[id]` — `wisal-front/src/app/espace/demandes/[id]/page.tsx`
- `/espace/demandes` — `wisal-front/src/app/espace/demandes/page.tsx`
- `/espace/favoris` — `wisal-front/src/app/espace/favoris/page.tsx`
- `/espace/lab/commandes/[id]` — `wisal-front/src/app/espace/lab/commandes/[id]/page.tsx`
- `/espace/lab/fiche` — `wisal-front/src/app/espace/lab/fiche/page.tsx`
- `/espace/lab/nouveau` — `wisal-front/src/app/espace/lab/nouveau/page.tsx`
- `/espace/lab` — `wisal-front/src/app/espace/lab/page.tsx`
- `/espace/messages/[id]` — `wisal-front/src/app/espace/messages/[id]/page.tsx`
- `/espace/messages` — `wisal-front/src/app/espace/messages/page.tsx`
- `/espace/notifications` — `wisal-front/src/app/espace/notifications/page.tsx`
- `/espace` — `wisal-front/src/app/espace/page.tsx`
- `/espace/pro/demandes/[id]` — `wisal-front/src/app/espace/pro/demandes/[id]/page.tsx`
- `/espace/pro/demandes` — `wisal-front/src/app/espace/pro/demandes/page.tsx`
- `/espace/pro` — `wisal-front/src/app/espace/pro/page.tsx`
- `/espace/profil` — `wisal-front/src/app/espace/profil/page.tsx`
- `/espace/projets/[id]` — `wisal-front/src/app/espace/projets/[id]/page.tsx`
- `/espace/projets` — `wisal-front/src/app/espace/projets/page.tsx`
- `/espace/reventes/[id]` — `wisal-front/src/app/espace/reventes/[id]/page.tsx`
- `/espace/reventes/nouvelle` — `wisal-front/src/app/espace/reventes/nouvelle/page.tsx`
- `/espace/reventes` — `wisal-front/src/app/espace/reventes/page.tsx`
- `/finance/demande` — `wisal-front/src/app/finance/demande/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`
- `/immo/annonce/[slug]` — `wisal-front/src/app/immo/annonce/[slug]/page.tsx`
- `/immo` — `wisal-front/src/app/immo/page.tsx`
- `/immo/publier` — `wisal-front/src/app/immo/publier/page.tsx`
- `/immo/type/[slug]` — `wisal-front/src/app/immo/type/[slug]/page.tsx`
- `/immo/ville/[city]` — `wisal-front/src/app/immo/ville/[city]/page.tsx`
- `/inscription` — `wisal-front/src/app/inscription/page.tsx`
- `/lab/[slug]` — `wisal-front/src/app/lab/[slug]/page.tsx`
- `/lab` — `wisal-front/src/app/lab/page.tsx`
- `/media/[slug]` — `wisal-front/src/app/media/[slug]/page.tsx`
- `/media/categorie/[slug]` — `wisal-front/src/app/media/categorie/[slug]/page.tsx`
- `/media/guides/[slug]` — `wisal-front/src/app/media/guides/[slug]/page.tsx`
- `/media/guides` — `wisal-front/src/app/media/guides/page.tsx`
- `/media` — `wisal-front/src/app/media/page.tsx`
- `/mentions-legales` — `wisal-front/src/app/mentions-legales/page.tsx`
- `/mot-de-passe-oublie` — `wisal-front/src/app/mot-de-passe-oublie/page.tsx`
- `/` — `wisal-front/src/app/page.tsx`
- `/paiement/echec` — `wisal-front/src/app/paiement/echec/page.tsx`
- `/paiement/ok` — `wisal-front/src/app/paiement/ok/page.tsx`
- `/supply/[slug]` — `wisal-front/src/app/supply/[slug]/page.tsx`
- `/supply/commande/[code]` — `wisal-front/src/app/supply/commande/[code]/page.tsx`
- `/supply` — `wisal-front/src/app/supply/page.tsx`
- `/supply/panier` — `wisal-front/src/app/supply/panier/page.tsx`
- `/supply/suivi` — `wisal-front/src/app/supply/suivi/page.tsx`
- `/tags/[slug]` — `wisal-front/src/app/tags/[slug]/page.tsx`
- `/transfer/annonce/[slug]` — `wisal-front/src/app/transfer/annonce/[slug]/page.tsx`
- `/transfer/ceder` — `wisal-front/src/app/transfer/ceder/page.tsx`
- `/transfer/dossier/[id]` — `wisal-front/src/app/transfer/dossier/[id]/page.tsx`
- `/transfer/estimation` — `wisal-front/src/app/transfer/estimation/page.tsx`
- `/transfer` — `wisal-front/src/app/transfer/page.tsx`
- `/transfer/ville/[city]` — `wisal-front/src/app/transfer/ville/[city]/page.tsx`
- `/villes` — `wisal-front/src/app/villes/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/espace/commandes/page.tsx`
- `wisal-front/src/components/supply/buy-box.tsx`
- `wisal-front/src/components/supply/cart-context.tsx`
- `wisal-front/src/components/supply/checkout.tsx`
- `wisal-front/src/components/supply/order-view.tsx`
- `wisal-front/src/components/supply/quote.ts`
- `wisal-front/src/components/supply/reviews.tsx`
- `wisal-front/src/lib/seo/not-found-proxy.ts`
- `wisal-front/src/lib/stats/auto.ts`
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
| GET | `/api/supply/meta` | aucune |  | `wisal-backend/src/modules/supply/supply.routes.ts:72` |
| GET | `/api/supply/products` | aucune |  | `wisal-backend/src/modules/supply/supply.routes.ts:76` |
| GET | `/api/supply/products/:slug` | facultative | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:81` |
| POST | `/api/supply/products/:slug/reviews` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:87` |
| GET | `/api/supply/cart` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:92` |
| POST | `/api/supply/cart/items` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:95` |
| POST | `/api/supply/cart/merge` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:98` |
| POST | `/api/supply/checkout/totals` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:102` |
| POST | `/api/supply/checkout` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:106` |
| GET | `/api/supply/orders` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:112` |
| GET | `/api/supply/orders/:code` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:115` |
| POST | `/api/supply/orders/:code/cancel` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:120` |
| POST | `/api/supply/orders/:code/pay` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:123` |
| GET | `/api/supply/orders/:code/recu.pdf` | facultative |  | `wisal-backend/src/modules/supply/supply.routes.ts:126` |
| GET | `/api/supply/wishlist` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:150` |
| POST | `/api/supply/wishlist/:productId` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:153` |
| DELETE | `/api/supply/wishlist/:productId` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:156` |
| GET | `/api/supply/quotes` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:161` |
| POST | `/api/supply/quotes` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:164` |
| GET | `/api/supply/quotes/:id/pdf` | obligatoire |  | `wisal-backend/src/modules/supply/supply.routes.ts:168` |
| GET | `/api/admin/supply/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:201` |
| POST | `/api/admin/supply/categories` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:204` |
| PATCH | `/api/admin/supply/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:207` |
| DELETE | `/api/admin/supply/categories/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:210` |
| GET | `/api/admin/supply/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:215` |
| POST | `/api/admin/supply/products` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:219` |
| GET | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:226` |
| PATCH | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:229` |
| DELETE | `/api/admin/supply/products/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:237` |
| POST | `/api/admin/supply/products/:id/restore` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:241` |
| POST | `/api/admin/supply/products/:id/variants` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:245` |
| PATCH | `/api/admin/supply/variants/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:248` |
| POST | `/api/admin/supply/products/:id/images` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:251` |
| PUT | `/api/admin/supply/products/:id/images/order` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:256` |
| DELETE | `/api/admin/supply/products/:id/images/:imageId` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:260` |
| GET | `/api/admin/supply/promos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:265` |
| POST | `/api/admin/supply/promos` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:268` |
| PUT | `/api/admin/supply/promos/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:271` |
| GET | `/api/admin/supply/flash-sales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:274` |
| POST | `/api/admin/supply/flash-sales` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:277` |
| PUT | `/api/admin/supply/flash-sales/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:280` |
| GET | `/api/admin/supply/shipping-cities` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:283` |
| POST | `/api/admin/supply/shipping-cities` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:286` |
| PUT | `/api/admin/supply/shipping-cities/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:289` |
| DELETE | `/api/admin/supply/shipping-cities/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:292` |
| GET | `/api/admin/supply/reviews` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:296` |
| PATCH | `/api/admin/supply/reviews/:id` | obligatoire | can_manage_catalog | `wisal-backend/src/modules/supply/supply.routes.ts:299` |
| GET | `/api/admin/supply/quotes` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:311` |
| GET | `/api/admin/supply/quotes/:id` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:314` |
| GET | `/api/admin/supply/quotes/:id/pdf` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:317` |
| GET | `/api/admin/supply/orders` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:322` |
| GET | `/api/admin/supply/orders/:code` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:325` |
| POST | `/api/admin/supply/orders/:code/status` | obligatoire | can_manage_orders | `wisal-backend/src/modules/supply/supply.routes.ts:328` |

## Services backend (fonctions appelées par les routes)

- shopMeta() — `wisal-backend/src/modules/supply/supply.service.ts:99`
- searchCatalog() — `wisal-backend/src/modules/supply/supply.service.ts:161`
- getProduct() — `wisal-backend/src/modules/supply/supply.service.ts:215`
- tagsOfOne() — `wisal-backend/src/modules/tags/tags.service.ts:70`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:19`
- addReview() — `wisal-backend/src/modules/supply/supply.service.ts:790`
- getCart() — `wisal-backend/src/modules/supply/supply.service.ts:358`
- setCartItem() — `wisal-backend/src/modules/supply/supply.service.ts:364`
- mergeCart() — `wisal-backend/src/modules/supply/supply.service.ts:383`
- checkoutTotals() — `wisal-backend/src/modules/supply/supply.service.ts:436`
- placeOrder() — `wisal-backend/src/modules/supply/supply.service.ts:462`
- myOrders() — `wisal-backend/src/modules/supply/supply.service.ts:615`
- findOrderForViewer() — `wisal-backend/src/modules/supply/supply.service.ts:608`
- orderView() — `wisal-backend/src/modules/supply/supply.service.ts:581`
- cancelByCustomer() — `wisal-backend/src/modules/supply/supply.service.ts:646`
- payAgain() — `wisal-backend/src/modules/supply/supply.service.ts:661`
- effectiveSeller() — `wisal-backend/src/modules/site/site.service.ts:140`
- getSetting() — `wisal-backend/src/modules/settings/settings.service.ts:547`
- renderPdf() — `wisal-backend/src/modules/supply/supply.pdf.ts:36`
- textOf() — `wisal-backend/src/modules/content/content.service.ts:147`
- wishlist() — `wisal-backend/src/modules/supply/supply.service.ts:799`
- toggleWish() — `wisal-backend/src/modules/supply/supply.service.ts:813`
- myQuotes() — `wisal-backend/src/modules/supply/supply.service.ts:891`
- createQuote() — `wisal-backend/src/modules/supply/supply.service.ts:823`
- getQuote() — `wisal-backend/src/modules/supply/supply.service.ts:838`
- categoryTree() — `wisal-backend/src/modules/supply/supply.service.ts:93`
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

## Tables et relations

- supply_products — `wisal-backend/src/db/schema/supply.ts:32`
- supply_product_images — `wisal-backend/src/db/schema/supply.ts:60`
- supply_variants — `wisal-backend/src/db/schema/supply.ts:77`
- supply_price_tiers — `wisal-backend/src/db/schema/supply.ts:105`
- supply_promo_codes — `wisal-backend/src/db/schema/supply.ts:119`
- supply_flash_sales — `wisal-backend/src/db/schema/supply.ts:142`
- supply_flash_sale_products — `wisal-backend/src/db/schema/supply.ts:154`
- supply_shipping_cities — `wisal-backend/src/db/schema/supply.ts:168`
- supply_carts — `wisal-backend/src/db/schema/supply.ts:180`
- supply_cart_items — `wisal-backend/src/db/schema/supply.ts:192`
- supply_orders — `wisal-backend/src/db/schema/supply.ts:211`
- supply_order_items — `wisal-backend/src/db/schema/supply.ts:250`
- supply_order_events — `wisal-backend/src/db/schema/supply.ts:271`
- supply_promo_usages — `wisal-backend/src/db/schema/supply.ts:290`
- supply_reviews — `wisal-backend/src/db/schema/supply.ts:306`
- supply_wishlist — `wisal-backend/src/db/schema/supply.ts:324`
- supply_quotes — `wisal-backend/src/db/schema/supply.ts:342`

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

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:253`), PostgreSQL, Redis, OpenFGA.
- Écritures suivies d'une revalidation du cache du site (`revalidateOnWrite`).

## Tests

- API `wisal-backend/tests/admin-crud-2.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/backlog-final.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/juridique-contact.test.ts`
- API `wisal-backend/tests/rien-en-dur-4.test.ts`
- API `wisal-backend/tests/securite.test.ts`
- API `wisal-backend/tests/seo.test.ts`
- API `wisal-backend/tests/supply-payments.test.ts`
- e2e `wisal-backend/e2e/audit-axe-juridique.mjs`
- e2e `wisal-backend/e2e/e2e-admin-rubriques.mjs`
- e2e `wisal-backend/e2e/e2e-backlog-final.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/seed-supply.mts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- site `wisal-front/src/lib/__tests__/supply-format.test.ts`
- site `wisal-front/src/lib/stats/__tests__/tracker.test.ts`
- admin `wisal-admin/src/__tests__/rubrics.test.ts`

## Dépendances envers les autres domaines

—

