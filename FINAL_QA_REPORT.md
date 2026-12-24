# Final QA & Release-Readiness Report — Param Soni Portfolio V2

Date: 2026-12-25
Repository: `paramsoni99/paramsoni`
Working Branch Observed: **`main`** *(⚠️ see Section 18 — `redesign/portfolio-v2` also exists locally; commit `e4253d5 fs: rebuild portfolio w/ Sanity CMS` is on `main`)*
Recommendation: **`<CONDITIONAL GO>`**

Core application, published CMS content, SEO infrastructure, webhook revalidation endpoint, direct Gmail contact flow, accessibility hooks, typecheck, lint, build, and live HTTP smoke tests all **pass**. A few non-critical manual configuration steps (configuring `SANITY_REVALIDATE_SECRET` + Sanity webhook, setting `NEXT_PUBLIC_SITE_URL`, uploading your Resume PDF + Email in Sanity Studio, uploading genuine cover images for the 4 project drafts, and confirming your intended git branch / Vercel Preview) remain before final launch.

---

## 1. Executive Summary
- The portfolio has been rebuilt end-to-end into a **Digital Editorial × Creative Engineering** experience using Next.js `16.1.6`, React `19.2.4`, TypeScript `5.7.3`, Tailwind CSS `^4.2.0`, Sanity CMS (`defmz74r` / `production`), Framer Motion, Lucide React, and `@vercel/analytics`.
- Legacy static-cookie / default-password admin auth and unused Resend/Turnstile API code have been completely retired.
- **26 Phase 8.5 professional-history documents** are published live in Sanity (Site Settings w/ portrait, Education, 8 Experience records, 4 Certifications, 1 Achievement, 9 Skills, 2 Social Links).
- **1 project** (`Cloud Nest`, `_id: 2086fe28-6c76-4580-9348-85943fc90453`, `featured: false`) is published live; **4 verified Phase 8.6 project drafts** remain unpublished pending genuine `mainImage` screenshots.
- All automated checks (`pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm lint`, `pnpm build`) and **11/11 live HTTP smoke tests** passed with exit code `0`.

---

## 2. Build Results
- Command: `pnpm build` (`next build`, Turbopack, TypeScript validation **enabled**)
- Result: **PASS** (exit `0`, compiled in `6.8s`, `12/12` static/SSG pages generated in `1752.6ms`)
- Routes built:
  - `/` (Static, `1h` revalidate)
  - `/_not-found` (Static)
  - `/about` (Static, `1h` revalidate)
  - `/admin` (Static, `noindex`)
  - `/api/revalidate` (Dynamic API handler)
  - `/contact` (Static, `1h` revalidate)
  - `/credentials` (Static, `1h` revalidate)
  - `/projects` (Dynamic SSR)
  - `/projects/[slug]` → `/projects/cloud-nest` (SSG, `1h` revalidate)
  - `/robots.txt` (Static)
  - `/sitemap.xml` (Static, `1h` revalidate)
- `pnpm install --frozen-lockfile`: **PASS** (exit `0`, warning: pre-existing ignored build scripts for `esbuild`, `msw`, `sharp`).

## 3. TypeScript Results
- Command: `pnpm typecheck` (`tsc --noEmit`)
- Result: **PASS** (exit `0`, 0 errors). `typescript.ignoreBuildErrors` remains removed from `next.config.mjs`.

## 4. Lint Results
- Command: `pnpm lint` (`eslint .`)
- Result: **PASS** (exit `0`, 0 errors, 0 warnings).

