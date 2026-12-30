# Relations entre entités

> Généré par `tools/docs.mjs` depuis le code (wisal-backend@6824f6e, wisal-front@4910360, wisal-admin@59c77d0, wisal-Deploy@ffe8bca). Ne pas modifier à la main : relancer `wisal graph`.

138 clés étrangères déclarées. Diagramme complet : `docs/diagrams/DATABASE_RELATIONSHIPS.mmd`.

```mermaid
erDiagram
  academy_courses {
    uuid id PK
    text slug
    uuid created_by_id FK
    text title
    text summary
    text objectives
  }
  academy_sessions {
    uuid id PK
    uuid course_id FK
    timestamp starts_at
    timestamp ends_at
    text venue
    integer price
  }
  academy_registrations {
    uuid id PK
    uuid course_id FK
    uuid user_id FK
    academyRegistrationStatus status
    text message
    boolean partner_consent
  }
  content_trash {
    uuid id PK
    uuid target_id
    text title
    text reason
    uuid deleted_by_id FK
    timestamp deleted_at
  }
  automation_rules {
    text key PK
    boolean enabled
    text bell_body
    uuid updated_by_id FK
  }
  automation_sends {
    uuid id PK
    text rule_key
    text subject_key
    uuid user_id FK
    text status
    boolean emailed
  }
  automation_settings {
    text key PK
    jsonb value
    uuid updated_by_id FK
  }
  notification_preferences {
    uuid user_id FK
    text category
    boolean email
    boolean in_app
  }
  listing_prescreens {
    uuid listing_id PK
    integer score
    timestamp checked_at
  }
  newsletter_drafts {
    uuid id PK
    text subject
    text body
    uuid approved_by_id FK
    timestamp approved_at
    timestamp sent_at
  }
  candidate_profiles {
    uuid user_id PK
    text headline
    text profession
    jsonb specialties
    text experience_level
    integer years_experience
  }
  job_applications {
    uuid id PK
    uuid listing_id FK
    uuid candidate_id FK
    text cover_letter
    applicationStatus status
    timestamp status_changed_at
  }
  job_application_events {
    uuid id PK
    uuid application_id FK
    uuid actor_id
    applicationStatus from_status
    applicationStatus to_status
  }
  cv_unlocks {
    uuid id PK
    uuid recruiter_id FK
    uuid organization_id FK
    uuid candidate_id FK
    integer credits_spent
  }
  campus_events {
    uuid id PK
    text slug
    text title
    text kind
    text description
    text city
  }
  organization_recruiters {
    uuid organization_id FK
    uuid user_id FK
    uuid granted_by_id
  }
  content_entries {
    text key PK
    jsonb value
    integer version
    uuid updated_by_id
  }
  content_entry_versions {
    uuid id PK
    text key
    integer version
    jsonb value
    uuid created_by_id
  }
  media_assets {
    uuid id PK
    text key
    mediaKind kind
    text title
    text alt
    integer focal_y
  }
  pro_profiles {
    uuid id PK
    uuid organization_id FK
    text slug
    proRubric rubrics
    text headline
    text description
  }
  pro_photos {
    uuid id PK
    uuid profile_id FK
    text caption
    text storage_key
    integer width
    integer height
  }
  project_requests {
    uuid id PK
    uuid lead_id FK
    proRubric rubric
    text city
    projectStatus status
    timestamp chosen_at
  }
  project_events {
    uuid id PK
    uuid request_id FK
    text type
    uuid actor_id
    jsonb message_vars
  }
  project_forwards {
    uuid id PK
    uuid request_id FK
    uuid profile_id FK
    uuid forwarded_by_id FK
    text note_to_pro
    projectForwardStatus status
  }
  project_quotes {
    uuid id PK
    uuid forward_id FK
    integer amount_mad
    integer delay_weeks
    text message
    timestamp valid_until
  }
  inspirations {
    uuid id PK
    text slug
    proRubric rubric
    text title
    text description
    text tags
  }
  email_usage {
    text kind
    text period
    integer count
    timestamp updated_at
  }
  email_suppressions {
    text email PK
    text reason
    text detail
    timestamp created_at
  }
  idempotency_keys {
    uuid user_id FK
    text key
    integer status
    timestamp created_at
  }
  neighborhoods {
    uuid id PK
    text slug
    text name_fr
    text name_ar
    geometryMultiPolygon geom
    timestamp created_at
  }
  lab_profiles {
    uuid organization_id PK
    text slug
    text description
    text work_types
    text materials
    text cities_served
  }
  lab_profile_photos {
    uuid id PK
    uuid organization_id FK
    text storage_key
    integer width
    integer height
    smallint position
  }
  lab_orders {
    uuid id PK
    text reference
    uuid lab_organization_id FK
    uuid dentist_id FK
    text patient_ref
    text work_type
  }
  lab_order_events {
    uuid id PK
    uuid order_id FK
    labOrderStatus status
    uuid actor_id FK
    text note
  }
  lab_order_messages {
    uuid id PK
    uuid order_id FK
    uuid author_id FK
    boolean from_lab
    text body
    timestamp read_at
  }
  geo_usage {
    text month
    text sku
    integer count
    timestamp updated_at
  }
  media_article_meta {
    uuid page_id PK
    uuid category_id FK
    text tags
    boolean featured
    timestamp updated_at
  }
  staff_notifications {
    uuid id PK
    teamNotificationCategory category
    text title
    text summary
    jsonb payload
    teamEmailOutcome email_outcome
  }
  staff_notification_reads {
    uuid notification_id FK
    uuid user_id FK
    timestamp read_at
  }
  email_deliveries {
    uuid id PK
    teamNotificationCategory category
    text recipients
    text subject
    emailDeliveryStatus status
    integer attempts
  }
  listing_promotions {
    uuid id PK
    uuid listing_id FK
    promotionKind kind
    timestamp starts_at
    timestamp ends_at
    promotionStatus status
  }
  promotion_exposures {
    uuid promotion_id FK
    date day
    integer impressions
    integer clicks
  }
  promotion_orders {
    uuid id PK
    uuid listing_id FK
    uuid user_id FK
    text offer_key
    text label
    integer days
  }
  payments {
    uuid id PK
    paymentProvider provider
    payableType payable_type
    text payable_id
    uuid user_id FK
    integer amount_cents
  }
  payment_events {
    bigserial id PK
    uuid payment_id FK
    text reference
    text source
    text outcome
    jsonb payload
  }
  credit_pack_orders {
    uuid id PK
    uuid user_id FK
    text pack_key
    text label
    integer credits
    integer price_cents
  }
  cabinet_projects {
    uuid id PK
    uuid owner_id FK
    text name
    text kind
    text status
    text city
  }
  cabinet_project_steps {
    uuid project_id FK
    text step
    text block_motive
    text block_reason
    bigint planned_mad
    date due_date
  }
  cabinet_project_items {
    uuid id PK
    uuid project_id FK
    text step
    text kind
    uuid ref_id
  }
  cabinet_project_events {
    uuid id PK
    uuid project_id FK
    text type
    text step
    uuid actor_id
    jsonb meta
  }
  supply_products {
    uuid id PK
    text slug
    text name
    text brand
    text description
    supplyProductStatus status
  }
  supply_product_images {
    uuid id PK
    uuid product_id FK
    text storage_key
    integer width
    integer height
    integer position
  }
  supply_variants {
    uuid id PK
    uuid product_id FK
    text sku
    text label
    integer price_cents
    integer compare_at_cents
  }
  supply_price_tiers {
    uuid variant_id FK
    integer min_qty
    integer unit_price_cents
  }
  supply_promo_codes {
    uuid id PK
    text code
    integer min_subtotal_cents
    integer max_uses
    integer used_count
    boolean once_per_customer
  }
  supply_flash_sales {
    uuid id PK
    text name
    integer discount_percent
    timestamp starts_at
    timestamp ends_at
    boolean active
  }
  supply_flash_sale_products {
    uuid flash_sale_id FK
    uuid product_id FK
  }
  supply_shipping_cities {
    uuid id PK
    text city
    integer fee_cents
    boolean active
  }
  supply_carts {
    uuid id PK
    uuid user_id FK
    text token_hash
  }
  supply_cart_items {
    uuid cart_id FK
    uuid variant_id FK
    integer qty
  }
  supply_orders {
    uuid id PK
    text code
    uuid user_id FK
    text first_name
    text last_name
    text email
  }
  supply_order_items {
    uuid id PK
    uuid order_id FK
    uuid product_id FK
    uuid variant_id FK
    text product_name
    text variant_label
  }
  supply_order_events {
    bigserial id PK
    uuid order_id FK
    text status
    text note
    uuid actor_id FK
    jsonb message_vars
  }
  supply_promo_usages {
    uuid promo_code_id FK
    text customer_key
  }
  supply_reviews {
    uuid id PK
    uuid product_id FK
    uuid user_id FK
    integer rating
    text comment
    boolean hidden
  }
  supply_wishlist {
    uuid user_id FK
    uuid product_id FK
  }
  supply_quotes {
    uuid id PK
    text number
    uuid user_id FK
    jsonb lines
    integer subtotal_cents
    timestamp valid_until
  }
  tags {
    uuid id PK
    text slug
    tagFacet facet
    text label_fr
    text label_ar
    text description
  }
  tag_links {
    uuid id PK
    uuid tag_id FK
    tagTarget target
    uuid listing_id FK
    uuid candidate_id FK
    uuid course_id FK
  }
  crm_labels {
    uuid id PK
    text name
    crmLabelColor color
    boolean archived
    integer sort_order
  }
  crm_label_links {
    uuid id PK
    uuid label_id FK
    uuid lead_id FK
    uuid organization_id FK
    uuid created_by_id FK
  }
  taxonomy_terms {
    uuid id PK
    uuid parent_id FK
    text slug
    text label_fr
    text label_ar
    text description
  }
  visuel_generations {
    uuid id PK
    uuid demandeur_id FK
    text fournisseur
    text prompt_final
    jsonb parametres
    text format
  }
  visuel_variantes {
    uuid id PK
    uuid generation_id FK
    integer numero
    text cle_stockage
    integer largeur
    integer hauteur
  }
  users {
    uuid id PK
    text email
    text password_hash
    text first_name
    text last_name
    text phone
  }
  sessions {
    uuid id PK
    uuid user_id FK
    uuid family_id
    text refresh_token_hash
    text user_agent
    text ip
  }
  trusted_devices {
    uuid id PK
    uuid user_id FK
    text token_hash
    text user_agent
    timestamp last_seen_at
    timestamp expires_at
  }
  recovery_codes {
    uuid id PK
    uuid user_id FK
    text code_hash
    timestamp used_at
  }
  otp_codes {
    uuid id PK
    uuid user_id FK
    otpPurpose purpose
    text code_hash
    integer attempts
    timestamp expires_at
  }
  organizations {
    uuid id PK
    organizationType type
    text name
    text city
    verificationStatus verification_status
    timestamp verified_at
  }
  memberships {
    uuid user_id FK
    uuid organization_id FK
    memberRole role
  }
  credit_transactions {
    uuid id PK
    uuid user_id FK
    integer amount
    creditReason reason
    text reference_id
    text note
  }
  settings {
    text key PK
    jsonb value
    uuid updated_by_id
  }
  audit_logs {
    uuid id PK
    uuid actor_id
    text action
    text target_type
    text target_id
    jsonb meta
  }
  outbox {
    bigserial id PK
    text topic
    jsonb payload
    outboxStatus status
    integer attempts
    timestamp available_at
  }
  lead_stages {
    uuid id PK
    text key
    text label
    integer position
    stageKind kind
    boolean is_system
  }
  lead_lost_reasons {
    uuid id PK
    text key
    text label
    boolean is_system
    boolean active
  }
  lead_routing_rules {
    uuid id PK
    rubric rubric
    text city
    uuid assignee_ids
    integer cursor
    integer priority
  }
  leads {
    uuid id PK
    text reference
    rubric rubric
    text guest_email
    text guest_phone
    text subject_type
  }
  lead_events {
    uuid id PK
    uuid lead_id FK
    leadEventType type
    uuid actor_id
    text body
    jsonb meta
  }
  notifications {
    uuid id PK
    uuid user_id FK
    text type
    text title
    text body
    text link
  }
  listings {
    uuid id PK
    rubric rubric
    listingStatus status
    text title
    text slug
    text description
  }
  listing_photos {
    uuid id PK
    uuid listing_id FK
    integer width
    integer height
    integer position
  }
  favorites {
    uuid user_id FK
    uuid listing_id FK
  }
  reports {
    uuid id PK
    text target_type
    uuid target_id
    uuid reporter_id FK
    text reason
    text details
  }
  access_requests {
    uuid id PK
    uuid listing_id FK
    uuid buyer_id FK
    accessRequestStatus status
    text message
    text nda_version
  }
  documents {
    uuid id PK
    uuid context_id
    text storage_key
    text filename
    text mime
    integer size_bytes
  }
  document_access_logs {
    uuid id PK
    uuid document_id FK
    uuid user_id
    text ip
  }
  products {
    uuid id PK
    text sku
    uuid category_id FK
    text slug
    text name
    text brand
  }
  product_photos {
    uuid id PK
    uuid product_id FK
    text storage_key
    integer width
    integer height
    integer position
  }
  cms_pages {
    uuid id PK
    cmsPageType type
    text slug
    cmsLocale locale
    text title
    text excerpt
  }
  cms_page_versions {
    uuid id PK
    uuid page_id FK
    integer version
    jsonb snapshot
    uuid created_by_id
  }
  cms_menus {
    text key PK
    jsonb items
    timestamp draft_updated_at
    uuid draft_updated_by_id
    uuid updated_by_id
  }
  email_templates {
    text key PK
    text subject
    text body
    uuid updated_by_id
  }
  staff_roles {
    uuid id PK
    text key
    text name
    text description
    text relations
    uuid created_by_id
  }
  staff_role_members {
    uuid role_id FK
    uuid user_id FK
  }
  staff_grants {
    uuid user_id FK
    text relation
  }
  conversations {
    uuid id PK
    uuid user_id FK
    text subject
    conversationStatus status
    uuid assignee_id FK
    uuid lead_id FK
  }
  messages {
    uuid id PK
    uuid conversation_id FK
    uuid author_id
    boolean from_staff
    text body
  }
  saved_searches {
    uuid id PK
    uuid user_id FK
    rubric rubric
    text name
    jsonb filters
    alertFrequency frequency
  }
  newsletter_subscribers {
    uuid id PK
    text email
    subscriberStatus status
    text confirm_token_hash
    text source
    timestamp confirmed_at
  }
  consent_texts {
    text kind
    text locale
    text body
  }
  partners {
    uuid id PK
    uuid organization_id FK
    boolean active
    timestamp updated_at
  }
  lead_consents {
    uuid id PK
    uuid lead_id FK
    uuid partner_id FK
    text text_version FK
    text origin
    timestamp granted_at
  }
  organization_invitations {
    uuid id PK
    uuid organization_id FK
    text email
    memberRole role
    text token_hash
    uuid invited_by_id FK
  }
  ad_campaigns {
    uuid id PK
    text advertiser_name
    uuid organization_id FK
    text placement
    text title
    text text
  }
  users ||--o{ academy_courses : "created_by_id"
  users ||--o{ academy_courses : "reviewed_by_id"
  academy_courses ||--o{ academy_sessions : "course_id"
  academy_courses ||--o{ academy_registrations : "course_id"
  users ||--o{ academy_registrations : "user_id"
  consent_texts ||--o{ academy_registrations : "contact_notice_version"
  users ||--o{ content_trash : "deleted_by_id"
  users ||--o{ automation_rules : "updated_by_id"
  users ||--o{ automation_sends : "user_id"
  users ||--o{ automation_settings : "updated_by_id"
  users ||--o{ notification_preferences : "user_id"
  listings ||--o{ listing_prescreens : "listing_id"
  users ||--o{ newsletter_drafts : "approved_by_id"
  users ||--o{ candidate_profiles : "user_id"
  listings ||--o{ job_applications : "listing_id"
  users ||--o{ job_applications : "candidate_id"
  job_applications ||--o{ job_application_events : "application_id"
  users ||--o{ cv_unlocks : "recruiter_id"
  organizations ||--o{ cv_unlocks : "organization_id"
  users ||--o{ cv_unlocks : "candidate_id"
  organizations ||--o{ organization_recruiters : "organization_id"
  users ||--o{ organization_recruiters : "user_id"
  organizations ||--o{ pro_profiles : "organization_id"
  pro_profiles ||--o{ pro_photos : "profile_id"
  leads ||--o{ project_requests : "lead_id"
  project_requests ||--o{ project_events : "request_id"
  project_requests ||--o{ project_forwards : "request_id"
  pro_profiles ||--o{ project_forwards : "profile_id"
  users ||--o{ project_forwards : "forwarded_by_id"
  project_forwards ||--o{ project_quotes : "forward_id"
  users ||--o{ project_quotes : "created_by_id"
  users ||--o{ idempotency_keys : "user_id"
  organizations ||--o{ lab_profiles : "organization_id"
  organizations ||--o{ lab_profile_photos : "organization_id"
  organizations ||--o{ lab_orders : "lab_organization_id"
  users ||--o{ lab_orders : "dentist_id"
  lab_orders ||--o{ lab_order_events : "order_id"
  users ||--o{ lab_order_events : "actor_id"
  lab_orders ||--o{ lab_order_messages : "order_id"
  users ||--o{ lab_order_messages : "author_id"
  cms_pages ||--o{ media_article_meta : "page_id"
  taxonomy_terms ||--o{ media_article_meta : "category_id"
  staff_notifications ||--o{ staff_notification_reads : "notification_id"
  users ||--o{ staff_notification_reads : "user_id"
  listings ||--o{ listing_promotions : "listing_id"
  users ||--o{ listing_promotions : "created_by_id"
  listing_promotions ||--o{ promotion_exposures : "promotion_id"
  listings ||--o{ promotion_orders : "listing_id"
  users ||--o{ promotion_orders : "user_id"
  users ||--o{ payments : "user_id"
  users ||--o{ payments : "refunded_by_id"
  payments ||--o{ payment_events : "payment_id"
  users ||--o{ credit_pack_orders : "user_id"
  users ||--o{ cabinet_projects : "owner_id"
  cabinet_projects ||--o{ cabinet_project_steps : "project_id"
  cabinet_projects ||--o{ cabinet_project_items : "project_id"
  cabinet_projects ||--o{ cabinet_project_events : "project_id"
  supply_products ||--o{ supply_product_images : "product_id"
  supply_products ||--o{ supply_variants : "product_id"
  supply_variants ||--o{ supply_price_tiers : "variant_id"
  supply_flash_sales ||--o{ supply_flash_sale_products : "flash_sale_id"
  supply_products ||--o{ supply_flash_sale_products : "product_id"
  users ||--o{ supply_carts : "user_id"
  supply_carts ||--o{ supply_cart_items : "cart_id"
  supply_variants ||--o{ supply_cart_items : "variant_id"
  users ||--o{ supply_orders : "user_id"
  supply_promo_codes ||--o{ supply_orders : "promo_code_id"
  supply_orders ||--o{ supply_order_items : "order_id"
  supply_products ||--o{ supply_order_items : "product_id"
  supply_variants ||--o{ supply_order_items : "variant_id"
  supply_orders ||--o{ supply_order_events : "order_id"
  users ||--o{ supply_order_events : "actor_id"
  supply_promo_codes ||--o{ supply_promo_usages : "promo_code_id"
  supply_products ||--o{ supply_reviews : "product_id"
  users ||--o{ supply_reviews : "user_id"
  users ||--o{ supply_wishlist : "user_id"
  supply_products ||--o{ supply_wishlist : "product_id"
  users ||--o{ supply_quotes : "user_id"
  users ||--o{ tags : "created_by_id"
  tags ||--o{ tag_links : "tag_id"
  listings ||--o{ tag_links : "listing_id"
  candidate_profiles ||--o{ tag_links : "candidate_id"
  academy_courses ||--o{ tag_links : "course_id"
  cms_pages ||--o{ tag_links : "page_id"
  supply_products ||--o{ tag_links : "product_id"
  inspirations ||--o{ tag_links : "inspiration_id"
  crm_labels ||--o{ crm_label_links : "label_id"
  leads ||--o{ crm_label_links : "lead_id"
  organizations ||--o{ crm_label_links : "organization_id"
  users ||--o{ crm_label_links : "created_by_id"
  taxonomy_terms ||--o{ taxonomy_terms : "parent_id"
  taxonomy_terms ||--o{ taxonomy_terms : "merged_into_id"
  users ||--o{ taxonomy_terms : "created_by_id"
  users ||--o{ visuel_generations : "demandeur_id"
  visuel_generations ||--o{ visuel_variantes : "generation_id"
  users ||--o{ sessions : "user_id"
  users ||--o{ trusted_devices : "user_id"
  users ||--o{ recovery_codes : "user_id"
  users ||--o{ otp_codes : "user_id"
  users ||--o{ memberships : "user_id"
  organizations ||--o{ memberships : "organization_id"
  users ||--o{ credit_transactions : "user_id"
  users ||--o{ outbox : "acknowledged_by_id"
  lead_stages ||--o{ leads : "stage_id"
  lead_lost_reasons ||--o{ leads : "lost_reason_id"
  users ||--o{ leads : "assignee_id"
  leads ||--o{ lead_events : "lead_id"
  users ||--o{ notifications : "user_id"
  users ||--o{ listings : "owner_id"
  organizations ||--o{ listings : "organization_id"
  organizations ||--o{ listings : "held_organization_id"
  listings ||--o{ listing_photos : "listing_id"
  users ||--o{ favorites : "user_id"
  listings ||--o{ favorites : "listing_id"
  users ||--o{ reports : "reporter_id"
  listings ||--o{ access_requests : "listing_id"
  users ||--o{ access_requests : "buyer_id"
  leads ||--o{ access_requests : "lead_id"
  documents ||--o{ document_access_logs : "document_id"
  taxonomy_terms ||--o{ products : "category_id"
  users ||--o{ products : "seller_id"
  products ||--o{ product_photos : "product_id"
  cms_pages ||--o{ cms_page_versions : "page_id"
  staff_roles ||--o{ staff_role_members : "role_id"
  users ||--o{ staff_role_members : "user_id"
  users ||--o{ staff_grants : "user_id"
  users ||--o{ conversations : "user_id"
  users ||--o{ conversations : "assignee_id"
  leads ||--o{ conversations : "lead_id"
  conversations ||--o{ messages : "conversation_id"
  users ||--o{ saved_searches : "user_id"
  organizations ||--o{ partners : "organization_id"
  leads ||--o{ lead_consents : "lead_id"
  partners ||--o{ lead_consents : "partner_id"
  consent_texts ||--o{ lead_consents : "text_version"
  organizations ||--o{ organization_invitations : "organization_id"
  users ||--o{ organization_invitations : "invited_by_id"
  organizations ||--o{ ad_campaigns : "organization_id"
```

