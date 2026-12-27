# BLACK VAVE CORPORATION — M0 Execution Plan

**Date:** 2026-12-27  
**Baseline:** `BLACK-VAVE-M0-READINESS-REPORT.md`  
**Goal:** Complete all M0 Repo & Security Hygiene tasks so the codebase is safe, tested, consistent, and CI-verified before M1 SaaS implementation begins.  
**Estimated Duration:** 3–5 days (1–2 engineers)

---

## Task Execution Order & Dependency Graph

1. **M0-T1:** Dependency Vulnerability Remediation *(start first — may update lockfile/Next.js)*
2. **M0-T2:** Production-Safe Rate Limiter & Proxy IP Hardening *(parallelizable with M0-T5/T6)*
3. **M0-T3:** Automated Test Foundation (Vitest) *(depends on M0-T1 lockfile stability)*
4. **M0-T4:** GitHub Actions CI Workflow *(depends on M0-T1, M0-T3)*
5. **M0-T5:** Documentation & Environment Variable Corrections *(independent)*
6. **M0-T6:** Business Domain Consistency (8 Canonical Domains) *(independent)*
7. **M0-T7:** Final M0 Security & Build Verification *(depends on M0-T1 through M0-T6)*

---

## M0-T1: Critical & High Dependency Vulnerability Remediation

- **Exact Files Affected:**
  - `package.json`
  - `package-lock.json`
  - `audit-reports/npm-audit.txt` (regenerate/verify)
- **Required Changes:**
  - Run `npm audit fix` to remediate `cross-spawn`, `postcss`, `sharp`, `source-map-js`, and `minimatch`.
  - Upgrade `next` (and matching `eslint-config-next` if needed) to the latest patched 15.x (or 16.x) release resolving the critical SSG/ISR cache-poisoning and Image Optimization advisories in `audit-reports/npm-audit.txt`.
  - Do **not** run `npm audit fix --force` (which would downgrade `@tailwindcss/typography` to `0.5.4`); evaluate `postcss-selector-parser` via `overrides` only if safe.
- **Dependencies:** None (first task in M0).
- **Risks & Rollback Strategy:**
  - *Risk:* Next.js minor/major bump could introduce App Router or `eslint-config-next` breaking changes.
  - *Rollback:* `git checkout -- package.json package-lock.json` and `npm ci`.
- **Validation Commands:**
  - `npm audit`
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- **Acceptance Criteria:**
  - `0` critical and `0` high vulnerabilities in `npm audit`.
  - `tsc`, `eslint`, and `next build` all exit `0`.

---

## M0-T2: Production-Safe Rate Limiter & Proxy IP Hardening

- **Exact Files Affected:**
  - `src/lib/rate-limit.ts`
  - `src/app/api/contact/route.ts`
- **Required Changes:**
  - In `src/lib/rate-limit.ts` (`createRateLimiter`): when `process.env.NODE_ENV === "production"` and `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` is missing, fail closed (return a limiter that rejects with `true` and logs a configuration error) instead of silently falling back to `InMemoryRateLimiter`. Keep `InMemoryRateLimiter` for `development` and `test`.
  - In `src/app/api/contact/route.ts` (line 204): replace sole reliance on `x-vercel-forwarded-for` with a helper that checks `x-vercel-forwarded-for` or the rightmost untrusted-hop-stripped `x-forwarded-for` entry (compatible with GCP Cloud Load Balancer / Cloud Run), falling back to `"unknown"`.
- **Dependencies:** None (M0-T3 will add unit tests for this).
- **Risks & Rollback Strategy:**
  - *Risk:* Production contact form rejects all requests if Redis env vars are accidentally omitted during deploy.
  - *Rollback:* Revert `src/lib/rate-limit.ts` and `src/app/api/contact/route.ts` and configure Upstash Redis env vars immediately.
- **Validation Commands:**
  - `npx tsc --noEmit`
  - `npm run test` (once M0-T3 is complete)
- **Acceptance Criteria:**
  - Production mode without Redis env vars fails closed (`isContactRateLimited()` returns `true`).
  - Development/test mode continues to use `InMemoryRateLimiter`.
  - IP extraction works with both Vercel and GCP `x-forwarded-for` headers.

---

## M0-T3: Automated Test Foundation

- **Exact Files Affected:**
  - `package.json` (add `vitest` devDependency and `"test": "vitest run"` script)
  - `vitest.config.ts` (new)
  - `src/lib/__tests__/rate-limit.test.ts` (new)
  - `src/app/api/contact/__tests__/route.test.ts` (new)
  - `src/data/__tests__/business-domains.test.ts` (new)
- **Required Changes:**
  - Install `vitest` (and `@vitejs/plugin-react` if testing components) as devDependencies.
  - Write unit/integration tests covering:
    1. `InMemoryRateLimiter` window/limit/cleanup and production fail-closed behavior.
    2. `POST /api/contact` Zod validation, origin mismatch (`403`), honeypot (`200`, `delivered: false`), and rate-limit (`429`).
    3. `businessDomains` canonical count (`8`) and slug uniqueness.
