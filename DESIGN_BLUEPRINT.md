# Design Blueprint — Param Soni Portfolio V2

Status: **Approved Direction (Pre-Implementation Specification)**  
Branch: `redesign/portfolio-v2`  
Identity: **DIGITAL EDITORIAL × CREATIVE ENGINEERING**  
Scope: Design specification only. No UI components implemented in this phase.

---

## 1. Three Design Directions Explored

### Direction A — Swiss Brutalist Index *(Rejected)*
- **Concept:** Ultra-dense spreadsheet/terminal layout, raw `1px` black-and-white grid boxes everywhere, all monospace typography, zero photographic warmth.
- **Why rejected:** Feels cold and overly utilitarian. Strong engineering signal, weak design sensitivity and personal warmth. Project visuals become boxed thumbnails instead of art-directed case studies.

### Direction B — Kinetic Magazine / High-Contrast Fashion Editorial *(Rejected)*
- **Concept:** Full-bleed serif display headlines occupying 80% of the viewport, overlapping photography, dramatic horizontal scroll galleries, minimal technical cues.
- **Why rejected:** Looks impressive as a creative-director showcase, but under-communicates full-stack engineering rigor. Horizontal scroll hurts mobile usability, accessibility, and quick scanning by recruiters or engineering leads.

### Direction C — Digital Editorial × Creative Engineering *(SELECTED)*
- **Concept:** A disciplined Swiss 12-column editorial grid anchored by warm monochrome contrast, crisp hairline rules, oversized typographic mastheads, generous whitespace, and subtle engineering artifacts — index numerals (`01`), coordinate metadata, monospace labels, a **monochrome binary/halftone portrait**, and a **single muted acid green accent** used with surgical restraint.
- **Why selected:** Hits the exact intersection of technical credibility, frontend craftsmanship, product thinking, and individual personality. Reads effortlessly in both light (warm paper) and dark (deep charcoal) themes, degrades gracefully when CMS sections are sparse (only `Cloud Nest` is currently published), performs fast with minimal client JS, and scales cleanly from 320px mobile to 1440px+ desktop.

---

## 2. Design Language & Tokens

### 2.1 Color System (Light & Dark Themes)

> **Rule:** Never use multi-color gradients, floating blur blobs, neon glows, or frosted glass cards. Hierarchy comes from **value contrast, hairline rules, typography scale, and whitespace**.

| Token | Role | Dark Theme (Default) | Light Theme | Contrast Note |
|---|---|---|---|---|
| `--bg` | Primary page canvas | `#0E0F0E` (Deep Charcoal) | `#F4F2ED` (Warm Off-White) | Base surface |
| `--surface` | Secondary subtle band / frame | `#151715` | `#EAE7E0` | Subtle separation without shadows |
| `--surface-elevated` | Active row / hover wash / drawers | `#1C1F1C` | `#E1DDD4` | Interactive state |
| `--fg` | Primary ink / headings / body | `#F0EEE9` (Warm Chalk) | `#141514` (Deep Charcoal) | > 14:1 against `--bg` |
| `--fg-secondary` | Supporting copy / descriptions | `#B5B7B1` | `#3B3E39` | > 8:1 against `--bg` |
| `--fg-muted` | Metadata / captions / indexes | `#8A8D88` | `#5C5F5A` | ≥ 4.8:1 (WCAG AA) |
| `--border` | Hairline structural rules | `rgba(240,238,233,0.12)` | `rgba(20,21,20,0.14)` | 1px solid dividers |
| `--border-strong` | Emphasized rule / focus frame | `rgba(240,238,233,0.28)` | `rgba(20,21,20,0.32)` | Active inputs / dividers |
| `--accent` | **Muted Acid Green** (interactive accent) | `#B8F24E` | `#466600` (text/lines) | AAA on dark, AA+ on light |
| `--accent-surface` | Highlight fill (buttons, active tags) | `#B8F24E` | `#B8F24E` | Always paired with `--accent-fg` |
| `--accent-fg` | Text on `--accent-surface` | `#0E0F0E` | `#0E0F0E` | > 13:1 contrast |
| `--focus-ring` | Keyboard focus outline | `#B8F24E` | `#466600` | 2px offset outline |

### 2.2 Typography System (`next/font/google`)

Avoid generic single-font SaaS stacks. Use a cohesive 3-font editorial-engineering system:

| Token | Font Family | Weights | Purpose |
|---|---|---|---|
| `--font-display` | **Bricolage Grotesque** | `500, 600, 700, 800` | Masthead, page titles, section titles, project titles |
| `--font-sans` | **IBM Plex Sans** | `400, 500, 600` | Body prose, descriptions, navigation links, UI controls |
| `--font-mono` | **IBM Plex Mono** | `400, 500` | Index numbers (`01`), timestamps, section labels, tech tags, coordinates, binary portrait |

*(Optional micro-accent: italic styling in display headings uses `Bricolage Grotesque` or a subtle weight shift rather than loading a 4th font family, keeping font payload lean.)*

#### Type Scale (Fluid with `clamp`)
| Role | Token | Size | Line Height | Tracking | Font |
|---|---|---|---|---|---|
| Masthead H1 | `--text-display` | `clamp(3.25rem, 8.2vw, 7.25rem)` | `0.94` | `-0.04em` | Display 700 |
| Page Title H1 | `--text-page` | `clamp(2.5rem, 5.5vw, 4.75rem)` | `0.98` | `-0.03em` | Display 700 |
| Section Title H2 | `--text-section` | `clamp(1.75rem, 3.2vw, 2.75rem)` | `1.08` | `-0.025em` | Display 600 |
| Card / Entry Title H3 | `--text-title` | `clamp(1.25rem, 1.8vw, 1.625rem)` | `1.2` | `-0.015em` | Display 600 |
| Lead Paragraph | `--text-lead` | `clamp(1.0625rem, 1.35vw, 1.25rem)` | `1.55` | `-0.005em` | Sans 400 |
| Body Copy | `--text-body` | `1rem` (`16px`) | `1.65` | `0` | Sans 400 |
| Small / Supporting | `--text-sm` | `0.875rem` (`14px`) | `1.55` | `0` | Sans 400 |
| Technical Label | `--text-label` | `0.75rem` (`12px`) | `1.2` | `0.08em` (uppercase) | Mono 500 |
| Index Numeral | `--text-index` | `0.75rem` (`12px`) | `1` | `0.06em` | Mono 400 (`tabular-nums`) |

### 2.3 Spacing, Grid & Containers
- **Container max-width:** `1360px` (`max-w-[1360px] mx-auto`)
- **Horizontal page gutter:** `px-5` (mobile), `px-8` (tablet), `px-12` (desktop)
- **Desktop grid:** 12 columns, `gap-x-6` (`24px`)
- **Tablet grid (`md: 768px–1023px`):** 8 columns, `gap-x-5` (`20px`)
- **Mobile grid (`< 768px`):** 4 columns, `gap-x-4` (`16px`)
- **Vertical section rhythm:**
  - Compact band: `py-16 md:py-20 lg:py-24`
  - Standard band: `py-20 md:py-28 lg:py-32`
  - Hero: `min-h-[calc(100svh-64px)]` with generous bottom anchor
- **Divider language:** Full-container `1px solid var(--border)` top hairline per major section paired with a mono index header (`01 / SELECTED WORK`) spanning columns 1–3, content starting on column 4 or spanning full grid asymmetrically.

### 2.4 UI Primitives: Borders, Radius, Shadows & Buttons
- **Radius:** Sharp editorial geometry.
  - Structural frames & images: `2px` (`rounded-[2px]`)
  - Buttons & inputs: `2px` (`rounded-[2px]`)
  - Status dot only: `9999px` (`rounded-full`)
- **Shadows:** **None** on cards/panels. Elevation is strictly expressed by `--surface` background shift and `1px` border contrast.
- **Buttons:**
  - **Primary:** Solid `--accent-surface` fill, `--accent-fg` ink, uppercase mono or medium sans label (`13px`), `px-6 py-3`, `rounded-[2px]`. Hover: subtle horizontal arrow shift (`translate-x-1`) and brightness tweak (`opacity-90`).
  - **Secondary:** Transparent background, `1px solid var(--border-strong)`, `--fg` ink, `px-6 py-3`, `rounded-[2px]`. Hover: `--surface-elevated` fill + `--accent` border.
  - **Inline Editorial Link:** Text with persistent `1px` bottom underline (`underline-offset-4`), transitions to `--accent` underline + diagonal `ArrowUpRight` lift.
