# 1. Project Overview

## Identity and purpose
- Project name in `package.json`: `my-project`
- Package version: `0.1.0`
- Repository: `paramsoni99/paramsoni`
- Purpose: a personal developer portfolio for Param Hiren Soni / Param Soni.
- Source of the stated purpose: [SETUP.md](SETUP.md), [app/layout.tsx](app/layout.tsx), and [app/page.tsx](app/page.tsx).

## What the portfolio currently does
- Renders a dark-first, glassmorphism-style single-page home experience.
- Displays site settings, featured projects, skills, work experience, contact details, and social links from Sanity.
- Provides a separate `/projects` page that fetches all Sanity projects in the browser and paginates them at six items per page.
- Provides a password login route and a small `/admin` dashboard that lists projects and links to Sanity Studio.
- Provides light/dark theme switching in the shared navigation.
- Uses mailto links for contact; it does not provide an in-page contact form or server-side email delivery.

## Completion state
- Core portfolio and project browsing are implemented.
- Sanity integration exists at the code level, but live content availability and the configured Sanity project dataset could not be verified without credentials/network access.
- Admin authentication is implemented, but it is a simple environment-password/cookie implementation, not a complete identity system.
- The repository is structurally complete enough to build conceptually, but dependencies are not installed in the workspace, so build and lint execution could not be verified.
- The documentation in [SETUP.md](SETUP.md) contains implementation claims that do not fully match the source, notably a Next.js 15 claim while `package.json` declares Next.js 16.1.6.

## Implemented versus placeholder/incomplete
- Implemented: home, projects listing, navigation, project cards, skills, experience timeline, theme toggle, Sanity reads, Sanity schemas, admin login/logout/verify, Sanity external links.
- Partially implemented: CMS Studio setup (configuration exists, but no in-app `/studio` route exists); admin project management (read/list/link-to-Studio only; no CRUD implementation in Next.js).
- Hardcoded fallback content: site owner name, title, bio, tagline, email, GitHub and LinkedIn footer links exist in [app/page.tsx](app/page.tsx).
- Placeholder assets: [public/placeholder.svg](public/placeholder.svg), [public/placeholder.jpg](public/placeholder.jpg), [public/placeholder-logo.svg](public/placeholder-logo.svg), [public/placeholder-logo.png](public/placeholder-logo.png), and [public/placeholder-user.jpg](public/placeholder-user.jpg) exist, but no usage of these files was found in application source.
- Not found: resume download, certificates, achievements, explicit contact form submission, server actions, middleware, sitemap, robots file, tests, analytics configuration beyond the Vercel Analytics component.

# 2. Technology Stack

## Runtime and framework
- Next.js: `16.1.6` — [package.json](package.json)
- React: `19.2.4`
- React DOM: `19.2.4`
- Node.js types: `^22`
- TypeScript: `5.7.3`
- Module model: ES modules; [next.config.mjs](next.config.mjs) and [postcss.config.mjs](postcss.config.mjs) use `.mjs`.
- Package manager indicated by the lockfile: pnpm (`pnpm-lock.yaml`). npm and yarn commands are suggested in [SETUP.md](SETUP.md), but pnpm is the only lockfile-backed workflow.

## Languages
- TypeScript and TSX for application and components.
- CSS with Tailwind CSS 4 syntax and custom CSS.
- JavaScript in MJS configuration files and generated `.sanity/runtime/app.js`.

## Frontend libraries
- `framer-motion` `^11.0.0`: page, card, navigation, timeline, and menu animation.
- `lucide-react` `^0.564.0`: icons.
- `next-themes` `^0.4.6`: dark/light mode.
- `next/image`: optimized component is present, but Next image optimization is disabled in [next.config.mjs](next.config.mjs).
- `next/font/google`: Geist and Geist Mono are loaded in [app/layout.tsx](app/layout.tsx).

## Styling and UI
- Tailwind CSS: `^4.2.0`.
- `@tailwindcss/postcss`: `^4.2.0`.
- PostCSS: `^8.5`.
- Autoprefixer: `^10.4.20`.
- `tw-animate-css`: `1.3.3`.
- shadcn configuration: [components.json](components.json), style `new-york`, React Server Components enabled, CSS variables enabled.
- Radix UI packages: broad set of Accordion, Alert Dialog, Avatar, Checkbox, Collapsible, Context Menu, Dialog, Dropdown Menu, Hover Card, Label, Menubar, Navigation Menu, Popover, Progress, Radio Group, Scroll Area, Select, Separator, Slider, Slot, Switch, Tabs, Toast, Toggle, Toggle Group, and Tooltip packages are declared.
- Runtime usage of the shadcn/Radix UI directory is not established for portfolio behavior; the custom pages/components do not import the shadcn UI primitives, and most files appear to be scaffolded and unused.

## CMS
- `sanity`: `^5.14.1`
- `@sanity/client`: `^6.15.0`
- `@sanity/image-url`: `^1.0.2`
- `@sanity/vision`: `^5.14.1`
- `styled-components`: `^6.3.11`
- Sanity project ID is `defmz74r`; default dataset is `production`.

## Backend and data
- Next.js route handlers: `/api/admin/login`, `/api/admin/logout`, `/api/admin/verify`.
- No conventional database package or local database is present.
- Sanity is the external content source and CMS.
- No server actions or middleware were found.

## Forms and utilities
- `react-hook-form` `^7.54.1`
- `@hookform/resolvers` `^3.9.1`
- `zod` `^3.24.1`
- `clsx` `^2.1.1`
- `tailwind-merge` `^3.3.1`
- `class-variance-authority` `^0.7.1`
- No application usage of react-hook-form, Zod, or shadcn form primitives was found.

## Analytics and deployment
- `@vercel/analytics` `1.6.1`; imported and rendered in [app/layout.tsx](app/layout.tsx).
- Vercel deployment is recommended in [SETUP.md](SETUP.md), but no `vercel.json` or committed deployment configuration was found.
- No CI workflow, Docker file, or deployment script was found.

## Other declared but not established as used
- `cmdk`, `date-fns`, `embla-carousel-react`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `vaul`, `input-otp`, and the duplicate toast hooks/components appear in dependencies or scaffold files, but no application-level usage was found for this portfolio behavior.

# 3. Complete Repository Structure

The repository contains source and configuration plus a tracked generated Sanity runtime directory.

```text
/
|-- .gitignore
|-- .sanity/
|   `-- runtime/
|       |-- app.js
|       `-- index.html
|-- SETUP.md
|-- app/
|   |-- admin/
|   |   |-- login/page.tsx
|   |   `-- page.tsx
|   |-- api/
|   |   `-- admin/
|   |       |-- login/route.ts
|   |       |-- logout/route.ts
|   |       `-- verify/route.ts
|   |-- globals.css
|   |-- layout.tsx
|   |-- page.tsx
|   `-- projects/page.tsx
|-- components/
|   |-- ExperienceTimeline.tsx
|   |-- HeroSection.tsx
|   |-- Navigation.tsx
|   |-- ProjectCard.tsx
|   |-- SkillsGrid.tsx
|   |-- theme-provider.tsx
|   `-- ui/
|       `-- 57 shadcn/Radix-style component files
|-- hooks/
|   |-- use-mobile.ts
|   `-- use-toast.ts
|-- lib/
|   |-- auth.ts
|   |-- sanity.ts
|   `-- utils.ts
|-- public/
|   |-- apple-icon.png
|   |-- icon-dark-32x32.png
|   |-- icon-light-32x32.png
|   |-- icon.svg
|   |-- placeholder-logo.png
|   |-- placeholder-logo.svg
|   |-- placeholder-user.jpg
|   |-- placeholder.jpg
|   `-- placeholder.svg
|-- sanity/
|   `-- schema.ts
|-- styles/
|   `-- globals.css
|-- components.json
|-- next-env.d.ts
|-- next.config.mjs
|-- package.json
|-- pnpm-lock.yaml
|-- postcss.config.mjs
|-- sanity.cli.ts
|-- sanity.config.ts
`-- tsconfig.json
```

## Important directories and files
- `app/`: Next.js App Router pages, layout, and API route handlers.
- `components/`: actual portfolio components plus the shadcn/Radix UI scaffold.
- `hooks/`: mobile and toast utilities. Neither is imported by the implemented portfolio pages except the mobile hook is internal to `components/ui/sidebar.tsx`.
- `lib/sanity.ts`: Sanity client, write client, image URL builder, and query exports.
- `lib/auth.ts`: password comparison and cookie helpers.
- `sanity/schema.ts`: Sanity document schemas.
- `sanity.config.ts`: embedded Sanity Studio config for `deskTool` and `visionTool`.
- `.sanity/runtime/`: generated Sanity runtime output. It is tracked but should generally be generated rather than source-maintained.
- `styles/globals.css`: duplicate legacy/default CSS; no source import of this file was found. The active global stylesheet is [app/globals.css](app/globals.css).
- `public/`: icons and placeholder assets.

## Potential redundancy and unused material
- The shadcn UI component directory is extensive, but the implemented portfolio components do not use it. Treat as generated/scaffolded material unless future code uses it.
- [components/ui/use-toast.ts](components/ui/use-toast.ts) and [hooks/use-toast.ts](hooks/use-toast.ts) duplicate toast hook implementations by name and location.
- [components/ui/use-mobile.tsx](components/ui/use-mobile.tsx) and [hooks/use-mobile.ts](hooks/use-mobile.ts) duplicate mobile-hook concepts.
- [styles/globals.css](styles/globals.css) appears unused because [app/layout.tsx](app/layout.tsx) imports [app/globals.css](app/globals.css).
- [SETUP.md](SETUP.md) contains setup instructions but also inaccurate claims; it should be reconciled with package/config reality.
- Public placeholder files are unreferenced in application source and may be legacy/generated assets.
- Sanity Studio runtime files are generated output and may be redundant in source control.

# 4. Application Architecture

