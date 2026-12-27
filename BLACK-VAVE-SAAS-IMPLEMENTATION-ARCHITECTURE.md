# BLACK VAVE CORPORATION — SaaS Ecosystem Implementation Architecture

**Document Date:** 2026-12-27  
**Baseline:** `BLACK-VAVE-COMPLETE-PRODUCT-AUDIT.md` (`d:\BVC`, Next.js 15 corporate website)  
**Target:** Zoho-inspired, multi-product, multi-tenant SaaS ecosystem on GCP

---

## 1. Preserving the Existing Corporate Website

### Recommendation
Adopt a **Route-Group & Subdomain Isolation Strategy** (with optional monorepo split later):
- Keep the existing marketing site (`src/app/(marketing)/...` or `www.blackvave.com`) 100% static/SSG, preserving its current SEO (`sitemap.ts`, `robots.ts`, `metadata.ts`), strict CSP (`next.config.ts`), and `POST /api/contact` lead-capture endpoint.
- Host the SaaS product shell under `app.blackvave.com` (or a dedicated `/app` route group with its own layout, auth middleware, and relaxed CSP for authenticated API/WebSocket/AI endpoints).
- Connect the two only at well-defined handoff points:
  1. `POST /api/contact` persists validated enquiries into `crm.leads` (in addition to optional Resend email).
  2. Header/CTA links on `www.blackvave.com` route users to `app.blackvave.com/login` and `/signup`.

- **Why it is needed:** The current marketing site relies on static generation (`generateStaticParams`) and a strict CSP (`frame-ancestors 'none'`, no dynamic auth state). Mixing authenticated SaaS state into marketing pages breaks edge caching, bloats bundle sizes, and risks exposing SaaS session cookies to marketing scripts (GA4/GTM).
- **Dependencies:** DNS/TLS routing (`www` vs `app` subdomain or path-based Cloud Load Balancer rules) and shared Zod validation schemas.

---

## 2. Unified SaaS Authentication & Tenant Architecture

### Recommendation
Implement **Centralized OIDC/OAuth2 SSO + Cookie-Based Sessions + Workspace/Tenant Context**:
- **Auth Provider:** Auth.js (NextAuth v5) or a managed OIDC provider (e.g., GCP Identity Platform / Clerk) issuing short-lived HTTP-only, `Secure`, `SameSite=Lax` session cookies scoped to `.blackvave.com` (or `app.blackvave.com`) plus scoped JWTs for internal APIs.
- **Supported Flows:** Email + password (Argon2id), Google/Microsoft OAuth2 SSO, Magic Link, TOTP/WebAuthn MFA, and Enterprise SAML/OIDC (future tier).
- **Tenant Resolution:** Every authenticated request resolves `organization_id` via URL slug (`/app/[orgSlug]/...`) or `X-Org-Id` header, validated against the user's active membership in `core.memberships`.

- **Why it is needed:** Zoho-style ecosystems require a user to sign in once ("One BVC Account") and switch seamlessly across CRM, Books, People, Education, etc., or across multiple client organizations (e.g., an accountant or consultant managing 5 client orgs).
- **Dependencies:** Core PostgreSQL `users`, `organizations`, `memberships`, and `sessions` tables; Redis (Upstash/Memorystore) for session revocation and rate limiting.

---

## 3. Centralized User Identity, RBAC & Permissions

### Recommendation
Use a **Global Identity + Org-Scoped Hybrid RBAC/ABAC Model**:
- **Global Identity (`core.users`):** Single user profile (email, name, MFA state, avatar) independent of any tenant.
- **Org Membership (`core.memberships`):** Links `user_id` ↔ `organization_id` with status (`invited`, `active`, `suspended`).
- **Module-Aware RBAC (`core.roles`, `core.permissions`, `core.role_permissions`):**
  - System roles: `org_owner`, `org_admin`, `billing_admin`, `member`, `guest`.
  - Module-level roles: e.g., `crm:manager`, `crm:rep`, `books:accountant`, `people:hr_admin`, `edu:registrar`, `edu:teacher`, `edu:student`.
  - Permission format: `<module>:<resource>:<action>` (e.g., `crm:deals:write`, `books:invoices:approve`).
