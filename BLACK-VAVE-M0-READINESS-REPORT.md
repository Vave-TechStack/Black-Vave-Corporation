# BLACK VAVE CORPORATION — M0 Implementation Readiness Audit

**Audit Date:** 2026-12-27  
**Inputs:** `BLACK-VAVE-COMPLETE-PRODUCT-AUDIT.md`, `BLACK-VAVE-SAAS-IMPLEMENTATION-ARCHITECTURE.md`, and live read-only repo inspection (`d:\BVC`)  
**Scope:** M0 (Repo & Security Hygiene + Foundation Pre-Flight) Readiness Verification

---

## Executive Verdict: **CONDITIONAL GO for M0**

- **M0 (Repo & Security Hygiene):** **GO** — The existing Next.js 15 / TypeScript / Tailwind v4 codebase is clean (`npx tsc --noEmit` and `npm run lint` both exit `0`), well-structured, and ready for immediate M0 hygiene fixes, dependency patching, and test harness setup.
- **M1+ (Core SaaS & GCP):** **BLOCKED on M0 + 4 Architectural/Infra Decisions** (ORM selection, Auth provider selection, `app.blackvave.com` vs `/app` routing, and GCP project/Cloud SQL provisioning).

---

## 1. Existing Code Compatibility with Proposed Architecture

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| Clean TypeScript & ESLint baseline | `tsconfig.json` (`strict: true`), `eslint.config.mjs`; `tsc` and `eslint` pass (`0` errors) | **INFO** | Preserve strict TS settings when adding `src/modules/` or monorepo packages. |
| Flat `src/app/` structure without `(marketing)` route group | `src/app/layout.tsx` wraps all pages in marketing `<Header />`, `<Footer />`, and `<Analytics />` | **MEDIUM** | Move existing marketing pages into `src/app/(marketing)/` during M0/M1 so `/app` can use an independent authenticated layout without GA4/GTM marketing scripts. |
| `next.config.ts` lacks `output: "standalone"` | `next.config.ts` (lines 48–85) | **MEDIUM** | Add `output: "standalone"` in M0/M1 if deploying to GCP Cloud Run; not needed if staying on Vercel. |

---

## 2. Next.js and Dependency Security Advisories

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| 15 known npm vulnerabilities (2 Critical, 3 High, 10 Moderate) | `audit-reports/npm-audit.txt` (`next <=16.3.0-preview.10` critical, `cross-spawn` critical, `postcss` high, `sharp` high, `source-map-js` high) | **CRITICAL** | Run `npm audit fix` (and evaluate `next` upgrade to patched 15.x/16.x) as the first M0 task; verify `npm run build` and `scripts/verify-browser.mjs` afterward. |
| `postcss-selector-parser` fix requires breaking `@tailwindcss/typography` downgrade | `audit-reports/npm-audit.txt` (lines 63–69) | **LOW** | Avoid `--force` downgrade; verify if Tailwind v4 typography update or override resolves it cleanly. |

---

## 3. Database and GCP Prerequisites

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| No database, ORM, or migration tool installed | `package.json` (no `pg`, `prisma`, or `drizzle-orm`); `d:\BVC` has no `prisma/` or `drizzle/` dir | **HIGH (M1 Blocker)** | Select Drizzle or Prisma in M0; provision local Docker PostgreSQL 16 for dev and GCP Cloud SQL for staging/prod before M1. |
| No Dockerfile, `.dockerignore`, or `.github/` CI/CD workflows | `Test-Path .github` (`False`), `Test-Path Dockerfile` (`False`), `Test-Path .dockerignore` (`False`) | **HIGH** | Add `.github/workflows/ci.yml` (lint, tsc, build, tests) in M0; add `Dockerfile` + `.dockerignore` before Cloud Run deployment. |
| No GCP IaC / Terraform or Secret Manager wiring | `.env.example` assumes `.env.local` / Vercel env vars | **MEDIUM (M1 Blocker)** | Initialize GCP project, VPC, Cloud SQL, Artifact Registry, and Secret Manager before M1 staging deploy. |

---

## 4. Authentication and Tenant Isolation Design Completeness

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| No auth provider, session store, or RBAC middleware exists | `package.json`, `src/app/` (no `/auth`, `/login`, or `middleware.ts`) | **HIGH (M1 Blocker)** | Finalize Auth choice (Auth.js v5 vs Clerk vs GCP Identity Platform) before M1; design must support multi-org switching and `core.memberships`. |
| Marketing `CSP` blocks external auth/AI origins | `next.config.ts` (`connect-src 'self' https://www.google-analytics.com ...`, `frame-ancestors 'none'`) | **MEDIUM** | Scope strict marketing CSP to `(marketing)` routes or `www.blackvave.com`; define separate CSP for `app.blackvave.com` allowing OAuth/AI endpoints. |

---

## 5. PostgreSQL RLS and Migration Strategy

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| RLS policy design defined in architecture, not yet implemented in code | `BLACK-VAVE-SAAS-IMPLEMENTATION-ARCHITECTURE.md` (Section 4) | **MEDIUM (M1)** | Ensure the chosen ORM/query wrapper sets `SET LOCAL app.current_org_id = ...` inside a transaction for every tenant request, and add automated cross-tenant isolation tests (Tenant A cannot read Tenant B). |
| Schema-per-module migration ordering | `BLACK-VAVE-SAAS-IMPLEMENTATION-ARCHITECTURE.md` (Sections 4 & 11) | **LOW** | Enforce `core` schema migrations before module schemas (`crm`, `books`, etc.) in CI migration runner. |

