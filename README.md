# BLACK VAVE CORPORATION

> Engineering Intelligent Digital Solutions for a Changing World.

**BLACK VAVE CORPORATION PRIVATE LIMITED** is a modern technology and business solutions company building intelligent digital products, software, AI-powered solutions, automation, digital transformation, and specialized technology services for businesses.

This repository contains the corporate website built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **React Hook Form**.

---

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js 15 (App Router, SSG/SSR) |
| Language | TypeScript (`strict: true`) |
| Styling | Tailwind CSS v4 |
| Motion | Framer Motion |
| Icons | Lucide React |
| Forms & Validation | React Hook Form + Zod |
| Rate Limiting | Upstash Redis (`@upstash/ratelimit`) with dev/test in-memory fallback |
| Testing | Vitest (`@vitest/coverage-v8`) |
| Fonts | Manrope (headings) / Inter (body) — self-hosted via `next/font` |

---

## Features

### Pages
- **Home** — animated hero with canvas wave ribbons, trust pillars, services, solutions, industries, business domains, technology ecosystem, process, insights
- **About** — vision, mission, values, engineering mindset, business model overview, leadership (placeholder)
- **Services** — 7 enterprise capabilities with individual detail pages
- **Solutions** — 10 solution categories
- **Industries** — 11 industry detail pages
- **Business Domains** — domain overview and detail pages
- **Technology** — permanently redirects to `/business-domains/technology-software`
- **Insights** — SEO-friendly knowledge hub with search, categories, articles & related content
- **Careers** — experience levels and direct enquiry links
- **Contact** — validated enquiry form backed by `POST /api/contact`
- **Legal** — Privacy, Terms, Cookies, Accessibility statement
- **404** — custom not-found page

### Brand & Design
- Existing **BLACK VAVE logo** used as the visual anchor
- Gold accent (`#C8A060`) extracted directly from the logo asset
- Black + Graphite + White + Metallic Gold visual system
- Mobile-first responsive (320px → ultrawide), accessible (WCAG 2.2 AA), reduced-motion aware

### Engineering
- Statically generated routes (`generateStaticParams`) for fast core-web-vitals performance
- Per-page SEO: unique titles, meta descriptions, canonical URLs, Open Graph / Twitter
- Structured data: Organization + WebSite (homepage), Article (insights), Breadcrumb schema
- `sitemap.xml` + `robots.txt`
- WebP/AVIF image formats via `next/image`
- GA4 / Google Tag Manager analytics wired to environment variables (inert until configured)
- Security headers and Content-Security-Policy configured in `next.config.ts`

---

## Getting Started

### Prerequisites
- **Node.js `>=20`** (LTS `22` used in CI; see `package.json` `engines.node`)
- **npm**

### Installation

```bash
npm ci
```

### Run in development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification & Build Commands

| Command | Purpose |
| --- | --- |
| `npx tsc --noEmit` | Run TypeScript type-checking |
| `npm run lint` | Run ESLint across the repository |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm test` | Run Vitest automated test suite |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run Vitest with V8 coverage reporting |
| `npm run build` | Create production build (`next build`) |
| `npm run start` | Start production server (`next start`) |

---

## Environment Configuration

Copy `.env.example` to `.env.local` and fill in real values. Never commit `.env.local` or secrets.

| Variable | Required? | Default / Behavior |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Defaults to `https://www.blackvave.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Disabled when unset |
| `NEXT_PUBLIC_GTM_ID` | Optional | Disabled when unset |
| `CONTACT_EMAIL_API_KEY` | Optional | Resend-compatible API key; when unset, `/api/contact` logs a non-PII `requestId` and returns `delivered: false` |
| `CONTACT_EMAIL_API_URL` | Optional | Defaults to `https://api.resend.com/emails` |
| `CONTACT_RECIPIENT_EMAIL` | Optional | Defaults to `contact@blackvave.com` |
| `CONTACT_EMAIL_FROM` | Optional | Defaults to `Black Vave Website <noreply@blackvave.com>` |
| `UPSTASH_REDIS_REST_URL` | **Required in production** | Distributed rate-limit store for `POST /api/contact` |
| `UPSTASH_REDIS_REST_TOKEN` | **Required in production** | Auth token for Upstash Redis REST API |
| `CONTACT_RATE_LIMIT_WINDOW_MS` | Optional (non-prod only) | Defaults to `600000` (10 minutes) for `InMemoryRateLimiter` |
| `CONTACT_RATE_LIMIT_MAX` | Optional (non-prod only) | Defaults to `5` requests per window for `InMemoryRateLimiter` |

> **Production Rate-Limiting Requirement:** In production (`NODE_ENV=production`), `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` **must** be configured. If either is missing or Redis is unreachable, `POST /api/contact` **fails closed** (rejects requests with HTTP `429`) rather than silently falling back to per-instance memory.

---

## Site Configuration & Content Modules

Content is driven by TypeScript data modules in `src/data/`:

| Module / Directory | Purpose |
| --- | --- |
| `src/data/services/` | Core service definitions |
| `src/data/solutions.ts` | Solution categories |
| `src/data/industries/` | Industry definitions |
| `src/data/business-domains/` | Business domain definitions |
| `src/data/insights.ts` | Knowledge articles |
| `src/data/careers.ts` | Careers metadata |
| `src/data/footer.ts` | Footer navigation |
| `src/data/navigation.ts` | Primary navigation |

---

## Contact

- **Corporate Email:** contact@blackvave.com
- **Office:** India (Headquarters)

---

## License

© BLACK VAVE CORPORATION PRIVATE LIMITED. All rights reserved.
