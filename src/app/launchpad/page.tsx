"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/interactup";
import { filterGallery } from "@/lib/interactup-logic";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";

export default function LaunchpadPage() {
  const { openModal } = useApp();
  const [cat, setCat] = useState("all");

  const items = filterGallery(GALLERY_ITEMS, cat);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
            STAGE 06 • FOUNDERS &amp; EVENT ARCHIVE
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Startup Launchpad &amp; Event Gallery
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
            19 real InteractUp showcases, reels, leader talks, speaking battles, and city meetups sourced from interactup.in.
          </p>
        </div>
        <PaperPlaneButton
          label="Submit Venture Summary"
          sentLabel="Opening..."
          onClick={() => openModal("pitch")}
          className="bg-[var(--purple)] text-white"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ["all", `All Archive (${GALLERY_ITEMS.length})`],
          ["reels", "Reels & Clips (4)"],
          ["talks", "Leader Talks (7)"],
          ["debates", "Debates & Battles (4)"],
          ["meetups", "Workshops & Meetups (4)"],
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
          <div
            key={item.id}
            className="swiss-card relative flex flex-col justify-between overflow-hidden rounded-xl transition-all duration-200 hover:z-10 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[10px_10px_0_var(--ink)]"
          >
            <div>
              <div className="aspect-video w-full border-b-2 border-[var(--ink)] bg-slate-950">
                {item.mediaType === "video" ? (
                  <video
                    src={item.mediaUrl}
                    controls
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={item.mediaUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="uppercase tracking-wider text-[var(--purple)]">{item.badge}</span>
                  <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2 py-0.5 text-slate-950">
                    {item.status}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-lg font-extrabold">{item.title}</h2>
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">{item.desc}</p>
              </div>
            </div>
            <div className="border-t-2 border-[var(--ink)]/20 px-5 py-3">
              <a
                href={item.mediaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--purple)] hover:underline"
              >
                Open Original Media <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
