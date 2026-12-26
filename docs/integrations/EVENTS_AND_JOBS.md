# Événements et tâches asynchrones

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@8dbb7f7, wisal-front@44feaac, wisal-admin@7710c9a, wisal-Deploy@438bcdf). Ne pas modifier à la main : relancer `wisal graph`.

Toutes les tâches tournent dans le processus `worker` (Compose), jamais dans le serveur web. Files BullMQ dans Redis ; boucle outbox pour les droits OpenFGA.

| Tâche | File | Planification | Traitement | Tables (lecture/écriture) | Source |
|---|---|---|---|---|---|
| `sla-check` | leads | à la demande | checkSla() | lead_events (écrit), leads (écrit/lit), notifications (écrit), staff_notifications (écrit), email_deliveries (écrit), content_entries (lit), settings (lit), email_templates (lit) | `wisal-backend/src/worker.ts:60` |
| `sla-sweep` | leads | every: 15 * 60 * 1000 | overdueLeadIds(), checkSla() | leads (lit), lead_events (écrit), notifications (écrit), staff_notifications (écrit), email_deliveries (écrit), content_entries (lit), settings (lit), email_templates (lit) | `wisal-backend/src/worker.ts:61` |
| `leads-recontact` | leads | every: 60 * 60 * 1000 | runDueRecontacts() | leads (lit), lead_events (écrit), lead_lost_reasons (lit), lead_stages (lit), users (lit), notifications (écrit), staff_notifications (écrit), email_deliveries (écrit) | `wisal-backend/src/worker.ts:65` |
| `daily-digest` | leads | pattern: '0 8 * * *', tz: 'Africa/Casablanca' | sendDailyDigest() | leads (lit), lead_stages (lit), staff_notifications (écrit), email_deliveries (écrit), notifications (référence), email_templates (lit), settings (lit) | `wisal-backend/src/worker.ts:66` |
| `listing-lifecycle` | leads | pattern: '0 3 * * *', tz: 'Africa/Casablanca' | runListingLifecycle() | listings (écrit) | `wisal-backend/src/worker.ts:67` |
| `cms-publish` | leads | every: 5 * 60 * 1000 | publishScheduled() | cms_pages (écrit) | `wisal-backend/src/worker.ts:68` |
| `search-alerts` | leads | pattern: '0 7 * * *', tz: 'Africa/Casablanca' | runAlerts() | saved_searches (écrit/lit), users (lit), listings (lit), organizations (lit), listing_promotions (lit), settings (lit), listing_photos (lit), email_templates (lit) | `wisal-backend/src/worker.ts:69` |
| `promotions-expire` | leads | every: 60 * 60 * 1000 | endStalePromotions() | listing_promotions (écrit), listings (référence) | `wisal-backend/src/worker.ts:70` |
| `career-reminders` | leads | pattern: '0 9 * * *', tz: 'Africa/Casablanca' | runApplicationReminders() | job_applications (écrit/lit), listings (lit), users (lit), settings (lit), email_templates (lit) | `wisal-backend/src/worker.ts:71` |
| `academy-reminders` | leads | pattern: '5 * * * *', tz: 'Africa/Casablanca' | runReminders() | academy_courses (lit), academy_registrations (lit), academy_sessions (écrit), users (lit), content_entries (lit), email_templates (lit) | `wisal-backend/src/worker.ts:72` |
| `geo-reassign` | leads | pattern: '30 3 * * *', tz: 'Africa/Casablanca' | reassignNeighborhoods() | listings (référence) | `wisal-backend/src/worker.ts:73` |
| `content-trash-purge` | leads | pattern: '30 3 * * *', tz: 'Africa/Casablanca' | purgeExpiredTrash() | content_trash (lit), listing_photos (lit), listings (écrit/lit), documents (écrit), academy_courses (écrit), cms_pages (écrit/lit), outbox (écrit), access_requests (lit) | `wisal-backend/src/worker.ts:74` |
| `emails-maintenance` | leads | pattern: '20 3 * * *', tz: 'Africa/Casablanca' | emailsMaintenance() | email_deliveries (écrit), settings (lit) | `wisal-backend/src/worker.ts:75` |
| `audit-retention` | leads | pattern: '40 3 * * *', tz: 'Africa/Casablanca' | purgeExpiredAudit() | audit_logs (écrit), settings (lit) | `wisal-backend/src/worker.ts:76` |
| `db-vacuum-analyze` | leads | pattern: '15 5 * * 0', tz: 'Africa/Casablanca' | vacuumAnalyze() |  | `wisal-backend/src/worker.ts:77` |
| `stats-retention` | leads | pattern: '10 4 * * *', tz: 'Africa/Casablanca' | purgeAudience() | settings (lit) | `wisal-backend/src/worker.ts:78` |
| `payments-expire` | leads | every: 10 * 60 * 1000 | expireAbandonedPayments(), expireUnpaidRegistrations() | payments (écrit/lit), academy_courses (lit), academy_registrations (écrit/lit), academy_sessions (écrit/lit), payment_events (écrit), notifications (écrit), users (lit), settings (lit) | `wisal-backend/src/worker.ts:80` |
| `automations-frequent` | leads | every: 15 * 60 * 1000 | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.ts:79` |
| `automations-daily` | leads | pattern: '10 9 * * *', tz: 'Africa/Casablanca' | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.ts:79` |
| `automations-weekly` | leads | pattern: '0 8 * * 1', tz: 'Africa/Casablanca' | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.ts:79` |
| `automations-monthly` | leads | pattern: '30 7 * * *', tz: 'Africa/Casablanca' | runCadence() | automation_sends (écrit/lit), settings (lit), automation_rules (lit) | `wisal-backend/src/worker.ts:79` |
| `send (e-mails)` | emails | à la demande | deliverMail() |  | `wisal-backend/src/worker.ts:42` |
| `generer (studio visuel)` | visuels | à la demande | executerGeneration() | visuel_generations (écrit), visuel_variantes (écrit), audit_logs (écrit), settings (lit) | `wisal-backend/src/worker.ts:89` |
| `revalidate (site)` | site-revalidate | à la demande | callSiteRevalidate() |  | `wisal-backend/src/worker.ts:25` |
| `outbox (droits OpenFGA)` | boucle du worker | boucle continue (1 s à vide) | processOutboxBatch() | outbox (écrit/lit) | `wisal-backend/src/worker.ts:104` |

## Déclencheurs à la demande (`queue.add`)

- `sla-check` ajouté par `wisal-backend/src/modules/leads/leads.jobs.ts:27`
- `generer` ajouté par `wisal-backend/src/modules/visuels/visuels.jobs.ts:24`
- `send` ajouté par `wisal-backend/src/shared/email/mailer.ts:252`
- `revalidate` ajouté par `wisal-backend/src/shared/revalidate.ts:85`

## Planifications déclarées

- `academy-reminders` : pattern: '5 * * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/academy/academy.jobs.ts:7`
- `content-trash-purge` : pattern: '30 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/admin-content/admin-content.jobs.ts:7`
- `automations-frequent` : every: 15 * 60 * 1000 — `wisal-backend/src/modules/automations/automations.jobs.ts:14`
- `automations-daily` : pattern: '10 9 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/automations/automations.jobs.ts:16`
- `automations-weekly` : pattern: '0 8 * * 1', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/automations/automations.jobs.ts:18`
- `automations-monthly` : pattern: '30 7 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/automations/automations.jobs.ts:20`
- `emails-maintenance` : pattern: '20 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/emails/emails.jobs.ts:7`
- `daily-digest` : pattern: '0 8 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:33`
- `sla-sweep` : every: 15 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:34`
- `leads-recontact` : every: 60 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:36`
- `search-alerts` : pattern: '0 7 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:38`
- `cms-publish` : every: 5 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:40`
- `payments-expire` : every: 10 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:43`
- `listing-lifecycle` : pattern: '0 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:44`
- `promotions-expire` : every: 60 * 60 * 1000 — `wisal-backend/src/modules/leads/leads.jobs.ts:46`
- `career-reminders` : pattern: '0 9 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:48`
- `geo-reassign` : pattern: '30 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/leads/leads.jobs.ts:50`
- `audit-retention` : pattern: '40 3 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/maintenance/maintenance.jobs.ts:11`
- `db-vacuum-analyze` : pattern: '15 5 * * 0', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/maintenance/maintenance.jobs.ts:12`
- `stats-retention` : pattern: '10 4 * * *', tz: 'Africa/Casablanca' — `wisal-backend/src/modules/stats/stats.jobs.ts:12`

## Webhooks et points d'entrée externes (hors CSRF)

- `POST /api/webhooks/resend` — `wisal-backend/src/modules/emails/emails.routes.ts:36`
- `POST /api/promotions/events` — `wisal-backend/src/modules/promotions/promotions.routes.ts:107`
- `POST /api/payments/cmi/callback` — `wisal-backend/src/modules/payments/payments.routes.ts:41`
- `POST /api/payments/cmi/ok` — `wisal-backend/src/modules/payments/payments.routes.ts:62`
- `POST /api/payments/cmi/fail` — `wisal-backend/src/modules/payments/payments.routes.ts:63`
- `GET /api/emails/unsubscribe` — `wisal-backend/src/modules/emails/emails.routes.ts:75`
- `POST /api/emails/unsubscribe` — `wisal-backend/src/modules/emails/emails.routes.ts:87`