## 5. Route Testing Results (Live `next start -p 3199`)
| Route / Endpoint | Expected | Actual | Result | Verified Content / Behavior |
|---|---|---|---|---|
| `/` | `200` | `200` | **PASS** | `Param Soni`, `application/ld+json`, `Skip to main content`, `Mumbai, Maharashtra, India`, `Google Student Ambassador`, `SVKM`, `paramsoni.me@gmail.com`; zero `Resend` or `drafts.` leaks |
| `/projects` | `200` | `200` | **PASS** | `Cloud Nest` visible (`featured: false`), `Projects` heading |
| `/projects/cloud-nest` | `200` | `200` | **PASS** | `Cloud Nest`, canonical link, `og:title`, GitHub link |
| `/projects/does-not-exist-slug` | `404` | `404` | **PASS** | Custom editorial `Page not found.` page |
| `/about` | `200` | `200` | **PASS** | `Param Soni`, `SVKM`, `Microsoft Students Club`, `Google Student Ambassador`, `Cloud Computing` |
| `/credentials` | `200` | `200` | **PASS** | `McKinsey Forward Program`, `Bloomberg Finance Fundamentals`, `AMD`, `Deloitte Australia`, `Top 10 Google Student Ambassador` |
| `/contact` | `200` | `200` | **PASS** | `paramsoni.me@gmail.com`, `mailto:paramsoni.me@gmail.com`, `Send Me an Email`, `Open Draft in Email App`; zero `Resend` / `TURNSTILE` |
| `/admin` | `200` | `200` | **PASS** | `noindex`, links to `param-dev.sanity.studio` |
| `/robots.txt` | `200` | `200` | **PASS** | Contains `Disallow: /admin` and `Disallow: /api/` |
| `/sitemap.xml` | `200` | `200` | **PASS** | Valid XML route (populates URLs when `NEXT_PUBLIC_SITE_URL` or `VERCEL_URL` is present) |
| `POST /api/revalidate` (no secret) | `503` | `503` | **PASS** | Fails closed cleanly (`"Webhook revalidation is not configured."`) |

*(Automated browser testing framework is not installed in this repository; none was added per scope rules.)*

## 6. Mobile Responsiveness Findings
- All routes use the 4-column mobile / 8-column tablet / 12-column desktop `.editorial-grid` system (`max-w-[1360px]`), responsive typography via `clamp(...)`, `overflow-x-hidden` on `<body>`, full-viewport mobile navigation overlay, and `44px` minimum button targets.
- *(Visual device/browser inspection was not executed in this shell environment — perform a quick visual pass at `375px`, `768px`, and `1440px` in both light and dark themes.)*

## 7. Accessibility Findings
- Added keyboard **Skip to main content** link (`#main-content`) in `app/layout.tsx` and `<main id="main-content">` across all public routes.
- Global `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)` guards.
- `BinaryPortrait` uses a real accessible `<img>` with alt text alongside a decorative `<canvas aria-hidden="true">`, with keyboard-accessible mode buttons (`aria-pressed`).
- Contact form links errors with `aria-invalid` / `aria-describedby` and announces state with `role="status"` / `aria-live="polite"`.
- High-contrast tokens verified in both dark (`#0E0F0E` / `#F0EEE9` / `#B8F24E`) and light (`#F4F2ED` / `#141514` / `#466600`) themes with visible `2px` focus outlines.

## 8. Security Findings
- **Resolved:** Legacy static-cookie / fallback-password `/admin` auth retired (`lib/auth.ts`, `app/api/admin/*`, `app/admin/login` removed). Unused `writeClient` / `SANITY_API_TOKEN` removed.
- **Resolved:** Resend/Turnstile backend email API removed; zero secrets needed for contact.
- **Sanity public client:** Explicitly configured with `perspective: 'published'` so drafts can never leak publicly.
- **Webhook endpoint (`POST /api/revalidate`):** Validates HMAC-SHA256 signature (`sanity-webhook-signature`) using `crypto.timingSafeEqual`, rejects timestamps older than 5 minutes, and fails closed (`503`) if `SANITY_REVALIDATE_SECRET` is unset.
- **JSON-LD safety:** Escapes `<` characters as `\u003c`.
- **Portable Text safety:** `RichText` renders pure React JSX (no `dangerouslySetInnerHTML`) with URL protocol allow-listing.

