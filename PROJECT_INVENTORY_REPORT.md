# Project Inventory Report — Phase 12

Date: 2026-12-25  
Sanity Project: `defmz74r` (`production`)  
GitHub Audited: `https://github.com/paramsoni99` (`24` public repositories)  
Live Deployment: `https://paramsoni.vercel.app`

> **Safety & Integrity Confirmation:** Zero commits, merges, pushes, or deployments were performed. `Cloud Nest` (`2086fe28-6c76-4580-9348-85943fc90453`) remains published and completely untouched. Zero duplicate documents were created, zero screenshots were fabricated, and no project lacking mandatory `mainImage` was forced-published bypassing Sanity schema validation.

---

## 1. Complete Sanity Project Inventory (`11` total records)

| # | Title | Sanity Document ID | Slug | Status | Category | Dev Status | Featured | `mainImage` | Live URL Check |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Cloud Nest** | `2086fe28-6c76-4580-9348-85943fc90453` | `cloud-nest` | **Published** *(preserved)* | *(unset)* | *(unset)* | `false` | Present | `200 OK` (`cloudnest-gold.vercel.app`) |
| 2 | Quantum ML for Fraud Detection (VQC) | `drafts.proj-quantum-fraud-detection` | `quantum-fraud-detection` | Draft *(Phase 8.6)* | `ai-ml` | `completed` | `false` | **Missing** | Fetch failed (`qml-tpp.streamlit.app`) |
| 3 | MediAssist AI — Medical Assistant Platform | `drafts.proj-mediassist-ai` | `mediassist-ai` | Draft *(Phase 8.6)* | `full-stack` | `completed` | `false` | **Missing** | `200 OK` (`medi-assist-one.vercel.app`) |
| 4 | EventSphere — Event Management Platform | `drafts.proj-eventsphere` | `eventsphere` | Draft *(Phase 8.6)* | `full-stack` | `in-progress` | `false` | **Missing** | Conflict (`event-sphere-lac.vercel.app` `200` vs old preview `404`; omitted) |
| 5 | DNA Data Storage Simulation | `drafts.proj-dna-storage-sim` | `dna-data-storage-simulation` | Draft *(Phase 8.6)* | `academic` | `completed` | `false` | **Missing** | None |
| 6 | **Nova Air (AirCrewOps)** | `drafts.proj-nova-air` | `nova-air-aircrewops` | **New Draft** *(Phase 12)* | `systems` | `in-progress` | `false` | **Missing** | None |
| 7 | **ASL Sign Language Recognition** | `drafts.proj-es-asl-sign-lang` | `asl-sign-language-recognition` | **New Draft** *(Phase 12)* | `ai-ml` | `prototype` | `false` | **Missing** | None |
| 8 | **myStudySpace** | `drafts.proj-mystudyspace` | `mystudyspace` | **New Draft** *(Phase 12)* | `web-app` | `completed` | `false` | **Missing** | `200 OK` (`my-study-space-sepia.vercel.app`) |
| 9 | **AutoVista Rentals** | `drafts.proj-autovista-rentals` | `autovista-rentals` | **New Draft** *(Phase 12)* | `frontend` | `prototype` | `false` | **Missing** | `200 OK` (`autovista-rentals.netlify.app`) |
| 10 | **Studio Ashoka** | `drafts.proj-studio-ashoka` | `studio-ashoka` | **New Draft** *(Phase 12)* | `frontend` | `completed` | `false` | **Missing** | `200 OK` (`studioashoka.vercel.app`) |
| 11 | **LiveSmart** | `drafts.proj-livesmart` | `livesmart-posture-assistant` | **New Draft** *(Phase 12)* | `ai-ml` | `prototype` | `false` | **Missing** | None |

---

## 2. Investigation of Requested Projects Not Found in Public Repos

These 4 projects could **not** be verified against any public repository on `github.com/paramsoni99` and were **NOT** created as Sanity drafts (no fabricated repos, details, or metrics):

| Project | Investigation Result | Action Taken |
|---|---|---|
| **Pink Quantum ML** | No public repo named or referencing "Pink Quantum ML". `Quantum-ML-for-Anomaly-Fraud-Detection` README contains no mention of "Pink". Not assumed identical. | Skipped — pending clarification (private repo, working title, or separate study?) |
| **ASTRAEA (`SIH26162`)** | `github.com/paramsoni99/HexaHackers` returned HTTP `404`; not in public repos. | Skipped — pending public repo / attribution / contribution verification |
| **SkillSwap** | No matching public repository found. | Skipped — pending repo URL or documentation |
| **Flora Foundation EPICS** | No matching public repository found. | Skipped — pending repo URL or documentation |

