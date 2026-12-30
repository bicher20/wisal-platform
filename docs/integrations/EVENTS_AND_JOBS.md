# Événements et tâches asynchrones

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

Toutes les tâches tournent dans le processus `worker` (Compose), jamais dans le serveur web. Files BullMQ dans Redis ; boucle outbox pour les droits OpenFGA.

| Tâche | File | Planification | Traitement | Tables (lecture/écriture) | Source |
|---|---|---|---|---|---|
| `battement` | leads | every: 60_000 |  |  | `wisal-backend/src/worker.ts:55` |
| `sla-check` | leads | à la demande | checkSla() | lead_events (écrit), leads (écrit/lit), notifications (écrit), staff_notifications (écrit), staff_grants (lit), users (lit), email_deliveries (écrit), content_entries (lit) | `wisal-backend/src/worker.jobs.ts:60` |
| `sla-sweep` | leads | every: 15 * 60 * 1000 | overdueLeadIds(), checkSla() | leads (lit), lead_events (écrit), notifications (écrit), staff_notifications (écrit), staff_grants (lit), users (lit), email_deliveries (écrit), content_entries (lit) | `wisal-backend/src/worker.jobs.ts:61` |
| `leads-recontact` | leads | every: 60 * 60 * 1000 | runDueRecontacts() | leads (lit), lead_events (écrit), lead_lost_reasons (lit), lead_stages (lit), users (lit), project_requests (lit), notifications (référence), project_events (lit) | `wisal-backend/src/worker.jobs.ts:62` |
| `leads-follow-up` | leads | every: 5 * 60 * 1000 | runDueFollowUps() | leads (écrit/lit), notifications (référence), staff_notifications (écrit), staff_grants (lit), users (lit), email_deliveries (écrit) | `wisal-backend/src/worker.jobs.ts:63` |
| `daily-digest` | leads | pattern: '0 8 * * *', tz: 'Africa/Casablanca' | sendDailyDigest() | leads (lit), lead_stages (lit), staff_notifications (écrit), notifications (référence), email_templates (lit), staff_grants (lit), users (lit), email_deliveries (écrit) | `wisal-backend/src/worker.jobs.ts:64` |
| `listing-lifecycle` | leads | pattern: '0 3 * * *', tz: 'Africa/Casablanca' | runListingLifecycle() | listings (écrit) | `wisal-backend/src/worker.jobs.ts:65` |
| `cms-publish` | leads | every: 5 * 60 * 1000 | publishScheduled() | cms_pages (écrit/lit), audit_logs (écrit), media_assets (lit), cms_page_versions (écrit) | `wisal-backend/src/worker.jobs.ts:66` |
| `search-alerts` | leads | pattern: '0 7 * * *', tz: 'Africa/Casablanca' | runAlerts() | saved_searches (lit), users (lit), listings (lit), organizations (lit), listing_promotions (lit), promotion_orders (référence), settings (lit), email_deliveries (référence) | `wisal-backend/src/worker.jobs.ts:67` |
| `promotions-expire` | leads | every: 60 * 60 * 1000 | endStalePromotions() | listing_promotions (écrit), listings (référence) | `wisal-backend/src/worker.jobs.ts:68` |
| `career-reminders` | leads | pattern: '0 9 * * *', tz: 'Africa/Casablanca' | runApplicationReminders() | job_applications (écrit/lit), listings (lit), users (lit), settings (lit), email_deliveries (référence), email_templates (lit) | `wisal-backend/src/worker.jobs.ts:69` |
| `academy-reminders` | leads | pattern: '5 * * * *', tz: 'Africa/Casablanca' | runReminders() | academy_courses (lit), academy_registrations (lit), academy_sessions (écrit/lit), users (lit), email_deliveries (référence), content_entries (lit), email_templates (lit) | `wisal-backend/src/worker.jobs.ts:70` |
| `geo-reassign` | leads | pattern: '30 3 * * *', tz: 'Africa/Casablanca' | reassignNeighborhoods() | listings (référence) | `wisal-backend/src/worker.jobs.ts:71` |
| `content-trash-purge` | leads | pattern: '30 3 * * *', tz: 'Africa/Casablanca' | purgeExpiredTrash() | content_trash (lit), audit_logs (lit), documents (référence), leads (référence), listings (référence), memberships (référence), products (référence), users (lit) | `wisal-backend/src/worker.jobs.ts:72` |
| `emails-maintenance` | leads | pattern: '20 3 * * *', tz: 'Africa/Casablanca' | emailsMaintenance() | email_deliveries (écrit), settings (lit) | `wisal-backend/src/worker.jobs.ts:73` |
| `emails-reconcile` | leads | every: 15 * 60 * 1000 | reconcilierEmails() | email_deliveries (écrit/lit), leads (lit), staff_notifications (écrit), users (lit), notifications (référence) | `wisal-backend/src/worker.jobs.ts:74` |
| `audit-retention` | leads | pattern: '40 3 * * *', tz: 'Africa/Casablanca' | purgeExpiredAudit() | audit_logs (écrit), settings (lit) | `wisal-backend/src/worker.jobs.ts:75` |
| `db-vacuum-analyze` | leads | pattern: '15 5 * * 0', tz: 'Africa/Casablanca' | vacuumAnalyze() |  | `wisal-backend/src/worker.jobs.ts:76` |
| `idempotency-purge` | leads | pattern: '25 * * * *', tz: 'Africa/Casablanca' | purgerClesEnvoi() | idempotency_keys (écrit) | `wisal-backend/src/worker.jobs.ts:77` |
| `stats-retention` | leads | pattern: '10 4 * * *', tz: 'Africa/Casablanca' | purgeAudience() | settings (lit) | `wisal-backend/src/worker.jobs.ts:78` |
| `visuels-balayage` | leads | every: 5 * 60_000 | balayerGenerations() | visuel_generations (écrit/lit), audit_logs (écrit) | `wisal-backend/src/worker.jobs.ts:79` |
| `payments-expire` | leads | every: 10 * 60 * 1000 | expireAbandonedPayments(), expireUnpaidRegistrations() | payments (écrit/lit), academy_courses (lit), academy_registrations (écrit/lit), academy_sessions (écrit/lit), payment_events (écrit), notifications (écrit), users (lit), settings (lit) | `wisal-backend/src/worker.jobs.ts:82` |
| `automations-frequent` | leads | every: 15 * 60 * 1000 | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.jobs.ts:83` |
| `automations-daily` | leads | pattern: '10 9 * * *', tz: 'Africa/Casablanca' | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.jobs.ts:83` |
| `automations-weekly` | leads | pattern: '0 8 * * 1', tz: 'Africa/Casablanca' | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.jobs.ts:83` |
| `automations-monthly` | leads | pattern: '30 7 * * *', tz: 'Africa/Casablanca' | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.jobs.ts:83` |
| `send (e-mails)` | emails | à la demande | deliverMail() | email_deliveries (référence) | `wisal-backend/src/worker.ts:36` |
| `generer (studio visuel)` | visuels | à la demande | executerGeneration() | visuel_generations (écrit), audit_logs (écrit), visuel_variantes (écrit), settings (lit) | `wisal-backend/src/worker.ts:62` |
| `revalidate (site)` | site-revalidate | à la demande | callSiteRevalidate() |  | `wisal-backend/src/worker.ts:21` |
| `outbox (droits OpenFGA)` | boucle du worker | boucle continue (1 s à vide) | processOutboxBatch() | outbox (écrit/lit) | `wisal-backend/src/worker.ts:72` |