## Entry points
- Root layout: [app/layout.tsx](app/layout.tsx)
- Home route: [app/page.tsx](app/page.tsx)
- Projects route: [app/projects/page.tsx](app/projects/page.tsx)
- Admin login: [app/admin/login/page.tsx](app/admin/login/page.tsx)
- Admin dashboard: [app/admin/page.tsx](app/admin/page.tsx)
- API routes: [app/api/admin](app/api/admin)

## Routing
- `/`: home page.
- `/projects`: client-rendered project listing.
- `/admin/login`: password form.
- `/admin`: protected-by-client-check dashboard.
- `/api/admin/login`: POST login.
- `/api/admin/logout`: POST logout.
- `/api/admin/verify`: GET auth verification.
- No dynamic routes, catch-all routes, server action routes, Studio route, sitemap route, or robots route were found.

## Layout hierarchy
- [app/layout.tsx](app/layout.tsx) is the only root layout.
- It sets metadata, loads Geist fonts, installs `ThemeProvider`, renders children, and mounts Vercel Analytics.
- All public pages individually render [components/Navigation.tsx](components/Navigation.tsx).
- The admin pages do not use [components/Navigation.tsx](components/Navigation.tsx); they have self-contained layouts.

## Server versus client components
- Home page: server component; it performs `Promise.all` Sanity fetches during server rendering or ISR-style revalidation.
- Projects page: client component; all data fetching occurs in `useEffect`.
- Admin login: client component.
- Admin dashboard: client component.
- Navigation, hero, project cards, skills, experience, and theme provider: client components where interaction or hooks require it.
- API route handlers are server-side Next.js handlers.

## Data fetching
- Home uses direct `client.fetch` calls and `export const revalidate = 3600`.
- Projects uses direct browser-side `client.fetch` with no explicit caching/revalidation configuration.
- Admin dashboard uses direct browser-side `client.fetch` to list project summaries.
- [lib/sanity.ts](lib/sanity.ts) defines a public read client with CDN disabled and an optional write client, but no write operations call `writeClient`.
- The project image URL helper uses `@sanity/image-url`.
- No React Query, SWR, Redux, Zustand, or Context state store was found. State is local component state.

## CMS data flow
1. Sanity Studio or Sanity Management is used externally.
2. Sanity stores and publishes documents.
3. `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and the read client connect to the project.
4. GROQ queries return JSON.
5. Server fetches render home content; browser fetches render projects and admin data.
6. Project images are converted to Sanity CDN URLs using `urlFor`.

# 5. Existing Pages and Features

## `/` — Home
- Purpose: primary portfolio landing page.
- Source: [app/page.tsx](app/page.tsx)
- Layout: [app/layout.tsx](app/layout.tsx)
- Components: [components/Navigation.tsx](components/Navigation.tsx), [components/HeroSection.tsx](components/HeroSection.tsx), [components/SkillsGrid.tsx](components/SkillsGrid.tsx), [components/ExperienceTimeline.tsx](components/ExperienceTimeline.tsx), [components/ProjectCard.tsx](components/ProjectCard.tsx).
- Data: site settings, first three featured projects, all skills, all experience entries, and social links through Sanity.
- Content: hero, featured projects, technical skills, work experience, contact CTA, social links, footer.
- Interactivity: smooth navigation anchors, project description expansion, technology expansion, external links, theme toggle.
- Responsive: Tailwind breakpoints `sm`, `md`, and `lg`, plus mobile nav and project grids.
- Fallbacks: if settings fetch fails, a hardcoded settings object is used; project/skill/experience/social fetch failures return empty arrays.
- Revalidation: `revalidate = 3600`.

## `/projects`
- Purpose: list all Sanity projects with pagination.
- Source: [app/projects/page.tsx](app/projects/page.tsx)
- Components: navigation and project cards.
- Data: browser-side GROQ fetch for all `project` documents.
- Interactivity: previous/next and page-number controls, loading state, empty state, smooth scroll to top.
- Pagination: six projects per page.
- Responsive: one column on small screens, two on medium, three on large.
- No URL query parameter or dynamic route is used for pagination.
- Draft and published behavior could not be verified; no explicit Sanity preview/perspective configuration is present.

## `/admin/login`
- Purpose: admin password login.
- Source: [app/admin/login/page.tsx](app/admin/login/page.tsx)
- Data: submits password to `/api/admin/login`.
- Interactivity: form validation, loading state, error state, route redirect.
- No registration, password reset, MFA, or account management.

## `/admin`
- Purpose: read-only project overview and external Sanity management links.
- Source: [app/admin/page.tsx](app/admin/page.tsx)
- Auth check: GET `/api/admin/verify`; redirects to login on failure.
- Data: Sanity project summary list.
- Interactivity: logout, project edit links to Sanity, open Sanity Studio link.
- No project create/delete/update API or form exists. It does not embed Sanity Studio.

# 6. UI/UX and Design System

## Global styling
- Active stylesheet: [app/globals.css](app/globals.css).
- Tailwind CSS 4 imports, shadcn Tailwind CSS import, and `tw-animate-css`.
- Global base styles set border behavior, smooth scrolling, selection, and scrollbar styling.
- A light theme and dark theme are declared with OKLCH colors.
- [styles/globals.css](styles/globals.css) contains a second, default shadcn-style neutral theme but is not imported.

## Fonts
- Geist and Geist Mono via `next/font/google` in [app/layout.tsx](app/layout.tsx).
- CSS variables `--font-geist` and `--font-geist-mono`.
- Font subsets are limited to Latin.

## Palette
- Dark default theme: near-black purple-tinted background, off-white foreground, purple/violet accent and primary.
- Light theme: near-white neutral background and violet accent.
- Additional chart, sidebar, destructive, muted, popover, card, border, input, and ring tokens are present.
- Custom tokens include `--glow-color`, `--glass-bg`, `--glass-border`, `--gradient-start`, `--gradient-mid`, and `--gradient-end`.

## Layout conventions
- Maximum content width `max-w-6xl` for large sections.
- Home sections use `px-4 sm:px-6 lg:px-8` and `py-24`.
- Hero uses `min-h-screen`.
- Cards use `rounded-xl`/`rounded-lg`, glass effects, borders, and 0.75rem/0.625rem CSS radii.
- Fixed navigation has a 64px height.

## Reusable UI patterns
- Glass cards, glass navigation, gradient text, accent glow, translucent pills, project cards, timeline cards.
- Navigation is shared on public pages.
- Custom buttons are implemented with utility classes rather than the shadcn Button component.
- No form component library is actually used in the login form.

## Animation
- Framer Motion powers entrance, viewport, card hover, layout, and mobile menu animations.
- CSS keyframes provide float, pulse glow, gradient shifting, shimmer, and orbit.
- Transitions include hover scaling, color changes, smooth scrolling, and backdrop blur.
- Reduced-motion support could not be verified; no explicit `prefers-reduced-motion` handling was found.

## Breakpoints
- Tailwind responsive classes use `sm`, `md`, and `lg`.
- The custom mobile breakpoint in [hooks/use-mobile.ts](hooks/use-mobile.ts) is 768px.
- Navigation switches at `md` (Tailwind default 768px); the mobile menu is 288px wide.

## Theme behavior
- Default theme is `dark`.
- System theme detection is enabled.
- Theme transition is not disabled.
- A mounted guard avoids hydration mismatch for theme-dependent icons.

# 7. CMS and Content Management

## Sanity configuration
- Studio config: [sanity.config.ts](sanity.config.ts)
- Studio name/title: `portfolio` / `Param Portfolio`
- Project ID: `defmz74r`
- Dataset: `production`
- Plugins: Desk tool and Vision tool.
- CLI config: [sanity.cli.ts](sanity.cli.ts), with the same project ID and dataset.
- No custom Studio structure or custom desk view was found.

## Studio access
- No `/studio` or Studio route exists in `app/`.
- The repository can be run through Sanity CLI based on [sanity.config.ts](sanity.config.ts), but exact CLI access URL could not be verified.
- The application links to `https://sanity.io/manage` and project-specific Sanity desk URLs.
- [SETUP.md](SETUP.md) also describes external access; source code does not implement an embedded Studio.

## Schemas
The complete schema implementation is [sanity/schema.ts](sanity/schema.ts).

### `project`
- `title`: string, required.
- `slug`: slug sourced from `title`, max length 96, required.
- `description`: text, 4 rows, required.
- `mainImage`: Sanity image, hotspot enabled, required.
- `technologies`: array of required? no; array of string values, tag layout. Individual elements do not have additional validation.
- `liveUrl`: URL.
- `githubUrl`: URL.
- `featured`: boolean, initial `false`.
- `order`: number, initial `0`.
- Relationships: none.
- Consumed on home and projects/admin pages.

### `skill`
- `name`: string, required.
- `category`: string, required; enum `frontend`, `backend`, `languages`, `tools`.
- `proficiency`: string, optional at runtime; enum `beginner`, `intermediate`, `advanced`, `expert`; initial `intermediate`. The frontend currently fetches this field but does not render it.
- Consumed and grouped by category on the home page.

### `experience`
- `title`: string, required.
- `company`: string, required.
- `startDate`: date, required.
- `endDate`: date, optional.
- `description`: text, optional.
- `location`: string, optional.
- `current`: boolean, initial `false`.
- Consumed on the home timeline.

### `socialLink`
- `platform`: string, required; enum GitHub, LinkedIn, Twitter, Email, Portfolio.
- `url`: URL, required.
- `icon`: string, optional; description says a Lucide icon name, but the icon field is never used in rendering.
- Consumed on the home contact section.

### `siteSettings`
- `name`: string, required.
- `title`: string, required.
- `bio`: text, optional.
- `email`: email, optional.
- `tagline`: string, optional.
- Consumed for hero, contact mailto, and fallback site settings.

## Validation and relationships
- Required validation exists for key project, skill, experience, social, and settings fields.
- URL/email and slug types provide Sanity-side format handling.
- No Sanity references or document relationships are present.
- No explicit uniqueness rules, cross-field validation, or minimum/maximum content rules were found.
- Portable Text/rich text is not used; text fields are plain strings.

