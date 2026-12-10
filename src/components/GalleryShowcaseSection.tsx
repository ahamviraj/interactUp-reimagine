"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Film } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/interactup";
import { filterGallery } from "@/lib/interactup-logic";
import { playClick } from "@/lib/sfx";
import { ScrollReveal } from "./ScrollReveal";

const GALLERY_FILTERS: [string, string][] = [
  ["all", `All Showcase (${GALLERY_ITEMS.length})`],
  ["reels", "Reels & Clips (4)"],
  ["talks", "Leader Talks (7)"],
  ["debates", "Debates & Battles (4)"],
  ["meetups", "Workshops & Meetups (4)"],
];

export function GalleryShowcaseSection() {
  const [cat, setCat] = useState("all");
  const items = filterGallery(GALLERY_ITEMS, cat);
  const previewItems = items.slice(0, 3);

  return (
    <ScrollReveal direction="up">
      <section id="home-gallery" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
              <Film className="h-3.5 w-3.5" /> ARCHIVE • {GALLERY_ITEMS.length} LIVE MOMENTS
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-4xl">
              National Stage &amp; Event Gallery
            </h2>
            <p className="mt-1 max-w-2xl text-sm font-medium text-[var(--muted)]">
              Previewing 3 highlights from {GALLERY_ITEMS.length} real InteractUp reels, leader talks, speaking battles, and city meetups.
            </p>
          </div>
          <Link
            href="/launchpad"
            onClick={() => playClick()}
            className="swiss-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--purple)] px-4 py-2 text-xs font-extrabold text-white"
          >
            See More ({GALLERY_ITEMS.length}) <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {GALLERY_FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                playClick();
                setCat(key);
              }}
              className={`rounded-full border-2 border-[var(--ink)] px-3.5 py-1.5 text-xs font-bold transition ${
                cat === key
                  ? "bg-[var(--ink)] text-[var(--bg)] shadow-[2px_2px_0_var(--purple)]"
                  : "bg-[var(--panel)] text-[var(--ink)] hover:bg-[var(--panel-alt)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewItems.map((item) => (
            <div
              key={item.id}
              className="swiss-card relative flex flex-col justify-between overflow-hidden rounded-xl transition-all duration-200 hover:z-10 hover:-translate-y-1.5 hover:shadow-[9px_9px_0_var(--ink)]"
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
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                    <span className="uppercase tracking-wider text-[var(--purple)]">
                      {item.badge}
                    </span>
                    <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2 py-0.5 text-slate-950">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-extrabold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                    {item.desc}
                  </p>
                </div>
              </div>
              <div className="border-t-2 border-[var(--ink)]/15 px-4 py-2.5">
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

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] px-5 py-4">
          <div className="text-xs font-bold text-[var(--muted)] sm:text-sm">
            Showing <span className="font-extrabold text-[var(--ink)]">{previewItems.length}</span> of{" "}
            <span className="font-extrabold text-[var(--ink)]">{items.length}</span> archived items in this view ({GALLERY_ITEMS.length} total).
          </div>
          <Link
            href="/launchpad"
            onClick={() => playClick()}
            className="swiss-btn inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--bg)]"
          >
            See All {GALLERY_ITEMS.length} Gallery Items <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </ScrollReveal>
  );
}
