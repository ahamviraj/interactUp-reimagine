"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useApp } from "./ThemeProvider";

const COMMANDS = [
  { label: "Program Directory (Home)", tag: "Directory", href: "/" },
  { label: "30-Second Speak Booth & Streak Ladder", tag: "Students", href: "/speak-streak" },
  { label: "Circle Matchmaker & Live Peer Radar", tag: "Peers", href: "/circles" },
  { label: "Delhi University Immersion & Estimator", tag: "Colleges", href: "/immersion" },
  { label: "College, Corporate & CSR Partner Brief", tag: "Partners", href: "/partners" },
  { label: "Startup Launchpad & Event Archive", tag: "Founders", href: "/launchpad" },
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[14vh]"
      onClick={() => setCmdOpen(false)}
    >
      <div
        className="w-[min(540px,92vw)] overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--panel)] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--rule)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--muted)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a program, page, or action..."
            className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--subtle)]"
          />
          <span className="rounded border border-[var(--rule)] px-1.5 py-0.5 text-[11px] text-[var(--muted)]">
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
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-[var(--panel-alt)]"
            >
              <span className="font-medium text-[var(--ink)]">{item.label}</span>
              <span className="text-xs text-[var(--muted)]">{item.tag}</span>
            </button>
          ))}

          <div className="mt-2 border-t border-[var(--rule)] pt-2">
            <button
              onClick={() => {
                toggleTheme();
                setCmdOpen(false);
              }}
              className="block w-full rounded-md px-3 py-2 text-left text-sm text-[var(--muted)] hover:bg-[var(--panel-alt)] hover:text-[var(--ink)]"
            >
              Toggle Light / Dark Mode
            </button>
            <button
              onClick={() => {
                setCmdOpen(false);
                openModal("join");
              }}
              className="block w-full rounded-md px-3 py-2 text-left text-sm text-[var(--muted)] hover:bg-[var(--panel-alt)] hover:text-[var(--ink)]"
            >
              Join a Circle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
