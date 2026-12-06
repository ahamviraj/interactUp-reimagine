"use client";

import React from "react";
import { useApp } from "@/components/ThemeProvider";

export default function PartnersPage() {
  const { openModal } = useApp();

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Corporate, Brand &amp; CSR Partnerships
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
          Partner With a Registered National Youth NGO
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Sponsor national campus case challenges, discover emerging student talent across 45+ chapters, or collaborate on CSR youth leadership programs.
        </p>
      </div>

      {/* Grounded NGO Reach */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["5,000+", "Student Members"],
          ["45+", "Campus Chapters"],
          ["120+", "National Showcases"],
          ["Registered", "National Youth NGO"],
        ].map(([val, label]) => (
          <div key={label} className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-4">
            <div className="font-display text-2xl font-bold">{val}</div>
            <div className="mt-0.5 text-xs text-[var(--muted)]">{label}</div>
          </div>
        ))}
      </div>

      {/* Partnership Table (No 3-card cliché) */}
      <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">Partnership Formats</h2>
          <button
            onClick={() => openModal("partner")}
            className="rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
          >
            Request Partner Brief
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--rule)] text-xs uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3 pr-4">Format</th>
                <th className="py-3 pr-4">Scope &amp; Deliverables</th>
                <th className="py-3">Reach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rule)]">
              <tr>
                <td className="py-3.5 pr-4 font-semibold">Campus Case &amp; Hackathon Track</td>
                <td className="py-3.5 pr-4 text-[var(--muted)]">
                  Branded problem statement, finalist evaluation, and direct access to top Streak &amp; Case builders.
                </td>
                <td className="py-3.5 text-xs font-medium">45+ Campuses</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold">National Youth Summit &amp; Immersion</td>
                <td className="py-3.5 pr-4 text-[var(--muted)]">
                  Title attribution on national showcases, executive jury seats, campus hiring pipeline, and CSR impact report.
                </td>
                <td className="py-3.5 text-xs font-medium">5,000+ Members</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold">Student Tools &amp; Credits Partner</td>
                <td className="py-3.5 pr-4 text-[var(--muted)]">
                  Product credits inside Streak Arena rewards and live product workshops in Startup Launchpad.
                </td>
                <td className="py-3.5 text-xs font-medium">14+ Initiatives</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