## GROQ queries
Queries are duplicated in [app/page.tsx](app/page.tsx), [app/projects/page.tsx](app/projects/page.tsx), [app/admin/page.tsx](app/admin/page.tsx), and exported in [lib/sanity.ts](lib/sanity.ts).
- Featured projects: featured true, ordered by `order`, limited to four? The query has `[0...3]`, which in Sanity slice semantics returns up to three items.
- Projects: all project documents, ordered by `order asc, _createdAt desc`.
- Skills: category ascending, name ascending.
- Experience: start date descending.
- Social links: all social links.
- Site settings: first matching settings document.

## Image handling
- Sanity image fields store image assets.
- [lib/sanity.ts](lib/sanity.ts) builds URLs from asset references.
- [components/ProjectCard.tsx](components/ProjectCard.tsx) requests 800x450, `fit(max)`, and `object-contain`.
- No remote image host is configured in `next.config.mjs`; `urlFor` normally supplies Sanity-hosted URLs and Next image optimization is disabled.

## Draft/published and updates
- The read client has `useCdn: false` but does not set `perspective`, `previewDrafts`, or `withCredentials`.
- The home fetch is revalidated every hour.
- The projects and admin fetches happen at runtime in the browser.
- No webhook, revalidate route, Sanity webhook secret, or `draftMode` implementation was found.
- Existing [SETUP.md](SETUP.md) claims immediate updates, but source verification shows home updates are at most hourly and projects/admin fetch on load. Real-time subscriptions or preview updates could not be verified.
- Draft-versus-published behavior could not be verified.

## Adding content
1. A new project is created in Sanity under the `project` document type.
2. Required title, slug, description, and image must be supplied.
3. Technologies and URLs are optional except where required by their field type.
4. Set `featured` and `order` for home-page behavior.
5. Publishing Sanity content makes it available to read queries, subject to Sanity's own published state and Next/browser fetch timing.
6. Home changes can take up to the 3600-second revalidation period.
7. `/projects` fetches all projects on mount and shows it with client pagination.
8. Skills, experience, social links, and settings are added/edited as their respective document types in Sanity and appear on the home page as described above.

## Dynamic versus hardcoded
- Dynamic: site settings, featured projects, all projects, skills, experience, social links.
- Hardcoded: fallback owner settings, fallback email, LinkedIn and GitHub footer URLs, nav labels, section headings, contact copy, and project page copy.
- Not dynamic: certificates, achievements, resume, and explicit content forms.

# 8. Admin and Authentication

## Admin routes
- `/admin/login`
- `/admin`
- `/api/admin/login`
- `/api/admin/logout`
- `/api/admin/verify`

## Authentication implementation
- [lib/auth.ts](lib/auth.ts) reads `ADMIN_PASSWORD`.
- If `ADMIN_PASSWORD` is absent, it falls back to `admin123`.
- Password verification is a direct string equality check.
- Login sets a cookie named `admin_auth` with value `admin_authenticated`.
- The cookie is `httpOnly`, `sameSite=lax`, and has a 7-day max age.
- The cookie is `secure` in production.
- Verify and logout API routes use the cookie.
- Logout deletes the cookie.

## Route protection
- `/admin/login` is public.
- `/admin` is not protected by server middleware or server layout logic.
- It performs a client-side fetch to `/api/admin/verify` and redirects if unsuccessful.
- API operations themselves do not perform authorization because no privileged API mutating operations exist.
- `/admin` content may briefly render or load while client verification is pending.

## CMS authentication
- Frontend read access is anonymous through the public project/dataset client.
- The write client is declared in [lib/sanity.ts](lib/sanity.ts) but does not appear in any route or component.
- Sanity Studio authentication itself is delegated to Sanity Manage/Studio and could not be inspected.

## Security concerns
- Critical: insecure default password `admin123` is available when `ADMIN_PASSWORD` is unset. Exact source: [lib/auth.ts](lib/auth.ts).
- Critical: authentication uses a static, forgeable token string in the cookie (`admin_authenticated`) rather than a signed/session-backed token.
- Critical: anyone who knows or derives the cookie name/value can set it directly and pass verification, even with no password. This is a browser cookie and not cryptographically protected.
- High: no rate limiting, lockout, CSRF protection, MFA, password hashing, secure session rotation, or audit logging.
- High: `/admin` protection is only client-side. Although no server mutations exist, direct access is not robustly server-protected.
- Medium: login has no timing hardening or generic auth throttling.
- Medium: logout is idempotent but should be checked for failure handling on the client.
- Low: no middleware or security headers were found.
- No actual password or secret value is present in the repository; a single obvious unsafe default exists in source.

# 9. Data Models and Content Structure

## Project
Fields and usage are documented in the CMS section. Consumed by home, projects page, and admin dashboard.

## Skill
Fields and usage are documented in the CMS section. `proficiency` is fetched but not rendered.

## Experience
Fields and usage are documented in the CMS section.

## SocialLink
Fields and usage are documented in the CMS section. The `icon` field is stored but ignored by rendering.

## SiteSettings
Fields and usage are documented in the CMS section.

## Local Project interface
- [app/projects/page.tsx](app/projects/page.tsx): `_id`, `title`, `slug`, `description`, `mainImage`, `technologies`, `liveUrl`, `githubUrl`, `featured`.
- [app/admin/page.tsx](app/admin/page.tsx): `_id`, `title`, `description`, `featured`.
- These interfaces are manually maintained and are not generated from Sanity schemas.

# 10. Backend, APIs and Integrations

## API endpoints
| Endpoint | Method | Purpose | Authorization |
|---|---|---|---|
| `/api/admin/login` | POST | Validate password and set admin cookie | Public |
| `/api/admin/logout` | POST | Clear admin cookie | Public |
| `/api/admin/verify` | GET | Verify static admin cookie value | Cookie |

No project CRUD API, contact API, upload API, revalidation API, or webhook API exists.

## Sanity
- Read integration: `@sanity/client`.
- Image integration: `@sanity/image-url`.
- Studio: Sanity config and external management links.
- Status: configured for project/dataset, but live access and content population could not be verified.

## Contact
- Implemented as `mailto:` links only.
- No contact form submission and no email service integration.
- No server-side email provider, SMTP, or email API.

## Analytics
- Vercel Analytics is mounted globally.
- Status: implementation present, but deployment/consent behavior could not be verified.

## Other integrations
- External GitHub and LinkedIn links.
- External Sanity links.
- Google Fonts through Next font integration.
- No third-party portfolio APIs, payment providers, CRM, search service, or database integration.

# 11. Environment Variables and Configuration

## Referenced environment variable names
| Name | Purpose | Required? | Consumers |
|---|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public Sanity project ID | Required for real CMS content | [lib/sanity.ts](lib/sanity.ts) |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | Optional because code defaults to `production` | [lib/sanity.ts](lib/sanity.ts) |
| `SANITY_API_TOKEN` | Token on the unused write client | Not used by current write operations | [lib/sanity.ts](lib/sanity.ts) |
| `ADMIN_PASSWORD` | Admin login password | Required for secure operation; source currently supplies unsafe fallback | [lib/auth.ts](lib/auth.ts) |
| `NODE_ENV` | Controls production-secure cookie setting | Set by Next.js/runtime | [lib/auth.ts](lib/auth.ts) |

No `.env.example` or `.env.local` file is committed. No environment variable values are reproduced here.

## Next.js configuration
- [next.config.mjs](next.config.mjs)
- TypeScript build errors are ignored.
- Next image optimization is explicitly disabled.
- No remote image domains, redirects, rewrites, headers, or output/export settings.

## TypeScript
- [tsconfig.json](tsconfig.json)
- Strict mode enabled.
- `noEmit` enabled.
- Bundler module resolution.
- Alias `@/*` maps to repository root.
- TypeScript 5.7.3.

## Tailwind/PostCSS
- [postcss.config.mjs](postcss.config.mjs) enables `@tailwindcss/postcss`.
- [components.json](components.json) defines shadcn configuration and aliases.
- No standalone `tailwind.config` file; Tailwind CSS 4 configuration is CSS-driven.

## ESLint
- No ESLint configuration file was found.
- `lint` script invokes `eslint .`, but dependencies and configuration are not confirmed.

## Deployment configuration
- No `vercel.json`.
- No GitHub Actions workflows.
- No Docker or other deployment file found.

# 12. SEO and Performance

## Metadata
- Root metadata in [app/layout.tsx](app/layout.tsx):
  - Title: `Param Soni | Full-Stack Developer`
  - Description: BTech IT student/innovative web development project summary.
  - Icon: `/icon.svg`.
- No dynamic `generateMetadata`.
- No page-specific metadata for `/projects`, `/admin`, or `/admin/login`.
- No Open Graph or Twitter Card metadata.
- No canonical URL metadata.
- No structured data/JSON-LD.

## Search and crawlers
- No `robots.txt`.
- No `sitemap.xml`.
- No explicit `noindex` for admin routes.
- The generated `.sanity/runtime/index.html` has `noindex`, but that file is generated Studio runtime and is not an application route.

## Images
- `next/image` is used for project cards.
- Image optimization is disabled in Next configuration.
- Project images use Sanity URL resizing and `fit(max)`.
- Public icon assets exist, including Apple touch and light/dark icons.

## Fonts
- Geist and Geist Mono are loaded by `next/font/google`, enabling framework-managed font optimization.

## Rendering and caching
- Home is a server component with one-hour revalidation.
- Projects is client-rendered and fetches on mount.
- Admin is client-rendered and fetches projects and verifies auth on mount.
- No static generation metadata or `generateStaticParams`.
- No API caching headers or webhook revalidation.
- Sanity read client disables CDN, so data fetches do not use Sanity CDN; this may change traffic and latency characteristics.

