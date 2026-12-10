# InteractUp Reimagined — 2-Minute Walkthrough & Voiceover Script

> **Live Demo URL:** [https://interactup-reimagine-six.vercel.app/](https://interactup-reimagine-six.vercel.app/)  
> **Target Length:** ~2:00 (120 seconds)  
> **Style:** Kinetic Swiss Poster • Paper-Plane Physics • Isolated Member Workplace

---

## Part 1: Screen-by-Screen Shot List (What to Show)

| Time | Route / View | On-Screen Action |
| :--- | :--- | :--- |
| **0:00 – 0:22** | **Startup Loader + Home Stage (`/`)** | Refresh `/` to show the **1.5s–2.0s Paper-Plane Startup Loader** flying along its SVG Bézier curve while pre-warming Web Audio SFX. Land on the **Kinetic Swiss Poster** hero, hover the tilted Stage-Pass cards, and point out the custom paper-plane/gloved-hand cursors. |
| **0:22 – 0:45** | **Program Directory + 3-Card Gallery (`/`)** | Filter the **Program Directory** by *Students / Colleges / Brands / Founders*. Scroll down past the Core Committee and Live Events to the **3-Card Gallery Preview**, switch a category filter, then click **See All 19 Gallery Items →** to jump to `/launchpad`. |
| **0:45 – 1:08** | **30s Speak Booth (`/speak-streak`)** | Navigate to `/speak-streak`. Click **Start Demo Session** (or **Live Mic + Transcript**) to trigger the 24-bar waveform and Confidence Diagnostic. Click **Win Session (+1)** and **Pause Streak** on the Loss-Tolerant Streak Ladder, then show the live **LinkedIn Reflection Post** preview. |
| **1:08 – 1:25** | **Circles & Immersion (`/circles`, `/immersion`)** | Quick-stop on `/circles` (3-step Matchmaker + Live Peer Radar), then open `/immersion` and drag the **Cohort Budget Estimator** sliders (`₹3,000/student/day`) to show live institutional pricing. |
| **1:25 – 1:48** | **Sign-In Modal → Isolated Workplace (`/dashboard`)** | Click **Sign In** in the top bar to reveal the Swiss Poster Login Modal. Click **1-Click Demo Access** (e.g. *Aarav R.*) to launch `/dashboard` — highlight that `/dashboard` is a **completely standalone Workplace shell** (no public navbar/footer) with **Career Vault, Leaderboard, Claim Tasks, Peer Recognition, and Admin Console**. |
| **1:48 – 2:00** | **Mobile (iPhone X `375px`) + Ask Bot** | Resize to **iPhone X (`375px`)** in DevTools (or screen-record on phone). Show the tap-outside mobile drawer, swipeable dashboard tabs, the **Floating Accessibility Button** (Theme + Audio SFX) next to **Ask Bot**, and ask a quick question to show smooth auto-scroll to the bottom. |

---

## Part 2: Word-for-Word Voiceover Script (Read Aloud)

### [0:00 – 0:22] Hook & Design Identity
> "Hey judges! Meet **InteractUp // Youth Nexus** — our Round 1 reimagination of `interactup.in`.
>
> Instead of a static informational NGO page, we designed a **playable Kinetic Swiss Poster** built around paper-plane physics. Notice the startup pop-up loader — as the paper plane flies along its curve, it pre-warms our zero-dependency Web Audio sound effects so every click and launch feels tactile.
>
> Right on the home stage, students, colleges, brands, and founders each get an immediate, color-blocked entry pass."

### [0:22 – 0:45] Directory & Fast 3-Card Gallery Preview
> "Scrolling down, visitors can filter our entire **Program Directory** by audience, explore the National Core Committee by tenure, and preview real community moments.
>
> To keep the home screen fast and lag-free, we showcase **3 curated gallery highlights** right here on the stage, with a one-click **See More** button that opens all **19 real InteractUp reels, leader talks, and speaking battles** inside `/launchpad`."

### [0:45 – 1:08] 30s Speak Booth & Loss-Tolerant Streak
> "Next is our flagship student lab — the **30-Second Speak Booth**.
>
> A student with stage fear can start privately in **Demo Mode** or turn on **Live Mic** for real-time speech transcription. Once they finish, they get an instant pacing diagnostic, level up on our **loss-tolerant Streak Ladder** — where pausing never punishes your rank — and generate a ready-to-share LinkedIn reflection post."

### [1:08 – 1:25] Circles & Delhi Immersion Estimator
> "Over in **Circles**, students match into 6-to-7 person *Mind Nutrients* squads and filter active peers online. And for colleges, our **Delhi University Immersion** page replaces static inquiry forms with a live **Cohort Budget Estimator** at ₹3,000 per student per day."

### [1:25 – 1:48] Redesigned Login & Isolated `/dashboard` Workplace
> "Now let's sign in. Our redesigned Swiss Poster login modal supports email sign-in or **1-Click Demo Access**.
>
> Clicking **Aarav R.** launches `/dashboard` — a **completely isolated Member Workplace** separated from the public website. Members can unlock offer letters and verified credentials in the Career Vault, claim appreciation tasks, send peer recognition, or test the Admin Console."

### [1:48 – 2:00] Mobile (iPhone X) Polish & Closing
> "Finally, everything is tuned down to an **iPhone X (`375px`)** screen — with swipeable tabs, tap-outside navigation, a bottom-right **Floating Accessibility button** for Theme and Audio controls, and an auto-scrolling **Ask Bot** assistant.
>
> Built with Next.js 15, TypeScript, Tailwind v4, and Framer Motion — live right now on Vercel. Thank you!"

---

## Quick-Fire Judge Q&A Talking Points
- **"Why Kinetic Swiss Poster instead of a standard SaaS layout?"**  
  InteractUp is about fearless student expression — bold `2px` ink borders, hard offset shadows, and paper-plane motion stand out immediately and reflect youth energy.
- **"How is performance handled with 19 gallery videos/photos?"**  
  The home screen only renders 3 preview cards (`lazy` images, `metadata` video preload) and defers the full 19-item archive to `/launchpad`.
- **"What is simulated vs. real?"**  
  All UI flows, Speak Booth mic/Web Speech transcription, budget math, certificate verification, and `/dashboard` state work live in-browser; auth/points use deterministic client-side demo data (zero PII stored) for frictionless Round 1 judging.
