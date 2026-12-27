# BLACK VAVE CORPORATION — M0-T5 README & Environment Documentation Report

**Date:** 2026-12-27  
**Task:** `M0-T5` (README and Environment Documentation Corrections)  
**Status:** Complete & Verified

---

## 1. Findings & Corrections

1. **Removed Stale Environment Variables from `README.md`:**
   - Replaced `CONTACT_API_URL` and `FORM_SECRET` (neither referenced in source code) with the actual variables read by `src/app/api/contact/route.ts`, `src/lib/rate-limit.ts`, `src/components/analytics.tsx`, and `src/lib/metadata.ts` / `sitemap.ts` / `robots.ts`.
2. **Documented Required vs. Optional Variables & Production Fail-Closed Behavior:**
   - Marked `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as **required in production** (`NODE_ENV=production`) in both `README.md` and `.env.example`, explaining that `POST /api/contact` fails closed (`HTTP 429`) when Redis is unconfigured or unreachable.
   - Documented non-production overrides `CONTACT_RATE_LIMIT_WINDOW_MS` and `CONTACT_RATE_LIMIT_MAX` as commented optional placeholders in `.env.example`.
3. **Aligned Commands & Prerequisites with `package.json`:**
   - Updated Node.js prerequisite to `>=20` (matching `package.json` `engines.node`) and `npm ci`.
   - Documented all `package.json` scripts (`dev`, `build`, `start`, `lint`, `lint:fix`, `test`, `test:watch`, `test:coverage`) plus `npx tsc --noEmit`.
4. **Aligned `src/data/` Module Table:**
   - Updated directory vs. file paths (`src/data/services/`, `src/data/industries/`, `src/data/business-domains/`).

---

## 2. Changed Files

| File | Change Type | Purpose |
| --- | --- | --- |
| `README.md` | Modified | Accurate setup, scripts, `src/data/` map, and env var table |
| `.env.example` | Modified | Aligned required vs. optional env vars and production fail-closed notes (placeholders only) |
| `BLACK-VAVE-M0-T5-DOCUMENTATION-REPORT.md` | Created | This report |

---

## 3. Verification Evidence

- **Env Var Cross-Check:** Verified all `process.env.*` references across `src/` and `next.config.ts` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`, `CONTACT_EMAIL_API_KEY`, `CONTACT_EMAIL_API_URL`, `CONTACT_RECIPIENT_EMAIL`, `CONTACT_EMAIL_FROM`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `CONTACT_RATE_LIMIT_WINDOW_MS`, `CONTACT_RATE_LIMIT_MAX`, `NODE_ENV`).
- **Stale Var Check:** `Select-String -Path README.md, .env.example -Pattern "CONTACT_API_URL|FORM_SECRET"` returned `0` matches.
- **No Secrets Check:** `.env.example` contains empty values or safe public defaults only.
- **Code/Test Checks (after edits):**
  - `npx tsc --noEmit`: **PASS** (exit `0`)
  - `npm run lint`: **PASS** (exit `0`)
  - `npm test`: **PASS** (`3` files, `17/17` tests passed)

---

## 4. Remaining Gaps (Deferred to M0-T6 / M1)

- `M0-T6` will resolve the "nine" vs "eight" business-domain marketing copy references across `src/app/` and `src/lib/metadata.ts`.

---

## 5. Rollback Instructions

```powershell
git checkout -- README.md .env.example
```
