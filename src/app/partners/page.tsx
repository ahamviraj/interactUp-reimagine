"use client";

import React from "react";
import { Check } from "lucide-react";
import { useApp } from "@/components/ThemeProvider";

const TIERS = [
  {
    badge: "Challenge Partner",
    title: "Campus Case & Hackathon Track",
    fig: "FIG_01 // TRACK_ACTIVATION • 45_CAMPUSES",
    highlight: false,
    bullets: [
      "Branded problem statement across 45+ campus chapters",
      "Direct access to top-ranked Streak & Case builders",
      "Co-branded social & Event Gallery spotlight",
    ],
    cta: "Sponsor a Track",
  },
  {
    badge: "Flagship Ecosystem Partner",
    title: "National Youth Summit & Immersion",
    fig: "FIG_02 // SUMMIT_CSR • 5000+_REACH",
    highlight: true,
    bullets: [
      "Title branding on National Showcases & Immersion",
      "Curated internship & campus talent hiring pipeline",
      "Executive jury seats + verified CSR impact report",
    ],
    cta: "Partner With Us →",
  },
  {
    badge: "Community & Perks",
    title: "Student Tools & Credits Partner",
    fig: "FIG_03 // PRODUCT_ADOPTION • REWARDS_API",
    highlight: false,
    bullets: [
      "Feature your product in Streak Arena rewards",
      "Host live product workshops in Startup Launchpad",
      "Verified student builder adoption metrics",
    ],
    cta: "Request Media Kit",
  },
];

export default function PartnersPage() {
  const { openModal } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
        For Companies, Brands &amp; CSR Partners
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
        Co-Create With India&apos;s <span className="gradient-text">Youth Nexus</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
        A dedicated B2B &amp; Brand Partnership hub featuring youth reach metrics, sponsorship blueprints, and campus talent pipelines.
      </p>

      {/* KPI Strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["5,000+", "Active Student Builders"],
          ["45+", "Campus Chapters"],
          ["120+", "National Showcases"],
          ["Registered", "National Youth NGO"],
        ].map(([val, label]) => (
          <div key={label} className="glass-panel rounded-2xl p-5">
            <div className="font-display text-2xl font-bold gradient-text sm:text-3xl">{val}</div>
            <div className="mt-1 text-xs text-[var(--text-secondary)]">{label}</div>
          </div>
        ))}
      </div>

      {/* Tiers */}
      <div id="tiers" className="mt-8 grid gap-5 lg:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.title}
            className={`glass-panel flex flex-col justify-between rounded-3xl p-6 ${
              tier.highlight ? "border-[var(--border-glow)]" : ""
            }`}
          >
            <div>
              <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--violet-bright)]">
                {tier.badge}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold">{tier.title}</h2>

              <div className="mt-3 rounded-xl border border-dashed border-[var(--border-glow)] bg-gradient-to-r from-cyan-500/10 to-violet-600/10 px-3 py-2 font-mono text-[11px] text-[var(--cyan)]">
                {tier.fig}
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {tier.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => openModal("partner")}
              className={`mt-6 w-full rounded-full py-2.5 text-xs font-semibold transition ${
                tier.highlight
                  ? "bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] text-white shadow-lg shadow-violet-600/25"
                  : "glass-panel"
              }`}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