---

## 6. Existing Website Preservation and Routing Strategy

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| Copy/data mismatch: "Nine Domains" vs 8 implemented domains | `src/app/about/page.tsx` (line 20), `src/app/business-domains/page.tsx` (line 52), `src/lib/metadata.ts` (lines 11, 35) vs `src/data/business-domains/index.ts` & `src/data/footer.ts` (8 domains) | **MEDIUM (M0 Fix)** | Either add the missing 9th (`food`) domain data module or update copy/metadata to "Eight Domains" in M0. |
| `README.md` env vars out of sync with code | `README.md` (`CONTACT_API_URL`, `FORM_SECRET`) vs `.env.example` & `src/app/api/contact/route.ts` (`CONTACT_EMAIL_API_KEY`, `CONTACT_EMAIL_API_URL`, `UPSTASH_REDIS_REST_*`) | **LOW (M0 Fix)** | Update `README.md` to match `.env.example` in M0. |
| Placeholder sections on public site | `src/components/home/case-studies-section.tsx` ("Coming Soon"), `src/app/careers/page.tsx` (`mailto:`), `src/components/about/leadership.tsx` | **LOW** | Acceptable for M0; replace incrementally as real content/ATS is built. |

---

## 7. CRM Lead Integration Feasibility

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| `POST /api/contact` is clean and Zod-validated, ready for DB persistence | `src/app/api/contact/route.ts` (lines 25–54, 179–234) | **INFO (Ready)** | In M2, keep existing validation/rate-limit/email flow and add an internal write to `crm.leads` (tagged to BVC's internal org) with graceful fallback if DB is temporarily unreachable. |
| Client IP header tied to Vercel | `src/app/api/contact/route.ts` (line 204: `x-vercel-forwarded-for`) | **MEDIUM** | When moving to GCP Cloud Load Balancer / Cloud Run, update IP extraction to trust the rightmost/LB-appended `x-forwarded-for` IP (or Cloud Armor rate limiting) so rate limits don't collapse to `"unknown"`. |

---

## 8. Backup, Recovery, Monitoring and Logging Readiness

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| `POST /api/contact` already uses PII-free JSON logging (`requestId`) | `src/app/api/contact/route.ts` (lines 217–229) | **INFO (Good)** | Extract this pattern into a shared structured logger (`src/lib/logger.ts`) for all SaaS routes. |
| Rate limiter silently falls back to `InMemoryRateLimiter` when Redis env vars are missing | `src/lib/rate-limit.ts` (lines 170–187) | **HIGH** | Fail closed (or throw on startup) when `NODE_ENV === "production"` and Redis env vars are absent, preventing per-instance bypasses. |
| No error tracking, uptime checks, or DB backup runbooks | No Sentry/Cloud Logging SDK in `package.json` | **MEDIUM (M1)** | Add Sentry (with PII scrubbing) + Cloud Monitoring alerts + Cloud SQL PITR before M1 production traffic. |

---

## 9. Development Environment and Deployment Prerequisites

| Finding | Evidence & File Path | Severity | Recommended Action |
| --- | --- | --- | --- |
| Local Node (`v24.18.0`) and npm (`11.16.0`) meet `package.json` (`>=20`) | Verified via `node -v; npm -v` | **INFO (Ready)** | Standardize `.nvmrc` / `engines` for team consistency. |
| No automated unit/integration test runner | `package.json` (`scripts` has `dev`, `build`, `start`, `lint`, `lint:fix`; no `test`) | **HIGH (M0 Fix)** | Add Vitest (unit/API) and Playwright (E2E/existing `scripts/verify-browser.mjs` migration) in M0. |

---

## 10. Risks, Blockers, and Unresolved Architectural Decisions

### Unresolved Decisions Needed Before M1 Starts
1. **ORM Selection:** Drizzle ORM (lighter, raw SQL/RLS friendly) vs Prisma (schema-first, requires RLS middleware workaround).
2. **Auth Strategy:** Auth.js v5 (self-hosted in PostgreSQL, zero per-MAU cost) vs Clerk / GCP Identity Platform (faster setup, vendor cost/lock-in).
3. **Hosting Split:** Single Cloud Run service with `app.blackvave.com` + `www.blackvave.com` host routing vs keeping `www` on Vercel and deploying `app` on GCP Cloud Run.
4. **9th Business Domain:** Confirm whether "Food" domain should be added to `src/data/business-domains/` or if marketing copy should be updated to 8 domains.

### Top M0 → M1 Risks
- **Critical Next.js/PostCSS CVEs** if deployed before patching `audit-reports/npm-audit.txt`.
- **Silent In-Memory Rate Limit Bypass** in multi-instance serverless deployments if Redis env vars are omitted.
- **Header Spoofing / Broken Rate Limit** if `x-vercel-forwarded-for` is used behind GCP Cloud Run without updating IP extraction.

---

## Final Recommendation: **GO for M0**

Proceed immediately with **M0 (Repo & Security Hygiene)**—estimated **3–5 days**—to:
1. Patch `next`, `postcss`, `sharp`, and `cross-spawn` advisories and verify `npm run build`.
2. Fix the 8-vs-9 business domain discrepancy and `README.md` env documentation.
3. Harden `src/lib/rate-limit.ts` to fail closed in production if Redis is unconfigured.
4. Add Vitest + GitHub Actions CI (`.github/workflows/ci.yml`) + `src/app/(marketing)/` route group prep.
5. Lock the 4 unresolved architectural decisions above as the exit gate to start **M1**.
