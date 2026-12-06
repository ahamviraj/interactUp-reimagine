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
  const [bars, setBars] = useState<number[]>(Array(24).fill(16));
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
    setBars(Array(24).fill(16));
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
      setBars(Array.from({ length: 24 }, () => 16 + Math.random() * 60));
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
        <span className="rounded border-2 border-[var(--ink)] bg-[var(--purple)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-white">
          STAGE 02 • STUDENT LAB
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
          30s Speak Booth &amp; Streak Ladder
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
          Run a timed 30-second speaking drill using Demo Mode or your microphone, then log your session on the no-penalty Streak Ladder.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="swiss-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
              <Mic className="h-5 w-5 text-[var(--purple)]" /> 30-Second Speak Booth
            </h2>
            <span className="rounded-md border-2 border-[var(--ink)] bg-[var(--orange)] px-3 py-1 text-xs font-extrabold text-slate-950">
              00:{String(sec).padStart(2, "0")}
            </span>
          </div>

          <p className="swiss-tile mt-4 rounded-lg border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-3.5 text-sm font-semibold">
            Prompt: &ldquo;{PROMPTS[promptIdx]}&rdquo;
          </p>

          <div className="my-5 flex h-24 items-center justify-center gap-1.5 rounded-lg border-2 border-[var(--ink)] bg-[var(--bg)] px-4">
            {bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}px` }}
                className="w-2 rounded-sm bg-[var(--purple)] transition-all duration-150"
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {running ? (
              <button
                onClick={stopSession}
                className="swiss-btn inline-flex items-center gap-2 rounded-md bg-[var(--orange)] px-4 py-2 text-xs font-extrabold text-slate-950"
              >
                <Square className="h-3.5 w-3.5" /> Stop &amp; Score ({mode.toUpperCase()})
              </button>
            ) : (
              <>
                <button
                  onClick={() => startSession("demo")}
                  className="swiss-btn rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-bold text-[var(--bg)]"
                >
                  Start Demo Session
                </button>
                <button
                  onClick={() => startSession("mic")}
                  className="swiss-btn inline-flex items-center gap-1.5 rounded-md bg-[var(--panel)] px-4 py-2 text-xs font-bold"
                >
                  <Mic className="h-3.5 w-3.5" /> Use Live Mic
                </button>
              </>
            )}
            <button
              onClick={() => setPromptIdx((i) => (i + 1) % PROMPTS.length)}
              className="swiss-btn inline-flex items-center gap-1.5 rounded-md bg-[var(--panel)] px-3.5 py-2 text-xs font-bold"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Next Prompt
            </button>
          </div>

          {scored && (
            <div className="mt-4 rounded-lg border-2 border-[var(--ink)] bg-[var(--emerald)] p-3.5 text-sm font-bold text-slate-950">
              Diagnostic: Steady pacing and clear opening thesis (88/100).
            </div>
          )}
        </section>

        <section className="swiss-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-extrabold">Streak Rewards Ladder</h2>
            <span className="rounded-md border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-1 text-xs font-extrabold text-slate-950">
              Day {days} • {rank}
            </span>
          </div>

          <div className="mt-4 divide-y-2 divide-[var(--ink)] rounded-lg border-2 border-[var(--ink)]">
            <div className="flex items-center justify-between bg-[var(--panel-alt)] px-4 py-3 text-sm font-bold">
              <span>Bronze 2 — First Impromptu</span>
              <span className="text-xs">1–2 Days (Unlocked)</span>
            </div>
            <div className="flex items-center justify-between bg-[var(--panel-alt)] px-4 py-3 text-sm font-bold">
              <span>Silver 1 — Peer Showcase</span>
              <span className="text-xs">3–5 Days (Unlocked)</span>
            </div>
            <div
              className={`flex items-center justify-between px-4 py-3 text-sm font-bold ${
                days >= 7 ? "bg-[var(--emerald)] text-slate-950" : ""
              }`}
            >
              <span>Gold 1 — National Spotlight</span>
              <span className="text-xs">7+ Days {days >= 7 ? "(Unlocked)" : "(Locked)"}</span>
            </div>
          </div>

          <button
            onClick={() => setDays((d) => d + 1)}
            className="swiss-btn mt-4 rounded-md bg-[var(--purple)] px-4 py-2 text-xs font-bold text-white"
          >
            + Log Today&apos;s Session
          </button>

          <div className="swiss-tile mt-4 rounded-lg border-2 border-dashed border-[var(--ink)] bg-[var(--panel-alt)] p-4 text-xs font-medium">
            <div className="mb-1 font-extrabold uppercase tracking-wider text-[var(--purple)]">
              LinkedIn Milestone Draft
            </div>
            &ldquo;Completed Day {days} ({rank}) in the 30-Second Speak Booth at @InteractUp with student builders across 45+ Indian campuses.&rdquo;
          </div>
        </section>
      </div>
    </div>
  );
}
