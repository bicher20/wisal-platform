# Pile technique (versions déclarées dans les `package.json` et le Compose)

| Couche | Technologie | Preuve |
|---|---|---|
| Site | Next.js 16.5.3 (App Router, Cache Components), React 19.3.1, HeroUI 3, Tailwind 4.3.3, nuqs, TanStack Query 5, zod 4, Phosphor | `wisal-front/package.json:1`, `wisal-front/next.config.ts:12` |
| Cartes (site, admin) | MapLibre GL + PMTiles + supercluster, et Google Maps (fournisseur choisi par l'API) | `wisal-front/src/lib/maps/provider.ts:34` |
| Admin | Next.js 16.5.3, React 19.3.1, Ant Design 6, ProComponents 3, Tiptap 3, dnd-kit | `wisal-admin/package.json:1` |
| API | Express 5, TypeScript 6 strict, Drizzle ORM 0.45, zod 4, OpenFGA SDK 0.9, BullMQ 6, ioredis, argon2, jose, helmet, sharp, file-type, sanitize-html, resend | `wisal-backend/package.json:1` |
| Données | PostgreSQL 16 + PostGIS 3.5 (image construite), Redis 7.4, OpenFGA 1.18.1 | `wisal-Deploy/dokploy/docker-compose.yml:131` |
| Fichiers | volume Docker `storage` (pilote local seul), Caddy (`statique`) pour media et tuiles | `wisal-backend/src/shared/storage/storage.ts:74` |
| Antivirus | ClamAV 1.4 | `wisal-Deploy/dokploy/docker-compose.yml:225` |
| Sauvegardes | restic, chiffrées, incrémentales | `wisal-Deploy/dokploy/docker-compose.yml:481` |
| Orchestration | Dokploy + Traefik 3.6 | `wisal-Deploy/README.md:1` |
| CI | GitHub Actions (gratuit sur dépôts publics) : lint, types, tests (base réelle pour l'API), build, Sécurité (gitleaks, osv-scanner) | `wisal-backend/.github/workflows/ci.yml:1` |

## Outils du dépôt central

| Outil | Version | Licence | Usage |
|---|---|---|---|
| Node.js (scripts `tools/`) | ≥ 20 | MIT | extraction, impact, documentation |
| yaml | 2.9.1 | ISC | lecture du Compose et de Traefik |
| Mermaid | 13 (syntaxe) | MIT | diagrammes versionnés (`docs/diagrams`) |

Évaluation des outils de cartographie : [`docs/operations/TOOLS.md`](../operations/TOOLS.md).