## Performance concerns
- The home page combines five server fetches into `Promise.all`, but each CMS call is a separate request.
- Projects fetches all projects and paginates only in the browser.
- Framer Motion and a large shadcn scaffold increase dependency/application surface, though only the custom components and Framer Motion are established on the rendered public pages.
- `any` types are used for Sanity objects and project cards, reducing type safety.

# 13. Deployment and Development Workflow

## Development
- `pnpm dev` — Next.js development server.
- npm and yarn alternatives are listed in [SETUP.md](SETUP.md), but pnpm is the lockfile-backed choice.

## Build and production
- `pnpm build` — `next build`
- `pnpm start` — `next start`
- `pnpm lint` — `eslint .`
- No dedicated type-check script.

## Validation observed
- `pnpm build` could not start because `node_modules` is absent.
- `pnpm lint` could not start because `node_modules` is absent.
- `git status` showed the repository branch clean relative to the tracked baseline before this audit.

## Setup requirements
- Node.js environment compatible with Next.js 16 and React 19.
- pnpm and dependency installation.
- Sanity project ID and dataset.
- Optional Sanity write token if write client functionality is added or used.
- `ADMIN_PASSWORD` for login security.
- Sanity Studio deployment or external Studio access.
- Vercel or another Next.js-compatible host for deployment.

## Git setup
- Current branch: `main`.
- `origin/main` exists.
- Remote: `https://github.com/paramsoni99/paramsoni.git`.
- No alternate local branch was found.

# 14. Technical Issues and Improvement Opportunities

## Critical security problems
1. **Unsafe default admin password**
   - Problem: [lib/auth.ts](lib/auth.ts) falls back to `admin123`.
   - Impact: unauthorized admin access in deployments that omit `ADMIN_PASSWORD`.
   - Direction: require environment configuration at startup and fail closed.

2. **Static unauthenticated cookie token**
   - Problem: [lib/auth.ts](lib/auth.ts) accepts a cookie with the literal value `admin_authenticated`.
   - Impact: the token can be manually set in a browser; no signature or server-side session exists.
   - Direction: use a signed, server-managed session or established authentication provider.

3. **No server-side admin route protection**
   - Problem: [app/admin/page.tsx](app/admin/page.tsx) authenticates only by client fetch.
   - Impact: UI can briefly expose or independently fetch CMS data; protection is not authoritative.
   - Direction: protect server layout/routes or use middleware and server-side redirects.

## Build and compilation
1. **Build/lint tools unavailable in current workspace**
   - Problem: dependencies are not installed, so build and lint commands fail because `next` and `eslint` cannot be resolved.
   - Impact: compile correctness and lint status could not be verified.
   - Direction: install dependencies and run baseline build/lint/type-check.

2. **TypeScript build errors ignored**
   - Problem: [next.config.mjs](next.config.mjs) sets `typescript.ignoreBuildErrors: true`.
   - Impact: invalid types can ship to production.
   - Direction: remove ignore setting after resolving diagnostics.

3. **No lint configuration or type-check script**
   - Problem: no ESLint config or `typecheck` script is found.
   - Impact: scripted quality checks are incomplete.
   - Direction: add repository-standard lint/type-check configuration and CI execution.

## Architecture
1. **Admin dashboard is read-only relative to Next.js**
   - Problem: [app/admin/page.tsx](app/admin/page.tsx) only reads/list links projects and links to external Sanity Studio.
   - Impact: the local admin UX is not a complete CMS.
   - Direction: decide whether to embed Studio or implement guarded CRUD.

2. **Write client is unused**
   - Problem: [lib/sanity.ts](lib/sanity.ts) declares `writeClient`, but no source calls it.
   - Impact: [SANITY_API_TOKEN](SETUP.md) appears unnecessary for current functionality.
   - Direction: remove it or wire intentional server-side mutations.

3. **Duplicate GROQ and local interfaces**
   - Problem: queries and project types are manually repeated.
   - Impact: schema/query drift and maintenance overhead.
   - Direction: centralize typed query definitions and generated/query-based types.

4. **Large unused UI scaffold**
   - Problem: [components/ui](components/ui) contains many potentially unused shadcn/Radix components.
   - Impact: repository noise and dependency overhead.
   - Direction: remove only components not used by established product code.

## Performance
1. **All projects downloaded for browser pagination**
   - Problem: [app/projects/page.tsx](app/projects/page.tsx) fetches every project into browser state.
   - Impact: scales poorly with portfolio size and image-rich projects.
   - Direction: paginate GROQ or add server-side pagination.

2. **Image optimization disabled**
   - Problem: [next.config.mjs](next.config.mjs).
   - Impact: browser receives Sanity URLs without Next.js optimization.
   - Direction: configure allowed host and enable optimization, with format/size tuning.

3. **Sanity CDN disabled**
   - Problem: [lib/sanity.ts](lib/sanity.ts) sets `useCdn: false`.
   - Impact: potentially higher latency and API traffic for public reads.
   - Direction: evaluate CDN usage and preview/published client separation.

## CMS limitations
1. **No embedded Studio route**
   - Problem: [sanity.config.ts](sanity.config.ts) exists but app route does not expose Studio.
   - Impact: management depends on external Sanity URLs.

2. **No preview/draft mechanism**
   - Problem: no `draftMode`, preview route, or perspective configuration.
   - Impact: unpublished content behavior cannot be previewed and is not explicitly controlled.

3. **No revalidation webhook**
   - Problem: home is one-hour ISR; no update hook exists.
   - Impact: CMS changes may appear late on home.

4. **Limited content models**
   - Problem: no certificate, achievement, resume, or project detail models/routes.
   - Impact: not a complete feature portfolio without future additions.

5. **Inconsistent query projections**
   - Problem: experience schema and query do not always fetch `current` consistently across all locations.
   - Impact: source behavior is inconsistent; [lib/sanity.ts](lib/sanity.ts) exports experience query without `current`, while home fetch adds `current`.

## UI/UX
1. **Admin dashboard lacks loading protection**
   - Problem: client auth check and project fetch run together.
   - Impact: dashboard content and redirect timing can flicker.

2. **Project description clamp detection may not respond to viewport**
   - Problem: [components/ProjectCard.tsx](components/ProjectCard.tsx) checks clamping after description content changes only.
   - Impact: resize-based clamp state can potentially be stale.

3. **No explicit reduced-motion handling**
   - Problem: Framer/CSS animations have no app-level reduced-motion branch.
   - Impact: accessibility risk for motion-sensitive users.

4. **Footer has a hardcoded LinkedIn URL**
   - Problem: [app/page.tsx](app/page.tsx) uses `https://linkedin.com`.
   - Impact: may not point to Param's profile.

## SEO
1. **No sitemap or robots**
   - Problem: no [sitemap](app) or robots route/file.
   - Impact: incomplete crawl discovery and no explicit public/admin indexing policy.

2. **Minimal metadata**
   - Problem: one root title/description and icon, no per-page metadata or social metadata.
   - Impact: weak search/social sharing.

3. **Admin routes not explicitly excluded**
   - Problem: no robots or route metadata.
   - Impact: admin routes may be indexed unless external systems block them.

4. **No structured data**
   - Problem: no JSON-LD or Person/ProfilePage markup.
   - Impact: less rich search representation.

## Code quality and maintainability
1. **Duplicate global stylesheet**
   - Problem: [styles/globals.css](styles/globals.css) is unused and differs from [app/globals.css](app/globals.css).
   - Impact: confusion and stale styling.

2. **Duplicate toast/mobile utilities**
   - Problem: duplicate hook implementations exist in `components/ui` and `hooks`.
   - Impact: maintenance ambiguity.

3. **Broad use of `any`**
   - Problem: Sanity objects and image sources use `any` in several components.
   - Impact: weak compile-time contract.

4. **Documentation mismatch**
   - Problem: [SETUP.md](SETUP.md) says Next.js 15, six-project pagination, real-time updates, and an `.env.example` workflow that could not be verified.
   - Impact: setup and architecture decisions may be based on false assumptions.

## Missing functionality
- Contact form submission.
- Resume download.
- Certificates.
- Achievements.
- Project detail pages.
- Server-side project CRUD.
- Embedded Studio or production CMS route.
- Sitemap/robots and page-level SEO.
- Tests.
- Middleware.
- Server-side admin sessions.
- Revalidation webhook or preview mode.

# 15. Existing Functionality Inventory

| Functionality | Status | Evidence |
|---|---|---|
| Home page | Implemented | [app/page.tsx](app/page.tsx) |
| Projects page/listing | Implemented | [app/projects/page.tsx](app/projects/page.tsx) |
| Project pagination | Implemented | Six-item browser pagination |
| Featured projects | Implemented | Sanity GROQ filter |
| Skills section | Implemented | Sanity-driven categories |
| Experience timeline | Implemented | Sanity-driven timeline |
| Contact section | Implemented as mailto | [app/page.tsx](app/page.tsx) |
| Social links | Implemented | Sanity social-link documents |
| Navigation | Implemented | [components/Navigation.tsx](components/Navigation.tsx) |
| Light/dark mode | Implemented | `next-themes` and nav toggle |
| Responsive public layout | Implemented | Tailwind breakpoints and mobile menu |
| Sanity schemas | Implemented | [sanity/schema.ts](sanity/schema.ts) |
| Sanity Studio configuration | Implemented/partially exposed | Config exists; no app route |
| Add/edit via external Sanity | Partially implemented | External links/document types exist |
| Project CRUD in Next.js | Not implemented | Read-only dashboard and no mutation route |
| Admin login | Implemented, insecure | [lib/auth.ts](lib/auth.ts) |
| Admin logout | Implemented | `/api/admin/logout` |
| Admin verify | Implemented, static cookie | `/api/admin/verify` |
| Server-side route protection | Not implemented | No middleware/layout guard |
| Password reset/MFA/accounts | Not implemented | No implementation |
| Contact form | Not implemented | Mailto only |
| Email API | Not implemented | No integration |
| Resume download | Not implemented | No route/file/link found |
| Certificates | Not implemented | No Sanity schema or UI |
| Achievements | Not implemented | No Sanity schema or UI |
| CMS draft preview | Could not verify/not found | No preview implementation |
| Webhook revalidation | Not implemented | No webhook route |
| Sitemap | Not implemented | No sitemap file/route |
| Robots | Not implemented | No robots file/route |
| Structured data | Not implemented | No JSON-LD |
| Analytics | Implemented | Vercel Analytics component |
| Tests | Not implemented/found | No test files or test script |
| CI/CD workflows | Not found | No `.github/workflows` |
| Production build verification | Could not verify | Dependencies absent |

