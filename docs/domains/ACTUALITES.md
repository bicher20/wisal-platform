# Domaine : Actualités et guides

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@8dbb7f7, wisal-front@44feaac, wisal-admin@7710c9a, wisal-Deploy@438bcdf). Ne pas modifier à la main : relancer `wisal graph`.

Points d'entrée (config/domaines.json) : préfixes d'API `/api/media`, `/api/admin/media`, `/api/cms`, `/api/admin/cms`, `/api/newsletter` ; modules `media`, `cms`, `newsletter`. Tout le reste est déduit du code.

## Vue d'ensemble

- 43 routes (30 d'administration), 5 tables propres, 30 pages du site, 12 écrans d'admin, 1 tâches, 25 fichiers de tests d'API/e2e.
- Tables écrites par les routes du domaine : cms_pages, audit_logs, cms_page_versions, cms_menus, content_entry_versions, media_assets, email_templates, taxonomy_terms, media_article_meta, tag_links, newsletter_subscribers.

## Pages du site

- `/apercu` — `wisal-front/src/app/apercu/page.tsx`
- `/ar/[slug]` — `wisal-front/src/app/ar/[slug]/page.tsx`
- `/build` — `wisal-front/src/app/build/page.tsx`
- `/campus/evenements/[slug]` — `wisal-front/src/app/campus/evenements/[slug]/page.tsx`
- `/campus` — `wisal-front/src/app/campus/page.tsx`
- `/candidats` — `wisal-front/src/app/candidats/page.tsx`
- `/career/metier/[slug]` — `wisal-front/src/app/career/metier/[slug]/page.tsx`
- `/career` — `wisal-front/src/app/career/page.tsx`
- `/career/ville/[city]` — `wisal-front/src/app/career/ville/[city]/page.tsx`
- `/career/[slug]` — `wisal-front/src/app/career/[slug]/page.tsx`
- `/cgv` — `wisal-front/src/app/cgv/page.tsx`
- `/conditions` — `wisal-front/src/app/conditions/page.tsx`
- `/confidentialite` — `wisal-front/src/app/confidentialite/page.tsx`
- `/cookies` — `wisal-front/src/app/cookies/page.tsx`
- `/design` — `wisal-front/src/app/design/page.tsx`
- `/finance` — `wisal-front/src/app/finance/page.tsx`
- `/immo` — `wisal-front/src/app/immo/page.tsx`
- `/immo/ville/[city]` — `wisal-front/src/app/immo/ville/[city]/page.tsx`
- `/lab` — `wisal-front/src/app/lab/page.tsx`
- `/media/categorie/[slug]` — `wisal-front/src/app/media/categorie/[slug]/page.tsx`
- `/media/guides` — `wisal-front/src/app/media/guides/page.tsx`
- `/media/guides/[slug]` — `wisal-front/src/app/media/guides/[slug]/page.tsx`
- `/media` — `wisal-front/src/app/media/page.tsx`
- `/media/[slug]` — `wisal-front/src/app/media/[slug]/page.tsx`
- `/mentions-legales` — `wisal-front/src/app/mentions-legales/page.tsx`
- `/` — `wisal-front/src/app/page.tsx`
- `/supply` — `wisal-front/src/app/supply/page.tsx`
- `/transfer` — `wisal-front/src/app/transfer/page.tsx`
- `/transfer/ville/[city]` — `wisal-front/src/app/transfer/ville/[city]/page.tsx`
- `/villes` — `wisal-front/src/app/villes/page.tsx`

## Composants et modules du site qui appellent l'API du domaine

- `wisal-front/src/app/apercu/page.tsx`
- `wisal-front/src/components/media/newsletter-box.tsx`
- `wisal-front/src/lib/career/data.ts`
- `wisal-front/src/lib/content/menus.ts`
- `wisal-front/src/lib/content/pages.ts`
- `wisal-front/src/lib/legal/data.ts`
- `wisal-front/src/lib/media/data.ts`
- `wisal-front/src/lib/seo/cities.ts`
- `wisal-front/src/lib/seo/not-found-proxy.ts`
- `wisal-front/src/lib/seo/sitemap.ts`
- `wisal-front/src/proxy.ts`

## Écrans de l'admin

- `/cms/blocs` — `wisal-admin/src/app/(admin)/cms/blocs/page.tsx`
- `/cms/categories` — `wisal-admin/src/app/(admin)/cms/categories/page.tsx`
- `/cms/emails` — `wisal-admin/src/app/(admin)/cms/emails/page.tsx`
- `/cms/libelles` — `wisal-admin/src/app/(admin)/cms/libelles/page.tsx`
- `/cms/medias` — `wisal-admin/src/app/(admin)/cms/medias/page.tsx`
- `/cms/menus` — `wisal-admin/src/app/(admin)/cms/menus/page.tsx`
- `/cms/pages` — `wisal-admin/src/app/(admin)/cms/pages/page.tsx`
- `/cms/pages/[id]` — `wisal-admin/src/app/(admin)/cms/pages/[id]/page.tsx`
- `/cms/referencement` — `wisal-admin/src/app/(admin)/cms/referencement/page.tsx`
- `/cms/tags` — `wisal-admin/src/app/(admin)/cms/tags/page.tsx`
- `/emails` — `wisal-admin/src/app/(admin)/emails/page.tsx`
- `/media` — `wisal-admin/src/app/(admin)/media/page.tsx`

## Endpoints

| Méthode | Chemin | Auth | Droits | Source |
|---|---|---|---|---|
| GET | `/api/cms/pages/:type` | aucune |  | `wisal-backend/src/modules/cms/cms.routes.ts:24` |
| GET | `/api/cms/pages/:type/*slug` | facultative | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:31` |
| GET | `/api/cms/menus/:key` | aucune |  | `wisal-backend/src/modules/cms/cms.routes.ts:42` |
| GET | `/api/cms/city-pages` | aucune |  | `wisal-backend/src/modules/cms/cms.routes.ts:47` |
| GET | `/api/cms/sitemap` | aucune |  | `wisal-backend/src/modules/cms/cms.routes.ts:51` |
| GET | `/api/admin/cms/pages` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:62` |
| GET | `/api/admin/cms/pages/:id` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:66` |
| POST | `/api/admin/cms/pages` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:69` |
| PATCH | `/api/admin/cms/pages/:id` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:72` |
| POST | `/api/admin/cms/pages/:id/publication` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:75` |
| GET | `/api/admin/cms/pages/:id/versions` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:78` |
| POST | `/api/admin/cms/pages/:id/versions/:version/restore` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:81` |
| PUT | `/api/admin/cms/pages/:id/draft` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:91` |
| POST | `/api/admin/cms/pages/:id/draft/publish` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:94` |
| DELETE | `/api/admin/cms/pages/:id/draft` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:97` |
| GET | `/api/admin/cms/pages/:id/draft/preview` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:100` |
| GET | `/api/admin/cms/preview` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:109` |
| GET | `/api/admin/cms/menus/:key` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:124` |
| PUT | `/api/admin/cms/menus/:key/draft` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:127` |
| POST | `/api/admin/cms/menus/:key/draft/publish` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:130` |
| DELETE | `/api/admin/cms/menus/:key/draft` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:133` |
| PUT | `/api/admin/cms/menus/:key` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:136` |
| DELETE | `/api/admin/cms/menus/:key` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:143` |
| GET | `/api/admin/cms/menus/:key/versions` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:146` |
| POST | `/api/admin/cms/menus/:key/versions/:version/restore` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:149` |
| POST | `/api/admin/cms/media` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:153` |
| GET | `/api/admin/cms/email-templates` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:160` |
| PUT | `/api/admin/cms/email-templates/:key` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:163` |
| DELETE | `/api/admin/cms/email-templates/:key` | obligatoire | can_edit_content | `wisal-backend/src/modules/cms/cms.routes.ts:167` |
| GET | `/api/media/categories` | aucune |  | `wisal-backend/src/modules/media/media.routes.ts:15` |
| GET | `/api/media/categories/:slug` | aucune |  | `wisal-backend/src/modules/media/media.routes.ts:20` |
| GET | `/api/media/articles` | aucune |  | `wisal-backend/src/modules/media/media.routes.ts:25` |
| GET | `/api/media/articles/:type/:slug` | aucune |  | `wisal-backend/src/modules/media/media.routes.ts:30` |
| GET | `/api/media/sitemap` | aucune |  | `wisal-backend/src/modules/media/media.routes.ts:35` |
| GET | `/api/admin/media/categories` | obligatoire | can_edit_content | `wisal-backend/src/modules/media/media.routes.ts:45` |
| POST | `/api/admin/media/categories` | obligatoire | can_edit_content | `wisal-backend/src/modules/media/media.routes.ts:48` |
| PATCH | `/api/admin/media/categories/:id` | obligatoire | can_edit_content | `wisal-backend/src/modules/media/media.routes.ts:51` |
| DELETE | `/api/admin/media/categories/:id` | obligatoire | can_edit_content | `wisal-backend/src/modules/media/media.routes.ts:54` |
| GET | `/api/admin/media/articles/:id/meta` | obligatoire | can_edit_content | `wisal-backend/src/modules/media/media.routes.ts:59` |
| PUT | `/api/admin/media/articles/:id/meta` | obligatoire | can_edit_content | `wisal-backend/src/modules/media/media.routes.ts:62` |
| POST | `/api/newsletter/subscribe` | aucune |  | `wisal-backend/src/modules/newsletter/newsletter.routes.ts:24` |
| POST | `/api/newsletter/confirm` | aucune |  | `wisal-backend/src/modules/newsletter/newsletter.routes.ts:42` |
| POST | `/api/newsletter/unsubscribe` | aucune |  | `wisal-backend/src/modules/newsletter/newsletter.routes.ts:52` |

## Services backend (fonctions appelées par les routes)

- listPublished() — `wisal-backend/src/modules/cms/cms.service.ts:223`
- getPublishedPage() — `wisal-backend/src/modules/cms/cms.service.ts:203`
- check() — `wisal-backend/src/modules/authz/authz.service.ts:19`
- getMenu() — `wisal-backend/src/modules/cms/cms.service.ts:247`
- cityPages() — `wisal-backend/src/modules/cms/cms.service.ts:334`
- sitemapEntries() — `wisal-backend/src/modules/cms/cms.service.ts:345`
- adminListPages() — `wisal-backend/src/modules/cms/cms.service.ts:231`
- getPageForAdmin() — `wisal-backend/src/modules/cms/cms.service.ts:238`
- createPage() — `wisal-backend/src/modules/cms/cms.service.ts:42`
- updatePage() — `wisal-backend/src/modules/cms/cms.service.ts:54`
- setPublication() — `wisal-backend/src/modules/cms/cms.service.ts:147`
- listVersions() — `wisal-backend/src/modules/cms/cms.service.ts:73`
- restoreVersion() — `wisal-backend/src/modules/cms/cms.service.ts:85`
- saveDraft() — `wisal-backend/src/modules/cms/cms.service.ts:101`
- publishDraft() — `wisal-backend/src/modules/cms/cms.service.ts:121`
- discardDraft() — `wisal-backend/src/modules/cms/cms.service.ts:133`
- draftPreview() — `wisal-backend/src/modules/cms/cms.service.ts:141`
- mediaFor() — `wisal-backend/src/modules/mediatheque/mediatheque.service.ts:212`
- getMenuForAdmin() — `wisal-backend/src/modules/cms/cms.service.ts:254`
- saveMenuDraft() — `wisal-backend/src/modules/cms/cms.service.ts:260`
- publishMenuDraft() — `wisal-backend/src/modules/cms/cms.service.ts:270`
- discardMenuDraft() — `wisal-backend/src/modules/cms/cms.service.ts:278`
- setMenu() — `wisal-backend/src/modules/cms/cms.service.ts:287`
- resetMenu() — `wisal-backend/src/modules/cms/cms.service.ts:302`
- listMenuVersions() — `wisal-backend/src/modules/cms/cms.service.ts:312`
- restoreMenuVersion() — `wisal-backend/src/modules/cms/cms.service.ts:317`
- uploadMedia() — `wisal-backend/src/modules/cms/cms.service.ts:324`
- adminTemplates() — `wisal-backend/src/modules/emails/emails.templates.ts:103`
- saveTemplate() — `wisal-backend/src/modules/emails/emails.templates.ts:67`
- resetTemplate() — `wisal-backend/src/modules/emails/emails.templates.ts:79`
- listCategories() — `wisal-backend/src/modules/media/media.service.ts:156`
- getCategory() — `wisal-backend/src/modules/media/media.service.ts:179`
- listArticles() — `wisal-backend/src/modules/media/media.service.ts:86`
- getArticle() — `wisal-backend/src/modules/media/media.service.ts:107`
- sitemap() — `wisal-backend/src/modules/media/media.service.ts:187`
- createCategory() — `wisal-backend/src/modules/media/media.service.ts:202`
- updateCategory() — `wisal-backend/src/modules/media/media.service.ts:208`
- deleteCategory() — `wisal-backend/src/modules/media/media.service.ts:224`
- getMeta() — `wisal-backend/src/modules/media/media.service.ts:239`
- setMeta() — `wisal-backend/src/modules/media/media.service.ts:245`

## Tables et relations

- cms_pages — `wisal-backend/src/db/schema.ts:810`
- cms_page_versions — `wisal-backend/src/db/schema.ts:856`
- media_article_meta — `wisal-backend/src/db/schema/media.ts:24`
- newsletter_subscribers — `wisal-backend/src/db/schema.ts:1008`
- newsletter_drafts — `wisal-backend/src/db/schema/automations.ts:113`

Clés étrangères :

- newsletter_drafts.approved_by_id → users
- media_article_meta.page_id → cms_pages
- media_article_meta.category_id → taxonomy_terms
- cms_page_versions.page_id → cms_pages

## Droits

`can_edit_content`

## Tâches asynchrones

- `cms-publish` (every: 5 * 60 * 1000) — `wisal-backend/src/worker.ts:68`

## Infrastructure

- API et worker : services `api` et `worker` (`wisal-Deploy/dokploy/docker-compose.yml:253`), PostgreSQL, Redis, OpenFGA.

## Tests

- API `wisal-backend/tests/admin-content.test.ts`
- API `wisal-backend/tests/alerts-newsletter-ads.test.ts`
- API `wisal-backend/tests/automations.test.ts`
- API `wisal-backend/tests/cms-locale-legal.test.ts`
- API `wisal-backend/tests/cms.test.ts`
- API `wisal-backend/tests/content.test.ts`
- API `wisal-backend/tests/correctifs-a.test.ts`
- API `wisal-backend/tests/demo-data.test.ts`
- API `wisal-backend/tests/emails.test.ts`
- API `wisal-backend/tests/images-variantes.test.ts`
- API `wisal-backend/tests/juridique-contact.test.ts`
- API `wisal-backend/tests/login-code.test.ts`
- API `wisal-backend/tests/media.test.ts`
- API `wisal-backend/tests/mediatheque.test.ts`
- API `wisal-backend/tests/recherche.test.ts`
- API `wisal-backend/tests/rien-en-dur-2.test.ts`
- API `wisal-backend/tests/rien-en-dur-3.test.ts`
- API `wisal-backend/tests/securite.test.ts`
- API `wisal-backend/tests/seo.test.ts`
- API `wisal-backend/tests/tags.test.ts`
- API `wisal-backend/tests/visuels.test.ts`
- e2e `wisal-backend/e2e/e2e-contenu.mjs`
- e2e `wisal-backend/e2e/e2e-crud-all.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-2.mjs`
- e2e `wisal-backend/e2e/e2e-rien-en-dur-3.mjs`
- site `wisal-front/src/lib/content/__tests__/video-courte.test.ts`
- site `wisal-front/src/lib/media/__tests__/gallery.test.ts`
- site `wisal-front/src/lib/media/__tests__/rss.test.ts`
- site `wisal-front/src/lib/media/__tests__/variants.test.ts`
- site `wisal-front/src/lib/__tests__/content.test.ts`
- site `wisal-front/src/lib/__tests__/example-noindex.test.ts`
- site `wisal-front/src/lib/__tests__/not-found-proxy.test.ts`
- site `wisal-front/src/lib/__tests__/proxy-category-redirect.test.ts`
- site `wisal-front/src/lib/__tests__/rien-en-dur-2.test.ts`
- admin `wisal-admin/src/__tests__/helpers.test.ts`
- admin `wisal-admin/src/__tests__/seo.test.ts`

## Dépendances envers les autres domaines

—

