# Portfolio Content Review — Phase 8.5

Date: 2026-12-24  
Sanity Project: `defmz74r` (`production`)  
Status: **26 Draft Documents Created (`drafts.*`) — Pending Your Review & Publish in Sanity Studio**

> **Safety Guarantee:** Zero published documents were overwritten or deleted. Your published `siteSettings` (including your uploaded portrait) and `Cloud Nest` (`2086fe28-6c76-4580-9348-85943fc90453`, `featured: false`) remain completely untouched.

---

## 1. Summary of Drafts Prepared (`26` total)

### A. Site Settings Draft (`drafts.siteSettings`)
Preserves existing published `name`, `title`, and `profileImage` (`image-e841c6d5f07fab311e62b4e8ade718803f875a29-721x721-jpg`) and adds:
- `location`: `Mumbai, Maharashtra, India`
- `linkedinUrl`: `https://www.linkedin.com/in/param-soni-me/`
- `githubUrl`: `https://github.com/paramsoni99`
- `tagline`: `Information Technology & Software Engineering`
- `introduction`: concise 1-sentence intro highlighting B.Tech IT at MPSTME and your verified interest areas.
- `bio` & `about` (Portable Text): factual overview of your degree, student leadership, frontend contribution, volunteering, and Google Student Ambassador work.
- `currentlyExploring`: 4 items — **Cloud Computing**, **Artificial Intelligence & AI Agents**, **Cybersecurity**, **Creative Technology & UI/UX**.

### B. Work & Leadership Experience Drafts (`8` documents)
| Draft ID | Role (`title`) | Organization (`company`) | Dates | Location / Type |
|---|---|---|---|---|
| `drafts.exp-msc-executive` | Executive | Microsoft Students Club, MPSTME | Jun 2024 – May 2025 | Hybrid |
| `drafts.exp-msc-subhead` | Sub Head (UI/UX – Digital Creatives) | Microsoft Students Club, MPSTME | Jun 2025 – Sep 2025 | Hybrid |
| `drafts.exp-msc-head` | Head (UI/UX – Digital Creatives) | Microsoft Students Club, MPSTME | Sep 2025 – Jun 2026 | Hybrid |
| `drafts.exp-social-conclave` | Sub Head | Social Conclave | Nov 2024 – Aug 2025 | Mumbai · Hybrid (`full-time` per LinkedIn screenshot) |
| `drafts.exp-digital-creatives` | Sub Head | Digital Creatives (Student Council Social Impact Committee) | Aug 2024 – Aug 2025 | Mumbai · On-site |
| `drafts.exp-nmims-frontend` | Frontend Developer | SVKM's NMIMS | Aug 2024 – Dec 2024 | Mumbai · On-site |
| `drafts.exp-idf-volunteer` | Student Volunteer — Community Service | Indian Development Foundation | Jun 2025 – Jul 2025 | `volunteer` |
| `drafts.exp-google-gsa` | Google Student Ambassador — Gemini AI | Google | Sep 2025 – Dec 2025 | GSAP 2025 (Top 10 in India) |

### C. Education Draft (`1` document)
- `drafts.edu-nmims-btech-it`:
  - `institution`: `SVKM's NMIMS Mukesh Patel School of Technology Management & Engineering`
  - `degree`: `Bachelor of Technology (B.Tech)`
  - `field`: `Information Technology`
  - `startDate` / `endDate`: `2022-07-01` to `2028-05-01` (`current: true`)

### D. Certifications Drafts (`4` documents)
- `drafts.cert-mckinsey-forward`: `McKinsey Forward Program` — `McKinsey & Company` (`2025-12-01`) + 10-week program description
- `drafts.cert-bloomberg-finance`: `Bloomberg Finance Fundamentals` — `Bloomberg` (`2025-02-01`)
- `drafts.cert-amd-ai-agents`: `AI Agents 101: Building AI Agents with MCP and Open-Source Inference` — `AMD` (`2026-05-01`)
- `drafts.cert-deloitte-forage`: `Deloitte Australia — Data Analytics Job Simulation` — `Deloitte Australia (via Forage)` (`2025-12-01`)

### E. Achievement Draft (`1` document)
- `drafts.ach-google-top10-gsa`: `Top 10 Google Student Ambassador — India` — `Google — GSAP 2025` (`2025-12-01`, `category: recognition`). Preserves the factual distinction between Top 10 selection and the AI Film Festival Dubai invitation.

