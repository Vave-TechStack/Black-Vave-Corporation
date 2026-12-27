# BLACK VAVE CORPORATION — M0-T2 Production-Safe Rate Limiter Report

**Date:** 2026-12-27  
**Task:** `M0-T2` (Production-Safe Rate Limiter & Proxy IP Hardening)  
**Status:** Complete & Verified

---

## 1. Audit Summary & Changes Implemented

### 1.1 Fail-Closed Production Behavior (`src/lib/rate-limit.ts`)
- **Previous Gap:** `createRateLimiter()` silently fell back to `InMemoryRateLimiter` when `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` were missing—even in production (`NODE_ENV === "production"`), disabling distributed rate limiting across serverless instances.
- **Fix:**
  - Added `FailClosedRateLimiter` (implements `RateLimiter`), which logs a configuration error once and returns `true` (rejecting requests with `429` via `/api/contact`) whenever `NODE_ENV === "production"` and Redis credentials are missing or fail to initialize.
  - Preserved `InMemoryRateLimiter` for `development` and `test` environments.
  - Preserved `UpstashRateLimiter` fail-closed error handling when Redis throws at runtime.
  - Replaced TypeScript parameter properties in `InMemoryRateLimiter` with explicit class fields so native Node.js TypeScript execution works without extra transpile tooling.

### 1.2 Spoof-Resistant Client IP Extraction (`src/lib/rate-limit.ts`, `src/app/api/contact/route.ts`)
- **Previous Gap:** `src/app/api/contact/route.ts` only read `x-vercel-forwarded-for`, falling back to `"unknown"` on non-Vercel proxies (such as GCP Cloud Run / Cloud Load Balancing), which would cause all GCP users to share one global rate-limit bucket.
- **Fix:** Added `extractClientIp(headers)` in `src/lib/rate-limit.ts` and wired it into `src/app/api/contact/route.ts`:
  1. Prefers `x-vercel-forwarded-for` (trusted edge header on Vercel).
  2. Otherwise reads `x-forwarded-for` and selects the **rightmost** valid IPv4/IPv6 entry (appended by GCP Cloud Load Balancing / Cloud Run), preventing clients from spoofing the leftmost `X-Forwarded-For` value to bypass rate limits.
  3. Rejects malformed/non-IP values and falls back to `"unknown"`.

---

## 2. Exact Changed Files

| File | Change Type | Purpose |
| --- | --- | --- |
| `src/lib/rate-limit.ts` | Modified | Added `FailClosedRateLimiter`, `extractClientIp`, production fail-closed guard in `createRateLimiter()`, exported `UpstashRateLimiter`, explicit class fields |
| `src/app/api/contact/route.ts` | Modified | Replaced `x-vercel-forwarded-for`-only lookup with `extractClientIp(request.headers)` |
| `src/lib/rate-limit.test.ts` | Created | Automated unit tests using Node.js built-in `node:test` runner (zero new npm dependencies) |
| `BLACK-VAVE-M0-T2-RATE-LIMITER-REPORT.md` | Created | This report |

---

## 3. Test & Build Evidence

Executed after the final edit:

| Check | Command | Result |
| --- | --- | --- |
| Unit Tests (8 tests / 4 suites) | `node --test src/lib/rate-limit.test.ts` | **PASS** (`8/8` passed, `0` failed) |
| TypeScript | `npx tsc --noEmit` | **PASS** (exit `0`) |
| ESLint | `npm run lint` | **PASS** (exit `0`) |
| Production Build | `npm run build` | **PASS** (`Next.js 15.5.31`, 52/52 pages, exit `0`) |

### Covered Test Cases (`src/lib/rate-limit.test.ts`)
1. `InMemoryRateLimiter`: allows within limit, blocks when exceeded, isolates keys.
2. `UpstashRateLimiter`: allows on `success: true`, blocks on `success: false`.
3. `UpstashRateLimiter`: fails closed (`true`) when Redis throws `ECONNREFUSED`.
4. `createRateLimiter()`: returns `FailClosedRateLimiter` (`true`) in `NODE_ENV=production` when Redis env vars are missing.
5. `createRateLimiter()`: returns `InMemoryRateLimiter` (`false`) in `NODE_ENV=development` when Redis env vars are missing.
6. `extractClientIp()`: prefers `x-vercel-forwarded-for`, takes rightmost `x-forwarded-for` IP behind GCP proxies, and returns `"unknown"` on missing/malformed headers.

---

## 4. Rollback Instructions

```powershell
git checkout -- src/lib/rate-limit.ts src/app/api/contact/route.ts
Remove-Item src/lib/rate-limit.test.ts
```