### Other Public GitHub Repos Reviewed & Excluded from Drafts
- **Forks:** `langchainjs`, `n8n`
- **This portfolio / profile / old site:** `paramsoni`, `paramsoni99`, `paramsoni9339.github.io`
- **WIP / basic / test repos:** `mediparse` (`-working on it-`), `bonsai-tree` (`-working on it-`), `java-basic-project`, `sportz-core` (contains committed `node_modules`), `skyhigh-focus` (no README/live URL), `venexus-test`, `Mumbai-Hacks-24` (basic static HTML)
- **Optional candidate (excluded due to missing README/context):** `aabharanshringar` (live `200 OK` at `https://aabharanshringar.vercel.app`, no README or description)

---

## 3. Recommended Featured Projects (Manual Approval Needed in Studio)

Once genuine `mainImage` screenshots are uploaded and the drafts are published, consider toggling `featured: true` on **3 strong, diverse projects**:
1. **Cloud Nest** *(already published, has `mainImage`)* — full-stack cloud storage & file management (`Next.js`, `TypeScript`, `Appwrite`).
2. **Nova Air (AirCrewOps)** — strong systems & algorithms engineering (`FastAPI`, custom `B-Tree` / `Graph` / `RB Interval Tree` / `Priority Queue` / `Hash Table`, WebSockets, React).
3. **Quantum ML for Fraud Detection (VQC)** *(or **MediAssist AI**)* — distinctive AI/Quantum ML research showcase (or full-stack AI prototype).

*(No `featured` flags were changed automatically.)*

---

## 4. Publishing Blocker & Missing Assets

- **Why the 10 draft projects remain drafts:** `sanity/schemas/project.ts` enforces `mainImage: validation: (Rule) => Rule.required()`. Per policy, we did **not** bypass schema validation or fabricate/generate mock screenshots.
- **Note on client images inside repos:** `studioashoka` contains client photography, `autovista-rentals` contains car/GLB assets, and `myStudySpace`/`medi-assist` only contain `placeholder*.png` assets. Real UI screenshots should be captured and uploaded into each draft's **Main Image** field in Studio.

---

## 5. Files Created / Modified in Phase 12

- **Modified:**
  - `sanity/schemas/project.ts` — added additive category choices (`web-app`, `quantum-ml`, `systems`, `academic` relabeled `Academic / Hackathon`) and status choices (`prototype`, `research`, `academic`).
  - `lib/types.ts` — expanded `Project['status']` union to match schema.
  - `components/projects/ArchiveFilters.tsx` — uses shared `formatProjectCategory`.
  - `components/projects/ArchiveProjectCard.tsx` — uses shared category/status labels + designed `ProjectPlaceholderPlate` fallback.
  - `components/home/SelectedProjects.tsx` — uses shared category label + `ProjectPlaceholderPlate` fallback.
  - `app/projects/[slug]/page.tsx` — uses shared category/status labels, `Collaborators` label, and `ProjectPlaceholderPlate` fallback.
  - `PORTFOLIO_CONTEXT.md` — updated `# rewamp`.
- **Created:**
  - `lib/project-labels.ts` — shared human-readable category/status formatters.
  - `components/projects/ProjectPlaceholderPlate.tsx` — editorial corner-tick fallback plate when a project has no `mainImage`.
  - `PROJECT_INVENTORY_REPORT.md` — this report.

---

## 6. Manual Actions Remaining

1. Run `pnpm exec sanity deploy` to push the updated `project` category/status options to `param-dev`.
2. Capture and upload genuine `16:10` screenshots into `mainImage` for each of the 10 draft projects you want published in Sanity Studio (`https://param-dev.sanity.studio`), adjust `liveUrl` for Quantum ML / EventSphere, and click **Publish**.
3. Confirm whether **Pink Quantum ML**, **ASTRAEA (`SIH26162`)**, **SkillSwap**, and **Flora Foundation EPICS** have private/alternate repositories to inspect.
4. Choose your 3 featured projects and toggle `featured: true` in Studio.
5. Configure `SANITY_REVALIDATE_SECRET` + Sanity webhook (see `FINAL_QA_REPORT.md` Section 11) so newly published projects appear live on `https://paramsoni.vercel.app` automatically without redeploying.
6. Review, commit, and push your local changes manually when ready.
