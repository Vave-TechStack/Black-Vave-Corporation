# BLACK VAVE CORPORATION — M0 Implementation Checklist

**Date:** 2026-12-27  
**Reference:** `BLACK-VAVE-M0-EXECUTION-PLAN.md`  
**Scope:** Exact step-by-step execution sequence, checkpoints, and rollback procedures for M0.

---

## Pre-Flight Check

- [ ] Confirm clean git working tree (`git status -s`) and create feature branch `chore/m0-hygiene`.
- [ ] Confirm Node `>=20` (`node -v`) and npm (`npm -v`).

---

## Step 1: Dependency Vulnerability Remediation (`M0-T1`)

- [ ] Run `npm audit fix` (do **not** use `--force`).
- [ ] Upgrade `next` (and `eslint-config-next` if paired) to the latest patched release resolving critical advisories in `audit-reports/npm-audit.txt`.
- [ ] Run `npm audit` and confirm `0` critical and `0` high vulnerabilities.
- [ ] **Checkpoint 1:** Run `npx tsc --noEmit; npm run lint; npm run build` — all must exit `0`.
- **Rollback:** `git checkout -- package.json package-lock.json; npm ci`.

---

## Step 2: Rate Limiter & Proxy IP Hardening (`M0-T2`)

- [ ] Edit `src/lib/rate-limit.ts`: in `createRateLimiter()`, when `process.env.NODE_ENV === "production"` and `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` is unset, return a fail-closed limiter (`isRateLimited` returns `true` and logs a config error) instead of falling back to `InMemoryRateLimiter`.
- [ ] Edit `src/app/api/contact/route.ts`: update IP extraction (`x-vercel-forwarded-for` fallback to rightmost `x-forwarded-for` entry for future proxy compatibility, then `"unknown"`).
- [ ] **Checkpoint 2:** Run `npx tsc --noEmit; npm run lint`.
- **Rollback:** `git checkout -- src/lib/rate-limit.ts src/app/api/contact/route.ts`.

---

## Step 3: Automated Test Foundation (`M0-T3`)

- [ ] Install `vitest` (devDependency) and add `"test": "vitest run"` to `package.json`.
- [ ] Create `vitest.config.ts` with `@/*` → `./src/*` path alias.
- [ ] Add unit tests:
  - [ ] `src/lib/__tests__/rate-limit.test.ts` (in-memory window/limit + production fail-closed without Redis).
  - [ ] `src/app/api/contact/__tests__/route.test.ts` (Zod validation, `403` origin mismatch, `200` honeypot, `429` rate limit).
  - [ ] `src/data/__tests__/business-domains.test.ts` (`businessDomains.length === 8`, unique slugs).
- [ ] **Checkpoint 3:** Run `npm test` — all tests pass with exit code `0`.
- **Rollback:** Remove test files, `vitest.config.ts`, and revert `package.json`/`package-lock.json`.

---

## Step 4: Business Domain Consistency (`M0-T6`)

- [ ] Update `"nine"` / `"Nine Domains"` → `"eight"` / `"Eight Domains"` in:
  - [ ] `src/app/about/page.tsx` (lines 12, 22)
  - [ ] `src/app/business-domains/page.tsx` (line 55)
  - [ ] `src/app/contact/page.tsx` (lines 10, 53)
  - [ ] `src/app/industries/page.tsx` (line 15)
  - [ ] `src/app/services/page.tsx` (line 21)
  - [ ] `src/components/hero.tsx` (line 60)
  - [ ] `src/components/home/business-domains-preview.tsx` (line 24)
  - [ ] `src/lib/metadata.ts` (lines 12, 38, 78 — also remove `"food-domain services"`).
- [ ] **Checkpoint 4:** Run `Get-ChildItem -Path src -Recurse -File | Select-String -Pattern "\bnine\b|\bfood-domain\b|\bfood domain\b" -CaseSensitive:$false` → must return `0` matches.
- **Rollback:** `git checkout -- src/app src/components src/lib/metadata.ts`.

---

## Step 5: Documentation & Env Sync (`M0-T5`)

- [ ] Update `README.md` environment variables to match `.env.example` (`CONTACT_EMAIL_API_KEY`, `CONTACT_EMAIL_API_URL`, `CONTACT_RECIPIENT_EMAIL`, `CONTACT_EMAIL_FROM`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) and remove stale `CONTACT_API_URL` / `FORM_SECRET`.
- [ ] Document `npm test` in `README.md`.
- [ ] Verify `.env.example` accurately notes production fail-closed behavior when Redis is unconfigured.
- **Rollback:** `git checkout -- README.md .env.example`.

---

## Step 6: GitHub Actions CI Workflow (`M0-T4`)

- [ ] Create `.github/workflows/ci.yml` running `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build` on `pull_request` and `push` to `main`.
- [ ] **Checkpoint 5:** Push branch / open PR and verify CI passes all checks.
- **Rollback:** Remove `.github/workflows/ci.yml`.

---

## Step 7: Final M0 Exit Gate (`M0-T7`)

- [ ] Run full local verification sequence:
  1. `npm audit` → `0` critical, `0` high
  2. `npx tsc --noEmit` → exit `0`
  3. `npm run lint` → exit `0`
  4. `npm test` → exit `0`
  5. `npm run build` → exit `0`
  6. Start `npm run start` and run `node scripts/audit-links.mjs` → `0` broken links/assets
- [ ] Merge `chore/m0-hygiene` to `main` and tag `v1.0.1-m0-ready`.
- [ ] **Gate Result:** M0 complete — cleared to begin M1 (`bvc-dev` GCP provisioning + Drizzle + GCIP).
