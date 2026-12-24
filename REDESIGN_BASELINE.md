# Redesign Baseline — Param Soni Portfolio V2

Audit date: 2026-12-24  
Repository: `paramsoni99/paramsoni` (`https://github.com/paramsoni99/paramsoni.git`)  
Branch: `redesign/portfolio-v2` (HEAD: `7a2aba9 1.2`)  
Audit scope: **Read-only** inspection of source code, configuration, dependencies, build checks, and live published Sanity data. No application source code was modified and no credentials or env values are printed.

---

## 1. Verified Repository Architecture

```text
/
├── .gitignore
├── .sanity/runtime/           # Generated Sanity runtime files (tracked in git)
├── SETUP.md                   # Legacy setup guide (contains outdated claims, e.g. Next.js 15)
├── PORTFOLIO_CONTEXT.md       # Untracked context document (includes # rewamp log)
├── app/
│   ├── globals.css            # Active Tailwind v4 stylesheet & OKLCH design tokens
│   ├── layout.tsx             # Root layout: Geist fonts, ThemeProvider, Vercel Analytics
│   ├── page.tsx               # Home route (Server Component, revalidate = 3600)
│   ├── projects/page.tsx      # Projects listing (Client Component, 6/page client pagination)
│   ├── admin/
│   │   ├── login/page.tsx     # Password login UI (Client Component)
│   │   └── page.tsx           # Read-only project overview + external Sanity links (Client Component)
│   └── api/admin/
│       ├── login/route.ts     # POST — checks password, sets static cookie
│       ├── logout/route.ts    # POST — clears cookie
│       └── verify/route.ts    # GET — checks static cookie value
├── components/
│   ├── Navigation.tsx         # Shared fixed header, theme toggle, mobile slide-in drawer
│   ├── HeroSection.tsx        # Full-screen hero with floating orbs, gradient text, grid overlay
│   ├── ProjectCard.tsx        # Project card with expand/collapse description & tech tags
│   ├── SkillsGrid.tsx         # Skills grouped by category
│   ├── ExperienceTimeline.tsx # Vertical timeline with pulsing dots
│   ├── theme-provider.tsx     # next-themes wrapper
│   └── ui/                    # 57 scaffolded shadcn/Radix files (unused by app routes/components)
├── hooks/
│   ├── use-mobile.ts          # Duplicate concept of components/ui/use-mobile.tsx
│   └── use-toast.ts           # Only consumer of @/components/ui/toast (type import)
├── lib/
│   ├── auth.ts                # Password check & static cookie helper
│   ├── sanity.ts              # Sanity read/write clients, urlFor, GROQ exports
│   └── utils.ts               # cn() helper
├── public/                    # Icons (svg/png) + unreferenced placeholder assets
├── sanity/
│   └── schema.ts              # 5 Sanity document types
├── styles/
│   └── globals.css            # Unused duplicate stylesheet
├── components.json            # shadcn config (new-york, RSC, CSS variables)
├── next.config.mjs            # ignoreBuildErrors: true, images.unoptimized: true
├── postcss.config.mjs         # @tailwindcss/postcss
├── sanity.cli.ts              # projectId: defmz74r, dataset: production
├── sanity.config.ts           # Studio config (deskTool, visionTool), projectId: defmz74r
├── tsconfig.json              # strict: true, target: ES6, bundler resolution, @/* -> ./*
├── package.json
└── pnpm-lock.yaml
```

### Notable Git / Config Observations
- No `.env.local` or `.env.example` file exists in the workspace.
- No `vercel.json`, `middleware.ts`, `robots.ts`/`robots.txt`, `sitemap.ts`/`sitemap.xml`, ESLint config, or test suite exists.
- `.gitignore` ignores `node_modules/`, `.next/`, `.env*.local`, `.DS_Store`, `dist/`, and v0 runtime files.
- `PORTFOLIO_CONTEXT.md` is currently untracked.

---

## 2. Technology Versions (Verified)

| Layer | Package / Tool | Version |
|---|---|---|
| Runtime | Node.js | `v24.12.0` |
| Package Manager | pnpm | `10.17.1` (`pnpm-lock.yaml` up to date) |
| Framework | `next` | `16.1.6` |
| UI Library | `react` / `react-dom` | `19.2.4` |
| Language | `typescript` | `5.7.3` |
| Styling | `tailwindcss` / `@tailwindcss/postcss` | `^4.2.0` |
| Animation | `framer-motion` | `^11.0.0` |
| Icons | `lucide-react` | `^0.564.0` |
| Theme | `next-themes` | `^0.4.6` |
| CMS | `sanity` / `@sanity/vision` | `^5.14.1` |
| CMS Client | `@sanity/client` | `^6.15.0` |
| CMS Images | `@sanity/image-url` | `^1.0.2` |
| Analytics | `@vercel/analytics` | `1.6.1` |
| Unused Scaffold | Radix UI (27 pkgs), `recharts`, `react-hook-form`, `zod`, `cmdk`, `vaul`, `sonner`, `embla-carousel-react`, `date-fns`, `react-day-picker`, `react-resizable-panels`, `input-otp` | Declared in `package.json`, not imported by app pages or custom components |

