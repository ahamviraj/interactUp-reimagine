"use client";

import React, { useState } from "react";
import { Building2, Calculator } from "lucide-react";
import { useApp } from "@/components/ThemeProvider";

export default function ImmersionPage() {
  const { openModal } = useApp();
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(4);
  const total = students * days * 3000;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
        For Colleges, Deans &amp; Placement Cells
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
        Delhi <span className="gradient-text">University Immersion</span> Program
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
        Natively integrated 2–7 day applied simulations in Delhi with 360° observation, faculty insights, and transparent cohort budgeting.
      </p>

      <div id="journey" className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Spatial Rotational Timeline */}
        <div className="glass-panel rounded-3xl p-6 lg:col-span-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Building2 className="h-5 w-5 text-[var(--cyan)]" /> 01 • Spatial Rotational Journey
          </h2>

          <div className="mt-5 space-y-4 border-l-2 border-[var(--border-glow)] pl-5">
            <div className="relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
              <span className="absolute -left-[27px] top-5 h-3 w-3 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)]" />
              <div className="font-mono text-[11px] font-semibold text-[var(--cyan)]">
                DAY 01–02 • PEDAGOGY &amp; ARENAS
              </div>
              <div className="mt-1 font-display text-base font-bold">Applied Simulation &amp; Spotlight Arena</div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                AdMack, Business Pitch, and 360° observation across 12 leadership &amp; communication competencies.
              </p>
            </div>

            <div className="relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
              <span className="absolute -left-[27px] top-5 h-3 w-3 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)]" />
              <div className="font-mono text-[11px] font-semibold text-[var(--emerald)]">
                DAY 03–04 • FIELD SIMULATION
              </div>
              <div className="mt-1 font-display text-base font-bold">Real Delhi Market Challenge</div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Live team execution in Delhi markets paired with 10 curated mind games and facilitated debriefs.
              </p>
            </div>

            <div className="relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
              <span className="absolute -left-[27px] top-5 h-3 w-3 rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)]" />
              <div className="font-mono text-[11px] font-semibold text-[var(--coral)]">
                DAY 05–07 • CULTURE &amp; SUMMIT
              </div>
              <div className="mt-1 font-display text-base font-bold">Delhi Landmarks &amp; International Youth Summit</div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                India Gate, Qutub Minar, Humayun&apos;s Tomb, Lotus Temple, Red Fort + evening live music &amp; summit pathway.
              </p>
            </div>
          </div>
        </div>

        {/* Live Cohort Budget Estimator */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Calculator className="h-5 w-5 text-[var(--violet-bright)]" /> 02 • Cohort Budget Estimator
            </h2>

            <div className="mt-5">
              <div className="flex justify-between text-sm font-semibold">
                <span>Cohort Size</span>
                <span>{students} Students</span>
              </div>
              <input
                type="range"
                min={20}
                max={150}
                step={5}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--violet)]"
              />
            </div>

            <div className="mt-5">
              <div className="flex justify-between text-sm font-semibold">
                <span>Program Duration</span>
                <span>{days} Days</span>
              </div>
              <input
                type="range"
                min={2}
                max={7}
                step={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--violet)]"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--border-glow)] bg-gradient-to-br from-violet-600/15 to-cyan-500/10 p-5">
              <div className="font-mono text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Institutional Total (₹3,000 / student / day)
              </div>
              <div className="mt-1 font-display text-4xl font-bold gradient-text">
                ₹{total.toLocaleString("en-IN")}
              </div>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Includes workshops, Delhi field simulation, facilitators, and 360° faculty outcome report.
              </p>
            </div>
          </div>

          <button
            onClick={() => openModal("proposal")}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25"
          >
            Request University Proposal →
          </button>
        </div>
      </div>
    </div>
  );
}
