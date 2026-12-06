"use client";

import React, { useState } from "react";
import { Rocket } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/interactup";
import { useApp } from "@/components/ThemeProvider";

export default function LaunchpadPage() {
  const { openModal } = useApp();
  const [cat, setCat] = useState("all");

  const items = GALLERY_ITEMS.filter((g) => cat === "all" || g.cat === cat);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
        Founders, City Chapters &amp; Event Archive
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
        Startup Launchpad &amp; <span className="gradient-text">Event Gallery</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
        Test MVPs, meet co-founders, explore city chapters across India, and browse our national showcase archive.
      </p>

      {/* Startup Launchpad Banner */}
      <div className="glass-panel mt-7 flex flex-wrap items-center justify-between gap-5 rounded-3xl p-6 sm:p-8">
        <div>
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--emerald)]">
            ● COHORT OPEN
          </span>
          <h2 className="mt-3 flex items-center gap-2 font-display text-2xl font-bold">
            <Rocket className="h-5 w-5 text-[var(--coral)]" /> Ready to Test Your MVP or Find a Co-Founder?
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Submit your pitch deck for peer validation, live demo days, and venture feedback.
          </p>
        </div>
        <button
          onClick={() => openModal("pitch")}
          className="rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25"
        >
          Submit Pitch Deck →
        </button>
      </div>

      {/* Filters & Event Gallery */}
      <div id="chapters" className="mt-8 flex flex-wrap gap-2">
        {[
          ["all", "All Archive"],
          ["talks", "Leader Talks"],
          ["debates", "Debates & Mock Press"],
          ["meetups", "Workshops & Chapters"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setCat(key)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              cat === key
                ? "bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] text-white"
                : "glass-panel text-[var(--text-secondary)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--violet-bright)]">
                {item.badge}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--emerald)]">
                {item.status}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold">{item.title}</h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