| Table | Colonne | Référence | onDelete | Source |
|---|---|---|---|---|
| academy_courses | created_by_id | users.id | — | `wisal-backend/src/db/schema/academy.ts:25` |
| academy_courses | reviewed_by_id | users.id | — | `wisal-backend/src/db/schema/academy.ts:25` |
| academy_sessions | course_id | academy_courses.id | cascade | `wisal-backend/src/db/schema/academy.ts:69` |
| academy_registrations | course_id | academy_courses.id | cascade | `wisal-backend/src/db/schema/academy.ts:105` |
| academy_registrations | user_id | users.id | cascade | `wisal-backend/src/db/schema/academy.ts:105` |
| academy_registrations | contact_notice_version | consent_texts.version | — | `wisal-backend/src/db/schema/academy.ts:105` |
| content_trash | deleted_by_id | users.id | set null | `wisal-backend/src/db/schema/admin-content.ts:9` |
| automation_rules | updated_by_id | users.id | set null | `wisal-backend/src/db/schema/automations.ts:19` |
| automation_sends | user_id | users.id | set null | `wisal-backend/src/db/schema/automations.ts:43` |
| automation_settings | updated_by_id | users.id | set null | `wisal-backend/src/db/schema/automations.ts:70` |
| notification_preferences | user_id | users.id | cascade | `wisal-backend/src/db/schema/automations.ts:81` |
| listing_prescreens | listing_id | listings.id | cascade | `wisal-backend/src/db/schema/automations.ts:96` |
| newsletter_drafts | approved_by_id | users.id | set null | `wisal-backend/src/db/schema/automations.ts:113` |
| candidate_profiles | user_id | users.id | cascade | `wisal-backend/src/db/schema/career.ts:28` |
| job_applications | listing_id | listings.id | cascade | `wisal-backend/src/db/schema/career.ts:61` |
| job_applications | candidate_id | users.id | cascade | `wisal-backend/src/db/schema/career.ts:61` |
| job_application_events | application_id | job_applications.id | cascade | `wisal-backend/src/db/schema/career.ts:90` |
| cv_unlocks | recruiter_id | users.id | cascade | `wisal-backend/src/db/schema/career.ts:109` |
| cv_unlocks | organization_id | organizations.id | set null | `wisal-backend/src/db/schema/career.ts:109` |
| cv_unlocks | candidate_id | users.id | cascade | `wisal-backend/src/db/schema/career.ts:109` |
| organization_recruiters | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema/career.ts:158` |
| organization_recruiters | user_id | users.id | cascade | `wisal-backend/src/db/schema/career.ts:158` |
| pro_profiles | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:31` |
| pro_photos | profile_id | pro_profiles.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:71` |
| project_requests | lead_id | leads.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:91` |
| project_events | request_id | project_requests.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:118` |
| project_forwards | request_id | project_requests.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:138` |
| project_forwards | profile_id | pro_profiles.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:138` |
| project_forwards | forwarded_by_id | users.id | — | `wisal-backend/src/db/schema/designbuild.ts:138` |
| project_quotes | forward_id | project_forwards.id | cascade | `wisal-backend/src/db/schema/designbuild.ts:164` |
| project_quotes | created_by_id | users.id | — | `wisal-backend/src/db/schema/designbuild.ts:164` |
| idempotency_keys | user_id | users.id | cascade | `wisal-backend/src/db/schema/envois.ts:6` |
| lab_profiles | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema/lab.ts:18` |
| lab_profile_photos | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema/lab.ts:42` |
| lab_orders | lab_organization_id | organizations.id | restrict | `wisal-backend/src/db/schema/lab.ts:71` |
| lab_orders | dentist_id | users.id | restrict | `wisal-backend/src/db/schema/lab.ts:71` |
| lab_order_events | order_id | lab_orders.id | cascade | `wisal-backend/src/db/schema/lab.ts:105` |
| lab_order_events | actor_id | users.id | set null | `wisal-backend/src/db/schema/lab.ts:105` |
| lab_order_messages | order_id | lab_orders.id | cascade | `wisal-backend/src/db/schema/lab.ts:120` |
| lab_order_messages | author_id | users.id | set null | `wisal-backend/src/db/schema/lab.ts:120` |
| media_article_meta | page_id | cms_pages.id | cascade | `wisal-backend/src/db/schema/media.ts:24` |
| media_article_meta | category_id | taxonomy_terms.id | set null | `wisal-backend/src/db/schema/media.ts:24` |
| staff_notification_reads | notification_id | staff_notifications.id | cascade | `wisal-backend/src/db/schema/notif.ts:42` |
| staff_notification_reads | user_id | users.id | cascade | `wisal-backend/src/db/schema/notif.ts:42` |
| listing_promotions | listing_id | listings.id | cascade | `wisal-backend/src/db/schema/notif.ts:109` |
| listing_promotions | created_by_id | users.id | set null | `wisal-backend/src/db/schema/notif.ts:109` |
| promotion_exposures | promotion_id | listing_promotions.id | cascade | `wisal-backend/src/db/schema/notif.ts:140` |
| promotion_orders | listing_id | listings.id | cascade | `wisal-backend/src/db/schema/notif.ts:158` |
| promotion_orders | user_id | users.id | cascade | `wisal-backend/src/db/schema/notif.ts:158` |
| payments | user_id | users.id | set null | `wisal-backend/src/db/schema/payments.ts:27` |
| payments | refunded_by_id | users.id | set null | `wisal-backend/src/db/schema/payments.ts:27` |
| payment_events | payment_id | payments.id | cascade | `wisal-backend/src/db/schema/payments.ts:64` |
| credit_pack_orders | user_id | users.id | cascade | `wisal-backend/src/db/schema/payments.ts:80` |
| cabinet_projects | owner_id | users.id | cascade | `wisal-backend/src/db/schema/projets.ts:18` |
| cabinet_project_steps | project_id | cabinet_projects.id | cascade | `wisal-backend/src/db/schema/projets.ts:51` |
| cabinet_project_items | project_id | cabinet_projects.id | cascade | `wisal-backend/src/db/schema/projets.ts:77` |
| cabinet_project_events | project_id | cabinet_projects.id | cascade | `wisal-backend/src/db/schema/projets.ts:100` |
| supply_product_images | product_id | supply_products.id | cascade | `wisal-backend/src/db/schema/supply.ts:62` |
| supply_variants | product_id | supply_products.id | cascade | `wisal-backend/src/db/schema/supply.ts:81` |
| supply_price_tiers | variant_id | supply_variants.id | cascade | `wisal-backend/src/db/schema/supply.ts:109` |
| supply_flash_sale_products | flash_sale_id | supply_flash_sales.id | cascade | `wisal-backend/src/db/schema/supply.ts:162` |
| supply_flash_sale_products | product_id | supply_products.id | cascade | `wisal-backend/src/db/schema/supply.ts:162` |
| supply_carts | user_id | users.id | cascade | `wisal-backend/src/db/schema/supply.ts:188` |
| supply_cart_items | cart_id | supply_carts.id | cascade | `wisal-backend/src/db/schema/supply.ts:200` |
| supply_cart_items | variant_id | supply_variants.id | cascade | `wisal-backend/src/db/schema/supply.ts:200` |
| supply_orders | user_id | users.id | set null | `wisal-backend/src/db/schema/supply.ts:219` |
| supply_orders | promo_code_id | supply_promo_codes.id | set null | `wisal-backend/src/db/schema/supply.ts:219` |
| supply_order_items | order_id | supply_orders.id | cascade | `wisal-backend/src/db/schema/supply.ts:258` |
| supply_order_items | product_id | supply_products.id | set null | `wisal-backend/src/db/schema/supply.ts:258` |
| supply_order_items | variant_id | supply_variants.id | set null | `wisal-backend/src/db/schema/supply.ts:258` |
| supply_order_events | order_id | supply_orders.id | cascade | `wisal-backend/src/db/schema/supply.ts:279` |
| supply_order_events | actor_id | users.id | set null | `wisal-backend/src/db/schema/supply.ts:279` |
| supply_promo_usages | promo_code_id | supply_promo_codes.id | cascade | `wisal-backend/src/db/schema/supply.ts:298` |
| supply_reviews | product_id | supply_products.id | cascade | `wisal-backend/src/db/schema/supply.ts:314` |
| supply_reviews | user_id | users.id | cascade | `wisal-backend/src/db/schema/supply.ts:314` |
| supply_wishlist | user_id | users.id | cascade | `wisal-backend/src/db/schema/supply.ts:332` |
| supply_wishlist | product_id | supply_products.id | cascade | `wisal-backend/src/db/schema/supply.ts:332` |
| supply_quotes | user_id | users.id | cascade | `wisal-backend/src/db/schema/supply.ts:350` |
| tags | created_by_id | users.id | set null | `wisal-backend/src/db/schema/tags.ts:28` |
| tag_links | tag_id | tags.id | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| tag_links | listing_id | listings.id | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| tag_links | candidate_id | candidate_profiles.userId | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| tag_links | course_id | academy_courses.id | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| tag_links | page_id | cms_pages.id | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| tag_links | product_id | supply_products.id | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| tag_links | inspiration_id | inspirations.id | cascade | `wisal-backend/src/db/schema/tags.ts:66` |
| crm_label_links | label_id | crm_labels.id | cascade | `wisal-backend/src/db/schema/tags.ts:117` |
| crm_label_links | lead_id | leads.id | cascade | `wisal-backend/src/db/schema/tags.ts:117` |
| crm_label_links | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema/tags.ts:117` |
| crm_label_links | created_by_id | users.id | set null | `wisal-backend/src/db/schema/tags.ts:117` |
| taxonomy_terms | parent_id | taxonomy_terms.id | restrict | `wisal-backend/src/db/schema/taxonomy.ts:12` |
| taxonomy_terms | merged_into_id | taxonomy_terms.id | set null | `wisal-backend/src/db/schema/taxonomy.ts:12` |
| taxonomy_terms | created_by_id | users.id | set null | `wisal-backend/src/db/schema/taxonomy.ts:12` |
| visuel_generations | demandeur_id | users.id | set null | `wisal-backend/src/db/schema/visuels.ts:18` |
| visuel_variantes | generation_id | visuel_generations.id | cascade | `wisal-backend/src/db/schema/visuels.ts:46` |
| sessions | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:100` |
| trusted_devices | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:127` |
| recovery_codes | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:144` |
| otp_codes | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:160` |
| memberships | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:210` |
| memberships | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema.ts:210` |
| credit_transactions | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:239` |
| outbox | acknowledged_by_id | users.id | set null | `wisal-backend/src/db/schema.ts:296` |
| leads | stage_id | lead_stages.id | — | `wisal-backend/src/db/schema.ts:397` |
| leads | lost_reason_id | lead_lost_reasons.id | — | `wisal-backend/src/db/schema.ts:397` |
| leads | assignee_id | users.id | — | `wisal-backend/src/db/schema.ts:397` |
| lead_events | lead_id | leads.id | cascade | `wisal-backend/src/db/schema.ts:477` |
| notifications | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:496` |
| listings | owner_id | users.id | — | `wisal-backend/src/db/schema.ts:524` |
| listings | organization_id | organizations.id | — | `wisal-backend/src/db/schema.ts:524` |
| listings | held_organization_id | organizations.id | set null | `wisal-backend/src/db/schema.ts:524` |
| listing_photos | listing_id | listings.id | cascade | `wisal-backend/src/db/schema.ts:616` |
| favorites | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:640` |
| favorites | listing_id | listings.id | cascade | `wisal-backend/src/db/schema.ts:640` |
| reports | reporter_id | users.id | set null | `wisal-backend/src/db/schema.ts:657` |
| access_requests | listing_id | listings.id | cascade | `wisal-backend/src/db/schema.ts:680` |
| access_requests | buyer_id | users.id | cascade | `wisal-backend/src/db/schema.ts:680` |
| access_requests | lead_id | leads.id | — | `wisal-backend/src/db/schema.ts:680` |
| document_access_logs | document_id | documents.id | cascade | `wisal-backend/src/db/schema.ts:746` |
| products | category_id | taxonomy_terms.id | — | `wisal-backend/src/db/schema.ts:787` |
| products | seller_id | users.id | — | `wisal-backend/src/db/schema.ts:787` |
| product_photos | product_id | products.id | cascade | `wisal-backend/src/db/schema.ts:835` |
| cms_page_versions | page_id | cms_pages.id | cascade | `wisal-backend/src/db/schema.ts:909` |
| staff_role_members | role_id | staff_roles.id | cascade | `wisal-backend/src/db/schema.ts:970` |
| staff_role_members | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:970` |
| staff_grants | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:985` |
| conversations | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:1001` |
| conversations | assignee_id | users.id | — | `wisal-backend/src/db/schema.ts:1001` |
| conversations | lead_id | leads.id | — | `wisal-backend/src/db/schema.ts:1001` |
| messages | conversation_id | conversations.id | cascade | `wisal-backend/src/db/schema.ts:1020` |
| saved_searches | user_id | users.id | cascade | `wisal-backend/src/db/schema.ts:1040` |
| partners | organization_id | organizations.id | set null | `wisal-backend/src/db/schema.ts:1093` |
| lead_consents | lead_id | leads.id | cascade | `wisal-backend/src/db/schema.ts:1114` |
| lead_consents | partner_id | partners.id | restrict | `wisal-backend/src/db/schema.ts:1114` |
| lead_consents | text_version | consent_texts.version | restrict | `wisal-backend/src/db/schema.ts:1114` |
| organization_invitations | organization_id | organizations.id | cascade | `wisal-backend/src/db/schema.ts:1144` |
| organization_invitations | invited_by_id | users.id | set null | `wisal-backend/src/db/schema.ts:1144` |
| ad_campaigns | organization_id | organizations.id | — | `wisal-backend/src/db/schema.ts:1179` |