- **Tags (Technologies):** Flat rectangular hairline chips (`border border-[var(--border)]`, `px-2.5 py-1`, `--text-label` mono, muted ink) — no colorful pills.

### 2.5 Breakpoints
- `sm`: `640px`
- `md`: `768px` (tablet 8-col grid, desktop nav appears at `lg` or `md`)
- `lg`: `1024px` (desktop 12-col grid, asymmetric editorial splits active)
- `xl`: `1280px` (full masthead scale & max gutter breathing room)
- `2xl`: `1536px` (container stays capped at `1360px`, centered cleanly)

---

## 3. Signature Visual Element: Binary / Halftone Portrait

The binary/halftone portrait anchors the personal identity of the site without gimmickry:

- **Placement:** Hero right column (desktop cols 9–12, tablet cols 6–8, mobile compact centered/right-aligned band below headline).
- **Aesthetic:** Monochrome high-contrast portrait framed inside a hairline `1px solid var(--border)` editorial plate with corner tick marks and a tiny caption row underneath (`FIG. 01 — PARAM SONI` / `MONO / ASCII`).
- **Implementation approach (performance-first):**
  1. **Preferred source:** Optional real portrait image uploaded in Sanity `siteSettings.portrait` (`image` with hotspot).
  2. **Processing:** Render as a **crisp monochrome halftone/binary overlay** using a lightweight pre-computed `<canvas>` or CSS-masked dot/binary grid (`0` and `1` glyphs rendered in `IBM Plex Mono` mapped to luminance buckets of the monochrome photo) — computed **once** on mount/image load (not a 60fps loop!).
  3. **Interaction (subtle & restrained):** On desktop pointer move across the frame, a subtle local contrast lens shifts nearby glyph opacity slightly (or switches between crisp halftone photo & binary matrix on click/toggle). Zero jitter, zero CPU burn when idle.
  4. **Accessibility & Reduced Motion:** Marked `aria-hidden="true"` when decorative (with a clean `alt` on the underlying accessible image or sibling label). Under `prefers-reduced-motion: reduce`, render a static high-contrast monochrome portrait/matrix with zero pointer animation.
  5. **Empty-content behaviour (no portrait uploaded in Sanity yet):** Render a clean, intentional architectural placeholder plate — a **generative typographic monogram matrix** using the initials `PS` formed from `0`/`1` hairline grid cells inside the exact `3:4` frame (`FIG. 01 — ARCHIVE PENDING`). Never use a fake stock photo or `placeholder-user.jpg`.

---

## 4. Navigation & Transitions

### 4.1 Header Navigation (`64px` fixed top bar)
- **Visual:** Clean opaque/translucent-free matte surface once scrolled (`bg-[var(--bg)]` with `border-b border-[var(--border)]`), transparent at scroll `y=0` with crisp readability. Zero heavy blur glassmorphism.
- **Left (cols 1–3):** Wordmark `PARAM SONI` (display 600, tight tracking) + small live status dot (`--accent`) only if configured.
- **Center/Right (desktop `md+`):** 4–5 concise single-line links in `IBM Plex Mono` uppercase `12px`:
  - `WORK` (`/projects`)
  - `ABOUT` (`/about`)
  - `CREDENTIALS` (`/credentials`)
  - `CONTACT` (`/contact`)
- **Far right:** Minimalist theme toggle (`LIGHT` / `DARK` text or crisp `Sun`/`Moon` icon, 44×44 touch target).
- **Active indicator:** Crisp `1px` `--accent` underline directly beneath the active route label (shared Framer Motion `layoutId="nav-underline"`).
- **Mobile (`< 768px`):** Wordmark left, Theme toggle + `MENU` button right. Opens a full-viewport solid `--bg` editorial index overlay with oversized numbered links (`01 WORK`, `02 ABOUT`, `03 CREDENTIALS`, `04 CONTACT`) and footer email/social links. Escape key closes and restores focus.