- **Entitlement Gate:** Access requires **both** `(plan_entitlement[module] == true)` **AND** `(user_has_permission)`.
- **Audit Trail (`core.audit_logs`):** Immutable append-only log recording `actor_id`, `organization_id`, `action`, `resource_type`, `resource_id`, `ip`, and `diff`.

- **Why it is needed:** A user who is an `admin` in CRM may have zero access to HRMS payroll or Finance ledgers. Separating global identity from org+module permissions prevents privilege escalation across tenants and modules.
- **Dependencies:** Authentication middleware, Subscription Entitlement service (Section 7), and PostgreSQL schema (Section 4).

---

## 4. Database Architecture & Shared Services

### Recommendation
Start with a **Single PostgreSQL 16 Instance with Schema-per-Module + Row-Level Security (RLS)**:
- **Logical Schema Separation:**
  - `core`: `users`, `organizations`, `memberships`, `roles`, `permissions`, `subscriptions`, `audit_logs`, `files`, `notifications`, `webhook_endpoints`, `api_keys`.
  - `crm`, `books`, `people`, `projects`, `desk`, `erp`, `edu`, `analytics`, `ai`: Dedicated PostgreSQL schemas per product module.
- **Tenant Isolation (Defense in Depth):**
  1. Every tenant-owned table has a non-null `organization_id UUID NOT NULL REFERENCES core.organizations(id)`.
  2. Enable **PostgreSQL RLS** (`CREATE POLICY tenant_isolation ON ... USING (organization_id = current_setting('app.current_org_id')::uuid)`), set at transaction start by the API/ORM middleware (Drizzle or Prisma).
- **Shared Platform Services:**
  - **Object Storage:** GCS buckets (`gs://bvc-tenant-files/{org_id}/{module}/...`) accessed only via short-lived signed URLs.
  - **Cache & Queues:** Redis (Cloud Memorystore) for session cache, rate limiting, and BullMQ/Cloud Tasks job queues.
  - **Event Bus:** Transactional Outbox table (`core.outbox_events`) published to GCP Pub/Sub for reliable cross-module events.

- **Why it is needed:** A single PostgreSQL cluster with schema namespaces avoids premature distributed-database complexity (cross-DB joins, 2PC) while keeping module boundaries clean enough to extract into separate DBs later. RLS guarantees no developer bug can leak another tenant's data.
- **Dependencies:** GCP Cloud SQL (PostgreSQL 16), ORM/migration pipeline (Drizzle/Prisma), and Auth context middleware.

---

## 5. Independent but Integrated Product Modules

### Recommendation
Build a **Modular Monolith** in a Turborepo/pnpm workspace (or `src/modules/*` strict boundaries):
- Each module owns its own PostgreSQL schema, domain services, Zod contracts, and Next.js App Router pages (`/app/[orgSlug]/crm/...`, `/books/...`, etc.).
- **No direct cross-module table writes or imports of internal module tables.** Modules communicate only via:
  1. **Shared `core` entities** (e.g., `core.contacts` / `core.companies` or read-only Core SDK).
  2. **Typed Internal Service Contracts** (synchronous reads when needed).
  3. **Domain Events** via `core.outbox_events` → Pub/Sub (e.g., `crm.deal.won` → triggers `books.invoice.createDraft` and `projects.project.createFromTemplate`).
- **Unified App Shell:** Shared left/top navigation bar with an App Switcher (Zoho One style), global search, notification bell, and org switcher.

- **Why it is needed:** For a small team, microservices create massive operational overhead; a modular monolith gives fast local dev and single-deploy simplicity while enforcing clean boundaries so modules can be enabled/disabled per tenant subscription.
- **Dependencies:** `core` platform package, Event Outbox + Pub/Sub worker, and Entitlement middleware.

---

## 6. Product Architecture for Each Module

