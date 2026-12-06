"use client";

import React, { useState } from "react";
import { calculateImmersionBudget } from "@/lib/interactup-logic";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";

export default function ImmersionPage() {
  const { openModal } = useApp();
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(4);
  const total = calculateImmersionBudget(students, days);

  return (
    <div className="space-y-8">
      <div>
        <span className="rounded border-2 border-[var(--ink)] bg-[var(--orange)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
          STAGE 04 • FOR COLLEGES &amp; DEANS
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
          Delhi University Immersion
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
          Modular 2–7 day applied simulations in Delhi combining field market challenges, 360-degree observation, and cultural leadership.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <section className="swiss-card rounded-2xl p-6 lg:col-span-7">
          <h2 className="font-display text-xl font-extrabold">Modular Curriculum Schedule</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[var(--ink)] text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                  <th className="py-2.5 pr-4">Phase</th>
                  <th className="py-2.5 pr-4">Module</th>
                  <th className="py-2.5">Observed Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ink)]/20">
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Day 01–02</td>
                  <td className="py-3.5 pr-4">
                    <strong>Applied Simulation Arenas</strong>
                    <div className="text-xs text-[var(--muted)]">AdMack, Business Pitch, Spotlight</div>
                  </td>
                  <td className="py-3.5 text-xs text-[var(--muted)]">
                    Executive presence, persuasion, structured framing
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Day 03–04</td>
                  <td className="py-3.5 pr-4">
                    <strong>Real Delhi Market Challenge</strong>
                    <div className="text-xs text-[var(--muted)]">Field negotiation + 10 mind games</div>
                  </td>
                  <td className="py-3.5 text-xs text-[var(--muted)]">
                    Adaptability, team dynamics, real-world problem solving
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Day 05–07</td>
                  <td className="py-3.5 pr-4">
                    <strong>Cultural &amp; Summit Track</strong>
                    <div className="text-xs text-[var(--muted)]">India Gate, Qutub Minar, Lotus Temple</div>
                  </td>
                  <td className="py-3.5 text-xs text-[var(--muted)]">
                    Cross-cultural leadership &amp; International Youth Summit
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="swiss-card rounded-2xl p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-extrabold">Cohort Budget Estimator</h2>

          <div className="mt-5 space-y-4">
            <div>
              <div className="flex justify-between text-sm font-bold">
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
                className="mt-2 w-full accent-[var(--purple)]"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold">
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
                className="mt-2 w-full accent-[var(--purple)]"
              />
            </div>

            <div className="rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                Estimated Total (₹3,000 / student / day)
              </div>
              <div className="mt-1 font-display text-4xl font-extrabold text-[var(--purple)]">
                ₹{total.toLocaleString("en-IN")}
              </div>
              <p className="mt-1.5 text-xs font-medium text-[var(--muted)]">
                Includes workshops, Delhi field simulation, facilitators, and 360-degree faculty report.
              </p>
            </div>

            <PaperPlaneButton
              label="Request University Proposal"
              sentLabel="Opening..."
              onClick={() => openModal("proposal")}
              className="w-full bg-[var(--ink)] text-[var(--bg)]"
            />
          </div>
        </section>
      </div>

      {/* 12 Competencies & Delhi Landmarks (From original immersion.html) */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="swiss-card rounded-2xl p-6">
          <h2 className="font-display text-xl font-extrabold">12 Observed Competencies</h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs font-bold sm:grid-cols-3">
            {[
              "Executive Presence",
              "Persuasive Pitching",
              "Structured Casing",
              "Active Listening",
              "Crisis Negotiation",
              "Team Leadership",
              "Market Observation",
              "Impromptu Agility",
              "Cross-Cultural IQ",
              "Peer Feedback",
              "Problem Framing",
              "Ownership Mindset",
            ].map((comp) => (
              <div key={comp} className="swiss-tile rounded-md border-2 border-[var(--ink)] bg-[var(--panel-alt)] px-3 py-2">
                {comp}
              </div>
            ))}
          </div>
        </section>

        <section className="swiss-card rounded-2xl p-6">
          <h2 className="font-display text-xl font-extrabold">Delhi Sightseeing &amp; Summit Pathway</h2>
          <p className="mt-2 text-xs font-medium text-[var(--muted)]">
            Every cohort combines daytime field simulations with guided Delhi heritage visits, evening live music mixers, and International Youth Summit pathways:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "India Gate",
              "Qutub Minar",
              "Humayun's Tomb",
              "Lotus Temple",
              "Red Fort",
              "Connaught Place Market Lab",
              "Evening Live Music",
              "International Youth Summit",
            ].map((place) => (
              <span
                key={place}
                className="swiss-tile rounded-full border-2 border-[var(--ink)] bg-[var(--emerald)] px-3 py-1 text-xs font-extrabold text-slate-950"
              >
                {place}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