### 4.2 Motion System & Section Transitions
- **Global wrapper:** `<MotionConfig reducedMotion="user">` at root layout.
- **Easing curve:** Editorial deceleration `[0.22, 1, 0.36, 1]` (crisp start, settled stop — zero bounce/elasticity).
- **Permitted animations:**
  - Initial hero stagger: headline lines fade/translate `y: 16 → 0` (`0.55s`, `0.06s` stagger).
  - Below-the-fold reveals: `whileInView` with `viewport={{ once: true, amount: 'some' }}`, `y: 20 → 0`, opacity `0 → 1`, `0.5s`.
  - Hairline rule draw: optional `scaleX: 0 → 1` (`origin-left`, `0.6s`) on section divider entry.
  - Project row hover: crisp image subtle zoom (`scale(1.03)`, `0.5s`) + title accent underline + arrow translate.
  - Theme toggle: subtle `200ms` CSS color transition on surface/ink variables.
- **Explicitly forbidden:**
  - Infinite floating orbs, pulsing glows, parallax jacking, scroll-locked sections, animated gradient backgrounds, or layout-thrashing animations.
- **Reduced motion:** CSS `@media (prefers-reduced-motion: reduce)` disables all non-essential transitions and transforms.

---

## 5. Proposed Route Architecture

| Route | Purpose | Rendering | Notes |
|---|---|---|---|
| `/` | Editorial homepage (9 structured bands) | Server Component (`revalidate = 3600` + optional tag revalidation later) | Works gracefully with only `Cloud Nest` published |
| `/projects` | Full project archive with list/grid view & URL-driven pagination | Server Component | Reads `?page=` and optional `?tech=` query params; SEO metadata |
| `/projects/[slug]` | Full editorial case study per project | Server Component + `generateStaticParams` | Renders `Cloud Nest` cleanly using existing fields + optional future rich fields |
| `/about` | Personal profile, engineering approach, experience timeline, currently exploring | Server Component | Graceful layout if `siteSettings` / `experience` are still sparse |
| `/credentials` | Education, certificates, and achievements ledger | Server Component | Clean honest empty state when no credential docs exist yet |
| `/contact` | Direct email, social links, availability note (if set in Sanity) | Server Component | Copy-to-clipboard email button + `mailto:` CTA |
| `/admin` | Safe Server Component linking to Sanity Studio (`noindex`) | Server Component | Already stabilized in Phase 2 |

---

## 6. Homepage Section-by-Section Specification

### Section 1 — Hero
- **Purpose:** Establish immediate identity, role, editorial taste, and clear primary actions.
- **Visual layout:** Full-bleed asymmetric 12-column masthead. Left (cols 1–8): mono eyebrow (`INDEX 00 — PORTFOL.IO / [TAGLINE]`), oversized display `H1` (`Param Soni` stacked tightly across 1–2 lines), concise role subtitle + 1–2 sentence bio, primary CTA (`View Work →`) and secondary CTA (`Contact`). Right (cols 9–12): framed `3:4` Binary/Halftone Portrait plate (`FIG. 01`). Bottom hairline metadata bar (year, discipline, scroll cue).
- **Typography:** `--text-display` (H1), `--text-lead` (title/bio), `--text-label` (eyebrow & bottom metadata).
- **Components:** `HeroSection` (Server shell) + `BinaryPortrait` (Client leaf only for subtle pointer/toggle interaction).
- **Data required:** `siteSettings` (`name`, `title`, `bio`, `tagline`, optional `portrait`, optional `availability`).
- **Interactions:** CTA links, optional portrait mode toggle (Halftone ↔ Binary), smooth anchor scroll to Selected Work.
- **Responsive layout:**
  - Desktop (`lg+`): 8/4 split, generous top padding.
  - Tablet (`md`): 5/3 split (`8-col` grid), slightly tighter H1 scale.
  - Mobile: single column stack — eyebrow → H1 → role/bio → CTAs → compact portrait plate (`max-w-[260px]`).
- **Accessibility:** Single semantic `<h1>`, high-contrast CTAs, visible focus ring, portrait decorative `aria-hidden` or proper `alt`.
- **Empty-content behaviour:** Falls back to verified real name (`Param Soni`) and minimal factual role (`Full-Stack Developer`), never invents fake tagline typos (`SOLUTIONS ARITECH` fixed!). Portrait renders the clean `PS` binary monogram matrix plate.

