"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { INITIATIVES } from "@/data/interactup";

function Odometer({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 32));
    const t = setInterval(() => {
      cur = Math.min(target, cur + step);
      setVal(cur);
      if (cur >= target) clearInterval(t);
    }, 24);
    return () => clearInterval(t);
  }, [target]);
  return (
    <span>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const HUE_STYLES: Record<string, string> = {
  violet: "hover:border-violet-500/50 hover:shadow-[0_14px_38px_-12px_rgba(124,58,237,0.35)]",
  emerald: "hover:border-emerald-500/50 hover:shadow-[0_14px_38px_-12px_rgba(16,185,129,0.35)]",
  coral: "hover:border-orange-500/50 hover:shadow-[0_14px_38px_-12px_rgba(249,115,22,0.35)]",
};

export function EcosystemBento() {
  const [tab, setTab] = useState<"all" | "speaking" | "wellness" | "strategy">("all");
  const [paused, setPaused] = useState(false);

  const visible = INITIATIVES.filter((i) => tab === "all" || i.category === tab);

  return (
    <section className="mx-auto mt-14 max-w-6xl px-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
            14+ Active Initiatives
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Our Growth Promise: <span className="gradient-text">Development &amp; Happiness</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["all", "All"],
              ["speaking", "Speaking"],
              ["wellness", "Wellness & Immersion"],
              ["strategy", "Casing & Startups"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === key
                  ? "bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] text-white"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {visible.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`glass-panel flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 ${HUE_STYLES[item.hue]}`}
            >
              <div>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--cyan)]">
                  {item.badge}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{item.description}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[var(--violet-bright)]">{item.cta} →</span>
            </Link>
          ))}
        </div>

        <div className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-6 lg:col-span-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--emerald)]">
              Live Telemetry
            </span>
            <div className="mt-3 font-display text-5xl font-bold gradient-text">
              <Odometer target={5000} />
            </div>
            <div className="mt-1 font-semibold">Active Student Builders</div>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Zero-ego, 100% free youth community empowering stage confidence, leadership, and venture creation across India.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="font-display text-2xl font-bold">
                <Odometer target={120} />
              </div>
              <div className="text-xs text-[var(--text-secondary)]">National Showcases</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="font-display text-2xl font-bold">
                <Odometer target={45} />
              </div>
              <div className="text-xs text-[var(--text-secondary)]">Campus Chapters</div>
            </div>
          </div>
        </div>
      </div>

      {/* Pausable Live Initiatives Marquee */}
      <div className="mt-8 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
          Live Youth Nexus Stream
        </span>
        <button
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      <div className="mt-2.5 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-3">
        <div className={`flex w-max gap-3 ${paused ? "animate-marquee-paused" : "animate-marquee"}`}>
          {[
            "🎙️ 30s Speak Booth",
            "🏛️ Delhi University Immersion",
            "🔥 Streak Arena (Bronze → Gold)",
            "🧠 Mind Nutrients Circles",
            "🚀 Startup Launchpad",
            "🤝 Bangalore Connect Circle",
            "🎙️ 30s Speak Booth",
            "🏛️ Delhi University Immersion",
            "🔥 Streak Arena (Bronze → Gold)",
            "🧠 Mind Nutrients Circles",
          ].map((label, idx) => (
            <span
              key={idx}
              className="whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-1.5 text-xs font-semibold"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
