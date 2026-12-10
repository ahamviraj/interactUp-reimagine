<div align="center">

<img src="https://interactup-reimagine-six.vercel.app/opengraph-image" alt="InteractUp Youth Stage — National Youth NGO Banner" width="100%" />

<br /><br />

<img src="./public/brand/icon.svg" alt="InteractUp Paper-Plane Icon" width="64" height="64" />

# INTERACTUP // YOUTH NEXUS

**Reimagining India's Youth Leadership, Public Speaking & Campus Collaboration Platform**

[![Live Deployment](https://img.shields.io/badge/LIVE_DEMO-Vercel-0F172A?style=for-the-badge&logo=vercel&logoColor=white)](https://interactup-reimagine-six.vercel.app/)
[![Next.js 15](https://img.shields.io/badge/Next.js-15_App_Router-6D28D9?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-10B981?style=for-the-badge&logo=typescript&logoColor=0F172A)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-F97316?style=for-the-badge&logo=tailwindcss&logoColor=0F172A)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0F172A?style=for-the-badge)](https://www.framer.com/motion/)

> **InteractUp Nexus National Hackathon — Round 1 Submission ("Website Reimagination Challenge")**  
> Built for [interactup.in](https://www.interactup.in/) • **Live Site:** [interactup-reimagine-six.vercel.app](https://interactup-reimagine-six.vercel.app/)

</div>

---

## Judge's 60-Second Tour

Want to evaluate the core experience in under a minute? Follow these 4 stops on the [live deployment](https://interactup-reimagine-six.vercel.app/):

| Stop | Where to Click | What to Look For |
| :--- | :--- | :--- |
| **1. First Impression** | [Home Stage (`/`)](https://interactup-reimagine-six.vercel.app/) | Frame-synced **Paper-Plane Startup Loader**, Kinetic Swiss Poster hero, Audience Directory, and **3-Card Gallery Preview** linking to all 19 real InteractUp moments. |
| **2. Interactive Lab** | [30s Speak Booth (`/speak-streak`)](https://interactup-reimagine-six.vercel.app/speak-streak) | 30-second **Demo Mode** or **Live Mic + Web Speech** waveform, loss-tolerant Streak Ladder (*Bronze 2 → Silver 1 → Gold 1*), and LinkedIn post builder. |
| **3. Institutional Utility** | [Delhi Immersion (`/immersion`)](https://interactup-reimagine-six.vercel.app/immersion) | Interactive **Cohort Budget Estimator** (`₹3,000/student/day`, 2–7 days) and modular field journey for colleges. |
| **4. Isolated Workplace** | **Sign In → 1-Click Demo** (`/dashboard`) | Standalone Member Workplace (separate from the public navbar/footer) with **Cohort Leaderboard, Career Vault, Appreciation Tasks, Peer Recognition, and Admin Console**. |

---

## The Vision: What Craved Us to Build This

InteractUp's mission—turning stage fear into public confidence across **45+ Indian campuses** and **5,000+ student builders**—deserved more than a static brochure website.

Our guiding idea was to turn InteractUp into a **playable, zero-ego Youth Stage**:
1. **Every Visitor Finds Their Door Immediately:** Students get a 30-second speaking booth, Colleges get a live immersion budget calculator, Brands get structured sponsorship blueprints (`FIG_01`–`FIG_03`), and Founders get a venture pitch intake.
2. **Tactile Over Generic:** Instead of another dark-gradient SaaS clone, we chose a **Kinetic Swiss Poster** identity—crisp `2px` ink borders, hard offset shadows, and origami paper-plane physics that feel physical, energetic, and memorable.
3. **Public Stage vs. Member Workplace:** Visitors explore the public stage cleanly, while signed-in members enter an isolated `/dashboard` Workplace with its own dedicated navigation, rank tracking, and credential vault.

---

## How It Looks & Feels (Design System & Craft)

| Pillar | Implementation Details |
| :--- | :--- |
| **Color Polarity** | Light-first **Warm Cream** (`#FAF9F6`) & **Deep Ink Navy** (`#0F172A`) canvas with high-contrast **Midnight Mode**, anchored by **Electric Purple** (`#6D28D9`), **Emerald** (`#10B981`), and **Burnt Orange** (`#F97316`). |
| **Typography** | `Bricolage Grotesque` for oversized expressive display headlines paired with `IBM Plex Sans` for high-legibility UI copy. |
| **Paper-Plane Motion** | Startup pop-up loader (`1.5s–2.0s`) flying a paper plane along an SVG Bézier curve, `PaperPlaneButton` launch animations, and `ScrollReveal` section transitions. |
| **Custom Cursors & SFX** | Custom desktop SVG cursors (`normal.svg`, `select.svg`, `input.svg` scoped to fine pointers) + a zero-dependency **Web Audio API SFX engine** (`src/lib/sfx.ts`) pre-warmed during the startup loader. |
| **Mobile & iPhone X (`375px`)** | Swipeable horizontal tab strips, tap-outside mobile nav backdrop, `16px` mobile inputs (preventing iOS Safari zoom), and a bottom-right **Floating Accessibility Button** (Theme + Audio SFX) paired beside the auto-scrolling **Ask Bot** assistant. |
| **Accessibility (`a11y`)** | `@media (prefers-reduced-motion: reduce)` fallbacks, semantic landmarks, keyboard `⌘K` Quick-Jump Command Palette, and high-contrast color-blocked cards. |

---

## How It Works (Architecture & Routes)

```mermaid
flowchart LR
    U["Visitor / Judge"] --> L["StartupLoader + preloadSfx()"]
    L --> S["Public Stage (WorkspaceShell)"]
    S --> H["/ Home Stage + 3-Card Gallery Preview"]
    S --> SB["/speak-streak 30s Speak Booth"]
    S --> C["/circles Matchmaker & Peer Radar"]
    S --> I["/immersion Budget Estimator"]
    S --> P["/partners B2B & CSR Hub"]
    S --> LP["/launchpad Pitch Intake & 19-Item Gallery"]
    S --> UP["/updates Growth Pillars & Showcases"]
    S --> VC["/verify-certificate Credential Lookup"]
    U -->|"1-Click Demo Login (ActionModal)"| D["/dashboard Standalone Member Workplace"]
    D --> W["Vault • Tasks • Peer • Checklist • Admin"]
```

### Route Map
- **`/` — Stage (Home):** Oversized Swiss Poster hero, marquee ticker, filterable Program Directory, National Core Committee with tenure filters, Impact Proof strip, Live Events, **3-card Gallery Preview** (optimized for fast initial load with a **See More** redirect to `/launchpad`), City Hubs, Stories, and FAQs.
- **`/speak-streak` — 30s Speak Booth:** Live microphone + Web Speech API transcription (`en-IN`) or 1-click Demo Mode waveform, diagnostic scoring, loss-tolerant Streak Ladder, and LinkedIn reflection post generator.
- **`/circles` — Circles & Peer Radar:** 3-step Initiative Matchmaker (*Fluency / Casing / Connect*) and filterable Peer Radar.
- **`/immersion` — Delhi University Immersion:** Spatial 2–7 day journey and interactive Cohort Budget Estimator (`calculateImmersionBudget`).
- **`/partners` — Companies & Brands:** Youth reach KPIs, sponsorship blueprint cards (`FIG_01`–`FIG_03`), and unified inquiry modal.
- **`/launchpad` — Launchpad & Full Gallery:** Venture pitch modal + all **19** real InteractUp reels, leader talks, speaking battles, and city meetups.
- **`/updates` — Impact & Updates:** Color-blocked Growth Promise pillars, May 2026 announcements, and active national showcases.
- **`/verify-certificate` — Credential Verification:** Case-insensitive certificate ID lookup (`IU-2026-001`, etc.).
- **`/dashboard` — Member Workplace:** Isolated standalone app shell (no public navbar/footer) with 5 interactive tabs, JSON backup export, and 1-click demo personas (*Aarav R.*, *Riya S.*, *Megha*).

---

## Inspirations & Research Lineage

- **Benchmark Research ([RESEARCH.md](./RESEARCH.md)):** Studied 10+ immersive & youth-community websites to balance expressive storytelling with fast navigation.
- **8 Concept Prototypes ([inspirations/](./inspirations/)):** Built and compared multiple HTML design directions (*Cyber Nexus*, *Bento Hub*, *Swiss Poster*, *Editorial*) before selecting **Kinetic Swiss Poster**.
- **Micro-Interaction Inspiration:** **MOD Labs (Dribbble)** paper-plane register button animation inspired our `PaperPlaneButton` and SVG curve startup loader.
- **Original [interactup.in](https://www.interactup.in/):** Preserved InteractUp's authentic programs, Mrs. Shweta Shukla's Fluency Chapters, Connect Circle wellness mixers, Delhi University Immersion pricing (`₹3,000/student/day`), and 19 real event/reel/talk assets (`src/data/interactup.ts`).

---

## Tools, Tech Stack & AI / Data Disclosures

### Tech Stack & Tooling
- **Core:** Next.js 15 (App Router), React 19, TypeScript 5.7, Tailwind CSS v4
- **Motion & Graphics:** Framer Motion 12, Three.js, Lucide React, Next.js `next/og` (`opengraph-image.tsx` generating `1200×630` PNG social cards)
- **Browser APIs:** Web Audio API (synthesized UI SFX), MediaDevices `getUserMedia` + Web Speech API (`SpeechRecognition`)
- **Hosting & QA:** Vercel (auto-deploy from `main`), Node built-in test runner (`node --test`), `tsc --noEmit`

### AI & Simulated Data Disclosure (For Hackathon Transparency)
1. **AI Assistance:** Built with AI-assisted engineering, UI/UX iteration, and browser research workflows (Antigravity agentic IDE with specialized browser/image-generation subagents for concept mockups and SVG brand exploration). All final architecture, code integration, responsive fixes, and build verification were tested locally.
2. **Simulated Backend / Auth:** For Round 1 evaluation without external database dependencies, **Sign-In (`ActionModal`), `/dashboard` Member Workplace (points, task claims, offer-letter requests, admin logs), Live Peer Radar, and Certificate Verification** run on deterministic client-side state (`src/lib/interactup-logic.ts` & `src/data/interactup.ts`) with no external PII storage.
3. **Media Attribution:** The 19 gallery items in `src/data/interactup.ts` link directly to public showcase media from `interactup.in`.

---

## Local Setup & Verification

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run unit tests (Node test runner — 6 tests)
node --test src/lib/interactup-logic.test.mts

# 4. Run TypeScript check & production build
npx tsc --noEmit
npm run build
```

## Project Documentation
- [PLAN.md](./PLAN.md) — Initial audit, design system, and Round 1 roadmap
- [REDESIGN_PLAN.md](./REDESIGN_PLAN.md) — Kinetic Swiss Poster architecture & component plan
- [RESEARCH.md](./RESEARCH.md) — Benchmark research across 10+ immersive & youth platforms
- [WALKTHROUGH_SCRIPT.md](./WALKTHROUGH_SCRIPT.md) — Demo walkthrough script
- [inspirations/](./inspirations/) — 8 standalone HTML concept prototypes
- [brand-assets/](./brand-assets/) — Paper-plane logo, icon, hero banner, and title graphics
