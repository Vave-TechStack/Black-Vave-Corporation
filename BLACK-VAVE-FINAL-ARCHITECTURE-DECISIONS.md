# BLACK VAVE CORPORATION — Final Architecture Decisions (M1 Baseline)

**Date:** 2026-12-27  
**Status:** FINALIZED (All OPEN-01 through OPEN-04 resolved)  
**Supersedes:** `BLACK-VAVE-ARCHITECTURE-DECISIONS.md` (draft)

---

## 1. Finalized Architecture Decision Records

| ID | Area | Final Decision | Rationale |
| --- | --- | --- | --- |
| **ADR-001** | **ORM & Data Access** | **Drizzle ORM** + `drizzle-kit` + `pg`/`postgres` | Native PostgreSQL multi-schema support (`core`, `crm`, `books`, etc.), zero binary cold-start overhead on Cloud Run, clean transaction wrapper for `SET LOCAL app.current_org_id` RLS. |
| **ADR-002** | **Identity & Auth** | **Google Cloud Identity Platform (GCIP)** — **one shared identity pool** + app-level `core.memberships` | Enables Zoho-style "One BVC Account" across multiple organizations without re-authenticating; GCIP handles passwords, OAuth2, MFA, and future SAML/OIDC while PostgreSQL owns org roles & permissions. |
| **ADR-003** | **Hosting Split (OPEN-01)** | **Corporate Site (`www.blackvave.com`):** Vercel<br>**SaaS App (`app.blackvave.com`):** Google Cloud Run | Preserves existing zero-ops Vercel SSG/edge caching and strict marketing CSP on `www`, while giving `app` Private VPC access to Cloud SQL, longer timeouts for AI/exports, and GCP-native security. |
| **ADR-004** | **Business Domains** | **8 Canonical Domains** | Aligns marketing copy, SEO metadata, footer, and `src/data/business-domains/index.ts` (removes stale "nine" / "food-domain" references). |
| **ADR-005** | **GCP Environments & Region (OPEN-02)** | **3 separate GCP projects** (`bvc-dev`, `bvc-staging`, `bvc-prod`) in **`asia-south1` (Mumbai)** | Strict blast-radius, IAM, and billing isolation between dev, staging, and production; `asia-south1` minimizes latency for India-first users and aligns with INR/Razorpay data residency. |
| **ADR-006** | **Cloud SQL Sizing & Scaling (OPEN-02)** | **PostgreSQL 16** — Dev/Staging: `db-f1-micro` or `db-g1-small` (Zonal); Prod start: `db-custom-2-4096` (2 vCPU, 4 GB RAM, Zonal or Regional HA with PITR + automated backups) | Cost-conscious start (~$50–$120/mo depending on Zonal vs HA) with clear scaling triggers (see Section 2). |
| **ADR-007** | **Billing & Payments (OPEN-03)** | **Razorpay** (Primary: INR, UPI, Cards, GST-compliant); **Stripe** (Future international/USD expansion) behind a `BillingProvider` interface | Matches India-first GTM and Razorpay subscription/webhook capabilities while keeping `core.subscriptions` provider-agnostic for Stripe later. |

---

## 2. Cloud SQL Cost & Scaling Criteria

- **Initial Configuration:**
  - **Dev (`bvc-dev`):** `db-f1-micro` / `db-g1-small`, 10–20 GB SSD, Zonal, stoppable when idle.
  - **Staging (`bvc-staging`):** `db-g1-small`, 20 GB SSD, Zonal, mirrors production schema/RLS.
  - **Production (`bvc-prod`):** `db-custom-2-4096` (2 vCPU, 4 GB RAM), 50 GB SSD (auto-increase enabled), automated daily backups (30-day retention), 7-day Point-in-Time Recovery (PITR). Enable **Regional HA** as soon as paying tenants onboard.
- **Scale-Up Triggers (Vertical / HA / Read Replica):**
  1. **Enable Regional HA:** Immediately upon first paying production customer (or SLA commitment).
  2. **Upgrade CPU/RAM (`db-custom-4-8192`+):** Sustained CPU > 70% for 15+ min, or active connections > 75% of `max_connections`, or p95 query latency > 150 ms.
  3. **Add Connection Pooler (PgBouncer / Cloud SQL Auth Proxy):** When Cloud Run max instances × pool size approaches `max_connections`.
  4. **Add Read Replica:** When **BVC Analytics** or heavy reporting queries impact OLTP latency.

---

## 3. Assumptions, Costs, Risks & Security Implications

### Assumptions
- Marketing site (`www.blackvave.com`) and SaaS (`app.blackvave.com`) share no runtime session cookies; `www` communicates with `app` only via `POST /api/contact` (or an authenticated internal webhook to `app.blackvave.com/api/internal/leads` in M2).
- Upstash Redis (used by `www` on Vercel) remains separate from or bridged to `app`'s Cloud Memorystore/Upstash instance.

### Estimated Monthly Baseline Infra Cost (Early Stage)
- **Vercel (`www`):** Existing plan ($0–$20/mo).
- **GCP Dev + Staging:** ~$15–$35/mo (Cloud Run scales to zero; small Cloud SQL).
- **GCP Production (`bvc-prod`):** ~$80–$160/mo initially (Cloud Run min-instances 0–1, Cloud SQL `db-custom-2-4096` + PITR, GCS, Secret Manager, GCIP free tier up to 50k MAU). *Doubles Cloud SQL portion when Regional HA is enabled.*

### Security Implications & Mitigations
- **Cross-Origin Lead Handoff (`www` → `app`):** Because `www` is on Vercel and `app` is on Cloud Run, M2 lead ingestion must authenticate `www` → `app` calls using a shared HMAC/API secret stored in Vercel Env + GCP Secret Manager (never expose DB credentials to Vercel).
- **GCIP Single Pool + App-Level Orgs:** GCIP tokens only prove `user_id` (`firebase_uid`); **never** trust client-supplied `orgId` without verifying `core.memberships` in PostgreSQL and setting `SET LOCAL app.current_org_id` under RLS.
- **CSP Split:** Keep `next.config.ts` strict CSP on Vercel; configure `app.blackvave.com` CSP to allow GCIP (`identitytoolkit.googleapis.com`, `securetoken.googleapis.com`) and OAuth popups/redirects.
- **GCP Project Isolation:** Separate service accounts and Terraform state per project (`bvc-dev`, `bvc-staging`, `bvc-prod`) so dev credentials cannot reach prod Cloud SQL.

---

## 4. Remaining Blockers Before M1 Implementation

1. **M0 Completion (Repo & Security Hygiene):** All `M0-T1` through `M0-T7` tasks must pass before branching M1.
2. **GCP Organization & Billing Setup:** Create `bvc-dev`, `bvc-staging`, and `bvc-prod` GCP projects in `asia-south1`, link billing, and enable Cloud Run, Cloud SQL, Identity Platform, Secret Manager, and Artifact Registry APIs.
3. **Domain & DNS Control:** Access to `blackvave.com` DNS to point `app.blackvave.com` to GCP Cloud Load Balancing / Cloud Run custom domain while keeping `www.blackvave.com` on Vercel.
4. **Razorpay Account & KYC:** Required before M2 billing webhook testing (not a blocker for M1 auth/tenant foundation).