### F. Verified Skills Drafts (`9` documents, no fabricated proficiency)
| Category | Skills |
|---|---|
| Programming Languages (`languages`) | `Python`, `C++`, `JavaScript` |
| Web Development (`web-development`) | `Web Development`, `HTML5`, `CSS` |
| Tools & Platforms (`tools`) | `XAMPP` |
| Design & Creative Tools (`design`) | `Adobe Creative Suite`, `Graphic Design` |

*(Note: `sanity/schemas/profile.ts` and `CapabilitiesLedger.tsx` were updated to support `web-development`, `cloud-ai`, and `design` categories cleanly alongside the existing categories.)*

### G. Social Links Drafts (`2` documents)
- `drafts.social-linkedin`: `https://www.linkedin.com/in/param-soni-me/`
- `drafts.social-github`: `https://github.com/paramsoni99`

---

## 2. GitHub Public Repository Cross-Check (Read-Only)

Verified against public GitHub API (`https://github.com/paramsoni99`) — **no duplicate or new project documents were created**:

| Repository | Live URL | Observed Languages | Ownership / Collaboration |
|---|---|---|---|
| `cloudnest` *(already in Sanity)* | `https://cloudnest-gold.vercel.app` | TypeScript, CSS, JavaScript | Collaborative ("made by Twisha Patel, Param Soni") |
| `myStudySpace` | `https://my-study-space-sepia.vercel.app` | TypeScript, CSS, JavaScript | `paramsoni99` |
| `Quantum-ML-for-Anomaly-Fraud-Detection` | `https://qml-tpp.streamlit.app` | Jupyter Notebook, Python | Collaborative ("made by- Twisha Patel, Param Soni") |
| `medi-assist` | `https://medi-assist-one.vercel.app` | TypeScript, JavaScript, CSS | Collaborative ("by Twisha Patel, Param Soni, Krish Mody") |

### Technologies Used in Projects vs. Claimed Skills
The 9 `skill` drafts strictly contain skills explicitly visible in your LinkedIn screenshots or role descriptions. Project repositories also use **TypeScript**, **React**, **Next.js**, **Tailwind CSS**, **Node.js**, **Appwrite**, and **Jupyter Notebook** — add any of these in Sanity Studio under **Skills** only if you wish to claim them explicitly.

---

## 3. Items Requiring Your Verification Before Publishing

1. **Truncated descriptions (incomplete in supplied screenshots):**
   - `Social Conclave` (`drafts.exp-social-conclave`): ends after *"addressing socio-economic issues."* (`"I lead a team..."` was truncated — expand in Studio if desired).
   - `Indian Development Foundation` (`drafts.exp-idf-volunteer`): ends after *"smart study tips."* (rest truncated — expand in Studio if desired).
2. **`Social Conclave` employment type:** Recorded as `full-time` per your LinkedIn profile note; switch to `volunteer` or leave unset if you prefer not to label a student committee role as full-time.
3. **Education exact months:** Sanity `date` fields use `YYYY-MM-DD`, so `2022–2028` was entered as `2022-07-01` and `2028-05-01` (`current: true`). Adjust the months in Studio if needed.
4. **Missing optional fields (not invented):**
   - `siteSettings.email` (needed for Contact page/CTA)
   - `siteSettings.resumePdf` (upload your resume PDF)
   - `siteSettings.availability` / `seoTitle` / `seoDescription` / `ogImage`
   - `certificate.credentialUrl`, `credentialId`, and `certificateFile` / `certificateImage`
   - `achievement.proofUrl`
   - `experience` logos/URLs (if desired)
5. **Cloud Nest (`2086fe28-6c76-4580-9348-85943fc90453`):** Left `featured: false` and untouched. Toggle `featured` ON in Studio only when you want it highlighted on the homepage.

---

## 4. How to Review & Publish in Sanity Studio

1. If you updated the skill/certificate schemas locally, deploy the Studio schema first:
   ```bash
   pnpm exec sanity deploy
   ```
   *(Or run `pnpm exec sanity dev` locally.)*
2. Open Studio (`https://param-dev.sanity.studio` or `http://localhost:3333`).
3. Review **Site Settings** (already shows your draft changes on top of your existing portrait) and click **Publish** when satisfied.
4. Open each draft under **Work Experience**, **Education**, **Certifications**, **Achievements**, **Skills**, and **Social Links**, verify details, and click **Publish**.
