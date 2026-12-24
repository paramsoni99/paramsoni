# Project Content Review — Phase 8.6

Date: 2026-12-24  
Sanity Project: `defmz74r` (`production`)  
Status: **4 New Project Drafts Created (`drafts.*`) — Pending Images, Review & Publish in Studio**

> **Preservation Guarantee:** Existing published project **Cloud Nest** (`_id: 2086fe28-6c76-4580-9348-85943fc90453`, `slug: cloud-nest`, `featured: false`, `order: 1`) was not modified, duplicated, or marked featured. Zero projects were published automatically.

---

## 1. Existing Published Project (Untouched)

- **Title:** Cloud Nest
- **Document ID:** `2086fe28-6c76-4580-9348-85943fc90453`
- **Slug:** `cloud-nest`
- **Repository:** `https://github.com/paramsoni99/cloudnest`
- **Live URL:** `https://cloudnest-gold.vercel.app`
- **Status:** Published (`featured: false`, `order: 1`)

---

## 2. Draft Projects Created (`4` total)

### A. Quantum Machine Learning for Fraud Detection using an Improved Variational Quantum Classifier (VQC)
- **Draft ID:** `drafts.proj-quantum-fraud-detection`
- **Slug:** `quantum-fraud-detection`
- **Category:** `ai-ml` (Artificial Intelligence / Quantum Machine Learning)
- **Featured / Order:** `featured: false`, `order: 2`
- **Team Attribution:** Collaborative — Twisha Patel and Param Soni (verified from GitHub repo description)
- **Repository:** `https://github.com/paramsoni99/Quantum-ML-for-Anomaly-Fraud-Detection`
- **Summary:** Experimental QML study comparing a classical Logistic Regression baseline with a 6-qubit Variational Quantum Classifier (PennyLane) for imbalanced financial fraud detection.
- **Confirmed Technologies (from `requirements.txt` & `app.py`):** `Python 3.12`, `PennyLane`, `PennyLane-Qiskit`, `Scikit-learn`, `PyTorch`, `Pandas`, `NumPy`, `Matplotlib`, `Seaborn`, `Streamlit`, `Joblib`.
- **Verified Implementation:** `app.py` / `pro-app.py` Streamlit interface loading `pca.pkl`, `scaler.pkl`, `best_params.pkl`, `threshold.pkl`, executing a 6-qubit `default.qubit` QNode (`RY`/`RZ` angle embedding + `StronglyEntanglingLayers`), plus 4 training/EDA notebooks (`notebooks/01_data_exploration.ipynb`, `02_qml.ipynb`, `03_ent-ps.ipynb`, `03_qml_v3.ipynb`).
- **README-Reported vs. Independently Verified:**
  - Dataset scale (1,000,000 transactions) and model metrics (Logistic Regression `71.53%` acc / `0.7090` F1 vs. VQC `76.00%` acc / `0.7261` precision / `0.8350` recall / `0.7767` F1 — a `6.77` percentage-point F1 difference) are explicitly labeled as README-reported experimental results, not independently re-executed benchmarks or general quantum advantage claims.
- **Unavailable / Unverified Live URL:** `https://qml-tpp.streamlit.app/` failed an HTTP fetch check (`ERR: fetch failed`) in this environment, so `liveUrl` was left empty on the draft. Verify/wake the Streamlit app and paste the URL in Studio if live.
- **Missing Assets:** `mainImage` (required before Publishing) and optional `gallery` screenshots.

### B. MediAssist AI — Medical Assistant Platform
- **Draft ID:** `drafts.proj-mediassist-ai`
- **Slug:** `mediassist-ai`
- **Category:** `full-stack`
- **Featured / Order:** `featured: false`, `order: 3`
- **Team Attribution:** Collaborative — Twisha Patel, Param Soni, and Krish Mody (verified from GitHub repo description)
- **Repository:** `https://github.com/paramsoni99/medi-assist`
- **Live URL (Verified `200 OK`):** `https://medi-assist-one.vercel.app/`
- **Summary:** Collaborative prototype web platform combining a Gemini-powered health chat UI, OpenStreetMap SOS view, appointment API routes, and patient profile/report tools.
- **Confirmed Technologies (from `package.json` & `lib/`):** `Next.js 14` (`14.2.16`), `React 18`, `TypeScript`, `Tailwind CSS`, `Radix UI`, `Google Gemini API` (`@google/generative-ai`), `OpenStreetMap`, `Appwrite`.
- **Verified Implementation:** App Router API routes (`/api/appointments`, `/api/chat`, `/api/report-analyzer`, `/api/symptom-checker`), `lib/appwrite.ts`, `lib/google-ai.ts`, `components/sos-emergency-map.tsx`, `components/payment-integration.tsx`, plus Jest and Playwright test files (`__tests__/`, `tests/e2e/`).
- **Unverified / Prototype Caveats Preserved:** Described strictly as a prototype — not clinically validated, AI responses are not medical diagnosis, SOS/map views do not connect to live emergency dispatch, and `payment-integration.tsx` is a client-side UI component rather than a verified live payment gateway.
- **Missing Assets:** `mainImage` (required before Publishing) and optional `gallery` screenshots.

