"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useApp } from "./ThemeProvider";

const COMMANDS = [
  { label: "01 • Youth Stage & Program Directory", tag: "Home", href: "/" },
  { label: "02 • 30-Second Speak Booth & Streaks", tag: "Students", href: "/speak-streak" },
  { label: "03 • Circle Matchmaker & Peer Radar", tag: "Peers", href: "/circles" },
  { label: "04 • Delhi University Immersion & Estimator", tag: "Colleges", href: "/immersion" },
  { label: "05 • Brands, Companies & CSR Brief", tag: "Partners", href: "/partners" },
  { label: "06 • Startup Launchpad & Event Archive", tag: "Founders", href: "/launchpad" },
  { label: "07 • National Impact & Announcements", tag: "Updates", href: "/updates" },
  { label: "08 • Member Signing Dashboard & Workplace", tag: "Workplace", href: "/dashboard" },
  { label: "09 • Verify Certificate Credential", tag: "Credentials", href: "/verify-certificate" },
  { label: "10 • Privacy Policy & Terms", tag: "Legal", href: "/privacy" },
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 pt-[14vh]"
      onClick={() => setCmdOpen(false)}
    >
      <div
        className="swiss-card w-[min(540px,92vw)] overflow-hidden rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b-2 border-[var(--ink)] px-4 py-3">
          <Search className="h-4 w-4" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any stage, program, or action..."
            className="w-full bg-transparent text-sm font-medium outline-none"
          />
          <span className="rounded border-2 border-[var(--ink)] px-1.5 py-0.5 text-[11px] font-bold">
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
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-[var(--panel-alt)]"
            >
              <span>{item.label}</span>
              <span className="rounded border border-[var(--ink)] px-2 py-0.5 text-xs">{item.tag}</span>
            </button>
          ))}

          <div className="mt-2 border-t-2 border-[var(--ink)] pt-2">
            <button
              onClick={() => {
                toggleTheme();
                setCmdOpen(false);
              }}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-[var(--panel-alt)]"
            >
              Invert Light / Dark Polarity
            </button>
            <button
              onClick={() => {
                setCmdOpen(false);
                openModal("join");
              }}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--purple)] hover:bg-[var(--panel-alt)]"
            >
              Join a Circle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
