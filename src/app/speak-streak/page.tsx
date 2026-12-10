"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, RefreshCw, Square } from "lucide-react";

const PROMPTS = [
  "What makes a community worth belonging to?",
  "What is one problem on your campus you would solve in 48 hours?",
  "Pitch your favorite app to 100 student founders in 30 seconds.",
  "Why does peer-led practice outperform solo preparation?",
];

const ACCOMPLISHMENTS = [
  "Completed a 30-second Speak Booth drill",
  "Hosted a peer learning session in Mind Nutrients",
  "Participated in a Weekend Speaking Battle",
  "Pitched an MVP at Startup Launchpad",
];

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  start: () => void;
  stop: () => void;
}

export default function SpeakStreakPage() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"demo" | "mic">("demo");
  const [sec, setSec] = useState(30);
  const [bars, setBars] = useState<number[]>(Array(24).fill(16));
  const [scored, setScored] = useState(false);
  const [transcript, setTranscript] = useState("");

  // Loss-Tolerant Streak Simulator + Activity Log
  const [days, setDays] = useState(4);
  const [paused, setPaused] = useState(false);
  const [activityLog, setActivityLog] = useState<string[]>([
    "Day 4 • Completed 30s Speak Booth (+1)",
    "Day 3 • Unlocked Silver 1 Rank",
  ]);

  // LinkedIn Reflection Post Builder
  const [accomplishment, setAccomplishment] = useState(ACCOMPLISHMENTS[0]);
  const [reflection, setReflection] = useState(
    "Practicing out loud in a zero-ego room made stage fear disappear."
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recogRef = useRef<SpeechRecognitionLike | null>(null);

  const stopSession = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (recogRef.current) {
      try {
        recogRef.current.stop();
      } catch {
        // ignore if already stopped
      }
      recogRef.current = null;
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
        const win = window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionLike;
          webkitSpeechRecognition?: new () => SpeechRecognitionLike;
        };
        const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
        if (Rec) {
          const recog = new Rec();
          recog.continuous = true;
          recog.interimResults = true;
          recog.lang = "en-IN";
          recog.onresult = (e) => {
            const text = Array.from(e.results)
              .map((r) => r[0].transcript)
              .join(" ");
            setTranscript(text);
          };
          recog.start();
          recogRef.current = recog;
        }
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

  const rank = days >= 7 ? "Gold 1" : days >= 3 ? "Silver 1" : "Bronze 2";

  const winStreak = () => {
    const next = days + 1;
    setDays(next);
    setPaused(false);
    setActivityLog((prev) => [`Day ${next} • Won speaking session (+1)`, ...prev].slice(0, 5));
  };

  const pauseStreak = () => {
    setPaused(true);
    setActivityLog((prev) => [`Streak paused at Day ${days} — ${rank} rank preserved`, ...prev].slice(0, 5));
  };

  const resetStreak = () => {
    setDays(1);
    setPaused(false);
    setActivityLog(["Demo reset to Day 1 • Bronze 2"]);
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="rounded border-2 border-[var(--ink)] bg-[var(--purple)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-white">
          STAGE 02 • STUDENT LAB
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-5xl">
          30s Speak Booth &amp; Streak Simulator
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
          Practice with Demo Mode, Live Mic + Web Speech transcription, or manual typing, then test our loss-tolerant Streak Ladder.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Speak Booth */}
        <section className="swiss-card rounded-2xl p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold sm:text-xl">
              <Mic className="h-5 w-5 shrink-0 text-[var(--purple)]" /> 30-Second Speak Booth
            </h2>
            <span className="rounded-md border-2 border-[var(--ink)] bg-[var(--orange)] px-3 py-1 text-xs font-extrabold text-slate-950">
              00:{String(sec).padStart(2, "0")}
            </span>
          </div>

          <p className="swiss-tile mt-4 rounded-lg border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-3.5 text-sm font-semibold">
            Prompt: &ldquo;{PROMPTS[promptIdx]}&rdquo;
          </p>

          <div className="my-4 flex h-20 items-center justify-center gap-1 overflow-hidden rounded-lg border-2 border-[var(--ink)] bg-[var(--bg)] px-2.5 sm:gap-1.5 sm:px-4">
            {bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}px` }}
                className="flex-1 max-w-[8px] rounded-sm bg-[var(--purple)] transition-all duration-150"
              />
            ))}
          </div>

          {/* Live Web Speech Transcript / Manual Fallback */}
          <textarea
            rows={2}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Live speech transcript appears here during Live Mic, or type your 30-second draft..."
            className="mb-4 w-full rounded-lg border-2 border-[var(--ink)] bg-[var(--bg)] p-3 text-base font-medium outline-none sm:text-xs"
          />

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
                  <Mic className="h-3.5 w-3.5" /> Live Mic + Transcript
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

        {/* Loss-Tolerant Streak Simulator */}
        <section className="swiss-card rounded-2xl p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold sm:text-xl">Loss-Tolerant Streak Ladder</h2>
            <span className="rounded-md border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-1 text-xs font-extrabold text-slate-950">
              Day {days} • {rank} {paused ? "(Paused)" : ""}
            </span>
          </div>

          <div className="mt-4 divide-y-2 divide-[var(--ink)] rounded-lg border-2 border-[var(--ink)]">
            <div className="flex items-center justify-between gap-2 bg-[var(--panel-alt)] px-3 py-2.5 text-xs font-bold sm:px-4 sm:text-sm">
              <span>Bronze 2 — First Impromptu</span>
              <span className="shrink-0 text-[11px] sm:text-xs">1–2 Days (Unlocked)</span>
            </div>
            <div
              className={`flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-bold sm:px-4 sm:text-sm ${
                days >= 3 ? "bg-[var(--panel-alt)]" : ""
              }`}
            >
              <span>Silver 1 — Peer Showcase</span>
              <span className="shrink-0 text-[11px] sm:text-xs">3–6 Days {days >= 3 ? "(Unlocked)" : "(Locked)"}</span>
            </div>
            <div
              className={`flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-bold sm:px-4 sm:text-sm ${
                days >= 7 ? "bg-[var(--emerald)] text-slate-950" : ""
              }`}
            >
              <span>Gold 1 — National Spotlight</span>
              <span className="shrink-0 text-[11px] sm:text-xs">7+ Days {days >= 7 ? "(Unlocked)" : "(Locked)"}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={winStreak}
              className="swiss-btn rounded-md bg-[var(--purple)] px-3.5 py-2 text-xs font-bold text-white"
            >
              Win Session (+1)
            </button>
            <button
              onClick={pauseStreak}
              className="swiss-btn rounded-md bg-[var(--orange)] px-3.5 py-2 text-xs font-extrabold text-slate-950"
            >
              Pause Streak (Keep Rank)
            </button>
            <button
              onClick={resetStreak}
              className="swiss-btn rounded-md bg-[var(--panel)] px-3.5 py-2 text-xs font-bold"
            >
              Reset
            </button>
          </div>

          <div className="mt-4 rounded-lg border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-3.5 text-xs">
            <div className="mb-1.5 font-extrabold uppercase tracking-wider text-[var(--purple)]">
              Recent Activity
            </div>
            <ul className="space-y-1 font-medium text-[var(--muted)]">
              {activityLog.map((entry, idx) => (
                <li key={idx}>• {entry}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* LinkedIn Reflection Post Builder */}
      <section className="swiss-card rounded-2xl p-4 sm:p-6">
        <h2 className="font-display text-lg font-extrabold sm:text-xl">LinkedIn Reflection Post Builder</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-extrabold uppercase text-[var(--muted)]">Accomplishment</label>
              <select
                value={accomplishment}
                onChange={(e) => setAccomplishment(e.target.value)}
                className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-base font-semibold outline-none sm:text-sm"
              >
                {ACCOMPLISHMENTS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-extrabold uppercase text-[var(--muted)]">One-Sentence Reflection</label>
              <input
                type="text"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-base font-medium outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="swiss-tile rounded-xl border-2 border-dashed border-[var(--ink)] bg-[var(--panel-alt)] p-4 text-xs font-medium">
            <div className="mb-1 font-extrabold uppercase tracking-wider text-[var(--purple)]">
              Generated Post Preview
            </div>
            &ldquo;{accomplishment} on Day {days} ({rank}) with @InteractUp! {reflection} #InteractUp #YouthLeadership&rdquo;
          </div>
        </div>
      </section>
    </div>
  );
}
