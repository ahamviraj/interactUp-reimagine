"use client";

import React, { useState } from "react";
import { PEER_RADAR } from "@/data/interactup";
import { filterPeers, matchCircle } from "@/lib/interactup-logic";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";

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
        <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
          STAGE 03 • COMMUNITY CIRCLES
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
          Circle Matchmaker &amp; Active Peers
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
          Match with a weekly speaking, casing, or founder circle and connect directly with active members across Indian chapters.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="swiss-card rounded-2xl p-6">
          <h2 className="font-display text-xl font-extrabold">Circle Matchmaker</h2>

          <div className="mt-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
              1. Profile
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Undergraduate", "MBA / Postgrad", "Young Professional"].map((p) => (
                <button
                  key={p}
                  onClick={() => setProfile(p)}
                  className={`rounded-md border-2 border-[var(--ink)] px-3 py-1.5 text-xs font-bold ${
                    profile === p
                      ? "bg-[var(--ink)] text-[var(--bg)]"
                      : "bg-[var(--panel)] text-[var(--ink)]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
              2. Primary Goal
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Public Speaking & Fluency", "Case Solving & Ops", "Startup & Networking"].map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`rounded-md border-2 border-[var(--ink)] px-3 py-1.5 text-xs font-bold ${
                    goal === g
                      ? "bg-[var(--ink)] text-[var(--bg)]"
                      : "bg-[var(--panel)] text-[var(--ink)]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="swiss-tile mt-6 rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-4">
            <div className="text-xs font-extrabold uppercase text-[var(--purple)]">
              Matched for {profile}
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">{match.title}</h3>
            <p className="mt-1 text-xs font-medium text-[var(--muted)]">{match.desc}</p>
            <PaperPlaneButton
              label="Join Matched Circle"
              sentLabel="Opening..."
              onClick={() => openModal("join")}
              className="mt-4 bg-[var(--purple)] text-white"
            />
          </div>
        </section>

        <section className="swiss-card rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold">Active Peers Online</h2>
            <div className="flex flex-wrap gap-1.5">
              {["All", "Speaking", "Strategy", "Startup"].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`rounded-md border-2 border-[var(--ink)] px-2.5 py-1 text-xs font-bold ${
                    filter === t ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--panel)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 divide-y-2 divide-[var(--ink)]/20">
            {peers.map((peer) => (
              <div key={peer.name} className="flex items-center justify-between gap-3 py-3.5">
                <div>
                  <div className="text-sm font-bold">
                    {peer.name} <span className="font-medium text-[var(--muted)]">/ {peer.chapter}</span>
                  </div>
                  <div className="text-xs text-[var(--muted)]">{peer.activity}</div>
                </div>
                <button
                  onClick={() => openModal("join")}
                  className="swiss-btn rounded-md bg-[var(--panel)] px-3 py-1.5 text-xs font-bold"
                >
                  Connect
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Mind Nutrients Invite-Only Circles */}
      <section className="swiss-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded border-2 border-[var(--ink)] bg-[var(--orange)] px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
              INVITE-ONLY • 6–7 STUDENTS PER SQUAD
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Mind Nutrients Peer-Teaching Circles</h2>
          </div>
          <button
            onClick={() => openModal("join")}
            className="swiss-btn rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-bold text-[var(--bg)]"
          >
            Request Squad Invite
          </button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            ["01 • Business Casing", "Structured frameworks, market sizing, and consulting case breakdowns."],
            ["02 • Operations Mastery", "Supply chain, product execution, and early-stage startup ops."],
            ["03 • Valuation & Finance", "Financial modeling, unit economics, and investor pitch math."],
          ].map(([title, desc]) => (
            <div key={title} className="swiss-tile rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-4">
              <div className="font-display text-base font-extrabold">{title}</div>
              <p className="mt-1 text-xs font-medium text-[var(--muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