- **Dependencies:** M0-T1 (lockfile settled).
- **Risks & Rollback Strategy:**
  - *Risk:* Path alias `@/*` resolution mismatch in Vitest vs `tsconfig.json`.
  - *Rollback:* Configure `resolve.alias` in `vitest.config.ts` or remove test files/devDependency.
- **Validation Commands:**
  - `npm test`
  - `npx tsc --noEmit`
- **Acceptance Criteria:**
  - `npm test` runs deterministically without external network/Redis calls and exits `0`.

---

## M0-T4: CI Workflow (GitHub Actions)

- **Exact Files Affected:**
  - `.github/workflows/ci.yml` (new)
- **Required Changes:**
  - Create CI workflow triggered on `pull_request` and `push` to `main`:
    - Setup Node `20` (or `22` / `.nvmrc`) with `npm ci`.
    - Run `npx tsc --noEmit`.
    - Run `npm run lint`.
    - Run `npm test`.
    - Run `npm run build` (with dummy `NEXT_PUBLIC_SITE_URL` if needed).
- **Dependencies:** M0-T1, M0-T3.
- **Risks & Rollback Strategy:**
  - *Risk:* `next build` fails in CI if any env var is assumed present at build time.
  - *Rollback:* Disable/update `.github/workflows/ci.yml` step env vars.
- **Validation Commands:**
  - Trigger workflow on PR / inspect `npm ci; npx tsc --noEmit; npm run lint; npm test; npm run build` locally.
- **Acceptance Criteria:**
  - All 4 CI checks pass cleanly on a fresh `npm ci` checkout.

---

## M0-T5: Documentation & Environment Variable Corrections

- **Exact Files Affected:**
  - `README.md`
  - `.env.example` (verify comments match `src/lib/rate-limit.ts` fail-closed behavior)
- **Required Changes:**
  - Update `README.md` Environment Configuration section: replace stale `CONTACT_API_URL` and `FORM_SECRET` with actual variables from `.env.example` (`CONTACT_EMAIL_API_KEY`, `CONTACT_EMAIL_API_URL`, `CONTACT_RECIPIENT_EMAIL`, `CONTACT_EMAIL_FROM`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
  - Document Node `>=20` and new `npm test` command in `README.md`.
- **Dependencies:** M0-T2, M0-T3.
- **Risks & Rollback Strategy:**
  - *Risk:* None (documentation only).
  - *Rollback:* `git checkout -- README.md .env.example`.
- **Validation Commands:**
  - Manual diff review against `src/app/api/contact/route.ts` and `src/lib/rate-limit.ts`.
- **Acceptance Criteria:**
  - Zero references to unused `CONTACT_API_URL` or `FORM_SECRET`; all env vars in `README.md` match `.env.example` and runtime code.

---

## M0-T6: Business Domain Consistency (8 Canonical Domains)

- **Exact Files Affected:**
  - `src/app/about/page.tsx` (lines 12, 22)
  - `src/app/business-domains/page.tsx` (line 55)
  - `src/app/contact/page.tsx` (lines 10, 53)
  - `src/app/industries/page.tsx` (line 15)
  - `src/app/services/page.tsx` (line 21)
  - `src/components/hero.tsx` (line 60)
  - `src/components/home/business-domains-preview.tsx` (line 24)
  - `src/lib/metadata.ts` (lines 12, 38, 78)
- **Required Changes:**
  - Update all copy/metadata references from `"nine"` / `"Nine Domains"` to `"eight"` / `"Eight Domains"` (matching `src/data/business-domains/index.ts` and `src/data/footer.ts`).
  - Remove `"and food-domain services"` from `src/lib/metadata.ts` (lines 12, 38, 78).
- **Dependencies:** Approved ADR-004 (8 canonical domains).
- **Risks & Rollback Strategy:**
  - *Risk:* SEO title/description change on marketing pages.
  - *Rollback:* `git checkout -- <affected files>`.
- **Validation Commands:**
  - `Get-ChildItem -Path src -Recurse -File | Select-String -Pattern "\bnine\b|\bfood-domain\b|\bfood domain\b" -CaseSensitive:$false` (must return 0 matches).
  - `npm test` (verifies `businessDomains.length === 8`).
- **Acceptance Criteria:**
  - Zero `"nine"` or `"food-domain"` references remain in `src/`; UI, footer, sitemap, and `businessDomains` array all consistently reflect 8 domains.

---

## M0-T7: Final M0 Security & Build Verification

- **Exact Files Affected:** None (verification only).
- **Required Changes:** Execute full local verification suite and browser/link checks against production build.
- **Dependencies:** M0-T1 through M0-T6.
- **Risks & Rollback Strategy:** Fix any failing check before tagging M0 complete.
- **Validation Commands:**
  - `npm audit`
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test`
  - `npm run build`
  - Start local prod server (`npm run start`) and run `node scripts/audit-links.mjs`
- **Acceptance Criteria:**
  - `0` critical/high npm advisories, `0` TS/ESLint errors, `100%` tests passing, clean `next build`, and `0` broken links in `scripts/audit-links.mjs`.