Note: `pnpm install --frozen-lockfile` printed a warning for ignored build scripts (`esbuild`, `msw`, `sharp`).

---

## 3. Existing Pages & API Routes

| Route | File | Type | Purpose & Notes |
|---|---|---|---|
| `/` | `app/page.tsx` | Server Component (`revalidate = 3600`) | Hero, Featured Projects (up to 3), Skills, Experience, Contact (`mailto:`), Social Links, Footer. Uses inline GROQ instead of `lib/sanity.ts` exports. |
| `/projects` | `app/projects/page.tsx` | Client Component | Browser-side GROQ fetch for all `project` docs, client pagination (6/page). No URL query state or detail route. |
| `/admin/login` | `app/admin/login/page.tsx` | Client Component | Password form calling `POST /api/admin/login`. |
| `/admin` | `app/admin/page.tsx` | Client Component | Calls `GET /api/admin/verify` on mount (redirects on fail) and fetches project list client-side. Links to external Sanity Studio (`https://sanity.io/manage`). |
| `/api/admin/login` | `app/api/admin/login/route.ts` | Route Handler (`POST`) | Compares password via `verifyAdminPassword`, calls `setAdminAuth`. |
| `/api/admin/logout` | `app/api/admin/logout/route.ts` | Route Handler (`POST`) | Clears `admin_auth` cookie. |
| `/api/admin/verify` | `app/api/admin/verify/route.ts` | Route Handler (`GET`) | Checks static `admin_auth` cookie value. |

Missing routes: no `/projects/[slug]` detail route, no embedded `/studio` route, no `/api/revalidate` webhook, no `sitemap.ts`, no `robots.ts`, no error/loading/not-found boundaries.

---

## 4. Existing Components

| Component | Client/Server | Notes |
|---|---|---|
| `components/Navigation.tsx` | Client | Fixed glass navbar, `layoutId` active indicator, `next-themes` toggle, mobile slide-in panel. |
| `components/HeroSection.tsx` | Client | Full-screen dark glassmorphism hero with animated gradient, floating blur orbs, grid overlay, tagline pill, CTA links. |
| `components/ProjectCard.tsx` | Client | Aspect-video Sanity image (`fit('max')`, `object-contain`), Featured pill, expandable description (clamp checked only on `description` change, not resize), expandable tech pills, external Live/Code links. |
| `components/SkillsGrid.tsx` | Client | Groups skills by `category`, emoji icons, pill badges. Fetches `proficiency` but does not render it. |
| `components/ExperienceTimeline.tsx` | Client | Vertical glowing line, pulsing dots, glass cards, `en-US` short month/year formatting. |
| `components/theme-provider.tsx` | Client | Thin wrapper around `next-themes`. |
| `components/ui/*` (57 files) | Scaffold | Verified via codebase search: zero imports from `app/` or portfolio components. Only `hooks/use-toast.ts` imports types from `@/components/ui/toast`. |

---

## 5. Existing Sanity Integration

- **Project ID:** `defmz74r` (`sanity.config.ts`, `sanity.cli.ts`)
- **Dataset:** `production`
- **API Version:** `2024-01-01` (`lib/sanity.ts`)
- **Clients in `lib/sanity.ts`:**
  - `client`: `projectId` from `process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''`, `useCdn: false`. (Missing env var causes empty string `projectId` and throws at build time.)
  - `writeClient`: uses `process.env.SANITY_API_TOKEN`, currently unused anywhere in the codebase.
- **Image builder:** `urlFor(source)` via `@sanity/image-url` (typed with `any`).
- **Document types (`sanity/schema.ts`):**
  1. `project` (`title`, `slug`, `description`, `mainImage`, `technologies[]`, `liveUrl`, `githubUrl`, `featured`, `order`)
  2. `skill` (`name`, `category`, `proficiency`)
  3. `experience` (`title`, `company`, `startDate`, `endDate`, `description`, `location`, `current`)
  4. `socialLink` (`platform`, `url`, `icon`)
  5. `siteSettings` (`name`, `title`, `bio`, `email`, `tagline`)
