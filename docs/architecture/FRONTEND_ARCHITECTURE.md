# Architecture du site public (wisal-front)

## Organisation

- `src/app/` : pages (App Router), dont l'espace connecté sous `/espace` ; nombre à jour : [`reports/AUDIT.md`](../../reports/AUDIT.md). Routes techniques : `sitemap.xml`, `sitemaps/[name]`, `llms.txt`, `llms-full.txt`, `media/rss.xml`, `api/revalidate`.
- `src/components/<domaine>/` : composants par rubrique ; `src/components/ui`, `forms`, `content` (blocs du CMS), `maps`, `seo`.
- `src/lib/` : accès API (`api.ts`), données par rubrique (`<domaine>/data.ts`), dictionnaire (`content/`), SEO (`seo/`), cartes (`maps/`), CSP (`csp.ts`).
- `src/proxy.ts` : renvoie un vrai 404 pour les fiches inconnues (`wisal-front/src/proxy.ts:16`).

## Accès aux données

| Fonction | Contexte | Méthode | Preuve |
|---|---|---|---|
| `serverGet` | rendu serveur, cache Next | GET | `wisal-front/src/lib/api.ts:28` |
| `clientFetch` | navigateur, cookies + CSRF, renouvellement de session | explicite, sinon POST si corps, sinon GET | `wisal-front/src/lib/api.ts:66` |
| `supplyFetch` | panier Fournitures (jeton de panier) | idem | `wisal-front/src/lib/supply/client.ts:38` |

## Règles structurantes

- **Rien en dur** : textes via le dictionnaire de l'API (`wisal-front/AGENTS.md:45`), contrôlé par test.
- **Jetons de design** uniquement (`wisal-front/src/app/globals.css:1`), HeroUI restylé, Phosphor.
- **Cartes** : l'API choisit Google ou MapLibre/PMTiles (`wisal-front/src/lib/maps/provider.ts:34`).
- **Sécurité** : CSP construite par `wisal-front/src/lib/csp.ts:53` (`'unsafe-inline'` assumé pour le cache) ; HTML du CMS nettoyé côté API avant stockage.
- **SEO** : sitemaps, robots, JSON-LD typés (`wisal-front/src/lib/seo/jsonld.tsx:16`).

## Tests

Tests Vitest de fonctions (`src/lib/**/__tests__`) et de composants (Testing Library : `wisal-front/src/components/consents/accords.test.tsx`). Parcours Chrome joués par la CI de l'API (`wisal-backend/.github/workflows/parcours.yml`), pas encore par celle du site.
