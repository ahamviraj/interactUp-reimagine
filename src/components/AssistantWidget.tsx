"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Accessibility, Bot, Moon, Send, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "./ThemeProvider";

interface ChatMessage {
  from: "bot" | "user";
  text: string;
  href?: string;
  cta?: string;
}

const QUICK_PROMPTS = [
  "How do I join 30s Speak Booth?",
  "Delhi Immersion pricing?",
  "How can brands partner?",
  "Where is Mind Nutrients?",
];

function getBotReply(query: string): ChatMessage {
  const q = query.toLowerCase();
  if (q.includes("speak") || q.includes("booth") || q.includes("streak")) {
    return {
      from: "bot",
      text: "Head to 02 Speak Booth to test Demo Mode or your live mic in 30-second rounds — 100% free.",
      href: "/speak-streak",
      cta: "Open Speak Booth →",
    };
  }
  if (q.includes("immersion") || q.includes("delhi") || q.includes("price") || q.includes("cost") || q.includes("college")) {
    return {
      from: "bot",
      text: "Modular 2–7 day Delhi University Immersion cohorts start at ₹3,000/student/day for 20+ students.",
      href: "/immersion",
      cta: "Estimate Cohort Budget →",
    };
  }
  if (q.includes("partner") || q.includes("brand") || q.includes("sponsor") || q.includes("csr")) {
    return {
      from: "bot",
      text: "Brands can sponsor 45-campus case tracks, Youth Summits, or Streak rewards across 5,000+ builders.",
      href: "/partners",
      cta: "View Partner Brief →",
    };
  }
  if (q.includes("mind") || q.includes("circle") || q.includes("peer") || q.includes("fluency")) {
    return {
      from: "bot",
      text: "Explore Circle Matchmaker, active peers, and invite-only Mind Nutrients squads (6–7 students).",
      href: "/circles",
      cta: "Explore Circles →",
    };
  }
  if (q.includes("startup") || q.includes("pitch") || q.includes("gallery") || q.includes("event")) {
    return {
      from: "bot",
      text: "Submit a venture summary or browse 19 archived reels, talks, and debates in Launchpad.",
      href: "/launchpad",
      cta: "Open Launchpad →",
    };
  }
  return {
    from: "bot",
    text: "InteractUp connects 5,000+ student builders across 45+ campus chapters. Try asking about Speak Booth, Delhi Immersion, Mind Nutrients, or Brand Partnerships!",
    href: "/",
    cta: "View Program Directory →",
  };
}

export function AssistantWidget() {
  const { theme, toggleTheme, sfxOn, toggleSfx } = useApp();
  const [open, setOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: "bot",
      text: "Hi! Ask me anything about InteractUp's Speak Booth, Delhi Immersion, Circles, or Brand Partnerships.",
    },
  ]);
  const chatListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const scrollToBottom = () => {
      if (chatListRef.current) {
        chatListRef.current.scrollTop = chatListRef.current.scrollHeight;
      }
    };
    const raf = requestAnimationFrame(scrollToBottom);
    const timer = setTimeout(scrollToBottom, 60);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [messages, open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [...prev, { from: "user", text: trimmed }, reply]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div className="swiss-card mb-3 flex w-[min(360px,92vw)] flex-col rounded-xl p-4">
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

          {/* Chat History */}
          <div
            ref={chatListRef}
            className="my-3 max-h-52 space-y-2.5 overflow-y-auto overscroll-contain pr-1 text-xs"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-lg border-2 border-[var(--ink)] p-2.5 font-medium ${
                  m.from === "user"
                    ? "ml-6 bg-[var(--purple)] text-white"
                    : "mr-4 bg-[var(--panel-alt)] text-[var(--ink)]"
                }`}
              >
                <p>{m.text}</p>
                {m.href && (
                  <Link
                    href={m.href}
                    onClick={() => setOpen(false)}
                    className="mt-1.5 inline-block font-extrabold text-[var(--purple)] hover:underline"
                  >
                    {m.cta}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Quick Chips */}
          <div className="mb-2.5 flex flex-wrap gap-1">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuery(q)}
                className="rounded border border-[var(--ink)] bg-[var(--panel)] px-2 py-0.5 text-[10px] font-bold hover:bg-[var(--panel-alt)]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Text Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="flex gap-1.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question..."
              className="min-w-0 flex-1 rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-2.5 py-1.5 text-base font-medium outline-none sm:text-xs"
            />
            <button
              type="submit"
              className="swiss-btn inline-flex items-center justify-center rounded-md bg-[var(--purple)] px-3 py-1.5 text-white"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {a11yOpen && (
        <div className="swiss-card mb-3 w-64 rounded-xl p-3.5 lg:hidden">
          <div className="flex items-center justify-between border-b-2 border-[var(--ink)] pb-2">
            <div className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase">
              <Accessibility className="h-4 w-4 text-[var(--purple)]" /> Accessibility
            </div>
            <button
              type="button"
              onClick={() => setA11yOpen(false)}
              className="rounded border border-[var(--ink)] p-0.5"
              aria-label="Close accessibility menu"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="swiss-btn flex w-full items-center justify-between rounded-lg bg-[var(--panel-alt)] px-3 py-2 text-xs font-bold"
            >
              <span className="flex items-center gap-2">
                {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--orange)]" /> : <Moon className="h-4 w-4 text-[var(--purple)]" />}
                Theme Mode
              </span>
              <span className="rounded border border-[var(--ink)] bg-[var(--panel)] px-2 py-0.5 text-[10px] font-extrabold uppercase">
                {theme === "dark" ? "Dark" : "Light"}
              </span>
            </button>
            <button
              type="button"
              onClick={toggleSfx}
              className="swiss-btn flex w-full items-center justify-between rounded-lg bg-[var(--panel-alt)] px-3 py-2 text-xs font-bold"
            >
              <span className="flex items-center gap-2">
                {sfxOn ? <Volume2 className="h-4 w-4 text-[var(--emerald)]" /> : <VolumeX className="h-4 w-4 text-[var(--muted)]" />}
                Audio SFX
              </span>
              <span className="rounded border border-[var(--ink)] bg-[var(--panel)] px-2 py-0.5 text-[10px] font-extrabold uppercase">
                {sfxOn ? "On" : "Muted"}
              </span>
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            setA11yOpen((v) => !v);
            setOpen(false);
          }}
          className="swiss-btn flex h-10 w-10 items-center justify-center rounded-full bg-[var(--emerald)] text-slate-950 lg:hidden"
          aria-label="Accessibility controls (Theme & Audio)"
          aria-expanded={a11yOpen}
        >
          <Accessibility className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setA11yOpen(false);
          }}
          className="swiss-btn flex items-center gap-2 rounded-full bg-[var(--purple)] px-4 py-2.5 text-xs font-extrabold text-white"
          aria-label="Open InteractUp Assistant"
        >
          <Bot className="h-4 w-4" />
          <span>Ask Bot</span>
          <Send className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
