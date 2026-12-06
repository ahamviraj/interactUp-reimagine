"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS } from "@/data/interactup";
import { filterGallery } from "@/lib/interactup-logic";
import { useApp } from "@/components/ThemeProvider";

export default function LaunchpadPage() {
  const { openModal } = useApp();
  const [cat, setCat] = useState("all");

  const items = filterGallery(GALLERY_ITEMS, cat);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
            STAGE 06 • FOUNDERS &amp; ARCHIVE
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Startup Launchpad &amp; Event Archive
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
            Test MVPs, find co-founders, and browse workshops, debates, and city chapter meetups.
          </p>
        </div>
        <button
          onClick={() => openModal("pitch")}
          className="swiss-btn rounded-md bg-[var(--purple)] px-4 py-2.5 text-xs font-bold text-white"
        >
          Submit Venture Summary
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ["all", "All Archive"],
          ["talks", "Mentorship & Talks"],
          ["debates", "Debates & Mock Press"],
          ["meetups", "City Chapters"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setCat(key)}
            className={`rounded-full border-2 border-[var(--ink)] px-4 py-1.5 text-xs font-bold ${
              cat === key ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--panel)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="swiss-card rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="uppercase tracking-wider text-[var(--purple)]">{item.badge}</span>
              <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2 py-0.5 text-slate-950">
                {item.status}
              </span>
            </div>
            <h2 className="mt-2 font-display text-lg font-extrabold">{item.title}</h2>
            <p className="mt-1 text-xs font-medium text-[var(--muted)]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