# 16. Architecture and Data Flow Diagrams

## Application architecture

```mermaid
flowchart TD
  Browser[Browser] --> Layout[App Root Layout]
  Layout --> Home["/ - Server Component"]
  Layout --> Projects["/projects - Client Component"]
  Layout --> AdminLogin["/admin/login - Client Component"]
  Layout --> Admin["/admin - Client Component"]
  Admin --> AuthAPI[/Admin API Routes/]
  Home --> SanityClient[Sanity Read Client]
  Projects --> SanityClient
  Admin --> SanityClient
  SanityClient --> SanityCloud[Sanity Project production dataset]
```

## Public page hierarchy

```mermaid
flowchart TD
  Layout[RootLayout] --> Theme[ThemeProvider]
  Layout --> Analytics[Vercel Analytics]
  Theme --> Home["Home Page"]
  Theme --> Projects["Projects Page"]
  Home --> Nav[Navigation]
  Home --> Hero[HeroSection]
  Home --> Featured[ProjectCard list]
  Home --> Skills[SkillsGrid]
  Home --> Experience[ExperienceTimeline]
  Projects --> ProjectNav[Navigation]
  Projects --> Cards[ProjectCard list]
```

## CMS-to-frontend flow

```mermaid
sequenceDiagram
  participant Editor
  participant Sanity as Sanity Studio/Manage
  participant API as Sanity API
  participant Next as Next.js
  participant User

  Editor->>Sanity: Create or edit document
  Sanity->>API: Publish document
  Next->>API: GROQ fetch for home every revalidation
  Next->>API: GROQ fetch for projects in browser on mount
  API-->>Next: Documents and image references
  Next->>Next: Map documents to components
  Next-->>User: Render portfolio
```

## Authentication flow

```mermaid
sequenceDiagram
  participant User
  participant Login as Login Page
  participant API as Login API
  participant Auth as Auth Helpers
  participant Admin as Admin Page

  User->>Login: Enter password
  Login->>API: POST password
  API->>Auth: verifyAdminPassword
  Auth-->>API: true/false
  API->>Auth: setAdminAuth on success
  Auth-->>API: Set admin_auth cookie
  API-->>Login: success/error
  Login->>Admin: redirect on success
  Admin->>API: GET verify
  API->>Auth: isAdminAuthenticated
  Auth-->>Admin: authenticated result
```

## Deployment and update flow

```mermaid
flowchart LR
  Git[GitHub main] --> Host["Next.js Host, likely Vercel"]
  Env[Environment Variables] --> Host
  Host --> Public[Public Portfolio]
  SanityEditor[Sanity Editor] --> Sanity[Sanity Project]
  Sanity --> Public
  Public --> Home["Home revalidates hourly"]
  Public --> ProjectRoute["Projects fetch at browser mount"]
```

# 17. Important Files Reference

| File | Purpose | Why it matters | Interacts with |
|---|---|---|---|
| [app/page.tsx](app/page.tsx) | Home page and Sanity fetches | Main portfolio landing behavior | Sanity client, all public section components |
| [app/layout.tsx](app/layout.tsx) | Root layout and metadata | Global font/theme/analytics shell | Theme provider, CSS, Analytics |
| [app/globals.css](app/globals.css) | Active design system | Colors, typography, glass effects, animations | All public/admin Tailwind components |
| [app/projects/page.tsx](app/projects/page.tsx) | Project listing route | Pagination and project browsing | Sanity client, ProjectCard |
| [app/admin/page.tsx](app/admin/page.tsx) | Admin dashboard | Project summary and external CMS links | Verify/logout APIs, Sanity |
| [app/admin/login/page.tsx](app/admin/login/page.tsx) | Login UI | Password form | Login API |
| [app/api/admin/login/route.ts](app/api/admin/login/route.ts) | Login endpoint | Sets auth cookie | `lib/auth.ts` |
| [app/api/admin/logout/route.ts](app/api/admin/logout/route.ts) | Logout endpoint | Clears auth cookie | `lib/auth.ts` |
| [app/api/admin/verify/route.ts](app/api/admin/verify/route.ts) | Auth verification | Admin dashboard gate | `lib/auth.ts` |
| [lib/auth.ts](lib/auth.ts) | Password/cookie logic | Main admin security implementation | Login, verify, logout |
| [lib/sanity.ts](lib/sanity.ts) | Sanity clients and queries | All CMS connectivity | Sanity project/dataset, all fetching pages |
| [sanity/schema.ts](sanity/schema.ts) | CMS document types | Defines all content fields | Sanity Studio, GROQ projections |
| [sanity.config.ts](sanity.config.ts) | Sanity Studio configuration | Project/dataset/plugins/schema | Sanity schema |
| [sanity.cli.ts](sanity.cli.ts) | Sanity CLI setup | Project deployment and CLI access | Sanity project |
| [components/Navigation.tsx](components/Navigation.tsx) | Public navigation | Route/anchor navigation and theme toggle | Next navigation, next-themes |
| [components/HeroSection.tsx](components/HeroSection.tsx) | Home hero | Main first-screen design | Home page |
| [components/ProjectCard.tsx](components/ProjectCard.tsx) | Project card | Shared project presentation/image links | Sanity image builder |
| [components/SkillsGrid.tsx](components/SkillsGrid.tsx) | Skills grid | Category grouping/rendering | Home page |
| [components/ExperienceTimeline.tsx](components/ExperienceTimeline.tsx) | Experience timeline | Timeline rendering/date formatting | Home page |
| [components/theme-provider.tsx](components/theme-provider.tsx) | Theme wrapper | next-themes integration | Root layout |
| [package.json](package.json) | Dependencies/scripts | Build/runtime dependency contract | All source and tooling |
| [pnpm-lock.yaml](pnpm-lock.yaml) | pnpm lockfile | Reproducible dependency resolution | pnpm |
| [next.config.mjs](next.config.mjs) | Next.js build config | Build errors/images | Next build |
| [tsconfig.json](tsconfig.json) | TypeScript config | Alias, strictness, module resolution | TypeScript compiler |
| [components.json](components.json) | shadcn config | UI scaffold conventions/aliases | Components/UI |
| [SETUP.md](SETUP.md) | Setup and usage guide | Human setup instructions | Sanity/Vercel/environment setup |

# 18. Final Technical Summary

## What is already built
- A complete public visual shell for a personal portfolio: hero, featured projects, skills, experience, contact, footer, project listing, and mobile navigation.
- Working Sanity read integration for five document types.
- A basic admin login/session implementation and project overview dashboard.
- Dark/light theme support, Framer Motion animation, responsive layouts, and Vercel Analytics mounting.

## What can be reused
- The Next.js App Router structure.
- The Sanity client and schema models.
- The custom portfolio components and design token system.
- The project list/pagination UI.
- The existing navigation and theme behavior.
- Sanity GROQ document patterns.

## What should potentially be redesigned
- Admin authentication and route protection should use an actual session/auth system and fail closed.
- Sanity Studio should be made an explicit in-app or clearly documented external workflow.
- Project pagination should move server-side when project count grows.
- Content types and query typings should be centralized.
- SEO metadata and crawl files should be added.
- TypeScript build and lint validation should be made mandatory.

## What should potentially be removed
- Consider removing unused shadcn/Radix scaffold files and packages if not intended for future UI work.
- Remove duplicate [styles/globals.css](styles/globals.css), duplicate toast/mobile helpers, and generated `.sanity/runtime` files unless the repository intentionally ships them.
- Remove or prevent use of the unused `SANITY_API_TOKEN`/write client unless server-side writes are planned.
- Remove the unsafe `admin123` fallback once secure authentication is required.

## Architectural constraints
- The project is coupled to a single Sanity project/dataset: `defmz74r` / `production`.
- Public content fetching is anonymous and non-preview.
- Admin implementation is not equivalent to robust CMS authentication.
- The home route is revalidated hourly, while the projects route fetches in the browser.
- Next image optimization is disabled.
- Many UI components are scaffolded but not wired into application behavior.

## Important unknowns requiring investigation
- Whether live Sanity content currently exists and is published in the configured project/dataset.
- Whether the Sanity project is externally accessible from this environment.
- Whether Sanity Studio is deployed or only accessible through Sanity Manage.
- Whether the project is deployed on Vercel or another platform.
- Whether environment variables are configured in the deployment target.
- Whether there is content in the CMS not represented in schemas.
- Whether build currently passes once dependencies are installed.
- Whether there are untracked or ignored source files in the local workspace not included in the Git-tracked audit.

# rewamp

This section tracks all decisions, changes, verified facts, and phase-by-phase progress for the **Portfolio V2 redesign** (`paramsoni99/paramsoni`, branch `redesign/portfolio-v2`). Update this section after every phase so any AI or contributor can immediately continue work.

## Baseline & Verified Environment (Pre-Phase 1)
- **Working branch:** `redesign/portfolio-v2` (verified via `git status` / `git branch -a`). Never merge into `main` or deploy to production without explicit approval.
- **Package manager:** `pnpm` (`pnpm-lock.yaml` present).
- **Verified stack (`package.json`):** Next.js `16.1.6`, React `19.2.4`, TypeScript `5.7.3`, Tailwind CSS `^4.2.0`, Sanity `^5.14.1`, `@sanity/client` `^6.15.0`, `@sanity/image-url` `^1.0.2`, Framer Motion `^11.0.0`, Lucide React `^0.564.0`, `@vercel/analytics` `1.6.1`.
- **Verified Sanity config (`sanity.config.ts`, `sanity.cli.ts`, `sanity/schema.ts`):**
  - Project ID: `defmz74r`
  - Dataset: `production`
  - Document types: `project`, `skill`, `experience`, `socialLink`, `siteSettings`
  - Existing Studio (`param-dev`) and existing project (`Cloud Nest`) to be preserved without altering document ID/content.
