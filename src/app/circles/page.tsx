"use client";

import React, { useState } from "react";
import { Compass, Users } from "lucide-react";
import { PEER_RADAR } from "@/data/interactup";
import { useApp } from "@/components/ThemeProvider";

export default function CirclesPage() {
  const { openModal } = useApp();
  const [profile, setProfile] = useState("Undergraduate");
  const [goal, setGoal] = useState("Public Speaking & Fluency");
  const [filter, setFilter] = useState("All");

  const match =
    goal === "Case Solving & Ops"
      ? {
          title: "Mind Nutrients (Invite-Only 6–7 Peer Circle)",
          desc: "Deep-dive business casing, operations, and valuation taught peer-to-peer.",
        }
      : goal === "Startup & Networking"
      ? {
          title: "Startup Launchpad & Connect Circle",
          desc: "MVP testing, co-founder matchmaking, and organic city networking mixers.",
        }
      : {
          title: "Fluency Chapters + Weekend Showcases",
          desc: "Led by Mrs. Shweta Shukla & peer mentors with structured stage practice.",
        };

  const peers = PEER_RADAR.filter((p) => filter === "All" || p.track === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
        Circle Matchmaker &amp; Live Peer Radar
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
        Find Your <span className="gradient-text">Circle &amp; Peers</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
        Instant 3-step initiative matching paired with a live, working Peer Radar across campus chapters.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Matchmaker */}
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Compass className="h-5 w-5 text-[var(--cyan)]" /> Circle Matchmaker
          </h2>

          <div className="mt-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              1. Your Profile
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Undergraduate", "MBA / Postgrad", "Young Professional"].map((p) => (
                <button
                  key={p}
                  onClick={() => setProfile(p)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    profile === p
                      ? "border-[var(--violet)] bg-violet-600/15 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              2. Primary Goal
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Public Speaking & Fluency", "Case Solving & Ops", "Startup & Networking"].map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    goal === g
                      ? "border-[var(--violet)] bg-violet-600/15 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--border-glow)] bg-[var(--bg-subtle)] p-5">
            <div className="font-mono text-[11px] font-semibold uppercase text-[var(--emerald)]">
              Matched For {profile}
            </div>
            <h3 className="mt-1 font-display text-lg font-bold">{match.title}</h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{match.desc}</p>
            <button
              onClick={() => openModal("join")}
              className="mt-4 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Join Matched Circle →
            </button>
          </div>
        </div>

        {/* Live Peer Radar */}
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Users className="h-5 w-5 text-[var(--emerald)]" /> Active Peers Online Now
            </h2>
            <div className="flex gap-1.5">
              {["All", "Speaking", "Strategy", "Startup"].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    filter === t
                      ? "bg-[var(--violet)] text-white"
                      : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {peers.map((peer) => (
              <div
                key={peer.name}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${peer.gradient} text-xs font-bold text-white`}
                  >
                    {peer.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">
                      {peer.name} • {peer.chapter}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">{peer.activity}</div>
                  </div>
                </div>
                <button
                  onClick={() => openModal("join")}
                  className="glass-panel rounded-full px-3 py-1.5 text-xs font-semibold"
                >
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <blockquote className="glass-panel mt-8 rounded-2xl border-l-4 border-l-[var(--emerald)] p-5 text-sm italic text-[var(--text-secondary)]">
        &ldquo;I joined InteractUp terrified of speaking in class. Six weeks of 30-second Speak Booths and Mind Nutrients circles helped me lead my college&apos;s first national summit.&rdquo; —{" "}
        <strong className="not-italic text-[var(--text-primary)]">Riya S., Campus Lead</strong>
      </blockquote>
    </div>
  );
}
