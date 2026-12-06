---
name: frontend-motion-3d
description: Guidelines for building high-craft interactive UI, 3D/canvas visuals, micro-animations, and responsive layouts for the InteractUp Reimagined hackathon project without layout collisions or performance regressions.
---

# Frontend Motion, 3D & Interactive UI Standards

## Core Principles
1. **Purposeful Interactivity:** Every animation, 3D scene, or interactive widget must reinforce InteractUp's energy (e.g., voice/waveform reactivity, network/bridge metaphors, smooth transitions) without blocking content or causing motion sickness.
2. **Zero Overlap & Collision:** Carousels, cards, and sticky headers must use proper layout containment (`overflow-hidden`, explicit grid/flex tracks, or CSS scroll-snap/GSAP/Framer Motion layout transitions) so elements never collide mid-transition.
3. **Contrast & Theme Polarity:** Both light and dark modes must maintain WCAG AA contrast (≥ 4.5:1 for body text, ≥ 3:1 for large headings/UI). Never leave bright radial glares behind light text in dark mode.
4. **Responsive First:** Support 375px mobile, 768px tablet, and 1440px+ desktop cleanly. Desktop views must use horizontal space intentionally (no cramped mobile-only drawers leaving empty margins).
5. **Graceful Degradation:** Interactive features requiring hardware (like the Speak Booth microphone) must include a one-click **Demo / Simulated Mode** so judges and visitors without mic permissions can still experience the full interaction.
6. **Reduced Motion:** Respect `prefers-reduced-motion: reduce` for heavy animations and 3D loops.