- **Optional docs checked:** `PORTFOLIO_CONTEXT.md` present (untracked); `REDESIGN_BASELINE.md` and `DESIGN_BLUEPRINT.md` not yet present.
- **Design direction:** Digital Editorial × Creative Engineering (strong typography, asymmetric layouts, editorial composition, intentional whitespace, minimal meaningful motion, reduced-motion support, no generic gradients/blobs/glassmorphism).
- **Global constraints:** Preserve Sanity project/dataset & Cloud Nest; never invent personal data or fake CMS docs; keep all portfolio content CMS-manageable; no extra database; no exposed secrets or static-cookie auth; no blind dependency upgrades; do not disable TS/build checks; keep app usable incrementally; responsive desktop/tablet/mobile; prefer server components/fetching.

## Phase Log
- **Pre-Phase 1 (Setup & Verification):** Verified branch, stack, Sanity config, and schemas against source. Added this `rewamp` section to `PORTFOLIO_CONTEXT.md`. Waiting for Phase 1 prompt.
- **Phase 1 (Complete Repository Audit — Read-Only):**
  - Read all application source files, API routes, components, Sanity files, and configs. No application source files were modified.
  - Verified runtime/tooling: Node `v24.12.0`, pnpm `10.17.1`, `pnpm install --frozen-lockfile` passed (ignored build scripts warning: `esbuild`, `msw`, `sharp`).
  - Verified checks: `pnpm exec tsc --noEmit` **PASS** (exit 0); `pnpm lint` **FAIL** (`eslint` not installed / no config); `pnpm build` compiled in 27.2s (type validation skipped via `ignoreBuildErrors: true`) then **FAIL** on `/` page data collection due to missing `NEXT_PUBLIC_SANITY_PROJECT_ID` env var (`lib/sanity.ts` defaults to `''`).
  - Read-only Sanity inspection (`defmz74r` / `production`, published docs only): found 1 document — `Cloud Nest` (`_id: 2086fe28-6c76-4580-9348-85943fc90453`, `slug: cloud-nest`, `featured: false`, `order: 1`, `hasImage: true`, 9 technologies, live & GitHub URLs). Zero published `skill`, `experience`, `socialLink`, or `siteSettings` docs. Drafts require an auth token to inspect.
  - Confirmed `components/ui/*` (57 files) has zero imports from `app/` or custom portfolio components (only `hooks/use-toast.ts` imports types from `components/ui/toast`).
  - Created [REDESIGN_BASELINE.md](REDESIGN_BASELINE.md) with full verified architecture, security/perf/SEO findings, and recommended implementation order.
- **Phase 2 (Stabilize Codebase & Fix Critical Security):**
  - Removed `typescript.ignoreBuildErrors` from `next.config.mjs`, added `"typecheck": "tsc --noEmit"` to `package.json`, installed `eslint@9.39.5` + `eslint-config-next@16.1.6` (pinned to Next `16.1.6`), and added `eslint.config.mjs`.
  - Fixed 3 React 19 `react-hooks/set-state-in-effect` ESLint errors in `components/Navigation.tsx` and `hooks/use-mobile.ts` using `useSyncExternalStore` / pathname-scoped state.
  - Defaulted public `projectId` fallback in `lib/sanity.ts` to `'defmz74r'` and added `.env.example` (public vars only).
  - Retired legacy admin auth: deleted `lib/auth.ts`, `app/admin/login/page.tsx`, and `app/api/admin/{login,logout,verify}/route.ts`; removed unused `writeClient` (`SANITY_API_TOKEN`) from `lib/sanity.ts`.
  - Replaced `app/admin/page.tsx` with a safe Server Component (`robots: noindex/nofollow`) linking to configurable `NEXT_PUBLIC_SANITY_STUDIO_URL` (default `https://param-dev.sanity.studio`) and Sanity console.
  - Removed unused duplicate `styles/globals.css` and ignored `tsconfig.tsbuildinfo` in `.gitignore`. Preserved `components/ui/*`, `.sanity/runtime/`, and all Sanity docs (`Cloud Nest` untouched).
  - Verified: `pnpm build` **PASS** (exit 0, TS enforced, 5/5 routes), `pnpm typecheck` **PASS** (exit 0), `pnpm lint` **PASS** (exit 0, 0 warnings).
  - Created [STABILIZATION_REPORT.md](STABILIZATION_REPORT.md).
- **Phase 3 (Design Blueprint & Creative Direction — Docs Only):**
  - Explored 3 directions (Swiss Brutalist Index, Kinetic Magazine Editorial, Digital Editorial × Creative Engineering) and selected **Digital Editorial × Creative Engineering**.
  - Locked tokens: Deep Charcoal (`#0E0F0E`) / Warm Off-White (`#F4F2ED`) / Neutral Grey / single **Muted Acid Green** accent (`#B8F24E` dark / `#466600` light text); zero gradients, blobs, neon glows, or glassmorphism.
  - Locked typography (`next/font/google`): **Bricolage Grotesque** (display) + **IBM Plex Sans** (body) + **IBM Plex Mono** (indexes, labels, tech tags, binary portrait).
  - Locked 12-col desktop / 8-col tablet / 4-col mobile grid, sharp `2px` editorial radii, hairline rules, and `<MotionConfig reducedMotion="user">` motion rules.
  - Specified the Binary/Halftone Portrait plate (with `PS` monogram matrix fallback when no photo is uploaded in Sanity).
  - Defined all routes (`/`, `/projects`, `/projects/[slug]`, `/about`, `/credentials`, `/contact`, `/admin`), all 9 homepage sections (with empty-content rules so only real Sanity data renders), ASCII wireframes, component hierarchy, and folder structure.
  - Created [DESIGN_BLUEPRINT.md](DESIGN_BLUEPRINT.md). No application source files were modified.
- **Phase 4 (Complete Sanity CMS Expansion — Schemas, Queries, Types, Docs Only):**
  - Expanded existing schemas in `sanity/schemas/` (re-exported via `sanity/schema.ts`), preserving all existing document types and field names/types:
    - `project` (`sanity/schemas/project.ts`): added optional `shortSummary`, `category`, `status`, `role`, `teamInfo`, `startDate`, `endDate`, `problem`/`solution`/`technicalApproach`/`architecture`/`challenges` (Portable Text), `features`, `technicalDecisions`, `outcomes`, `gallery`, `demoVideoUrl`, `caseStudyVisible`, plus field groups, orderings, hotspot/alt, and Studio previews.
    - `skill` & `experience` (`sanity/schemas/profile.ts`): added optional logos, URLs, descriptions, order, `relatedProjects` refs, `featured`, employment `type`, `responsibilities`, `achievements`, `externalUrl`.
    - `education`, `certificate`, `achievement` (`sanity/schemas/credentials.ts`): 3 new document types with sensible validation, hotspot/alt, file/PDF support, and previews.
    - `siteSettings` & `socialLink` (`sanity/schemas/settings.ts`): added optional `introduction`, rich `about`, `profileImage`, `resumePdf`, `location`, `availability`, `availabilityNote`, `githubUrl`, `linkedinUrl`, `otherSocialUrls`, `currentlyExploring`, `seoTitle`, `seoDescription`, `ogImage`, `label`, `order`. Fixed tagline description typo.
  - Updated `sanity.config.ts` with non-destructive `siteSettings` singleton Desk structure (`documentId('siteSettings')`). Project `defmz74r`, dataset `production`, and Studio config preserved.
  - Created single-source-of-truth typed GROQ queries in [lib/queries.ts](lib/queries.ts) and TypeScript interfaces in [lib/types.ts](lib/types.ts); updated [lib/sanity.ts](lib/sanity.ts) to type `urlFor` with `SanityImageSource` (no `any`) and re-export all queries.
  - Verified existing **Cloud Nest** document read-only by exact ID (`2086fe28-6c76-4580-9348-85943fc90453`): loads cleanly with new projection, `featured` remains `false`, new optional fields resolve as `null`.
  - Validated: `sanity schema validate` (**0 errors, 0 warnings**), `pnpm typecheck` (**PASS**, exit 0), `pnpm lint` (**PASS**, exit 0), `pnpm build` (**PASS**, exit 0, 5/5 static pages).
  - Created [CMS_SETUP_GUIDE.md](CMS_SETUP_GUIDE.md) including exact Studio deploy command (`pnpm exec sanity deploy` — NOT executed).
  - No portfolio UI modified; no fake CMS documents created.