### Section 2 — Selected Projects (`01 / SELECTED WORK`)
- **Purpose:** Showcase strongest work with art-directed imagery and editorial composition.
- **Visual layout:** Asymmetric editorial index rows (NOT a repetitive 3-column card grid). Each project row spans 12 columns separated by `1px` hairlines:
  - Cols 1–1: Index (`01`)
  - Cols 2–7: Large crisp `16:10` image frame (`object-cover`, `rounded-[2px]`, subtle hover scale)
  - Cols 8–12: Project title (`--text-title` / `--text-section`), concise description, mono tech list, action row (`Read Case Study →`, `Live`, `Code`). Alternating image left/right only when `≥ 2` projects exist.
- **Typography:** `--text-index`, `--text-section` / `--text-title`, `--text-body`, `--text-label`.
- **Components:** `SelectedProjects`, `ProjectFeatureRow`.
- **Data required:** `project` documents (`featured == true`, with automatic fallback to latest published projects ordered by `order asc` if 0 are flagged `featured` — ensuring **Cloud Nest** displays cleanly immediately!).
- **Interactions:** Entire image/title navigates to `/projects/[slug]`; external `Live` / `Code` links open in new tab (`rel="noopener noreferrer"`).
- **Responsive layout:** Desktop asymmetric 12-col row; Tablet 4/4 side-by-side split; Mobile stacked vertical (index → image → title → description → links).
- **Accessibility:** Semantic `<article>`, descriptive image `alt`, distinct accessible link text per action.
- **Empty-content behaviour:** If zero projects exist in Sanity at all, render a restrained single-line hairline row (`Projects are being archived.`). If only 1 project exists (`Cloud Nest`), display it as a strong featured hero case-study spread spanning the full 12 columns with a link to `/projects`.

### Section 3 — Technical Capabilities (`02 / CAPABILITIES`)
- **Purpose:** Communicate engineering breadth cleanly without cluttered pill clouds or fake percentages.
- **Visual layout:** Editorial ledger layout: Left column (cols 1–3) holds section label; right (cols 4–12) displays hairline-separated category rows (`Frontend`, `Backend & Databases`, `Languages`, `Tools & Platforms`). Each row places category name on cols 4–6 and a crisp inline comma/slash-separated or hairline-tagged list on cols 7–12.
- **Typography:** `--text-section`, `--text-label` (categories), `--text-body` (skills).
- **Components:** `CapabilitiesLedger`.
- **Data required:** `skill` documents grouped by `category`.
- **Interactions:** Pure static scannability; subtle row highlight on hover.
- **Responsive layout:** Desktop 3/9 split with inner 3/6 rows; Tablet 8-col stacked header + 2-col ledger; Mobile single column rows separated by hairlines.
- **Accessibility:** Semantic `<dl>` or grouped `<ul>` lists with clear headings.
- **Empty-content behaviour:** When 0 `skill` documents are published, **omit the homepage band entirely** (no fake skills invented!). Keep the section automatically ready to appear once real `skill` docs are published in Sanity.

### Section 4 — About Introduction (`03 / ABOUT`)
- **Purpose:** Humanize the portfolio with editorial voice, product mindset, and engineering philosophy.
- **Visual layout:** Asymmetric pull-statement layout: Left (cols 1–3) mono index label + compact stat/meta line (only if real data exists, e.g., location/degree from Sanity). Right (cols 4–11): large readable editorial statement (`--text-lead` / `--text-title`) with `max-w-[62ch]` measure + inline `More about me →` link to `/about`.
- **Typography:** `--text-index`, `--text-title` (light/regular statement), `--text-label` (CTA link).
- **Components:** `AboutIntro`.
- **Data required:** `siteSettings` (`bio`, optional `aboutSummary`, optional `location`).
- **Interactions:** Link to `/about`.
- **Responsive layout:** Desktop cols 1–3 / 4–11; Tablet/Mobile stacked with clean vertical breathing room.
- **Accessibility:** Proper heading hierarchy and readable `60–65ch` line length.
- **Empty-content behaviour:** If `siteSettings.bio` is missing, display a concise factual placeholder derived only from existing repo metadata (`Param Soni — Full-Stack Developer.`) with no invented bio claims.

### Section 5 — Experience (`04 / EXPERIENCE`)
- **Purpose:** Present chronological work history with crisp Swiss typographic alignment (no glowing timeline dots).
- **Visual layout:** Structured hairline table/ledger: each entry is a full-width row separated by `1px solid var(--border)`:
  - Cols 1–3: Date range (`tabular-nums` mono, e.g., `2025 — PRESENT`)
  - Cols 4–6: Role & Company
  - Cols 7–12: Location + concise description