| Module | Core Entities & Capabilities | Key Cross-Module Integrations | Primary Dependencies |
| --- | --- | --- | --- |
| **CRM** (`crm`) | Leads (seeded by `/api/contact`), Contacts, Accounts, Deal Pipelines, Activities, Email/Call logs | `deal.won` → Books draft invoice & Projects kickoff; Desk ticket history on Contact view | `core.users`, `core.outbox`, Notification service |
| **Finance / Books** (`books`) | Chart of Accounts, Customers/Vendors, Quotes, Invoices, Tax/GST rules, Payments, Expenses, Ledger | Receives won deals from CRM, fee schedules from Education, payroll totals from People | `core.files` (PDFs), Payment Gateway, Outbox |
| **HRMS / People** (`people`) | Employee Directory, Org Chart, Attendance, Leave Policies/Approvals, Onboarding, Payroll Inputs | Syncs approved payroll summaries to Books; provisions `core.memberships` on hire | `core.users`, RBAC, `core.files` (docs) |
| **ERP / Inventory** (`erp`) | Product Catalog/SKUs, Warehouses, Stock Levels, Purchase Orders, Sales Orders, Reorder Alerts | Syncs stock & fulfillment with Books invoices/bills and CRM quotes | `books` (COGS/AP/AR), Outbox |
| **Projects** (`projects`) | Projects, Milestones, Tasks, Subtasks, Time Logs, Kanban/List views, Client Portal | Created from CRM `deal.won`; billable hours push to Books invoices | `core.users`, `books` (time billing) |
| **Desk** (`desk`) | Omnichannel Tickets, SLA Timers, Assignment Rules, Knowledge Base, Customer Portal | Links tickets to CRM Accounts; converts bug tickets to Projects tasks | Inbound Email/Webhook, CRM read API |
| **Education** (`edu`) | Institutions, Academic Years, Programs/Courses, Admissions, SIS, Attendance, Assessments/Grades, Fee Ledger, LMS Content | Fee invoices sync to Books; faculty/staff sync to People; student/parent portal via `edu:student` role | `core.files` (courseware), `books`, RBAC |
| **Analytics** (`analytics`) | Pre-built KPI widgets, Cross-module SQL/materialized-view builder, Scheduled CSV/PDF reports | Reads from read-replica / BigQuery (or tenant-scoped materialized views) across all schemas | PostgreSQL Read Replica / BigQuery, Cloud Scheduler |
| **AI (BVC Zia)** (`ai`) | Tenant-scoped RAG (pgvector / Vertex AI), Email/Ticket summarization, Lead scoring, Natural-language report queries, Approval/Workflow Copilot | Strictly enforces caller's RBAC + `organization_id` before retrieving context or executing tool calls | Vertex AI / LLM Gateway, `pgvector`, Audit Log |

- **Why each needs this structure:** Defining clear entity ownership prevents "god tables" and ensures every module can be sold standalone or bundled in a Zoho-One-style suite.
- **Dependencies:** All 9 modules depend on `core` (Auth, Tenant RLS, RBAC, Files, Notifications, Outbox).

---

## 7. Subscription, Billing & Tenant Onboarding Architecture

### Recommendation
- **Catalog & Plans (`core.plans`, `core.entitlements`):**
  - Support both **Per-App Plans** (e.g., CRM Pro, Education Campus) and **BVC One Bundle** (all apps).
  - Entitlements stored as JSON/relational limits: enabled modules, max seats, storage quota, AI token quota.
- **Billing Engine:**
  - Integrate **Stripe** (global) and **Razorpay** (India/INR/UPI) behind a unified `BillingProvider` interface.
  - Webhook handler (`/api/webhooks/billing`) verifies signatures, enforces idempotency (`billing_events` table), and updates `core.subscriptions` (`trialing`, `active`, `past_due`, `canceled`).
  - **Self-Serve Billing Portal:** Upgrade/downgrade seats, download GST/tax invoices, manage payment methods.
- **Automated Tenant Onboarding Flow:**
  1. User signs up → creates `core.user`.
  2. Creates Organization (`name`, `slug`, `country/currency`, `selected_apps`) → provisions `core.organization`, `org_owner` membership, 14-day trial subscription, and default seed data (e.g., default CRM pipeline stages, default Chart of Accounts).
  3. Redirects to `/app/[orgSlug]/onboarding` checklist.