- **Phase 5 (Design System, BinaryPortrait, Navigation & Hero):**
  - Verified live published `siteSettings` singleton (`_id: siteSettings`) via public Sanity client: `name: "Param Soni"`, `title: "B.Tech Information Technology Student | Aspiring Software Engineer"`, `profileImage` (`image-e841c6d5f07fab311e62b4e8ade718803f875a29-721x721-jpg`, alt `"Portrait of Param Soni"`). Verified CDN CORS headers: `200 OK`, `Access-Control-Allow-Origin: http://localhost:3000`.
  - Updated `next.config.mjs` with `images.remotePatterns` for `cdn.sanity.io`.
  - Implemented Digital Editorial × Creative Engineering token system in `app/globals.css` (Deep Charcoal `#0E0F0E` dark, Warm Off-White `#F4F2ED` light, Muted Acid Green `#B8F24E` / `#466600` ink, `1px` hairlines, `2px` radii, fluid typography utilities, `prefers-reduced-motion` guards, accessible focus ring).
  - Loaded `Bricolage Grotesque`, `IBM Plex Sans`, and `IBM Plex Mono` in `app/layout.tsx` and wrapped app with `<MotionConfig reducedMotion="user">` via `components/motion-provider.tsx`.
  - Created reusable editorial primitives in `components/shared/EditorialPrimitives.tsx` (`EditorialContainer`, `HairlineRule`, `SectionIndexHeader`, `EditorialTag`, `EditorialLinkButton`).
  - Built `components/home/BinaryPortrait.tsx`: renders the real Sanity `profileImage` with one-shot Canvas monochrome binary (`0`/`1`) and halftone dot modes + original monochrome photo mode toggle, `crossOrigin="anonymous"`, subtle pointer lens respecting reduced motion, automatic original-image fallback if Canvas fails, accessible `<img alt=...>` + decorative `<canvas aria-hidden="true">`, and `PS` binary monogram fallback if image is missing.
  - Restyled existing `components/Navigation.tsx` (single nav component, no duplicates) with brand wordmark, `Home`, `Projects`, `About`, `Credentials`, `Contact`, optional CMS `Resume` link, theme toggle, active `layoutId` underline, and full-viewport numbered mobile menu with Escape support.
  - Replaced `components/HeroSection.tsx` with the asymmetric 12-column editorial masthead (eyebrow, stacked display name, CMS headline, optional intro, CTAs, optional social links, `BinaryPortrait`, bottom hairline metadata strip).
  - Wired `app/page.tsx` to centralized queries (`lib/sanity.ts`) and typed props for `Navigation` and `HeroSection` without implementing other homepage sections or routes. Removed hardcoded generic `https://linkedin.com` footer link (renders only when `settings.linkedinUrl` exists).
  - Validated: `pnpm typecheck` (**PASS**, exit 0), `pnpm lint` (**PASS**, exit 0, 0 warnings), `pnpm build` (**PASS**, exit 0, 4.7s compile, 5/5 static pages).
- **Phase 6 (Complete Homepage Implementation):**
  - Added single combined `homepageQuery` in [lib/queries.ts](lib/queries.ts) (re-exported in [lib/sanity.ts](lib/sanity.ts)) so `/` fetches all CMS data in one server-side Sanity request (`revalidate = 3600`).
  - Added shared utilities: [components/shared/Reveal.tsx](components/shared/Reveal.tsx) (reduced-motion-safe Framer Motion wrapper, `amount: 'some'`), [components/shared/CopyEmailButton.tsx](components/shared/CopyEmailButton.tsx) (clipboard + `aria-live` state), and [components/layout/SiteFooter.tsx](components/layout/SiteFooter.tsx).
  - Implemented modular homepage Server Components matching `DESIGN_BLUEPRINT.md`: `SelectedProjects`, `CapabilitiesLedger`, `AboutIntro`, `ExperienceLedger`, `CredentialsPreview`, `CurrentlyExploring`, `ContactBand`.
  - Updated [app/page.tsx](app/page.tsx) preserving Phase 5 tokens, typography, `Navigation`, `BinaryPortrait`, and `HeroSection`.
  - Live Sanity data state verified: displays `siteSettings` (`Param Soni`, headline, portrait) and notes 1 archived project (`Cloud Nest`, untouched with `featured: false`) in a restrained editorial empty state on Selected Projects. Hides empty sections cleanly: Capabilities (0 skills), Experience (0), Credentials (0 education/certificates/achievements), Currently Exploring (null), Social Links (0).
  - Validated: `pnpm typecheck` (**PASS**, exit 0), `pnpm lint` (**PASS**, exit 0, 0 warnings), `pnpm build` (**PASS**, exit 0, 4.4s compile, 5/5 static pages).
  - Sub-routes (`/projects`, `/projects/[slug]`, `/about`, `/credentials`, `/contact`) untouched as requested.
- **Phase 7 (Project Archive & Server-Side Filtering):**
  - Added server-side archive GROQ queries in [lib/queries.ts](lib/queries.ts) (`projectsArchiveMetaQuery`, `buildProjectsArchiveQuery`), re-exported in [lib/sanity.ts](lib/sanity.ts).
  - Created [components/projects/ArchiveFilters.tsx](components/projects/ArchiveFilters.tsx) (lightweight URL-param Client leaf: search, optional category buttons shown only when `> 1` real CMS category exists, optional sort select shown only when `> 1` project exists, and Reset action).
  - Created [components/projects/ArchiveProjectCard.tsx](components/projects/ArchiveProjectCard.tsx) (Server Component with deliberate `variant="solo"` 12-column asymmetric spread for single-project archives and `variant="grid"` for multi-project archives).
  - Rebuilt [app/projects/page.tsx](app/projects/page.tsx) as a Server Component (`ƒ /projects`, server-side GROQ filtering + pagination at 9/page, per-page metadata, honest empty-results state, reusing Phase 5/6 `Navigation`, `SiteFooter`, and editorial primitives).
  - Verified live Sanity GROQ filter queries: default returns `Cloud Nest` (`featured: false`), title search (`"cloud"`) matches, tech search (`"TypeScript"`) matches, empty search (`"nonexistent-xyz"`) returns `0`, `categories` is `[]` (so category filter bar hides automatically).
  - Validated: `pnpm typecheck` (**PASS**, exit 0), `pnpm lint` (**PASS**, exit 0, 0 warnings), `pnpm build` (**PASS**, exit 0, 8.1s compile, `/` static 1h, `/projects` dynamic SSR).
  - Homepage (`/`) and sub-routes (`/projects/[slug]`, `/about`, `/credentials`, `/contact`) untouched as requested.
- **Phase 8 (Individual Project Case Studies — `/projects/[slug]`):**
  - Added `caseStudyPageQuery` in [lib/queries.ts](lib/queries.ts) (re-exported in [lib/sanity.ts](lib/sanity.ts)) fetching project details, site chrome, and up to 2 related projects in one request.
  - Built zero-dependency Portable Text renderer [components/shared/RichText.tsx](components/shared/RichText.tsx) (safe URL validation, JSX only, styled headings, blockquotes, inline `code`, links).
  - Built accessible [components/projects/ProjectGallery.tsx](components/projects/ProjectGallery.tsx) (Client leaf with captions, `FIG. 01` labels, modal lightbox, `Escape` / `ArrowLeft` / `ArrowRight` keyboard controls).
  - Created [app/projects/[slug]/page.tsx](app/projects/[slug]/page.tsx) with `generateStaticParams`, `generateMetadata` (canonical URL + Open Graph image), `notFound()` for missing or hidden case studies, pure indexed section rendering (shows only sections with real CMS data).
  - Fixed 1 React 19 `react-hooks/immutability` lint error by switching from mutable counter closure to pure `sections.map(...)`.
  - Validated: `pnpm typecheck` (**PASS**, exit 0), `pnpm lint` (**PASS**, exit 0, 0 warnings), `pnpm build` (**PASS**, exit 0, 5.8s compile, `/projects/cloud-nest` SSG prerendered with `1h` revalidate).
- **Phase 8.5 (Personal Brand, Professional History & Sanity CMS Population — Drafts Only):**
  - Extended `skillSchema` category list (`web-development`, `cloud-ai`, `design`) in [sanity/schemas/profile.ts](sanity/schemas/profile.ts) (+ `CATEGORY_LABELS` in [components/home/CapabilitiesLedger.tsx](components/home/CapabilitiesLedger.tsx)) and added optional `description` to `certificateSchema` in [sanity/schemas/credentials.ts](sanity/schemas/credentials.ts) (+ `lib/types.ts`, `lib/queries.ts`).
  - Inspected public GitHub profile (`paramsoni99`) and repos (`cloudnest`, `myStudySpace`, `Quantum-ML-for-Anomaly-Fraud-Detection`, `medi-assist`) read-only for corroborating links/technologies without creating duplicate/new project docs.
  - Created **26 draft documents (`drafts.*`)** safely via authenticated Sanity CLI (`createIfNotExists`): `drafts.siteSettings` (preserving existing `name`, `title`, `profileImage`), 8 `experience` drafts, 1 `education` draft, 4 `certificate` drafts, 1 `achievement` draft, 9 verified `skill` drafts (no fabricated proficiency), and 2 `socialLink` drafts (`LinkedIn`, `GitHub`).
  - Published `siteSettings` and `Cloud Nest` (`2086fe28-6c76-4580-9348-85943fc90453`, `featured: false`) remain completely untouched.
  - Created [PORTFOLIO_CONTENT_REVIEW.md](PORTFOLIO_CONTENT_REVIEW.md) documenting all 26 drafts, GitHub cross-check, and items needing user verification before publishing in Studio.
- **Phase 8.6 (Verified Project Portfolio Content & Sanity Drafts — CMS Content Only):**
  - Added optional `'academic'` (`Academic / Exploratory`) category option to `projectSchema` in [sanity/schemas/project.ts](sanity/schemas/project.ts).
  - Inspected source files & live URLs across all 5 candidate repos:
    - Created **4 deterministic `project` drafts** via authenticated Sanity CLI (`createIfNotExists`, all `featured: false`, `mainImage` omitted rather than fabricated): `drafts.proj-quantum-fraud-detection` (order `2`), `drafts.proj-mediassist-ai` (order `3`, verified live URL `https://medi-assist-one.vercel.app/`), `drafts.proj-eventsphere` (order `4`, `liveUrl` omitted due to conflicting URLs: preview `404` vs `event-sphere-lac.vercel.app` `200`, noted frontend-only prototype status), `drafts.proj-dna-storage-sim` (order `5`, simple Python CLI encoding simulation).
    - **ASTRAEA (`HexaHackers`):** Returned HTTP `404` / not found in public `paramsoni99` repos; NOT created in Sanity and documented as pending verification.
    - Existing **Cloud Nest** (`2086fe28-6c76-4580-9348-85943fc90453`) left completely untouched (`featured: false`).
  - Created [PROJECT_CONTENT_REVIEW.md](PROJECT_CONTENT_REVIEW.md) detailing verified vs. README-reported claims, team attributions, missing `mainImage` assets, live URL checks, and ASTRAEA pending status.
  - **Pre-Publish Verification Check:** Confirmed `mainImage` is mandatory (`validation: (Rule) => Rule.required()`) in [sanity/schemas/project.ts](sanity/schemas/project.ts) and `hasMainImage: false` across all 4 `drafts.proj-*` documents. Per user instruction not to invent images and to report mandatory `mainImage` as the sole publishing blocker, all 4 remain as drafts (`featured: false`) and `Cloud Nest` (`2086fe28-6c76-4580-9348-85943fc90453`) remains the sole published project (`featured: false`).