- **Query drift identified:**
  - `app/page.tsx`, `app/projects/page.tsx`, and `app/admin/page.tsx` each inline their own GROQ strings instead of reusing `lib/sanity.ts`.
  - `lib/sanity.ts` `experienceQuery` omits `current`, while `app/page.tsx` includes `current`.
  - `lib/sanity.ts` `siteSettingsQuery` requests `social` (does not exist in schema) and omits `tagline` (exists in schema).
  - `socialLink.icon` is fetched but never rendered.

---

## 6. Existing Live Content Inventory (Read-Only Sanity Inspection)

Queried `defmz74r` / `production` anonymously (published documents only, no mutations, no tokens):

- **Document types present in dataset:** `["project", "sanity.imageAsset"]`
- **Published document count:** `1`
- **Existing project:**
  - Title: `Cloud Nest`
  - `_id`: `2086fe28-6c76-4580-9348-85943fc90453`
  - `_type`: `project`
  - `slug`: `cloud-nest`
  - `featured`: `false` *(Important: `/` queries `featured == true`, so no projects currently appear on the home page.)*
  - `order`: `1`
  - `mainImage`: present (`hasImage: true`)
  - `description`: 719 characters
  - `technologies`: `React`, `Next.js`, `TypeScript`, `AppWriteDB`, `TailwindCSS`, `ShadCN`, `JavaScript`, `Node.js`, `Figma(UI)`
  - `liveUrl`: `https://cloudnest-gold.vercel.app`
  - `githubUrl`: `https://github.com/paramsoni99/cloudnest`
  - `_createdAt`: `2026-03-11T17:04:26Z`
  - `_updatedAt`: `2026-03-11T17:39:39Z`
- **Missing published document types:** `skill` (0), `experience` (0), `socialLink` (0), `siteSettings` (0).
- **Drafts:** Could not inspect drafts without an authenticated Sanity read token (anonymous access returns published documents only).

---

## 7. Build, Lint & Type-Check Status

| Command | Result | Details |
|---|---|---|
| `pnpm install --frozen-lockfile` | **PASS** | Lockfile up to date. Warning: ignored build scripts (`esbuild`, `msw`, `sharp`). |
| `pnpm exec tsc --noEmit` | **PASS** | Exit code `0`. |
| `pnpm lint` | **FAIL** | Exit code `1` — `'eslint' is not recognized`. `eslint` is not declared in `package.json` and no ESLint config file exists. *(Code/tooling gap)* |
| `pnpm build` | **FAIL** | Turbopack compiled successfully in `27.2s`, then failed during page data collection for `/` with `Error: Configuration must contain projectId` because `NEXT_PUBLIC_SANITY_PROJECT_ID` is unset in the local environment. *(Missing environment configuration, plus `lib/sanity.ts` defaulting `projectId` to `''`)* |

Note: `next.config.mjs` currently sets `typescript.ignoreBuildErrors: true`, hiding type validation during `next build`.

---

## 8. Environment Variable References (Names Only)

- `NEXT_PUBLIC_SANITY_PROJECT_ID` — `lib/sanity.ts` (required for CMS client)
- `NEXT_PUBLIC_SANITY_DATASET` — `lib/sanity.ts` (defaults to `production`)
- `SANITY_API_TOKEN` — `lib/sanity.ts` (used only by unused `writeClient`)
- `ADMIN_PASSWORD` — `lib/auth.ts` (unsafe fallback to literal default when unset)
- `NODE_ENV` — `lib/auth.ts` (cookie `secure` flag)

---

## 9. Security Problems

1. **Critical — Unsafe default admin password (`lib/auth.ts`):** Falls back to a hardcoded default password when `ADMIN_PASSWORD` is unset.
2. **Critical — Forgeable static auth cookie (`lib/auth.ts`):** Sets and checks a static literal string value in the `admin_auth` cookie instead of a signed/server-verified session token.
3. **High — Client-only route protection (`app/admin/page.tsx`):** Checks `/api/admin/verify` inside `useEffect` while concurrently firing a client-side Sanity fetch. No server guard or middleware.
4. **Medium — No rate limiting / CSRF / timing-safe password comparison** on `/api/admin/login`.
5. **Medium — Broken edit deep-link:** `app/admin/page.tsx` links to `https://sanity.io/manage/desk/document/project;${project._id}`, which is not a valid Studio URL for the project.
6. **Low — Hardcoded placeholder LinkedIn URL** in `app/page.tsx` footer (`https://linkedin.com`).
7. **Low — Unused `writeClient` / `SANITY_API_TOKEN`** expands token surface unnecessarily.

