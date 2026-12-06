# InteractUp Reimagined — Master Plan (`PLAN.md`)

> **Competition:** InteractUp Nexus National Hackathon — Round 1 (Website Reimagination Challenge)  
> **Source Target:** [https://www.interactup.in/](https://www.interactup.in/)  
> **Research Baseline:** [RESEARCH.md](./RESEARCH.md) (10 benchmarked sites: Raycast, Hack Club, Linear, Stripe, Lusion, Igloo, MLH, Unstop, AIESEC, Minerva)  
> **Goal:** Reimagine, design, build, and deploy a flagship digital experience for InteractUp—a registered national-level youth NGO empowering 5,000+ student builders across 45+ campus chapters—fusing **Raycast-grade glassmorphic precision**, **Hack Club youth authenticity**, and **Minerva/Stripe spatial storytelling**.

---

## 1. Current Website Audit (`www.interactup.in`)

### Strengths to Preserve
- **Zero-Ego Youth Positioning:** 100% free community (*"You don't have to be great to start, but you have to start to be great"*).
- **Strong Core Modules:** *30s Speak Booth*, *Circle Matchmaker*, *Streak Arena*, *University Immersion Program* (`immersion.html` at ₹3,000/student/day), *Startup Launchpad*, *Mind Nutrients*, *Event Gallery*, and *National Core Committee (2026–2027)*.

### Bugs & UX Gaps Solved in This Redesign
1. **Broken Peer Directory (`app.js:7581`):** `coEdPeers is not defined` → Replaced by a working **Live Peer Radar** with chapter/skill filters.
2. **Carousel Overlap:** Mid-transition card collisions in *"Don't Just Watch. Jump In!"* → Replaced by a smooth `overflow-hidden` track + pausable **Hack Club-style showcase marquee**.
3. **Dark Mode Contrast Failure:** Bright radial glare behind light text in `theme-yellow` → Replaced by a calibrated **Light-First Frosted Alabaster (`#FAF9F6`)** default and **Midnight Cyber-Nexus Obsidian (`#07070C`)** dark mode.
4. **4 Fragmented Aesthetics & Double-Navbar Iframe:** Unified into one Cyber-Nexus design system; `immersion.html` becomes a native spatial journey.
5. **Broken Literal Icon Strings & White-Box Logo:** Replaced with crisp vector SVG icons and our redesigned **Speech + Nexus Bridge** brand assets (`brand-assets/`).
6. **Audience Imbalance:** Elevates **Companies, Brands & Partners** (dedicated B2B hub + blueprint schematics) and **Colleges** (native Immersion + Budget Estimator) to first-class navigation alongside **Students** and **Founders**.

---

## 2. Finalized Design System & Research-Backed Patterns

- **Visual Polarity:** **Light-First Frosted Alabaster** (`#FAF9F6`) default + **Midnight Cyber-Nexus Dark Mode** (`#07070C`) toggle, accented by Electric Indigo/Violet (`#6D28D9` / `#8B5CF6`), Cyber Cyan (`#06B6D4` / `#22D3EE`), Emerald Spark (`#10B981` / `#34D399`), and Warm Coral (`#F97316` / `#FB923C`).
- **Navigation Architecture:**
  - **Floating Glass Pill Navbar** (Raycast-inspired `1px` hairline border, `backdrop-filter: blur(20px)`, `⌘K` Quick-Jump Command Palette trigger, Theme Toggle, and primary CTA).
  - **Sticky Bottom Audience Dock** (`Student / College / Brand / Founder`) for 1-tap role switching anywhere on the site.
- **Signature Interactive Patterns (From `RESEARCH.md`):**
  1. **Hero (Raycast + Hack Club + Stripe):** Volumetric `<canvas>` light-ray + interactive 3D/Canvas **Youth Nexus Node Constellation** (45+ chapters), **Instant 4-Audience Switcher**, **inline 1-line Quick-Join pill**, and **tilted die-cut community proof cards**.
  2. **Ecosystem Bento (Hack Club + Raycast):** **Rolling odometer counters** (`5,000+`, `120+`, `45+`), **segmented category tabs with per-card ambient glow**, and a **pausable live initiatives marquee**.
  3. **Speak Booth & Streak Lab (Raycast + MLH):** Live/Demo audio waveform, confidence diagnostic, no-penalty **Streak Rewards Ladder**, and shareable **LinkedIn milestone card**.
  4. **Circle Matchmaker & Peer Radar (Unstop + AIESEC):** 3-step quiz, working **Live Peer Radar**, and authentic peer metamorphosis quotes.
  5. **University Immersion (Minerva + Raycast):** Spatial 2–7 day Delhi rotational journey + live **Cohort Budget Estimator** (`₹3,000/student/day`, `20–150` students) + instant Proposal Brief.
  6. **Brands & Partners Hub (Raycast Blueprints + HCB):** Youth reach KPIs, sponsorship tiers, **isometric schematic blueprint cards (`FIG_01`–`FIG_03`)**, and Media Kit download.
  7. **Startup Launchpad & Chapters (Unstop + MLH):** Pitch deck intake, co-founder radar, city chapters, and filterable Event Gallery.

---

## 3. Target Tech Stack (Phase 4)
- **Framework:** Next.js (App Router) + TypeScript
- **Styling & Motion:** Tailwind CSS + Framer Motion (spring physics, layout transitions)
- **3D / Canvas:** Three.js / React Three Fiber + custom GPU-light `<canvas>` shaders (with `prefers-reduced-motion` fallback)
- **Deployment:** Vercel + GitHub (`ahamviraj/interactUp-reimagine`)

---

## 4. Project Phases

- [x] **Phase 1: Discovery, Audit & Repo Setup**
- [x] **Phase 2: Interactive Design Grill & Benchmark Research (`RESEARCH.md`)**
- [ ] **Phase 3: Brand Assets & Regenerated Inspiration Layouts** *(In Progress — keeping `brand-assets/`, regenerating `inspirations/01`–`08` + `index.html` with Raycast/Hack Club/Minerva/Stripe patterns)*
- [ ] **Phase 4: Main Next.js + Three.js Application Build** *(Starts after Phase 3 sign-off)*
- [ ] **Phase 5: QA, Deployment & Round 1 Submission Package** (`.docx` + Tools/AI Disclosure, walkthrough video, Google Drive)