- **Phase 9 (About & Credentials Pages — `/about` & `/credentials`):**
  - Added single-request combined queries `aboutPageQuery` and `credentialsPageQuery` in [lib/queries.ts](lib/queries.ts), re-exported in [lib/sanity.ts](lib/sanity.ts).
  - Created [app/about/page.tsx](app/about/page.tsx) (Server Component, `revalidate = 3600`, canonical metadata): renders `siteSettings` intro, location, `BinaryPortrait`, optional resume PDF link, rich `about` Portable Text (`RichText`), `education`, `experience`, `currentlyExploring`, and deduplicated social profiles—omitting empty sections without inventing claims.
  - Created [components/credentials/CredentialsLedger.tsx](components/credentials/CredentialsLedger.tsx) and [app/credentials/page.tsx](app/credentials/page.tsx) (Server Component, `revalidate = 3600`, canonical metadata): organizes Education, Certifications (name, issuer, dates, credential ID, description, verification URL, file link, certificate image preview), Achievements, and Hackathons & Competitions; enables interactive category filtering only when `totalCount >= 4` across `>= 2` groups; renders an honest calm empty state when 0 published records exist.
  - Validated: `pnpm typecheck` (**PASS**, exit 0), `pnpm lint` (**PASS**, exit 0, 0 warnings), `pnpm build` (**PASS**, exit 0, 6.1s compile, `/about` & `/credentials` static `1h`, 8/8 pages built).
- **Phase 9.1 (Published Phase 8.5 Sanity Drafts):**
  - Published all **26 verified Phase 8.5 drafts** via Sanity's official `sanity.action.document.publish` Action API (`apiVersion: '2025-02-19'`, tx `9neIcM1IGT912LHE1MhZTq`), preserving all existing document IDs, wording, dates, URLs, and `profileImage` verbatim.
  - Verified live via anonymous public Sanity read client: `siteSettings` (`1`, `hasPortrait: true`, `exploringCount: 4`), `education` (`1`), `experience` (`8`), `certificates` (`4`), `achievements` (`1`), `skills` (`9`), `socialLinks` (`2`).
  - Left all 4 Phase 8.6 `drafts.proj-*` project drafts unpublished and `Cloud Nest` (`2086fe28-6c76-4580-9348-85943fc90453`, `featured: false`) untouched.
- **Phase 10 (Contact, Resume & Email Integration — `/contact` & `/api/contact`):**
  - Created shared Zod validation schema [lib/contact-schema.ts](lib/contact-schema.ts) (`name` 2–100, normalized `email` ≤254, `subject` 2–150, `message` 10–4000, honeypot `website`).
  - Created sliding-window in-memory IP rate limiter [lib/contact-rate-limit.ts](lib/contact-rate-limit.ts) (`5` req / `15` min).
  - Created [app/api/contact/route.ts](app/api/contact/route.ts) (`POST`): content-type enforcement (`415`), rate limiting (`429`), malformed JSON guard (`400`), Zod validation (`400`), optional Cloudflare Turnstile server-side verification (fails closed when `TURNSTILE_SECRET_KEY` is set), Resend REST API email delivery with `reply_to` and escaped HTML (returns honest `503 NOT_CONFIGURED` if Resend env vars are missing; never fakes delivery or logs message contents).
  - Added `resumeFilename` to `lib/types.ts` and `contactPageQuery` in [lib/queries.ts](lib/queries.ts) (re-exported in [lib/sanity.ts](lib/sanity.ts)).
  - Created accessible [components/contact/ContactForm.tsx](components/contact/ContactForm.tsx) (linked field errors, preserved values, duplicate-submit guard, `aria-live` status/alerts, honeypot, optional Turnstile widget, honest config notice + `mailto:` fallback).
  - Created [app/contact/page.tsx](app/contact/page.tsx) (Server Component, `revalidate = 3600`, canonical metadata, direct email + `CopyEmailButton`, real Sanity resume PDF download CTA with graceful empty state, deduplicated social links).
  - Updated [.env.example](.env.example) (env var names only) and created [CONTACT_SETUP_GUIDE.md](CONTACT_SETUP_GUIDE.md).
  - Validated: Zod unit checks **PASS**; `pnpm typecheck` (**PASS**, exit 0); `pnpm lint` (**PASS**, exit 0, 0 warnings); clean `pnpm build` (**PASS**, exit 0, 10/10 routes built after clearing stale `.next` Turbopack font cache).
- **Phase 10 Revision (Removed Resend, Direct Gmail `mailto:` Contact):**
  - Removed `app/api/contact/route.ts`, `lib/contact-rate-limit.ts`, and `lib/contact-schema.ts`, plus all Resend and Turnstile references/env vars from [.env.example](.env.example).
  - Updated [app/contact/page.tsx](app/contact/page.tsx) with prominent `paramsoni.me@gmail.com` (fallback when `siteSettings.email` is unset), **Send Me an Email** (`mailto:`) CTA, `CopyEmailButton`, Sanity-sourced LinkedIn/GitHub profiles, and Sanity Resume PDF download.
  - Simplified [components/contact/ContactForm.tsx](components/contact/ContactForm.tsx) into an accessible prefilled `mailto:` composer (Name, Email, Subject, Message) that opens the visitor's default email app and clearly notes they must send it themselves.
  - Updated [CONTACT_SETUP_GUIDE.md](CONTACT_SETUP_GUIDE.md) to reflect direct Gmail / `mailto:` workflow. No unused dependencies introduced; no database or auth added.
- **Phase 11 (Final Integration, Live CMS Webhook, SEO, Accessibility & Release QA):**
  - Enforced `perspective: 'published'` on [lib/sanity.ts](lib/sanity.ts) so unpublished drafts never leak publicly.
  - Added single coherent live-update architecture: HMAC-SHA256 verified webhook handler [app/api/revalidate/route.ts](app/api/revalidate/route.ts) (`SANITY_REVALIDATE_SECRET`, `timingSafeEqual`, 5-min replay window, fails closed with `503` when unset), invalidating exact affected routes per `_type` alongside `1h` ISR fallback.
  - Added [lib/site-url.ts](lib/site-url.ts), [app/sitemap.ts](app/sitemap.ts), [app/robots.ts](app/robots.ts) (blocks `/admin`, `/api/`, and all indexing on Vercel preview deployments), and editorial [app/not-found.tsx](app/not-found.tsx).
  - Upgraded [app/layout.tsx](app/layout.tsx) with dynamic `generateMetadata()` (SEO defaults from `siteSettings`, Open Graph, Twitter, `robots`), verified-only **Person JSON-LD**, and accessible **Skip to main content** link (`#main-content` wired on all public pages). Added `openGraph`/canonical metadata on `/projects`, `/about`, `/credentials`, `/contact`.
  - Updated [app/page.tsx](app/page.tsx) to use `paramsoni.me@gmail.com` fallback consistently with `/contact`.
  - Updated [.env.example](.env.example) with `NEXT_PUBLIC_SITE_URL` and `SANITY_REVALIDATE_SECRET` (names only).
  - Validated: `pnpm install --frozen-lockfile` **PASS**, `pnpm typecheck` **PASS**, `pnpm lint` **PASS** (0 warnings), `pnpm build` **PASS** (12/12 routes), live HTTP smoke tests **11/11 PASS** (including `404` invalid slug, `503` unconfigured webhook, zero Resend/draft leaks).
  - Created [FINAL_QA_REPORT.md](FINAL_QA_REPORT.md) with **`<CONDITIONAL GO>`** recommendation. Flagged that `git branch --show-current` currently reports `main` (commit `e4253d5` exists on `main`).
  - No `git commit`, `merge`, `push`, or production deployment executed. Waiting for user approval.
- **Phase 12 (Complete Project Inventory, Sanity Population & Showcase Polish):**
  - Audited all 24 public repos on `github.com/paramsoni99` and all Sanity `project` docs (`perspective: 'raw'`).
  - Added additive category/status choices (`web-app`, `quantum-ml`, `systems`, `prototype`, `research`, `academic`) in [sanity/schemas/project.ts](sanity/schemas/project.ts) and [lib/types.ts](lib/types.ts).
  - Created [lib/project-labels.ts](lib/project-labels.ts) and editorial missing-image fallback [components/projects/ProjectPlaceholderPlate.tsx](components/projects/ProjectPlaceholderPlate.tsx), wired into `ArchiveFilters`, `ArchiveProjectCard`, `SelectedProjects`, and `/projects/[slug]`.
  - Preserved published **Cloud Nest** (`2086fe28-6c76-4580-9348-85943fc90453`, `featured: false`) and the 4 Phase 8.6 drafts untouched.
  - Created **6 new verified project drafts** (`drafts.proj-nova-air`, `drafts.proj-es-asl-sign-lang`, `drafts.proj-mystudyspace`, `drafts.proj-autovista-rentals`, `drafts.proj-studio-ashoka`, `drafts.proj-livesmart`) — all `featured: false`, awaiting genuine `mainImage` screenshots before publishing.
  - Documented 4 unverified/missing-public-repo projects honestly (**Pink Quantum ML**, **ASTRAEA/HexaHackers 404**, **SkillSwap**, **Flora Foundation EPICS**) without creating fake records or assuming Pink Quantum ML == Quantum Fraud Detection.
  - Created [PROJECT_INVENTORY_REPORT.md](PROJECT_INVENTORY_REPORT.md). No commit, merge, push, or deploy performed. Waiting for user review.