---

## 10. Performance, SEO & Accessibility Problems

- **Performance:**
  - `images.unoptimized: true` disables Next.js image optimization (no `remotePatterns` configured for `cdn.sanity.io`).
  - `useCdn: false` on public Sanity read client disables CDN caching for published content.
  - `/projects` is a Client Component that downloads all projects in the browser and paginates client-side.
  - Large unused shadcn/Radix dependency footprint.
- **SEO:**
  - Root metadata only (`app/layout.tsx`); no per-page metadata, Open Graph, Twitter Card, canonical URLs, JSON-LD, `sitemap.ts`, or `robots.ts`.
  - Admin routes are not marked `noindex`.
- **Accessibility & Motion:**
  - No `prefers-reduced-motion` handling in Framer Motion (`<MotionConfig reducedMotion="user">`) or CSS keyframes (`float`, `pulse-glow`, `gradient-shift`, `shimmer`).
  - `ProjectCard.tsx` clamp detection does not re-run on viewport resize.
  - Hardcoded tagline typo fallback `'SOLUTIONS ARITECH'` in `app/page.tsx` and `sanity/schema.ts` description.

---

## 11. Reusable Code

- Next.js App Router scaffold (`app/layout.tsx`, `app/page.tsx`, `app/projects/page.tsx`).
- Sanity config & existing schema foundation (`sanity.config.ts`, `sanity.cli.ts`, `sanity/schema.ts`).
- `lib/utils.ts` (`cn` helper) and `components/theme-provider.tsx`.
- `components/Navigation.tsx` routing & theme-toggle patterns (visual styling to be redesigned).
- `components/ProjectCard.tsx` expand/collapse interaction concept (visual styling & typing to be redesigned).

---

## 12. Technical Risks

- **Preserving live Sanity content:** Only 1 published project (`Cloud Nest`, `_id: 2086fe28-6c76-4580-9348-85943fc90453`) exists; schema changes must be strictly backward-compatible and non-destructive.
- **Empty CMS sections:** `skill`, `experience`, `socialLink`, and `siteSettings` have 0 published documents, so the UI must degrade gracefully without inventing fake data or empty chrome.
- **Next.js 16 build enforcement:** Removing `ignoreBuildErrors: true` and adding ESLint may surface config issues that need clean resolution.
- **Image optimization with Sanity:** Enabling `next/image` optimization requires `remotePatterns` for `cdn.sanity.io` and verifying `sharp` build script approval with pnpm.
- **Admin/Studio strategy:** Maintaining a custom insecure password login alongside external Sanity Studio is redundant and risky; replacing or securing it is critical.

---

## 13. Recommended Implementation Order

1. **Design Blueprint & IA:** Define Digital Editorial × Creative Engineering visual system, typography, color tokens, layout rhythm, and responsive rules (no generic glass/blobs/gradients).
2. **Core Foundation & Tooling:** Fix `lib/sanity.ts` (typed queries, single source of truth, `useCdn` strategy, safe env handling), centralize TypeScript types, remove `ignoreBuildErrors`, add ESLint config, configure `next/image` `remotePatterns` for `cdn.sanity.io`, add `<MotionConfig reducedMotion="user">`.
3. **Design System & Typography:** Replace glassmorphism tokens in `app/globals.css` with clean editorial CSS variables, typography scale, spacing rhythm, and reduced-motion CSS guards.
4. **Sanity Schema Evolution (Non-Destructive):** Add optional editorial fields to `project` / `siteSettings` / etc. without breaking `Cloud Nest`; fix `siteSettingsQuery` (`tagline`) and `experienceQuery` (`current`).
5. **Security & Admin Cleanup:** Remove unsafe default password and static-cookie auth; decide between removing custom `/admin` in favor of Sanity Studio (embedded or external) or implementing proper secure auth.
6. **Public Pages Redesign:** Redesign Navigation, Home (`/`), Projects (`/projects` as Server Component with URL pagination), and add Project Case Study detail route (`/projects/[slug]`).
7. **Graceful Empty States & CMS-Driven Content:** Ensure every section renders cleanly with only `Cloud Nest` published and lights up automatically as real documents are published in Sanity.
8. **SEO, Metadata & Verification:** Add per-page `generateMetadata`, Open Graph, `sitemap.ts`, `robots.ts`, `noindex` on admin/studio, JSON-LD, accessibility & responsive audit, and full `tsc` + `lint` + `build` verification.
