# Redesign Plan — Human-Crafted Editorial Edition (`REDESIGN_PLAN.md`)

> **Approach:** Transform InteractUp Reimagined from a neon-heavy "Cyber-Nexus" prototype into a **human-crafted, publication-grade editorial platform** that feels authentic, authoritative, and ready for real-world NGO deployment—combining `Newsreader` + `Plus Jakarta Sans` typography, warm paper/charcoal ink polarity, `1px` architectural rules, zero emoji chrome, and structured asymmetric grids.

---

## Scope
- **In:**
  - New workspace skills (`human-craft-editorial`, `production-readiness-qa`).
  - Redesigned visual & layout architecture (`REDESIGN_PLAN.md`).
  - 5 new standalone editorial HTML inspirations (`inspirations-v2/01`–`05` + `index.html`) demonstrating the human-crafted layout before updating the Next.js app.
- **Out:**
  - Overwriting `brand-assets/` or deleting `inspirations/` v1 (kept for comparison).
  - Modifying the Next.js `src/` app until the new editorial inspirations are reviewed.

---

## 1. Layout & Visual Architecture Changes

| Area | Previous Prototype (v1) | Human-Crafted Redesign (v2) |
| :--- | :--- | :--- |
| **Palette & Polarity** | Neon violet/cyan gradients + glowing mesh blobs | Warm Editorial Paper (`#F7F5F0`) / Charcoal Ink (`#0C0E12`) with restrained Deep Indigo (`#3B28CC`), Forest Emerald (`#0D7A5F`), and Terracotta (`#C85A32`). |
| **Typography** | All-sans uppercase + gradient-text headlines | `Newsreader` serif display (with italic emphasis) + `Plus Jakarta Sans` UI + `JetBrains Mono` tabular numbers. |
| **Navigation** | Floating glass pill + bottom mobile dock | Clean sticky single-row editorial header (`1px` bottom rule, crisp links, theme toggle, `Join Community` CTA) + inline Hero Audience Bar. |
| **Iconography** | Emojis (`🎓 🏛️ 🏢 🚀 🎙️ 🔥`) in pills and headers | Monochrome `1.5px` stroke SVG icons and typographic indices (`01`, `02`, `03`). |
| **Information Density** | Uniform rounded glass cards | Asymmetric 12-column editorial spreads, structured curriculum/tier comparison tables, and grounded peer/impact quotes. |

---

## 2. Action Items

- [x] **Add** `human-craft-editorial` and `production-readiness-qa` skills to `.agents/skills/`.
- [x] **Author** `REDESIGN_PLAN.md` following `concise-planning` structure.
- [ ] **Build** shared editorial design system (`inspirations-v2/editorial.css`, `editorial.js`).
- [ ] **Create** 5 editorial inspiration pages (`01-editorial-hero-split.html` through `05-launchpad-editorial-archive.html` + `index.html`).
- [ ] **Validate** all v2 HTML pages in light/dark mode and mobile/desktop widths, then **commit & push** via conventional commits.

---

## 3. Validation
- Verify `inspirations-v2/` renders cleanly in both Warm Paper (Light) and Charcoal Ink (Dark) modes with zero horizontal overflow, zero emoji chrome, and readable WCAG AA contrast.
- Once approved, apply this exact editorial system to the Next.js app in `src/` with unit tests (`vitest`) for interactive calculators/filters and full `npm run lint` + `npm run build` checks.
