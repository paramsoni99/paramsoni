# CMS Setup Guide — Param Soni Portfolio V2

This guide explains how to access Sanity Studio, manage every document type, upload media (profile portrait and resume PDF), control featured projects, and deploy Studio schema updates to your existing hosted Studio.

- **Sanity Project ID:** `defmz74r`
- **Dataset:** `production`
- **Existing Studio:** `param-dev` (`https://param-dev.sanity.studio`)
- **Console:** `https://www.sanity.io/manage/project/defmz74r`
- **Existing preserved project:** `Cloud Nest` (`_id: 2086fe28-6c76-4580-9348-85943fc90453`)

---

## 1. Accessing Sanity Studio

### Hosted Studio
Open your deployed Studio URL (or visit `/admin` on the portfolio site):
- `https://param-dev.sanity.studio`

Sign in with the Sanity account that owns or has editor access to project `defmz74r`.

### Local Studio
To run Studio locally without deploying:
```bash
pnpm exec sanity dev
```
Studio opens at `http://localhost:3333`.

---

## 2. Document Types & Content Editing

All schemas live in `sanity/schemas/` and are registered in `sanity/schema.ts`:

| Document Type | Schema File | Purpose |
|---|---|---|
| `siteSettings` (singleton) | `sanity/schemas/settings.ts` | Global identity, bio, portrait, resume, contact, exploring, SEO defaults |
| `project` | `sanity/schemas/project.ts` | Portfolio projects and optional rich case-study content |
| `skill` | `sanity/schemas/profile.ts` | Technical skills with optional logo, URL, order, and project references |
| `experience` | `sanity/schemas/profile.ts` | Work experience timeline entries with optional responsibilities/achievements |
| `education` | `sanity/schemas/credentials.ts` | Academic degrees and institutions |
| `certificate` | `sanity/schemas/credentials.ts` | Certifications with issuer, verification URL, credential ID, file/image |
| `achievement` | `sanity/schemas/credentials.ts` | Hackathons, awards, competitions, recognitions, publications |
| `socialLink` | `sanity/schemas/settings.ts` | External social links with platform, URL, label, and display order |

---

## 3. Updating Site Settings (Singleton)

1. In Sanity Studio, click **Site Settings** at the top of the left sidebar (singleton document with ID `siteSettings`).
2. Fill in the tabs as needed:
   - **Identity:** Full Name, Professional Headline, Tagline (short eyebrow text), Hero Introduction, plain-text Bio, and Rich Text About content (for `/about`).
   - **Media & Resume:** Upload your **Profile Image (Portrait)** and **Resume PDF**.
   - **Contact & Socials:** Email Address, Location, Availability Status (`open`, `freelance`, `unavailable`, `hidden`), Availability Note, GitHub URL, LinkedIn URL, and Other Social URLs.
   - **Currently Exploring:** Add topics you are actively learning (topic, optional short note, optional reference URL).
   - **SEO Defaults:** Default SEO Title (max 70 chars), Description (max 160 chars), and OG sharing image.
3. Click **Publish**.

> **Tip:** All new fields are optional. Empty sections are omitted cleanly on the public portfolio without inventing fake data.

---

## 4. Uploading Your Profile Image & Resume PDF

### Profile Image (Binary / Halftone Portrait)
1. Go to **Site Settings → Media & Resume → Profile Image (Portrait)**.
2. Upload a clear, high-contrast headshot or portrait photo (portrait `3:4` framing works best).
3. Use the **hotspot** circle in Sanity to center your face.
4. Add descriptive **Alt Text**.
5. Click **Publish**.

### Resume PDF
1. Go to **Site Settings → Media & Resume → Resume PDF**.
2. Upload your `.pdf` file.
3. Click **Publish**. The GROQ query automatically exposes it as `resumeUrl`.

---

## 5. Managing Projects & Featured Status

1. Open **Projects** in Sanity Studio.
2. **Existing project:** `Cloud Nest` is already published (`_id: 2086fe28-6c76-4580-9348-85943fc90453`). All existing fields (`title`, `slug`, `description`, `mainImage`, `technologies`, `liveUrl`, `githubUrl`, `featured`, `order`) remain compatible.
3. **Editing / adding case-study details (optional):**
   - **Core:** Short Summary (concise 1-2 lines), Title, Slug, Description.
   - **Metadata & Timeline:** Category, Status, Role, Team Info, Start/End Dates, Technologies.
   - **Case Study:** Problem Statement, Solution, Key Features, Technical Approach, Architecture, Technical Decisions (decision + rationale), Challenges & Learnings, Outcomes.
   - **Media:** Main Image (with hotspot & alt text), Project Gallery (multiple images with alt/caption), Demo Video URL.
   - **Links & Visibility:** Live URL, GitHub URL, **Featured Project**, **Display Order** (lower numbers appear first), and **Case Study Page Visible** (defaults to `true`).
4. **Featuring a project on the homepage:**
   - Toggle **Featured Project** to `ON` and set **Display Order** (e.g., `1`, `2`, `3`).
   - Click **Publish**.

---

## 6. Adding Skills, Experience, Credentials & Social Links

- **Skills:** Add Name, Category (`frontend`, `backend`, `languages`, `tools`), optional Logo, Official URL, Description, Display Order, Related Projects (reference picker), and Featured flag.
- **Work Experience:** Add Role (`title`), Organization (`company`), Start Date, End Date (hidden when **Currently Working Here** is checked), Location, Employment Type, Description, Responsibilities, Achievements, and External Link.
- **Education:** Add Institution, Degree, Field, Start/End Dates, Currently Enrolled toggle, Description, and Institution Website.
- **Certifications:** Add Name, Issuer, Issue Date, optional Expiration Date, Credential URL, Credential ID, Certificate PDF/Image, and Display Order.
- **Achievements:** Add Title, Organization/Event, Date, Award Category, Description, Proof URL, Image, and Display Order.
- **Social Links:** Add Platform, URL, optional custom Display Label, Icon Name, and Display Order.

---

## 7. Validating & Deploying Studio Schema Updates

### Validate schemas locally (read-only)
```bash
pnpm exec sanity schema validate
```

### Deploy updates to your existing hosted Studio (`param-dev`)
> **Do not run automatically without review.** When you are ready to push the expanded schemas to your existing hosted Sanity Studio, run:

```bash
pnpm exec sanity deploy
```

When prompted, confirm deploying to your existing Studio (`param-dev`) on project `defmz74r` / dataset `production`.

---

## 8. Query & TypeScript Reference

- **GROQ queries:** [lib/queries.ts](lib/queries.ts) (re-exported from [lib/sanity.ts](lib/sanity.ts))
- **TypeScript interfaces:** [lib/types.ts](lib/types.ts)
- **Public Sanity client:** [lib/sanity.ts](lib/sanity.ts) (anonymous read-only; no private tokens exposed to browser code)