- **Typography:** `--text-index` / `--text-label` (dates), `--text-title` (role), `--text-body` (description).
- **Components:** `ExperienceLedger`.
- **Data required:** `experience` documents ordered by `startDate desc`.
- **Interactions:** Static readable ledger with subtle hover border/wash.
- **Responsive layout:** Desktop 3/3/6 row; Tablet 3/5 stacked desc; Mobile clean stacked card-free block with hairline divider.
- **Accessibility:** Semantic `<ol>` in reverse chronological order with `<time>` elements.
- **Empty-content behaviour:** When 0 `experience` documents are published, **omit the homepage band completely** until real entries are added in Sanity.

### Section 6 — Education & Credentials (`05 / CREDENTIALS`)
- **Purpose:** Surface verified academic background, certifications, and notable achievements.
- **Visual layout:** Clean 2-column editorial ledger (`Education` | `Certifications & Achievements`), linking to `/credentials` for the complete list.
- **Typography:** `--text-label` (group titles), `--text-title` (credential title), `--text-sm` (issuer/date).
- **Components:** `CredentialsPreview`.
- **Data required:** Future Sanity document types (`education`, `certificate`, `achievement`) added strictly non-destructively when ready.
- **Interactions:** External verification URLs (when provided) + `View all credentials →` link to `/credentials`.
- **Responsive layout:** Desktop 2-col split inside cols 4–12; Tablet/Mobile single column stack.
- **Accessibility:** Semantic list markup with clear external link indication.
- **Empty-content behaviour:** Until real credential documents are published in Sanity, **omit the homepage band**; `/credentials` route displays a calm, honest message noting credentials are being added in Sanity.

### Section 7 — Currently Exploring (`06 / EXPLORING`)
- **Purpose:** Show active engineering curiosity and ongoing learning without claiming mastery.
- **Visual layout:** Compact single horizontal band (tinted `--surface`): Left label `CURRENTLY EXPLORING`; Right clean numbered inline list (`01`, `02`, `03`) of short topic labels + optional 1-line notes.
- **Typography:** `--text-label`, `--text-body`.
- **Components:** `CurrentlyExploring`.
- **Data required:** Optional Sanity array/document (`siteSettings.exploring[]` or future `exploration` type).
- **Interactions:** Non-interactive or optional external reference link.
- **Responsive layout:** Desktop 3/9 split; Mobile stacked vertical list.
- **Accessibility:** Semantic `<ul>`.
- **Empty-content behaviour:** Omit band entirely when empty in Sanity.

### Section 8 — Contact (`07 / CONTACT`)
- **Purpose:** Convert interest into a direct, frictionless email or social connection.
- **Visual layout:** High-impact editorial closing band separated by strong top hairline. Oversized display heading (`Let’s build something worth reading.` or concise Sanity-configurable heading), primary email CTA (`mailto:` + one-click Copy Email button with crisp feedback state), and horizontal hairline-bordered list of Sanity `socialLink` items.
- **Typography:** `--text-page` / `--text-display` (scaled down), `--text-lead`, `--text-label`.
- **Components:** `ContactBand`, `CopyEmailButton` (tiny Client leaf).
- **Data required:** `siteSettings.email` (fallback `paramsoni.me@gmail.com` already present in repo), `socialLink[]`.
- **Interactions:** Copy email to clipboard (`Copied`), open `mailto:`, external social links.
- **Responsive layout:** Desktop asymmetric 8/4 split; Mobile stacked full-width primary CTA.
- **Accessibility:** Live region (`aria-live="polite"`) announcing email copied confirmation; accessible labels on all external links.
- **Empty-content behaviour:** If no `socialLink` documents exist yet, show the verified GitHub link (`https://github.com/paramsoni99` from `app/page.tsx`) and email action only (never the broken generic `https://linkedin.com` placeholder!).

### Section 9 — Footer
- **Purpose:** Quiet, grounded typographic colophon anchoring every route.
- **Visual layout:** 3-zone hairline-topped row (`py-10`):
  - Left: `© [YEAR] Param Soni`
  - Center: Quick route index (`Work`, `About`, `Credentials`, `Contact`)
  - Right: `Back to top ↑` + verified external links (from Sanity when available)