## 9. SEO Findings
- Root `generateMetadata()` reads published `siteSettings` SEO defaults (`seoTitle`, `seoDescription`, `ogImage`), sets `openGraph`, `twitter`, `metadataBase` (when `NEXT_PUBLIC_SITE_URL` / `VERCEL_URL` is set), and sets `robots: { index: false, follow: false }` on Vercel preview deployments (`VERCEL_ENV === 'preview'`).
- Per-page titles, descriptions, canonicals, and Open Graph metadata on `/projects`, `/projects/[slug]`, `/about`, `/credentials`, and `/contact`.
- Verified-only **Person JSON-LD** injected on root layout (name, jobTitle, `url` if configured, `sameAs` LinkedIn & GitHub).
- Dynamic `app/sitemap.ts` (excludes `/admin` and `/api/*`; returns `[]` locally rather than inventing a fake production domain).
- `app/robots.ts` disallows `/admin` and `/api/` in production, and disallows `/` on preview deployments.
- `/admin` explicitly sets `robots: { index: false, follow: false }`.

## 10. Performance Observations
- Server Components used across all major routes (`/`, `/projects`, `/projects/[slug]`, `/about`, `/credentials`, `/contact`, `/admin`), with single combined GROQ queries per route (zero duplicate CMS fetches).
- `Bricolage Grotesque`, `IBM Plex Sans`, and `IBM Plex Mono` loaded via `next/font/google`.
- `BinaryPortrait` renders once per mode/theme change (no `requestAnimationFrame` loop).
- `@vercel/analytics` retained in `app/layout.tsx`.
- **Note:** `images.unoptimized: true` remains in `next.config.mjs` (with `remotePatterns` configured for `cdn.sanity.io`) because `sharp` build scripts are ignored in pnpm. Approving `sharp` and enabling Next.js image optimization is an optional future optimization.
- *No Lighthouse or Core Web Vitals scores are reported because no browser profiler was run in this environment.*

## 11. Sanity CMS Live-Update Architecture
- **Chosen architecture (single coherent system):** **Signed Sanity Webhook → `POST /api/revalidate`** (`app/api/revalidate/route.ts`) using `revalidatePath` (invalidating exact affected routes per `_type`), paired with existing `revalidate = 3600` ISR fallback.
- **Why webhook over `next-sanity` Live Content API:** `@sanity/client` is already installed without `next-sanity`; a zero-dependency HMAC-verified webhook avoids adding packages, keeps public pages static/fast, and updates published changes immediately with no redeployment.
- **Public isolation:** `lib/sanity.ts` explicitly sets `perspective: 'published'`.
- **Manual Sanity setup required:**
  1. Generate a random string and set `SANITY_REVALIDATE_SECRET` in Vercel Environment Variables.
  2. In Sanity Manage (`https://www.sanity.io/manage/project/defmz74r`) → **API → Webhooks → Create webhook**:
     - URL: `https://<your-production-domain>/api/revalidate`
     - Dataset: `production`
     - Trigger on: Create, Update, Delete
     - Projection: `{ _type, "slug": slug.current }`
     - Secret: same value as `SANITY_REVALIDATE_SECRET`
     - HTTP method: `POST`

## 12. Vercel Preview Deployment Status
- `vercel.json` is not present (standard Next.js auto-detection applies: `pnpm build`, `.next` output).
- `.vercel` link directory is not present locally, though `vercel` CLI is installed at `C:\Users\Param\AppData\Roaming\npm\vercel.ps1`.
- Per instructions, **no push, merge, or deployment was executed.**
- Once you push your intended branch, Vercel creates a Preview Deployment automatically (with `noindex`/`nofollow` enforced via `VERCEL_ENV === 'preview'`).

## 13. Contact & Resume Functionality
- Public email: `paramsoni.me@gmail.com` (prominent on `/contact`, also wired as fallback on `/` hero/contact/footer).
- `Send Me an Email` button (`mailto:paramsoni.me@gmail.com`) and `Copy Email` button verified.
- `Draft an Email` composer opens the visitor's default email app with prefilled Name, Email, Subject, and Message and clearly notes the visitor must send it themselves.
- Zero Resend/Turnstile code or env vars remain.
- Resume download pulls directly from Sanity `siteSettings.resumePdf.asset->url` and `originalFilename` (currently not uploaded; gracefully hides nav/hero CTA and shows a calm note on `/contact`).

