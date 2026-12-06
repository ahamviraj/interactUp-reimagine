"use client";

import React, { useState } from "react";
import { PEER_RADAR } from "@/data/interactup";
import { filterPeers, matchCircle } from "@/lib/interactup-logic";
import { useApp } from "@/components/ThemeProvider";

export default function CirclesPage() {
  const { openModal } = useApp();
  const [profile, setProfile] = useState("Undergraduate");
  const [goal, setGoal] = useState("Public Speaking & Fluency");
  const [filter, setFilter] = useState("All");

  const match = matchCircle(goal);
  const peers = filterPeers(PEER_RADAR, filter);

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Circle Matchmaker &amp; Peer Directory
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
          Find Your Circle &amp; Active Peers
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Match with a weekly speaking, casing, or founder circle and connect directly with active members across Indian chapters.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Matchmaker */}
        <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6">
          <h2 className="font-display text-lg font-bold">Circle Matchmaker</h2>

          <div className="mt-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              1. Profile
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Undergraduate", "MBA / Postgrad", "Young Professional"].map((p) => (
                <button
                  key={p}
                  onClick={() => setProfile(p)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    profile === p
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-[var(--rule)] bg-[var(--panel)] text-[var(--muted)]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              2. Primary Goal
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Public Speaking & Fluency", "Case Solving & Ops", "Startup & Networking"].map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    goal === g
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-[var(--rule)] bg-[var(--panel)] text-[var(--muted)]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-md border border-[var(--rule)] bg-[var(--panel-alt)] p-4">
            <div className="text-xs font-semibold uppercase text-[var(--emerald)]">
              Matched for {profile}
            </div>
            <h3 className="mt-1 font-display text-base font-bold">{match.title}</h3>
            <p className="mt-1 text-xs text-[var(--muted)]">{match.desc}</p>
            <button
              onClick={() => openModal("join")}
              className="mt-4 rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
            >
              Join Matched Circle
            </button>
          </div>
        </section>

        {/* Live Peer Radar */}
        <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold">Active Peers Online</h2>
            <div className="flex flex-wrap gap-1.5">
              {["All", "Speaking", "Strategy", "Startup"].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    filter === t
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-[var(--rule)] text-[var(--muted)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 divide-y divide-[var(--rule)]">
            {peers.map((peer) => (
              <div key={peer.name} className="flex items-center justify-between gap-3 py-3.5">
                <div>
                  <div className="text-sm font-semibold">
                    {peer.name} <span className="font-normal text-[var(--muted)]">/ {peer.chapter}</span>
                  </div>
                  <div className="text-xs text-[var(--muted)]">{peer.activity}</div>
                </div>
                <button
                  onClick={() => openModal("join")}
                  className="rounded-md border border-[var(--rule)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--ink)]"
                >
                  Connect
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
