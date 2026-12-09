<div align="center">

# INTERACTUP // YOUTH NEXUS

**Reimagining India's Youth Leadership, Public Speaking & Campus Collaboration Platform**

[![Live Deployment](https://img.shields.io/badge/LIVE_DEMO-Vercel-0F172A?style=for-the-badge&logo=vercel&logoColor=white)](https://interactup-reimagine-six.vercel.app/)
[![Next.js 15](https://img.shields.io/badge/Next.js-15_App_Router-6D28D9?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-10B981?style=for-the-badge&logo=typescript&logoColor=0F172A)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-F97316?style=for-the-badge&logo=tailwindcss&logoColor=0F172A)](https://tailwindcss.com/)

> **InteractUp Nexus National Hackathon — Round 1 Submission**  
> Built for the [InteractUp](https://www.interactup.in/) Website Reimagination Challenge.  
> **Live URL:** [https://interactup-reimagine-six.vercel.app/](https://interactup-reimagine-six.vercel.app/)

</div>

---

## Kinetic Swiss Poster Design System

Instead of a generic SaaS landing page, InteractUp is reimagined around a **Kinetic Swiss Poster** aesthetic inspired by tactile paper-plane origami, print zines, and interactive youth studios:

- **Color Polarity:** Warm Cream (`#FAF9F6`) & Deep Ink Navy (`#0F172A`) light-first canvas with high-contrast Midnight mode, anchored by Electric Purple (`#6D28D9`), Emerald (`#10B981`), and Burnt Orange (`#F97316`).
- **Typography:** `Bricolage Grotesque` display headings paired with `IBM Plex Sans` body copy.
- **Tactile Interactions:** `2px` ink borders, hard offset Swiss shadows, paper-plane flight transitions on CTAs & loaders, custom paper-plane/gloved-hand cursors, Web Audio SFX (toggleable), and `⌘K` Quick-Jump Command Palette.
- **Accessibility & Motion Safety:** Built-in `@media (prefers-reduced-motion: reduce)` support, semantic landmarks, and high-contrast color-blocked UI.

---

## Platform Routes & Core Modules

| Route | Module | Key Capabilities |
| :--- | :--- | :--- |
| `/` | **01 Stage (Home)** | Interactive Three.js 45+ campus node-globe, 4-Audience Switcher (*Student / College / Brand / Founder*), Quick-Join modal, FAQ & Hero flows |
| `/speak-streak` | **02 Speak Booth** | 30-second live mic or 1-click Demo Mode waveform, confidence diagnostic, no-penalty Streak Rewards Ladder & LinkedIn post generator |
| `/circles` | **03 Circles** | 3-step Initiative Matchmaker (*Fluency / Casing / Connect*) + filterable Live Peer Radar |
| `/immersion` | **04 Immersion** | Delhi University Immersion (2–7 days spatial journey) + live Cohort Budget Estimator (`₹3,000/student/day`) |
| `/partners` | **05 Partners** | B2B & CSR sponsorship hub (`FIG_01`–`FIG_03` blueprints), youth reach KPIs, and unified partner inquiry modal |
| `/launchpad` | **06 Launchpad** | Startup pitch intake modal + filterable national event & reels gallery |
| `/updates` | **07 Impact** | Growth Promise pillars, May 2026 announcements, and active national showcases table |
| `/verify-certificate` | **Verification** | Case-insensitive certificate lookup & instant credential verification |
| `/dashboard` | **Member Workplace** | **Isolated standalone app shell** (separate from public nav/footer) with 1-click Demo Access (`Aarav R.`, `Riya S.`, `Megha`), 5 workspace tabs (`Vault`, `Tasks`, `Peer`, `Checklist`, `Admin`), and SFX/Theme controls |

---

## Quick Start & Verification

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. Run unit tests (Node test runner)
node --test src/lib/interactup-logic.test.mts

# 4. Typecheck & production build
npx tsc --noEmit
npm run build
```

---

## Project Structure & Documentation

```text
interactUp-reimagine/
├── src/app/                  # Next.js App Router pages + dynamic OpenGraph PNG generator
├── src/components/           # Kinetic Swiss UI, Three.js globe, ActionModal, Assistant, WorkplaceShell
├── src/lib/                  # Pure domain logic + Node unit tests (interactup-logic.test.mts)
├── public/brand/ & cursors/  # Custom paper-plane SVGs, icons, and cursor states
├── inspirations/             # 8 standalone HTML concept prototypes
├── PLAN.md                   # Original audit, design system, and roadmap
├── REDESIGN_PLAN.md          # Kinetic Swiss Poster architecture plan
├── RESEARCH.md               # Benchmark research across 10+ immersive & youth platforms
└── WALKTHROUGH_SCRIPT.md     # Round 1 demo walkthrough script
```