## Tables sans clé étrangère déclarée (16)

Liens éventuels portés par l'application (identifiants en texte, polymorphisme) : à connaître avant toute suppression.

- campus_events — `wisal-backend/src/db/schema/career.ts:129`
- content_entries — `wisal-backend/src/db/schema/contenu.ts:16`
- content_entry_versions — `wisal-backend/src/db/schema/contenu.ts:25`
- media_assets — `wisal-backend/src/db/schema/contenu.ts:46`
- email_usage — `wisal-backend/src/db/schema/emails.ts:8`
- email_suppressions — `wisal-backend/src/db/schema/emails.ts:27`
- neighborhoods — `wisal-backend/src/db/schema/geo.ts:9`
- geo_usage — `wisal-backend/src/db/schema/maps.ts:8`
- email_deliveries — `wisal-backend/src/db/schema/notif.ts:66`
- supply_shipping_cities — `wisal-backend/src/db/schema/supply.ts:176`
- settings — `wisal-backend/src/db/schema.ts:267`
- audit_logs — `wisal-backend/src/db/schema.ts:274`
- lead_routing_rules — `wisal-backend/src/db/schema.ts:385`
- cms_menus — `wisal-backend/src/db/schema.ts:927`
- email_templates — `wisal-backend/src/db/schema.ts:940`
- newsletter_subscribers — `wisal-backend/src/db/schema.ts:1061`
