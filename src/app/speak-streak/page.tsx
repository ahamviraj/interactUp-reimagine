"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, RefreshCw, Square } from "lucide-react";

const PROMPTS = [
  "What is one problem on your campus you would solve in 48 hours?",
  "Pitch your favorite app to a room of 100 student founders in 30 seconds.",
  "Why does peer-led practice outperform solo preparation?",
  "How would you pitch a campus summit sponsorship to a brand lead in 30 seconds?",
];

export default function SpeakStreakPage() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"demo" | "mic">("demo");
  const [sec, setSec] = useState(30);
  const [bars, setBars] = useState<number[]>(Array(24).fill(14));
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
    setBars(Array(24).fill(14));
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
      setBars(Array.from({ length: 24 }, () => 14 + Math.random() * 58));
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
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Student Practice Lab
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
          30-Second Speak Booth &amp; Streak Ladder
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Run a timed 30-second speaking drill using Demo Mode or your microphone, then log your session on the no-penalty Streak Ladder.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Speak Booth */}
        <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Mic className="h-4 w-4 text-[var(--accent)]" /> 30-Second Speak Booth
            </h2>
            <span className="rounded border border-[var(--rule)] bg-[var(--panel-alt)] px-2.5 py-1 text-xs font-semibold">
              00:{String(sec).padStart(2, "0")}
            </span>
          </div>

          <p className="mt-4 rounded-md border border-[var(--rule)] bg-[var(--panel-alt)] p-3.5 text-sm font-medium">
            Prompt: &ldquo;{PROMPTS[promptIdx]}&rdquo;
          </p>

          <div className="my-5 flex h-24 items-center justify-center gap-1.5 rounded-md border border-[var(--rule)] bg-[var(--panel-alt)] px-4">
            {bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}px` }}
                className="w-1.5 rounded-sm bg-[var(--ink)] transition-all duration-150"
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {running ? (
              <button
                onClick={stopSession}
                className="inline-flex items-center gap-2 rounded-md bg-rose-700 px-4 py-2 text-xs font-semibold text-white"
              >
                <Square className="h-3.5 w-3.5" /> Stop &amp; Score ({mode.toUpperCase()})
              </button>
            ) : (
              <>
                <button
                  onClick={() => startSession("demo")}
                  className="rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
                >
                  Start Demo Session
                </button>
                <button
                  onClick={() => startSession("mic")}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--rule)] px-4 py-2 text-xs font-semibold hover:border-[var(--ink)]"
                >
                  <Mic className="h-3.5 w-3.5" /> Use Live Mic
                </button>
              </>
            )}
            <button
              onClick={() => setPromptIdx((i) => (i + 1) % PROMPTS.length)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--rule)] px-3.5 py-2 text-xs font-semibold hover:border-[var(--ink)]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Next Prompt
            </button>
          </div>

          {scored && (
            <div className="mt-4 rounded-md border-l-4 border-[var(--emerald)] bg-[var(--panel-alt)] p-3.5 text-sm">
              <strong>Diagnostic:</strong> Steady pacing and clear opening thesis (88/100).
            </div>
          )}
        </section>

        {/* Streak Arena */}
        <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Streak Rewards Ladder</h2>
            <span className="text-xs font-semibold text-[var(--emerald)]">
              Day {days} • {rank}
            </span>
          </div>

          <div className="mt-4 divide-y divide-[var(--rule)] rounded-md border border-[var(--rule)]">
            <div className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-medium">Bronze 2 — First Impromptu</span>
              <span className="text-xs text-[var(--muted)]">1–2 Days (Unlocked)</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-medium">Silver 1 — Peer Showcase</span>
              <span className="text-xs text-[var(--muted)]">3–5 Days (Unlocked)</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-medium">Gold 1 — National Spotlight</span>
              <span className={`text-xs ${days >= 7 ? "font-semibold text-[var(--emerald)]" : "text-[var(--muted)]"}`}>
                7+ Days {days >= 7 ? "(Unlocked)" : "(Locked)"}
              </span>
            </div>
          </div>

          <button
            onClick={() => setDays((d) => d + 1)}
            className="mt-4 rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
          >
            + Log Today&apos;s Session
          </button>

          <div className="mt-4 rounded-md border border-[var(--rule)] bg-[var(--panel-alt)] p-4 text-xs text-[var(--muted)]">
            <div className="mb-1 font-semibold uppercase tracking-wider text-[var(--ink)]">
              LinkedIn Milestone Draft
            </div>
            &ldquo;Completed Day {days} ({rank}) in the 30-Second Speak Booth at @InteractUp with student builders across 45+ Indian campuses.&rdquo;
          </div>
        </section>
      </div>
    </div>
  );
}