- **Typography:** `--text-label` mono (`12px`).
- **Components:** `Footer` (Server Component).
- **Data required:** `siteSettings.name`, `socialLink[]`.
- **Interactions:** Route navigation, smooth scroll to top.
- **Responsive layout:** Desktop 3-column row; Mobile cleanly stacked left-aligned list.
- **Accessibility:** Semantic `<footer>` with `<nav aria-label="Footer navigation">`.
- **Empty-content behaviour:** Always renders cleanly with copyright and route links.

---

## 7. Wireframe Descriptions (Desktop / Tablet / Mobile)

### Homepage — Desktop (12-Column Grid, `1280px–1440px`)
```text
+----------------------------------------------------------------------+
| PARAM SONI                         WORK  ABOUT  CREDENTIALS  CONTACT | [☀]
+----------------------------------------------------------------------+
| INDEX 00 / PORTFOLIO                          +--------------------+ |
|                                               | :: 0101101010 ::   | |
| PARAM                                         | :: 1011001011 ::   | |
| SONI                                          | :: 0010110100 ::   | |
|                                               | :: [PORTRAIT] ::   | |
| Full-Stack Developer                          +--------------------+ |
| Concise bio statement (max 52ch)              FIG. 01 — PARAM SONI   |
| [ VIEW WORK → ]   [ CONTACT ]                                        |
+----------------------------------------------------------------------+
| 01 / SELECTED WORK                                                   |
| -------------------------------------------------------------------- |
| 01   +----------------------------+   CLOUD NEST                     |
|      |      16:10 Project Img     |   Description...                 |
|      +----------------------------+   Next.js / TypeScript / ...     |
|                                       Read Case Study →  Live  Code  |
+----------------------------------------------------------------------+
| 02 / CAPABILITIES   (omitted gracefully until Sanity skills exist)   |
| -------------------------------------------------------------------- |
|                     Frontend          React / Next.js / TypeScript   |
|                     Backend           Node.js / ...                  |
+----------------------------------------------------------------------+
| 03 / ABOUT                                                           |
|                     Editorial introduction statement (cols 4–11)     |
|                     More about me →                                  |
+----------------------------------------------------------------------+
| 04 / EXPERIENCE     (omitted gracefully until Sanity entries exist)  |
+----------------------------------------------------------------------+
| 05 / CREDENTIALS    (omitted gracefully until Sanity entries exist)  |
+----------------------------------------------------------------------+
| 07 / CONTACT                                                         |
| Let's work together.                          [ SEND EMAIL → ]       |
| paramsoni.me@gmail.com  [Copy]                GitHub / ...           |
+----------------------------------------------------------------------+
| © 2026 PARAM SONI      WORK · ABOUT · CREDENTIALS       BACK TO TOP ↑|
+----------------------------------------------------------------------+
```

### Homepage — Tablet (8-Column Grid, `768px–1023px`)
```text
+--------------------------------------------------+
| PARAM SONI             WORK ABOUT CRED CONTACT ☀ |
+--------------------------------------------------+
| INDEX 00 / PORTFOLIO            +--------------+ |
| PARAM SONI                      | [PORTRAIT]   | |
| Full-Stack Developer            |   3:4 frame  | |
| [ VIEW WORK → ]  [ CONTACT ]    +--------------+ |
+--------------------------------------------------+
| 01 / SELECTED WORK                               |
| ------------------------------------------------ |
| +--------------------+  CLOUD NEST               |
| |   16:10 Project    |  Description & tech       |
| +--------------------+  Case Study →  Live  Code |
+--------------------------------------------------+
| 03 / ABOUT (stacked header, full-width statement)|
| 07 / CONTACT (stacked heading + inline CTAs)     |
| Footer (2-row wrapped clean colophon)            |
+--------------------------------------------------+
```

