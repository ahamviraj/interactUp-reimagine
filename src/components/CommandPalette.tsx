"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles } from "lucide-react";
import { useApp } from "./ThemeProvider";

const COMMANDS = [
  { label: "Home • Cyber-Nexus 3D Hero", tag: "Explore", href: "/" },
  { label: "30s Speak Booth & Streak Arena", tag: "Student Lab", href: "/speak-streak" },
  { label: "Circle Matchmaker & Live Peer Radar", tag: "Community", href: "/circles" },
  { label: "Delhi University Immersion & Budget Estimator", tag: "Colleges", href: "/immersion" },
  { label: "Companies, Brands & Partners Blueprints", tag: "B2B / CSR", href: "/partners" },
  { label: "Startup Launchpad, Chapters & Event Gallery", tag: "Founders", href: "/launchpad" },
];

export function CommandPalette() {
  const { cmdOpen, setCmdOpen, toggleTheme, openModal } = useApp();
  const [query, setQuery] = useState("");
  const router = useRouter();

  if (!cmdOpen) return null;

  const filtered = COMMANDS.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.tag.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[14vh] backdrop-blur-sm"
      onClick={() => setCmdOpen(false)}
    >
      <div
        className="glass-strong w-[min(560px,92vw)] overflow-hidden rounded-2xl border border-[var(--border-glow)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, audience, or action..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
            ESC
          </span>
        </div>

        <div className="max-h-72 space-y-1 overflow-y-auto p-2">
          {filtered.map((item) => (
            <button
              key={item.href}
              onClick={() => {
                setCmdOpen(false);
                setQuery("");
                router.push(item.href);
              }}
              className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition hover:bg-[var(--bg-subtle)]"
            >
              <span className="font-medium text-[var(--text-primary)]">{item.label}</span>
              <span className="rounded-full border border-[var(--border-glow)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--violet-bright)]">
                {item.tag}
              </span>
            </button>
          ))}

          <div className="mt-2 border-t border-[var(--border-hairline)] pt-2">
            <button
              onClick={() => {
                toggleTheme();
                setCmdOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <Sparkles className="h-4 w-4 text-[var(--cyan)]" />
              Toggle Light / Dark Polarity
            </button>
            <button
              onClick={() => {
                setCmdOpen(false);
                openModal("join");
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <Sparkles className="h-4 w-4 text-[var(--emerald)]" />
              Open Unified Youth Nexus Onboarding
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
