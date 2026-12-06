"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { AUDIENCE_HERO, COMMITTEE_MEMBERS, type AudienceKey } from "@/data/interactup";
import { useApp } from "@/components/ThemeProvider";
import { NexusHeroGlobe } from "@/components/NexusHeroGlobe";
import { EcosystemBento } from "@/components/EcosystemBento";

export default function HomePage() {
  const { audience, setAudience, openModal } = useApp();
  const [quickEmail, setQuickEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const hero = AUDIENCE_HERO[audience];

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
              <Sparkles className="h-3.5 w-3.5" />
              14+ Active Initiatives • National Youth NGO
            </span>

            {/* Instant 4-Audience Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {(Object.keys(AUDIENCE_HERO) as AudienceKey[]).map((key) => {
                const item = AUDIENCE_HERO[key];
                const active = audience === key;
                return (
                  <button
                    key={key}
                    onClick={() => setAudience(key)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] text-white shadow-md"
                        : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.emoji} {item.label}
                  </button>
                );
              })}
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] sm:text-5xl lg:text-6xl">
              {hero.titleLead}
              <span className="gradient-text">{hero.titleHighlight}</span>
              {hero.titleTail}
            </h1>

            <p className="mt-4 max-w-xl text-base text-[var(--text-secondary)] sm:text-lg">
              {hero.subtitle}
            </p>

            {/* Hack Club-inspired 1-Line Quick-Join Pill */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!quickEmail.trim()) return;
                setJoined(true);
              }}
              className="glass-strong mt-6 flex max-w-md items-center gap-2 rounded-full border-[var(--border-glow)] p-1.5"
            >
              {joined ? (
                <div className="flex w-full items-center justify-between px-4 py-1.5 text-sm font-semibold text-[var(--emerald)]">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> Circle invite sent to {quickEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setJoined(false);
                      setQuickEmail("");
                    }}
                    className="text-xs underline"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    required
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder="you@campus.edu — instant circle invite"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-[var(--text-muted)]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-5 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                  >
                    Join!
                  </button>
                </>
              )}
            </form>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <NexusHeroGlobe statText={hero.stat} />
          </motion.div>
        </div>
      </section>

      {/* Bento Ecosystem & Pausable Marquee */}
      <EcosystemBento />

      {/* National Core Committee & 4-Audience Gateway */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="glass-panel rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">
                Leadership • Tenure 2026–2027
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                National Core Committee
              </h2>
            </div>
            <button
              onClick={() => openModal("join")}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--violet-bright)]"
            >
              Apply for Campus Chapter <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {COMMITTEE_MEMBERS.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-5"
              >
                <div className="font-mono text-[11px] font-semibold uppercase text-[var(--emerald)]">
                  {m.tenure}
                </div>
                <div className="mt-1 font-display text-xl font-bold">{m.name}</div>
                <div className="text-sm font-semibold text-[var(--violet-bright)]">{m.role}</div>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">{m.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
