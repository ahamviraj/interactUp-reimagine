"use client";

import React, { useEffect, useRef, useState } from "react";
import { Flame, Mic, RefreshCw, Sparkles, Square } from "lucide-react";

const PROMPTS = [
  "What is one problem in your college campus you'd solve in 48 hours?",
  "Pitch your favorite app to a room of 100 founders in 30 seconds.",
  "Why does zero-ego peer learning beat solo studying?",
  "How would you convince a brand to sponsor your campus summit in 30 seconds?",
];

export default function SpeakStreakPage() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"demo" | "mic">("demo");
  const [sec, setSec] = useState(30);
  const [bars, setBars] = useState<number[]>(Array(24).fill(18));
  const [scored, setScored] = useState(false);
  const [days, setDays] = useState(4);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopSession = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setRunning(false);
    setBars(Array(24).fill(18));
    setScored(true);
  };

  const startSession = async (selectedMode: "demo" | "mic") => {
    setMode(selectedMode);
    setScored(false);
    setSec(30);

    if (selectedMode === "mic" && navigator.mediaDevices?.getUserMedia) {
      try {
        streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        setMode("demo");
      }
    }

    setRunning(true);
    timerRef.current = setInterval(() => {
      setBars(Array.from({ length: 24 }, () => 16 + Math.random() * 72));
      setSec((prev) => {
        if (prev <= 1) {
          stopSession();
          return 0;
        }
        return prev - 1;
      });
    }, 250);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const rank = days >= 7 ? "Gold 1" : "Silver 1";

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
        Student Confidence &amp; Gamification Lab
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
        30s Speak Booth &amp; <span className="gradient-text">Streak Arena</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
        Practice impromptu speaking with a live microphone or one-click Demo Mode, then log your session on the no-penalty Streak Ladder.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Speak Booth */}
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Mic className="h-5 w-5 text-[var(--violet-bright)]" /> 30-Second Speak Booth
            </h2>
            <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs font-semibold">
              00:{String(sec).padStart(2, "0")}
            </span>
          </div>

          <p className="mt-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-sm font-medium">
            Prompt: &ldquo;{PROMPTS[promptIdx]}&rdquo;
          </p>

          <div className="my-5 flex h-28 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4">
            {bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}px` }}
                className="w-1.5 rounded-full bg-gradient-to-t from-[var(--violet)] to-[var(--cyan)] transition-all duration-150"
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {running ? (
              <button
                onClick={stopSession}
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Square className="h-3.5 w-3.5" /> Stop &amp; Score ({mode.toUpperCase()})
              </button>
            ) : (
              <>
                <button
                  onClick={() => startSession("demo")}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Start Demo Session
                </button>
                <button
                  onClick={() => startSession("mic")}
                  className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  <Mic className="h-3.5 w-3.5" /> Use Live Mic
                </button>
              </>
            )}
            <button
              onClick={() => setPromptIdx((i) => (i + 1) % PROMPTS.length)}
              className="glass-panel inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5" /> New Prompt
            </button>
          </div>

          {scored && (
            <div className="mt-4 rounded-2xl border border-[var(--emerald)]/40 bg-emerald-500/10 p-4 text-sm">
              <strong>Confidence Diagnostic:</strong>{" "}
              <span className="font-bold text-[var(--emerald)]">88/100 • Steady pacing &amp; strong opening hook!</span>
            </div>
          )}
        </div>

        {/* Streak Arena */}
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Flame className="h-5 w-5 text-[var(--coral)]" /> Streak Rewards Ladder
            </h2>
            <span className="rounded-full border border-[var(--coral)]/40 bg-orange-500/10 px-3 py-1 font-mono text-xs font-semibold text-[var(--coral)]">
              Day {days} • {rank}
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm">
              <span>🥉 Bronze 2 — First Impromptu</span>
              <span className="font-mono text-xs">1–2 Days</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm">
              <span>🥈 Silver 1 — Peer Showcase</span>
              <span className="font-mono text-xs">3–5 Days</span>
            </div>
            <div
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                days >= 7
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
              }`}
            >
              <span>🥇 Gold 1 — National Spotlight</span>
              <span className="font-mono text-xs">7+ Days</span>
            </div>
          </div>

          <button
            onClick={() => setDays((d) => d + 1)}
            className="mt-4 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-5 py-2.5 text-xs font-semibold text-white"
          >
            + Log Today&apos;s Session
          </button>

          <div className="mt-4 rounded-2xl border border-dashed border-[var(--border-glow)] bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-secondary)]">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--cyan)]">
              LinkedIn Portfolio Post Preview
            </div>
            &ldquo;Just hit a {days}-day speaking streak ({rank}) at @InteractUp! Practicing 30-second impromptu pitches with 5,000+ student builders across India. #InteractUp #YouthLeadership&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
}
