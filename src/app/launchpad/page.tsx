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
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            Founders, Chapters &amp; Archive
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
            Startup Launchpad &amp; Event Archive
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
            Test MVPs, find co-founders, and browse workshops, debates, and city chapter meetups.
          </p>
        </div>
        <button
          onClick={() => openModal("pitch")}
          className="rounded-md bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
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
            className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold ${
              cat === key
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                : "border-[var(--rule)] bg-[var(--panel)] text-[var(--muted)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[var(--muted)]">
                {item.badge}
              </span>
              <span className="font-medium text-[var(--emerald)]">{item.status}</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold">{item.title}</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