- **Why it is needed:** Manual provisioning does not scale for SaaS; automated trial-to-paid conversion and entitlement enforcement are required for revenue and cost control (especially AI/storage quotas).
- **Dependencies:** Auth/Org creation, Payment provider accounts, Entitlement middleware, and Transactional Email.

---

## 8. API Standards, Integrations & Notification Services

### Recommendation
- **API Standards:**
  - **Internal/Frontend:** Next.js Route Handlers + Server Actions / tRPC or REST (`/api/v1/orgs/[orgSlug]/...`) with Zod request/response schemas, cursor pagination (`?cursor=&limit=`), standard error envelope (`{ error: { code, message, details, requestId } }`), and `Idempotency-Key` support for mutations.
  - **Public/Partner API:** OAuth2 client credentials / scoped API keys (`core.api_keys` hashed with SHA-256), OpenAPI 3.1 spec, and Redis sliding-window rate limits per tenant.
- **Integrations & Webhooks:**
  - Outbound signed webhooks (`HMAC-SHA256` in `X-BVC-Signature`) delivered via Cloud Tasks with exponential backoff and dead-letter queue (DLQ).
- **Notification Service (`core.notifications`):**
  - Unified dispatcher supporting **In-App** (DB + SSE/WebSocket), **Email** (Resend / SendGrid via React Email templates), and **SMS/WhatsApp** (optional adapter).
  - User-level notification preferences per event type.

- **Why it is needed:** Consistent API contracts and a centralized notification/webhook pipeline eliminate duplicated email/retry logic across 9 modules and enable third-party integrations.
- **Dependencies:** Redis, Cloud Tasks / Pub/Sub, Resend/SendGrid, and `core.audit_logs`.

---

## 9. Recommended GCP Deployment Architecture

### Recommendation
Use a **Managed Serverless-First GCP Stack** (low ops overhead for a small team, scales to zero or high traffic):
- **Edge & Routing:** Cloud DNS + **Cloud Load Balancing** + **Cloud Armor** (WAF, DDoS protection, rate limiting) → routes `www.blackvave.com` and `app.blackvave.com`.
- **Compute:** **Cloud Run** (containerized Next.js 15 app + separate Cloud Run worker service for Pub/Sub/Cloud Tasks background jobs).
- **Database:** **Cloud SQL for PostgreSQL 16** (Private IP via Serverless VPC Access, Regional HA in production, automated daily backups + Point-in-Time Recovery).
- **Cache:** **Cloud Memorystore for Redis** (or Upstash Redis for early MVP).
- **Storage & Secrets:** **Cloud Storage (GCS)** for tenant files/exports; **Secret Manager** for DB credentials, JWT/webhook secrets, and API keys.
- **Async & AI:** **Cloud Pub/Sub** + **Cloud Tasks** + **Cloud Scheduler**; **Vertex AI** for managed LLM/embeddings (keeps tenant data inside GCP VPC/compliance boundary).
- **CI/CD:** GitHub Actions → Artifact Registry → Cloud Run rolling deploy + DB migration job.

- **Why it is needed:** Cloud Run + Cloud SQL gives the team Kubernetes-level isolation and auto-scaling without managing nodes, while Private VPC + Secret Manager + Vertex AI satisfies enterprise SaaS security expectations.
- **Dependencies:** GCP Project, VPC network, Terraform/IaC setup, and Dockerized Next.js build (`output: "standalone"`).

---

## 10. Security, Backup, Logging & Monitoring Strategy

- **Security:**
  - Strict tenant isolation via PostgreSQL RLS + middleware verification.
  - Upstash/Redis rate limiting **fail-closed** in production (fixing the silent fallback noted in `BLACK-VAVE-COMPLETE-PRODUCT-AUDIT.md`).
  - Malware scanning on GCS uploads (Cloud Run ClamAV/scan trigger) and signed URLs with short TTLs.
  - Regular `npm audit` / Dependabot + patching existing `next` and `postcss` advisories before SaaS launch.
