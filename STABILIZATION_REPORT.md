# Stabilization Report — Param Soni Portfolio V2

Date: 2026-12-24  
Branch: `redesign/portfolio-v2`  
Reference baseline: [REDESIGN_BASELINE.md](REDESIGN_BASELINE.md)

---

## 1. Summary

The codebase is now technically stabilized and all critical legacy authentication vulnerabilities have been retired. Production build, TypeScript checking (with build-time enforcement enabled), and ESLint all pass with exit code `0`.

No published Sanity documents were modified or deleted. `Cloud Nest` (`_id: 2086fe28-6c76-4580-9348-85943fc90453`) remains untouched in `defmz74r` / `production`.

---

## 2. Changes Made

### Task A — Build Health & Tooling
- **[next.config.mjs](next.config.mjs):** Removed `typescript.ignoreBuildErrors: true` so Next.js enforces TypeScript validation during `pnpm build`.
- **[package.json](package.json):**
  - Added `"typecheck": "tsc --noEmit"` script.
  - Added devDependencies `eslint@9.39.5` and `eslint-config-next@16.1.6` (pinned to match existing `next@16.1.6`). No existing dependencies were upgraded.
- **[eslint.config.mjs](eslint.config.mjs):** Added ESLint 9 flat configuration using `eslint-config-next/core-web-vitals`, ignoring generated/vendor paths (`.next/**`, `out/**`, `build/**`, `dist/**`, `.sanity/**`, `next-env.d.ts`, `components/ui/**`).
- **[lib/sanity.ts](lib/sanity.ts):** Defaulted public `projectId` fallback to `'defmz74r'` (matching `sanity.config.ts` and `sanity.cli.ts`, non-secret public identifier) so builds do not crash when `.env.local` is absent while still honoring `NEXT_PUBLIC_SANITY_PROJECT_ID`.
- **[.env.example](.env.example):** Added safe template listing only public Sanity env vars (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_STUDIO_URL`).
- **[components/Navigation.tsx](components/Navigation.tsx):** Fixed 2 React 19 `react-hooks/set-state-in-effect` ESLint errors using `useSyncExternalStore` for hydration-safe `mounted` detection and pathname-scoped mobile menu state.
- **[hooks/use-mobile.ts](hooks/use-mobile.ts):** Fixed 1 React 19 `react-hooks/set-state-in-effect` ESLint error by rewriting `useIsMobile` with `useSyncExternalStore`.

### Task B — Legacy Admin Security Retirement
Removed the insecure static-cookie, fallback-password, client-side-auth workflow and unused privileged token client after confirming zero remaining references:
- Deleted `lib/auth.ts`
- Deleted `app/admin/login/page.tsx`
- Deleted `app/api/admin/login/route.ts`
- Deleted `app/api/admin/logout/route.ts`
- Deleted `app/api/admin/verify/route.ts`
- Removed unused `writeClient` (and its `SANITY_API_TOKEN` reference) from [lib/sanity.ts](lib/sanity.ts). No mutation API endpoints exist in the repository.
- Replaced [app/admin/page.tsx](app/admin/page.tsx) with a safe Server Component that:
  - Uses configurable `process.env.NEXT_PUBLIC_SANITY_STUDIO_URL` (defaults to `https://param-dev.sanity.studio`).
  - Also links to the Sanity project console (`https://www.sanity.io/manage/project/defmz74r`).
  - Sets `robots: { index: false, follow: false }`.

### Task C — Repository Hygiene
- Deleted unused duplicate stylesheet `styles/globals.css` (zero imports found). Active stylesheet remains [app/globals.css](app/globals.css).
- Added `tsconfig.tsbuildinfo` to [.gitignore](.gitignore).
- Left `components/ui/*` (57 files) and scaffolded dependencies untouched pending explicit usage verification in later phases.
- Left `.sanity/runtime/` untouched under the existing workflow.

---

## 3. Validation Results

| Check | Command | Exit Code | Result |
|---|---|---|---|
| Production Build | `pnpm build` | `0` | **PASS** — Turbopack compiled in `13.6s`, TypeScript validation passed, 5/5 static pages generated (`/`, `/_not-found`, `/admin`, `/projects`) |
| TypeScript Check | `pnpm typecheck` | `0` | **PASS** — 0 errors |
| ESLint | `pnpm lint` | `0` | **PASS** — 0 errors, 0 warnings |

---

## 4. Unresolved Concerns / Notes for Later Phases

1. **`eslint@9` deprecation warning:** `pnpm` noted `eslint@9.39.5` is deprecated (ESLint 10 is available), but `eslint@9` was kept to stay compatible with `eslint-config-next@16.1.6`.
2. **Ignored pnpm build scripts warning:** `esbuild`, `msw`, `sharp` build scripts remain unapproved (pre-existing). Revisit when enabling Next.js image optimization (`sharp`).
3. **`Cloud Nest` is `featured: false`:** It appears on `/projects` but not on `/` until updated in Sanity Studio (or the home query/design is adjusted).
4. **Unused `components/ui/*` & packages:** Still present intentionally; evaluate only when designing the new UI system.
5. **No `remotePatterns` / image optimization yet:** `images.unoptimized: true` remains in `next.config.mjs` and `useCdn: false` remains in `lib/sanity.ts`; address during architecture/performance redesign.
6. **Hardcoded URLs / typo / SEO / reduced-motion:** Hardcoded LinkedIn URL (`https://linkedin.com`), `'SOLUTIONS ARITECH'` typo fallback, missing `sitemap.ts`/`robots.ts`/Open Graph, and lack of `prefers-reduced-motion` support are intentionally deferred to the redesign phases.
7. **Studio URL confirmation:** Confirm whether your deployed Sanity Studio URL is `https://param-dev.sanity.studio` or set `NEXT_PUBLIC_SANITY_STUDIO_URL` in Vercel/local env accordingly.
8. **Remove old Vercel env vars (manual):** If `ADMIN_PASSWORD` or `SANITY_API_TOKEN` are set in Vercel, they are no longer used by the app and can be safely removed.
