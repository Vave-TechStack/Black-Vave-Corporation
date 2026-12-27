# BLACK VAVE CORPORATION — M0-T4 GitHub Actions CI Foundation Report

**Date:** 2026-12-27  
**Task:** `M0-T4` (GitHub Actions CI Foundation)  
**Status:** Complete & Verified Locally

---

## 1. Summary

Created a least-privilege, verification-only GitHub Actions CI workflow at `.github/workflows/ci.yml` for `Vave-TechStack/Black-Vave-Corporation` (`main` branch). No deployment jobs, secrets, or repository setting changes were added.

---

## 2. Workflow Specification (`.github/workflows/ci.yml`)

- **Triggers:**
  - `push` to `main`
  - `pull_request` targeting `main`
- **Concurrency:** `group: ${{ github.workflow }}-${{ github.ref }}` with `cancel-in-progress: true` so superseded PR runs cancel automatically.
- **Permissions (Least Privilege):** `permissions: { contents: read }` at workflow level; no write, deployment, or OIDC `id-token` permissions.
- **Job (`verify` on `ubuntu-latest`, `timeout-minutes: 15`):**
  1. `actions/checkout@v4`
  2. `actions/setup-node@v4` with `node-version: "22"` (active LTS, matching `engines.node >=20` and `@types/node ^22`) and `cache: "npm"`.
  3. `npm ci` (reproducible lockfile install).
  4. `npm audit --audit-level=critical` (blocks any new critical CVE; see threshold rationale below).
  5. `npx tsc --noEmit`
  6. `npm run lint`
  7. `npm test` (Vitest)
  8. `npm run build` (with non-secret `NEXT_PUBLIC_SITE_URL: https://www.blackvave.com`).

---

## 3. Audit Threshold & Security Rationale

- **`--audit-level=critical`:** Chosen deliberately because `M0-T1` resolved all critical advisories (`0` critical remaining), while 1 build-time `high` advisory (`postcss <=8.5.22` bundled inside `next@15.5.31`) requires a Next.js 16 major migration (`BLACK-VAVE-M0-T1-SECURITY-REPORT.md`). Setting `--audit-level=high` today would permanently fail every PR until Next.js 16 is adopted.
- **Secrets & Logs:** Zero GitHub Secrets are referenced or printed in logs.
- **No Production Side Effects:** No deployment, database, or cloud steps exist in CI.

---

## 4. Failure Behavior & Maintenance

- **Failure Behavior:** Steps run sequentially with default fail-fast behavior; any failure in `npm audit`, `tsc`, `eslint`, `vitest`, or `next build` fails the `verify` job immediately and blocks PR merge readiness.
- **Maintenance:**
  - Raise `--audit-level=critical` to `--audit-level=high` once Next.js is upgraded past the `postcss` advisory.
  - When M1 introduces PostgreSQL/Drizzle, add a dedicated `services: postgres` container in CI for RLS integration tests.
  - Keep `node-version` aligned with `.nvmrc` / `package.json` `engines.node`.

---

## 5. Validation Evidence

Executed locally after creating `.github/workflows/ci.yml`:

| Check | Command | Result |
| --- | --- | --- |
| YAML Syntax | `python -c "import yaml; yaml.safe_load(open('.github/workflows/ci.yml'))"` | **PASS** (`YAML syntax valid (PyYAML)`) |
| Security Audit | `npm audit --audit-level=critical` | **PASS** (exit `0`; `0` critical) |
| TypeScript | `npx tsc --noEmit` | **PASS** (exit `0`) |
| ESLint | `npm run lint` | **PASS** (exit `0`) |
| Vitest | `npm test` | **PASS** (`3` files, `17/17` tests passed) |
| Production Build | `npm run build` | **PASS** (`Next.js 15.5.31`, 52/52 pages, exit `0`) |

---

## 6. Changed Files & Rollback

- **Created:** `.github/workflows/ci.yml`, `BLACK-VAVE-M0-T4-CI-REPORT.md`.
- **Modified:** None (no source code, `package.json`, or repo settings changed).
- **Rollback:**
  ```powershell
  Remove-Item .github/workflows/ci.yml
  ```
