# BLACK VAVE CORPORATION — Architecture Decision Records (M1 Baseline)

**Date:** 2026-12-27  
**Status:** Approved Core Decisions + Open M1 Implementation Questions

---

## ADR-001: ORM & Database Access Layer — **Drizzle ORM** (APPROVED)

- **Context:** The SaaS ecosystem requires multi-tenant PostgreSQL 16 with schema-per-module (`core`, `crm`, `books`, `people`, `erp`, `projects`, `desk`, `edu`, `analytics`, `ai`) and Row-Level Security (RLS) enforced via `SET LOCAL app.current_org_id`.
- **Decision:** Use **Drizzle ORM** + `drizzle-kit` + `postgres` (or `pg`) driver.
- **Rationale:**
  - Native support for PostgreSQL multi-schema definitions (`pgSchema("crm")`, `pgSchema("core")`).
  - Lightweight, zero-binary-engine overhead in Cloud Run containers (fast cold starts).
  - Transparent SQL transaction control makes `SET LOCAL app.current_org_id` for RLS straightforward without middleware hacks.
- **Consequences:** Team writes explicit SQL migrations via `drizzle-kit` and builds a small `withTenantContext(orgId, fn)` transaction wrapper so every query executes under RLS.

---

## ADR-002: Authentication & Identity — **Google Cloud Identity Platform** (APPROVED)

- **Context:** Need centralized "One BVC Account" SSO across all SaaS modules, MFA, OAuth2 (Google/Microsoft), and future enterprise SAML/OIDC, deployed on GCP.
- **Decision:** Use **Google Cloud Identity Platform** (GCIP) as the primary identity provider, paired with server-verified HTTP-only session cookies (or verified ID tokens) and `core.users` / `core.memberships` in PostgreSQL.
- **Rationale:**
  - Native GCP integration, enterprise SAML/OIDC readiness, built-in MFA, and tenant-aware auth options.
  - Offloads password hashing, token rotation, and brute-force protection to a managed GCP service.
- **Consequences:**
  - Application backend must verify GCIP JWTs using `firebase-admin` (Auth SDK) or Google OIDC public keys and map `firebase_uid` → `core.users.id`.
  - Org membership and module RBAC (`core.memberships`, `core.roles`) remain authoritative in PostgreSQL so cross-org switching does not require re-authenticating.

---

## ADR-003: SaaS Hosting & Runtime — **Google Cloud Run** (APPROVED)

- **Context:** Need a scalable, low-ops runtime for the Next.js 15 SaaS application and background workers.
- **Decision:** Host the SaaS application on **Google Cloud Run** (containerized Next.js `output: "standalone"`), backed by Cloud SQL (PostgreSQL 16), Memorystore (Redis) or Upstash, GCS, Secret Manager, and Cloud Pub/Sub + Cloud Tasks.
- **Rationale:**
  - Serverless auto-scaling with zero Kubernetes cluster management.
  - Direct Private VPC connectivity to Cloud SQL and Memorystore.
  - Supports long-running/streaming AI & API routes without strict short-timeout limits.
- **Consequences:**
  - Requires `Dockerfile`, `.dockerignore`, and `output: "standalone"` in `next.config.ts` (scheduled for M1 container setup).
  - `src/app/api/contact/route.ts` must not rely solely on `x-vercel-forwarded-for` (addressed in M0-T2).

---

## ADR-004: Canonical Business Domains — **8 Approved Domains** (APPROVED)

- **Context:** `src/data/business-domains/index.ts` and `src/data/footer.ts` export 8 domains, while several marketing pages and `src/lib/metadata.ts` referenced "nine domains" and "food-domain services".
- **Decision:** Standardize on the **8 canonical domains** currently implemented (`technology-software`, `hr-workforce`, `education-training`, `finance`, `agriculture`, `automobile-spare-parts`, `media-marketing`, `healthcare`).
- **Rationale:** Eliminates false/unimplemented scope claims and aligns marketing copy, SEO metadata, footer, and sitemap with actual codebase data.
- **Consequences:** All inconsistent "nine" and "food-domain" references are corrected in M0-T6.

---

## Unresolved Decisions Required Before M1 Kickoff

| ID | Decision Needed | Options | Impact |
| --- | --- | --- | --- |
| **OPEN-01** | **Marketing vs SaaS Deployment Topology** | **A:** Keep `www.blackvave.com` on Vercel + deploy `app.blackvave.com` on Cloud Run (separate repo or monorepo)<br>**B:** Serve both `www` and `app` from Cloud Run behind Cloud Load Balancing | Determines DNS, `next.config.ts` CSP split, and CI/CD pipelines. |
| **OPEN-02** | **GCP Project, Region & Cloud SQL Sizing** | Single GCP project vs `dev`/`staging`/`prod` projects; primary region (e.g., `asia-south1` Mumbai vs `us-central1`) | Required before provisioning Cloud SQL, GCIP, and Secret Manager. |
| **OPEN-03** | **Initial Billing Gateway for M2** | **Stripe** (global) first vs **Razorpay** (India/INR/UPI) first vs both | Affects `core.plans` currency model and webhook handler in M2. |
| **OPEN-04** | **GCIP Multi-Tenancy vs App-Level Orgs** | **App-level orgs** (single GCIP user pool + `core.memberships` in Postgres) vs **GCIP Identity Platform Tenants** (separate auth pools per org) | App-level orgs is strongly recommended for Zoho-style one-account multi-org switching. |
