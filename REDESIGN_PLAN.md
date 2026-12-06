# Revised Redesign Plan — Unslopped Architecture (`REDESIGN_PLAN.md`)

> **Approach:** Apply the `unslop` visual and copy profiles (`unslop-visual`, `unslop-copy`) alongside `concise-planning`, `test-driven-development`, `lint-and-validate`, `systematic-debugging`, and `git-pushing`. Instead of a stock SaaS landing page (fixed top pill navbar + centered hero + 4-stat strip + 3-card pricing), InteractUp Reimagined uses an **authentic youth-organization workspace & directory layout** with zero AI-template clichés.

---

## Scope
- **In:**
  - Workspace skills: `unslop-visual`, `unslop-copy`, updated `human-craft-editorial`, and `production-readiness-qa`.
  - Revised layout architecture breaking away from stock SaaS patterns.
  - Concrete prototype (`inspirations-v2/06-unslop-sidebar-workspace.html`) demonstrating the unslopped layout.
- **Out:**
  - Deleting `brand-assets/` or earlier `inspirations/` archives.
  - Modifying `src/` until the unslopped direction is confirmed.

---

## 1. What `unslop` Eliminates From Our Earlier Drafts

| Slop Default Detected | Unslopped Replacement |
| :--- | :--- |
| Fixed top navbar (logo left, 4–5 links, 1 CTA right) + blurred glass chrome | **Left Directory Rail (`240px` desktop)** with solid `1px` border, crisp section links, and direct audience filters (collapses cleanly on mobile). |
| Centered hero -> 4-stat strip -> features -> 3-card tiers -> closing CTA | **Direct Workspace Entry:** Opens straight into the interactive **Program & Audience Directory** paired with a live **30s Speak Booth / Delhi Immersion / Partner Brief** canvas. |
| "One serif display + Inter + JetBrains Mono" shortcut & gradient H1 text | **Unified Grotesk System** (`Bricolage Grotesque` headings + `IBM Plex Sans` body) with solid high-contrast ink—zero `background-clip: text` gradients. |
| AI buzzwords (`ecosystem`, `seamless`, `unlock potential`, `Ready to...?`) | **Plain, specific organizer copy** grounded in real programs (*Fluency Chapters*, *Mind Nutrients*, *Delhi Market Challenge*, *₹3,000/student/day*). |

---

## 2. Action Items

- [x] **Inspect** `C:\Users\testt\.gemini\config\skills\unslop\` (`SKILL.md`, `react-design.md`, `writing.md`).
- [x] **Add** `unslop-visual` and `unslop-copy` skills to `.agents/skills/` and align `human-craft-editorial`.
- [x] **Revise** `REDESIGN_PLAN.md` to replace stock SaaS layout patterns with a Left-Rail Community Workspace.
- [ ] **Create** `inspirations-v2/06-unslop-sidebar-workspace.html` as the concrete unslopped reference mockup.
- [ ] **Commit & push** skills, revised plan, and mockup via conventional commit (`git-pushing`).

---

## 3. Validation
- Confirm `inspirations-v2/06-unslop-sidebar-workspace.html` contains zero blurred-glass navs, zero gradient-text H1s, zero emoji UI chrome, and zero banned `unslop` phrases.
- Run `npx tsc --noEmit` and `git status --short --branch` before pushing.