## Déclencheurs à la demande (`queue.add`)

- `send` ajouté par `wisal-backend/src/modules/emails/emails.reprise.ts:104`
- `sla-check` ajouté par `wisal-backend/src/modules/leads/leads.jobs.ts:28`
- `generer` ajouté par `wisal-backend/src/modules/visuels/visuels.jobs.ts:22`
- `send` ajouté par `wisal-backend/src/shared/email/mailer.ts:409`
- `revalidate` ajouté par `wisal-backend/src/shared/revalidate.ts:26`
- `confirmation` ajouté par `wisal-backend/src/shared/revalidate.ts:170`
- `battement` ajouté par `wisal-backend/src/worker.ts:109`

## Planifications déclarées

- `academy-reminders` : pattern: '5 * * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/academy/academy.jobs.ts:7`
- `content-trash-purge` : pattern: '30 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/admin-content/admin-content.jobs.ts:7`
- `automations-frequent` : every: 15 * 60 * 1000 — `wisal-backend/src/modules/automations/automations.jobs.ts:14`
- `automations-daily` : pattern: '10 9 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/automations/automations.jobs.ts:16`
- `automations-weekly` : pattern: '0 8 * * 1', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/automations/automations.jobs.ts:18`
- `automations-monthly` : pattern: '30 7 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/automations/automations.jobs.ts:20`
- `emails-maintenance` : pattern: '20 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/emails/emails.jobs.ts:9`
- `emails-reconcile` : every: 15 * 60 * 1000 — `wisal-backend/src/modules/emails/emails.jobs.ts:10`
- `daily-digest` : pattern: '0 8 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:37`
- `sla-sweep` : every: 15 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:38`
- `leads-recontact` : every: 60 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:40`
- `leads-follow-up` : every: 5 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:42`
- `search-alerts` : pattern: '0 7 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:44`
- `cms-publish` : every: 5 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:46`
- `payments-expire` : every: 10 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:49`
- `listing-lifecycle` : pattern: '0 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:50`
- `promotions-expire` : every: 60 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:52`
- `career-reminders` : pattern: '0 9 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:54`
- `geo-reassign` : pattern: '30 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:56`
- `audit-retention` : pattern: '40 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/maintenance/maintenance.jobs.ts:12`
- `db-vacuum-analyze` : pattern: '15 5 * * 0', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/maintenance/maintenance.jobs.ts:13`
- `idempotency-purge` : pattern: '25 * * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/maintenance/maintenance.jobs.ts:14`
- `stats-retention` : pattern: '10 4 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/stats/stats.jobs.ts:12`
- `visuels-balayage` : every: 5 * 60_000 — `wisal-backend/src/modules/visuels/visuels.reprise.ts:19`
- `battement` : every: 60_000 — `wisal-backend/src/worker.jobs.ts:95`

## Webhooks et points d'entrée externes (hors CSRF)

- `POST /api/webhooks/resend` — `wisal-backend/src/modules/emails/emails.routes.ts:37`
- `POST /api/promotions/events` — `wisal-backend/src/modules/promotions/promotions.routes.ts:108`
- `POST /api/payments/cmi/callback` — `wisal-backend/src/modules/payments/payments.routes.ts:42`
- `POST /api/payments/cmi/ok` — `wisal-backend/src/modules/payments/payments.routes.ts:63`
- `POST /api/payments/cmi/fail` — `wisal-backend/src/modules/payments/payments.routes.ts:64`
- `GET /api/emails/unsubscribe` — `wisal-backend/src/modules/emails/emails.routes.ts:76`
- `POST /api/emails/unsubscribe` — `wisal-backend/src/modules/emails/emails.routes.ts:88`
