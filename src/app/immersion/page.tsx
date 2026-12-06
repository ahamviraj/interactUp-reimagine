"use client";

import React, { useState } from "react";
import { calculateImmersionBudget } from "@/lib/interactup-logic";
import { useApp } from "@/components/ThemeProvider";

export default function ImmersionPage() {
  const { openModal } = useApp();
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(4);
  const total = calculateImmersionBudget(students, days);

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--terracotta)]">
          For Colleges, Deans &amp; Placement Cells
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
          Delhi University Immersion Program
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Modular 2–7 day applied simulations in Delhi combining field market challenges, 360-degree observation, and cultural leadership.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Curriculum Table */}
        <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold">Modular Curriculum Schedule</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--rule)] text-xs uppercase tracking-wider text-[var(--muted)]">
                  <th className="py-2.5 pr-4">Phase</th>
                  <th className="py-2.5 pr-4">Module</th>
                  <th className="py-2.5">Observed Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rule)]">
                <tr>
                  <td className="py-3.5 pr-4 font-medium">Day 01–02</td>
                  <td className="py-3.5 pr-4">
                    <strong>Applied Simulation Arenas</strong>
                    <div className="text-xs text-[var(--muted)]">AdMack, Business Pitch, Spotlight</div>
                  </td>
                  <td className="py-3.5 text-xs text-[var(--muted)]">
                    Executive presence, persuasion, structured framing
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium">Day 03–04</td>
                  <td className="py-3.5 pr-4">
                    <strong>Real Delhi Market Challenge</strong>
                    <div className="text-xs text-[var(--muted)]">Field negotiation + 10 mind games</div>
                  </td>
                  <td className="py-3.5 text-xs text-[var(--muted)]">
                    Adaptability, team dynamics, real-world problem solving
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium">Day 05–07</td>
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

        {/* Cohort Budget Estimator */}
        <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold">Cohort Budget Estimator</h2>

          <div className="mt-5 space-y-4">
            <div>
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
                className="mt-2 w-full accent-[var(--terracotta)]"
              />
            </div>

            <div>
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
                className="mt-2 w-full accent-[var(--terracotta)]"
              />
            </div>

            <div className="rounded-md border border-[var(--rule)] bg-[var(--panel-alt)] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Estimated Total (₹3,000 / student / day)
              </div>
              <div className="mt-1 font-display text-3xl font-bold">
                ₹{total.toLocaleString("en-IN")}
              </div>
              <p className="mt-1.5 text-xs text-[var(--muted)]">
                Includes workshops, Delhi field simulation, facilitators, and 360-degree faculty report.
              </p>
            </div>

            <button
              onClick={() => openModal("proposal")}
              className="w-full rounded-md bg-[var(--ink)] py-2.5 text-sm font-semibold text-[var(--bg)] hover:opacity-90"
            >
              Request University Proposal
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