### C. EventSphere — Event Management Platform
- **Draft ID:** `drafts.proj-eventsphere`
- **Slug:** `eventsphere`
- **Category:** `full-stack`
- **Featured / Order:** `featured: false`, `order: 4`
- **Team Attribution:** Single GitHub contributor (`paramsoni99`)
- **Repository:** `https://github.com/paramsoni99/Event-Sphere`
- **Summary:** Next.js 15 multi-route event management UI prototype covering event discovery, trending, venue profiles, ticketing, community, and admin views.
- **Confirmed Technologies (from `package.json`):** `Next.js 15` (`15.2.4`), `React 19`, `TypeScript`, `Tailwind CSS` (`3.4.17`), `Radix UI`, `Lucide React`, `Framer Motion`.
- **Verified vs. Unverified Features:**
  - Verified routes present: `/`, `/events`, `/events/[id]`, `/trending`, `/venues`, `/tickets`, `/community`, `/admin`, `/auth/login`, `/auth/register`.
  - **Unverified backend features:** Repository inspection confirmed **no `app/api/` routes and no database client**; `components/auth-provider.tsx` uses client-side React context state. Described honestly as a frontend multi-page prototype rather than claiming live backend ticketing/analytics persistence.
- **Conflicting Live URLs (Left Empty):**
  - README URL (`https://event-sphere-fl50l5qsj-param-sonis-projects.vercel.app`) returned **`404`**.
  - GitHub About URL (`https://event-sphere-lac.vercel.app`) returned **`200 OK`**.
  - Per instruction, `liveUrl` was left empty until you test and confirm the intended canonical URL.
- **Missing Assets:** `mainImage` (required before Publishing) and optional `gallery` screenshots.

### D. DNA Data Storage Simulation
- **Draft ID:** `drafts.proj-dna-storage-sim`
- **Slug:** `dna-data-storage-simulation`
- **Category:** `academic` (Academic / Exploratory)
- **Featured / Order:** `featured: false`, `order: 5`
- **Team Attribution:** `paramsoni99` (`main.py`)
- **Repository:** `https://github.com/paramsoni99/DNA-Storage-System-Simulation`
- **Live URL:** None
- **Summary:** Educational Python CLI simulation encoding text into predefined 3-base DNA/RNA nucleotide triplets and decoding back to readable text.
- **Confirmed Technologies (from `main.py`):** `Python` (standard dictionaries and string slicing).
- **Accuracy Guardrails:** Explicitly notes this is a basic text mapping exercise and does **not** perform biological DNA synthesis/sequencing, molecular storage, compression, error correction, or physical density benchmarking.
- **Missing Assets:** `mainImage` (required before Publishing).

---

## 3. Pending Project (NOT Created in Sanity)

### E. ASTRAEA — Satellite Thermal Anomaly Detection and Intelligence Pipeline (`SIH26162`)
- **Verification Status:** **PENDING — NOT CREATED IN SANITY**
- **Repository Candidate Checked:** `https://github.com/paramsoni99/HexaHackers` → **HTTP `404`** (and not present among the 24 public repositories on `github.com/paramsoni99`).
- **Missing Verification:**
  - Public repository URL / source access (may be private, renamed, or hosted under another team member's GitHub organization)
  - Actual team members and project attribution
  - Your individual role and technical contributions
  - Verification of the described 5-stage pipeline (NASA FIRMS, PostGIS, H3, Sentinel-2 STAC, Vision-Language Models, FastAPI, React GIS) and test counts (`62 passed, 1 skipped`)
- **Suggested Slug (reserved for when verified):** `astraea-satellite-intelligence`

---

## 4. Next Steps Required From You Before Publishing

1. **Deploy updated schema (optional `'academic'` category):**
   ```bash
   pnpm exec sanity deploy
   ```
2. **Upload genuine `mainImage` covers (required by `project` schema before Publishing)** and optional `gallery` screenshots for each of the 4 draft projects in Sanity Studio (`https://param-dev.sanity.studio`).
3. **Confirm live URLs:**
   - Test/wake `https://qml-tpp.streamlit.app/` for Quantum ML and add to `liveUrl` if active.
   - Confirm whether `https://event-sphere-lac.vercel.app` is the canonical `liveUrl` for EventSphere.
4. **Add your individual `role` / `startDate` / `endDate`** if desired on collaborative projects (Quantum ML, MediAssist AI).
5. **For ASTRAEA:** Share a publicly accessible repository link (or repo access / verified team details) when ready to create its draft.
6. **Review and click Publish** on each verified draft in Studio (and leave `featured` off unless you want a project highlighted on `/`).