- **Backups & DR:**
  - Cloud SQL automated daily snapshots (30-day retention) + 7-day Point-in-Time Recovery (PITR) + cross-region backup copy for production.
  - Quarterly restore drills to a staging instance.
- **Logging & Monitoring:**
  - Structured JSON logs (`requestId`, `orgId`, `userId`, `route`, `latencyMs`, **zero PII**) shipped to **Cloud Logging**.
  - **Cloud Monitoring** dashboards + alerts on 5xx rate, p95 latency, Cloud SQL CPU/connections, queue depth, and failed webhook/billing jobs.
  - Error tracking via Sentry (with PII scrubbing) + Cloud Trace for distributed latency profiling.

- **Why it is needed:** Multi-tenant SaaS handles sensitive HR, financial, and student data; a single cross-tenant leak or unmonitored DB outage destroys customer trust.
- **Dependencies:** Cloud Logging/Monitoring, Secret Manager, and PII-redaction logger utility.

---

## 11. Dependency-Aware Implementation Roadmap

| Phase | Milestone | Key Deliverables | Hard Dependencies | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| **M0** | **Repo & Security Hygiene** | Fix 8-vs-9 domain copy, sync `README.md`/`.env.example`, patch `next`/`postcss`, add Vitest/Playwright | Existing repo | `tsc`, `lint`, `build`, and smoke tests pass; 0 critical npm advisories |
| **M1** | **Core SaaS Foundation** | Cloud SQL + Drizzle/Prisma + RLS; Auth/SSO; Org creation; RBAC; Unified `/app` shell | M0, GCP Cloud SQL, Redis | User can sign up, create org, invite member with role; cross-tenant RLS test passes |
| **M2** | **Billing & Lead-to-CRM** | Stripe/Razorpay subscriptions + entitlements; `POST /api/contact` → `crm.leads`; CRM MVP (Leads, Contacts, Deals) | M1 | Trial org upgrades to paid plan via webhook; contact form creates lead visible in `/app/crm` |
| **M3** | **Books Lite & Projects/Desk** | Invoicing, tax/GST, payments (`books`); Tasks/time (`projects`); Ticketing (`desk`); Outbox → Pub/Sub | M1, M2 (entitlements) | Won CRM deal auto-creates draft invoice in Books; Desk ticket links to CRM Contact |
| **M4** | **People (HRMS) & Education** | Employee directory, leave, attendance (`people`); SIS, courses, attendance, fees (`edu`) | M1, M3 (`books` for fees/payroll) | Org can onboard employee/student, track attendance, and generate fee/payroll summary |
| **M5** | **ERP, Analytics & AI Copilot** | Inventory/POs (`erp`); Read-replica BI dashboards (`analytics`); RBAC-aware RAG Copilot (`ai`) | M1–M4 | Copilot answers tenant-scoped queries without cross-tenant or RBAC leakage |

---

## 12. Realistic Initial MVP Scope for a Small Development Team

For a **2–4 engineer team** over **8–12 weeks**, building all 9 Zoho products at once will stall delivery. Recommended **MVP Scope (M0 + M1 + M2 + CRM/Books Lite)**:
1. **Preserve** the existing `www.blackvave.com` marketing site (fixing the 8-vs-9 domain copy and dependency patches).
2. **Platform Core:** Auth/SSO, Organization/Workspace switcher, RBAC, Audit Log, and Subscription Billing (1 Free/Trial + 1 Paid plan).
3. **First 2 Revenue Modules:**
   - **BVC CRM:** Leads (directly fed by the existing `/api/contact` form), Contacts, Companies, and Deal Pipeline.
   - **BVC Books Lite:** Customers, Quotes/Invoices, PDF generation, and Payment tracking.
4. **Why this MVP:** It turns Black Vave's existing website lead flow into a live dogfoodable product immediately, validates multi-tenancy and billing end-to-end, and creates the commercial foundation to fund and layer on **People (HRMS)**, **Education**, **Desk**, and **AI** in subsequent 6-week cycles.
