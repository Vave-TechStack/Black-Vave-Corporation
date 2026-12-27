# BLACK VAVE CORPORATION — M0-T1 Dependency Security Remediation Report

**Date:** 2026-12-27  
**Task:** `M0-T1` (Dependency Security Remediation)  
**Scope:** Smallest safe non-breaking dependency updates via `npm audit fix` (no major migrations, no `--force` breaking changes).

---

## 1. Before / After Vulnerability Summary

| Severity | Before (`npm audit`) | After (`npm audit fix`) | Net Change |
| --- | --- | --- | --- |
| **Critical** | 2 | **0** | -2 (100% resolved) |
| **High** | 3 | **1** | -2 |
| **Moderate** | 10 | **3** | -7 |
| **Low** | 0 | **0** | 0 |
| **Total** | **15** | **4** | **-11** |

---

## 2. Remediated Dependencies & Version Changes

All updates were applied strictly to `package-lock.json` via `npm audit fix` (`package.json` was preserved unchanged: `next: "^15.0.0"`).

| Package | Before | After | Advisory / Fix Scope |
| --- | --- | --- | --- |
| `next` (+ `@next/env`, `@next/swc-win32-x64-msvc`) | `15.5.25` | `15.5.31` | Resolved critical Next.js 15.x advisories (SSG/ISR cache poisoning, Image Optimization SVG RCE/bypass, Server Actions DoS, Edge cookie exposure, response injection) |
| `cross-spawn` | `7.0.6` | `7.1.2` | Resolved critical Windows command/argument injection advisories |
| `sharp` (+ `@img/sharp-win32-x64`) | `0.35.4` | `0.35.6` | Resolved high `librsvg` CVE-2026-96889 |
| `source-map-js` | `1.2.1` | `1.3.0` | Resolved high event-loop DoS advisory |
| `typescript-eslint` (+ `@typescript-eslint/*`) | `8.71.0` | `8.77.0` | Transitive `minimatch` update |
| `minimatch` | `10.2.6` | `11.0.28` | Resolved moderate globparts/escape advisories |
| `semver` | `6.3.1` / `7.8.5` | `6.3.2` / `7.8.6` | Resolved moderate ReDoS advisories |

---

## 3. Remaining Vulnerabilities (4 Total: 1 High, 3 Moderate)

Per `M0-T1` rules (*stop if an update requires a major migration or breaking change*), these were **not** force-applied:

1. **`postcss <=8.5.22` (1 High — `node_modules/next/node_modules/postcss`)**
   - *Advisories:* `GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849`.
   - *Why not applied:* `npm audit` reports `fix available via npm audit fix --force`, which upgrades `next` from `15.5.31` to **`16.5.3`** (a major framework migration).
   - *Risk context:* PostCSS runs at build time in this project (static CSS compilation), not on untrusted user CSS at runtime.
   - *Recommended follow-up:* Plan a dedicated Next.js 16 upgrade spike if required by security policy, or track Next.js 15.5.x upstream backports.

2. **`postcss-selector-parser <=6.1.5` (2 Moderate advisories + parent `@tailwindcss/typography` chain)**
   - *Advisories:* `GHSA-rj75-hqrm-r3gf`, `GHSA-67xj-gfww-g738`.
   - *Why not applied:* `npm audit` reports `fix available via npm audit fix --force`, which downgrades `@tailwindcss/typography` from `0.5.20` to **`0.5.4`** (a breaking downgrade).
   - *Risk context:* Build-time CSS selector parsing only.

---

## 4. Verification Results

All checks ran **after** `npm audit fix`:

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npx tsc --noEmit` | **PASS** (exit `0`) |
| ESLint | `npm run lint` | **PASS** (exit `0`) |
| Production Build | `npm run build` | **PASS** (`Next.js 15.5.31`, 52/52 static/SSG pages generated, exit `0`) |
| Security Audit | `npm audit` | **4 remaining** (`0` critical, `1` high, `3` moderate — see Section 3) |

---

## 5. Changed Files & Rollback Instructions

- **Modified:** `package-lock.json` (`1` package added, `27` packages updated). `package.json` and all `src/` files are untouched.
- **Created:** `BLACK-VAVE-M0-T1-SECURITY-REPORT.md`.
- **Rollback:**
  ```powershell
  git checkout -- package-lock.json
  npm ci
  ```