### Homepage — Mobile (4-Column Grid, `320px–767px`)
```text
+----------------------------+
| PARAM SONI       ☀  [MENU] |
+----------------------------+
| INDEX 00 / PORTFOLIO       |
| PARAM                      |
| SONI                       |
| Full-Stack Developer       |
| Short bio line.            |
| [ VIEW WORK → ]            |
| [ CONTACT ]                |
| +--------------------+     |
| | [BINARY PORTRAIT]  |     |
| +--------------------+     |
| FIG. 01 — PARAM SONI       |
+----------------------------+
| 01 / SELECTED WORK         |
| 01                         |
| +------------------------+ |
| |   16:10 Project Img    | |
| +------------------------+ |
| CLOUD NEST                 |
| Description...             |
| Read Case Study →          |
| Live   Code                |
+----------------------------+
| 03 / ABOUT                 |
| Editorial statement...     |
| More about me →            |
+----------------------------+
| 07 / CONTACT               |
| Let's work together.       |
| [ SEND EMAIL → ]           |
| Copy email · GitHub        |
+----------------------------+
| © 2026 PARAM SONI          |
| WORK · ABOUT · CONTACT     |
| BACK TO TOP ↑              |
+----------------------------+
```

---

## 8. Component Hierarchy & Proposed Folder Structure

```text
app/
├── layout.tsx                 # Fonts (Bricolage, IBM Plex Sans/Mono), ThemeProvider, MotionConfig
├── globals.css                # Editorial tokens (light/dark), hairline utilities, reduced-motion CSS
├── page.tsx                   # Homepage (Server Component, 9 editorial bands)
├── sitemap.ts                 # Dynamic sitemap including /projects/[slug]
├── robots.ts                  # Robots rules (disallow /admin)
├── projects/
│   ├── page.tsx               # Archive (Server Component, URL pagination & tech filter)
│   └── [slug]/page.tsx        # Case study detail page (Server Component)
├── about/page.tsx             # Profile, approach, experience, exploring
├── credentials/page.tsx       # Education, certificates, achievements
├── contact/page.tsx           # Direct contact & social links
└── admin/page.tsx             # Safe Sanity Studio link page (noindex)

components/
├── layout/
│   ├── SiteHeader.tsx         # Fixed editorial header + theme toggle (Client leaf)
│   ├── MobileMenu.tsx         # Full-screen numbered mobile index overlay
│   ├── SiteFooter.tsx         # Colophon footer (Server)
│   └── SectionShell.tsx       # Shared 12-col hairline + mono index wrapper (Server)
├── home/
│   ├── HeroSection.tsx        # Asymmetric masthead (Server)
│   ├── BinaryPortrait.tsx     # Halftone/binary portrait plate + PS monogram fallback (Client)
│   ├── SelectedProjects.tsx   # Asymmetric featured project rows (Server)
│   ├── CapabilitiesLedger.tsx # Hairline skill rows (Server)
│   ├── AboutIntro.tsx         # Editorial statement band (Server)
│   ├── ExperienceLedger.tsx   # Chronological work table (Server)
│   ├── CredentialsPreview.tsx # Education/certs preview (Server)
│   ├── CurrentlyExploring.tsx # Compact active learning band (Server)
│   └── ContactBand.tsx        # Closing CTA band (Server)
├── projects/
│   ├── ProjectFeatureRow.tsx  # Homepage/archive editorial row (Server)
│   ├── ProjectArchiveGrid.tsx # Archive list/pagination controls (Server)
│   └── CaseStudyLayout.tsx    # Full /projects/[slug] narrative layout (Server)
├── shared/
│   ├── CopyEmailButton.tsx    # Clipboard button with aria-live state (Client)
│   ├── Reveal.tsx             # Subtle Framer Motion viewport reveal wrapper (Client)
│   ├── ThemeToggle.tsx        # Hydration-safe light/dark switch (Client)
│   └── theme-provider.tsx     # Existing next-themes wrapper
└── ui/                        # Retained scaffold (untouched until verified removal)

lib/
├── sanity.ts                  # Typed client, urlFor, image config
├── queries.ts                 # Single source of truth for all GROQ queries
├── types.ts                   # Shared TypeScript interfaces matching Sanity schemas
└── utils.ts                   # cn() helper & date formatting
```

---

## 9. Next Implementation Alignment Notes
- Update `next.config.mjs` to add `images.remotePatterns` for `cdn.sanity.io` when implementing the image presentation layer.
- Fix existing `lib/sanity.ts` query drift (`experience.current`, `siteSettings.tagline`, remove non-existent `siteSettings.social`).
- Keep `Cloud Nest` (`_id: 2086fe28-6c76-4580-9348-85943fc90453`) completely intact; homepage Selected Projects will gracefully show it even while `featured` is `false` until updated in Sanity.
