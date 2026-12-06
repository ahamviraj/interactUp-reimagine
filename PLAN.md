# InteractUp Reimagined — Master Plan (`PLAN.md`)

> **Chosen Visual Direction:** **Template 01 — Kinetic Swiss Poster & Stage**  
> **Competition:** InteractUp Nexus National Hackathon — Round 1  
> **Target Site:** [https://www.interactup.in/](https://www.interactup.in/)  
> **Goal:** Build a bold, energetic, production-ready website for InteractUp (5,000+ student builders, 45+ campus chapters, 120+ national showcases) combining **Kinetic Swiss Poster typography & tilted festival stage passes** with **unslopped, utility-first interactive modules**.

---

## 1. Visual & Design System (Kinetic Swiss Poster)
- **Color Palette:**
  - **Light Mode (Default):** Warm Cream (`#F5F2EB`), Crisp Card White (`#FFFFFF`), Ink Black (`#111111`), Vermilion Red (`#E63946`), Electric Cobalt (`#2563EB`), Forest Emerald (`#0F766E` for verified/free states).
  - **Dark Mode (Inverted Ink):** Deep Ink (`#111111`), Elevated Charcoal (`#1A1B20`), Warm Cream Text (`#F5F2EB`), Vermilion Red (`#F0525E`), Cobalt (`#3B82F6`).
- **Typography:** `Bricolage Grotesque` (800-weight oversized display headlines) + `IBM Plex Sans` (clean body & tabular UI).
- **Structural Signatures:**
  - Crisp `2px` Ink Black borders and hard offset shadows (`6px 6px 0 #111111`).
  - Tilted festival stage-pass cards (`01 Speak Booth`, `02 45+ Campuses`, `03 Delhi Immersion`) that level and lift on hover.
  - Continuous marquee ticker strip (`5,000+ STUDENT BUILDERS ✦ 120+ NATIONAL SHOWCASES ✦ 45+ CAMPUS CHAPTERS`).
  - Zero neon glow blobs, zero `background-clip: text` gradients, zero emoji chrome, and zero AI buzzwords.

---

## 2. Core Pages & Interactive Modules (`src/`)
1. **Home (`/`) — Kinetic Poster Hero & Stage Switcher:**
   - Oversized `INTERACTUP / YOUTH STAGE` display, tilted 3-pass interactive cards, marquee ticker, interactive **Program Directory**, and **National Core Committee (2026–2027)**.
2. **30s Speak Booth & Streak Ladder (`/speak-streak`):**
   - Live waveform + Demo/Mic mode + Confidence Diagnostic + no-penalty Streak Ladder + LinkedIn milestone draft.
3. **Circle Matchmaker & Live Peer Radar (`/circles`):**
   - 3-step initiative matchmaker + filterable active peer directory (fixing the original site's `coEdPeers` crash).
4. **Delhi University Immersion (`/immersion`):**
   - 2–7 day curriculum schedule table + live Cohort Budget Estimator (`₹3,000/student/day`).
5. **Brands & Partners (`/partners`):**
   - Grounded NGO reach metrics + structured sponsorship format table + Partner Media Kit modal.
6. **Startup Launchpad & Archive (`/launchpad`):**
   - Venture pitch intake + filterable event gallery.

---

## 3. Roadmap
- [x] **Phase 1–3:** Audit, Research, Concept Exploration, and Selection of **Template 01 (Kinetic Swiss Poster)**.
- [ ] **Phase 4:** Reform `brand-assets/`, `PLAN.md`, and `.agents/skills/`, then build the **Kinetic Swiss Poster** Next.js app in `src/`.
- [ ] **Phase 5:** Unit tests (`node --test`), `tsc --noEmit`, `next build`, live browser QA, `.docx` submission update, and GitHub push.
