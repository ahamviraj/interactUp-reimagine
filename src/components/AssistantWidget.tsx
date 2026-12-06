"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bot, Send, X } from "lucide-react";

const QA_ITEMS = [
  {
    q: "How do I join 30s Speak Booth?",
    a: "Head to 02 Speak Booth to test Demo Mode or your live mic in 30-second rounds — 100% free.",
    href: "/speak-streak",
    cta: "Open Speak Booth →",
  },
  {
    q: "What is Delhi Immersion pricing?",
    a: "Modular 2–7 day college cohorts start at ₹3,000/student/day for 20+ students.",
    href: "/immersion",
    cta: "Estimate Budget →",
  },
  {
    q: "How can brands partner?",
    a: "Brands can sponsor 45-campus case tracks, Youth Summits, or Streak rewards.",
    href: "/partners",
    cta: "View Partner Brief →",
  },
  {
    q: "Where is Mind Nutrients?",
    a: "Find invite-only 6–7 student casing, ops, and valuation squads on the Circles page.",
    href: "/circles",
    cta: "Explore Circles →",
  },
];

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(QA_ITEMS[0]);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div className="swiss-card mb-3 w-[min(340px,90vw)] rounded-xl p-4">
          <div className="flex items-center justify-between border-b-2 border-[var(--ink)] pb-2.5">
            <div className="flex items-center gap-2 font-display text-sm font-extrabold">
              <Bot className="h-4 w-4 text-[var(--purple)]" /> INTERACTUP BOT
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded border border-[var(--ink)] p-0.5"
              aria-label="Close assistant"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {QA_ITEMS.map((item) => (
              <button
                key={item.q}
                onClick={() => setSelected(item)}
                className={`rounded-md border border-[var(--ink)] px-2.5 py-1 text-left text-[11px] font-bold ${
                  selected.q === item.q
                    ? "bg-[var(--purple)] text-white"
                    : "bg-[var(--panel-alt)] text-[var(--ink)]"
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-lg border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-3 text-xs font-medium">
            <p>{selected.a}</p>
            <Link
              href={selected.href}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center gap-1 font-extrabold text-[var(--purple)] hover:underline"
            >
              {selected.cta}
            </Link>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="swiss-btn ml-auto flex items-center gap-2 rounded-full bg-[var(--purple)] px-4 py-2.5 text-xs font-extrabold text-white"
        aria-label="Open InteractUp Assistant"
      >
        <Bot className="h-4 w-4" />
        <span>Ask Bot</span>
        <Send className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
