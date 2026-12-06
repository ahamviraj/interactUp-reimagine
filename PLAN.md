# InteractUp Reimagined — Master Plan (`PLAN.md`)

> **Competition:** InteractUp Nexus National Hackathon — Round 1 (Website Reimagination Challenge)  
> **Source Target:** [https://www.interactup.in/](https://www.interactup.in/)  
> **Goal:** Reimagine, design, build, and deploy a flagship digital experience for InteractUp—a registered national-level youth NGO empowering 5,000+ student builders across 45+ campus chapters—that is visually unforgettable, genuinely useful across all four core audiences, and production-ready for real-world deployment.

---

## 1. Current Website Audit (`www.interactup.in`)

### What Works Well
- **Energetic Youth Voice:** Bold uppercase typography, "100% free, zero-ego" positioning, and action-oriented copy (*"You don't have to be great to start, but you have to start to be great"*).
- **Strong Interactive Concepts:**
  - **Speak Booth (`/booth`):** 30-second speaker booth with mic waveform & confidence diagnostic.
  - **Circle Matchmaker (`/matchmaker`):** 3-step quiz matching students to initiatives.
  - **Streak Arena (`/streak`):** Rank progression simulator + LinkedIn portfolio post generator.
  - **University Immersion (`immersion.html`):** Persuasive B2B institutional program with pedagogical architecture, Delhi field simulations, 2–7 day modular schedule, and interactive Cohort Budget Estimator (starting at ₹3,000/student/day).
  - **Core Ecosystem:** 14+ initiatives, Startup Launchpad, Mind Nutrients, Event Gallery, Announcements, National Core Committee (Tenure 2026–2027).

### Critical Bugs & UX Gaps Found
1. **Broken Peer Directory (`app.js:7581`):** `ReferenceError: coEdPeers is not defined` prevents active peer cards from rendering in `/matchmaker`.
2. **Carousel Overlap:** Slides in `"DON'T JUST WATCH. JUMP IN!"` collide visually mid-transition.
3. **Dark Mode Contrast Failure:** `"Midnight Neon"` (`theme-yellow`) leaves a bright radial glare behind light-gray hero text, making it unreadable.
4. **4 Fragmented Design Languages:** Main SPA uses cream neo-brutalism, `immersion.html` uses warm stone editorial serif (embedded in an `<iframe>` with double navbars), `/committee` uses dark glowing obsidian, and `/impact` uses soft SaaS gradients.
5. **Broken Icon Strings & Clipped Navigation:** Raw strings (`"mic"`, `"handshake"`, `"briefcase"`, `"heart"`, `"grad"`, `"sparkle"`) render literally in the Impact modal; sidebar text clips on desktop; footer anchor links break across SPA views.
6. **Jarring Splash & Logo Cutout:** Every reload shows a black `#startup-loader` where the logo sits inside an opaque white square.
7. **Audience Imbalance:**
   - **Companies, Brands & Partners** are severely underserved (no dedicated partner hub, sponsorship tiers, media kit, hiring showcase, or partner logos).
   - **Colleges & Institutions** have a great Immersion page, but it's buried in a sidebar drawer and falls back to WhatsApp instead of a proper institutional proposal flow.
   - **Students & Communities** hit scattered Google Forms and WhatsApp links with no unified onboarding or city chapter directory.

---

## 2. Target Audiences & Core Journeys

| Audience | What They Need | Reimagined Experience |
| :--- | :--- | :--- |
| **Students & Young Professionals** | Skill-building, confidence, peer network, zero-cost entry | Interactive **Circle Matchmaker**, **30s Speak Booth** (live mic/demo), **Streak Arena**, **Mind Nutrients**, and unified quick-join onboarding. |
| **Colleges & Educational Institutions** | Measurable student outcomes, NAAC/IQAC alignment, transparent pricing | Top-level **Campus & Immersion Hub**, interactive **Cohort Budget Estimator**, downloadable/printable **Proposal Brief**, and **Campus Chapter** starter kit. |
| **Companies, Brands & Partners** | Youth reach, campus activations, talent pipeline, CSR/NGO credibility | Dedicated **Partners & Brands** showcase, **Impact Metrics** (5,000+ members, 120+ showcases, 45+ chapters), **Sponsorship & Activation Tiers**, and **Partner Inquiry** flow. |
| **Communities & Aspiring Entrepreneurs** | Launchpad, co-founders, city meetups, event archives | **Startup Launchpad** (pitch intake + past showcase spotlight), **City Chapters** directory, **Event Gallery** with rich media filters, and **Co-Host** pathway. |

---

## 3. Finalized Design System & Architecture (From Design Grill)

- **Aesthetic Direction:** **Futuristic Cyber-Nexus** — glassmorphism, glowing 3D node networks, and crisp geometric precision.
- **Dual-Polarity Theme:** **Light-First Frosted Alabaster** default (`#FAF9F6` base, frosted glass panels, deep ink `#0F172A` text) with a seamless **Midnight Cyber-Nexus Dark Mode** toggle (`#07070C` obsidian base, glowing `#6D28D9` Electric Violet, `#06B6D4`/`#10B981` Cyan-Emerald Spark, and `#F97316` Warm Coral accents).
- **Logo & Icon:** Modernized **"Speech + Nexus Bridge"** mark — clean interlocking speech-bubble and spark-node symbol paired with a bold geometric `INTERACTUP` wordmark (rendered cleanly on transparent/theme-matched surfaces).
- **Navigation & Layout:** Floating Glass Pill Navbar + Full-Width Storytelling Sections + Sticky Audience Dock (`Student / College / Brand / Founder`) + Instant Audience Switcher in the Hero.
- **Target Tech Stack (Phase 4):** Next.js (App Router) + Tailwind CSS + Framer Motion + Three.js / Canvas, deployed to Vercel.

---

## 4. Project Phases

- [x] **Phase 1: Discovery, Audit & Repo Setup**
  - Audited hackathon brief (`MAIN_README.md`, `ROUND_1_TASK.md`) and live site (`https://www.interactup.in/`).
  - Initialized `interactUp-reimagine` GitHub repository and project skills.
- [x] **Phase 2: Interactive Design Grill**
  - Finalized Cyber-Nexus aesthetic, Frosted Alabaster Light / Obsidian Dark polarity, Speech+Nexus logo, 3D Youth Nexus hero, Floating Glass Pill nav, and Next.js + Three.js stack.
- [ ] **Phase 3: Brand Assets & Inspiration Prototypes** *(In Progress)*
  - Generate visual brand assets (`brand-assets/logo.png`, `icon.png`, `banner.png`, `title.png`).
  - Build **8 standalone inspiration HTML pages** (`inspirations/01-*.html` through `08-*.html` + index gallery) for review before building the main app.
- [ ] **Phase 4: Main Application Build** *(After Phase 3 sign-off)*
  - Scaffold, build, and polish the full Next.js + Three.js application.
- [ ] **Phase 5: QA, Deployment & Round 1 Submission**
  - Zero-console-error & responsive/accessibility audit, live deployment, walkthrough video, `.docx` documentation + Tools & AI Disclosure, and Google Drive package.