## 14. Environment Variable Names Still Required (Names Only)
- `NEXT_PUBLIC_SANITY_PROJECT_ID` (`defmz74r`)
- `NEXT_PUBLIC_SANITY_DATASET` (`production`)
- `NEXT_PUBLIC_SITE_URL` *(recommended in Vercel Production so `sitemap.xml`, `robots.txt`, canonical URLs, and OG images resolve to your exact domain)*
- `NEXT_PUBLIC_SANITY_STUDIO_URL` *(optional override if Studio URL differs from `https://param-dev.sanity.studio`)*
- `SANITY_REVALIDATE_SECRET` *(server-only; required to enable instant Sanity webhook revalidation)*

## 15. Outstanding Manual Actions
1. **Verify git branch:** Local workspace is currently on `main` (commit `e4253d5 fs: rebuild portfolio w/ Sanity CMS` exists on `main`, while `redesign/portfolio-v2` also exists locally). Confirm which branch you intend to commit/push before publishing.
2. **Deploy Sanity Studio schema updates:** Run `pnpm exec sanity deploy` to push the expanded schemas (`academic` project category, `web-development`/`cloud-ai`/`design` skill categories, `certificate.description`) to `param-dev`.
3. **Upload screenshots & publish 4 project drafts:** Upload genuine `mainImage` screenshots in Studio for `drafts.proj-quantum-fraud-detection`, `drafts.proj-mediassist-ai`, `drafts.proj-eventsphere`, and `drafts.proj-dna-storage-sim`, confirm live URLs for Quantum ML & EventSphere, and publish.
4. **ASTRAEA (`HexaHackers`):** Provide a public repo URL and team/role details if you want it added to Sanity (currently pending — returned HTTP `404`).
5. **Upload Resume PDF & set Email** in Sanity Studio → `Site Settings`.
6. **Configure `NEXT_PUBLIC_SITE_URL` & `SANITY_REVALIDATE_SECRET`** in Vercel and create the Sanity webhook (Section 11).
7. **Visual QA pass** via `pnpm dev` across mobile (`375px`), tablet (`768px`), and desktop (`1440px`) in dark and light themes.
8. **Optional:** Approve `sharp` build script (`pnpm approve-builds`) and remove `images.unoptimized: true` in `next.config.mjs` to enable Next.js image optimization.

## 16. Known Limitations & Unresolved Issues
- `pnpm install` warns about ignored build scripts (`esbuild`, `msw`, `sharp`).
- `eslint@9.39.5` is deprecated upstream (kept for compatibility with `eslint-config-next@16.1.6`).
- `components/ui/*` (57 scaffolded files) remain unused and untouched pending optional cleanup.
- No automated browser E2E suite (e.g. Playwright) is installed in this repository.
- No live Sanity webhook has been registered externally yet (site falls back to `1h` ISR until configured).
- `sitemap.xml` returns an empty set locally until `NEXT_PUBLIC_SITE_URL` or `VERCEL_URL` is set.

## 17. Files Created / Modified in Phase 11
- Modified: `lib/sanity.ts`, `app/layout.tsx`, `app/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/about/page.tsx`, `app/credentials/page.tsx`, `app/contact/page.tsx`, `.env.example`, `PORTFOLIO_CONTEXT.md`
- Created: `lib/site-url.ts`, `app/api/revalidate/route.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `FINAL_QA_REPORT.md`

## 18. Git Safety Confirmation
- **No `git commit`, `git merge`, `git push`, or production deployment was performed by this phase.**
- Uncommitted Phase 10/11 files remain in the working tree for your review.
- **Note:** `git branch --show-current` currently reports `main` (not `redesign/portfolio-v2`). Confirm branch state before committing or pushing.
