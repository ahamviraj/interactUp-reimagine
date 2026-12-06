"use client";

import React from "react";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";

export default function PartnersPage() {
  const { openModal } = useApp();

  return (
    <div className="space-y-8">
      <div>
        <span className="rounded border-2 border-[var(--ink)] bg-[var(--purple)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-white">
          STAGE 05 • BRANDS &amp; CSR PARTNERS
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
          Partner With a Registered National Youth NGO
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
          Sponsor national campus case challenges, discover emerging student talent across 45+ chapters, or collaborate on CSR youth leadership programs.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["5,000+", "Student Members"],
          ["45+", "Campus Chapters"],
          ["120+", "National Showcases"],
          ["Registered", "National Youth NGO"],
        ].map(([val, label]) => (
          <div key={label} className="swiss-card rounded-xl p-4">
            <div className="font-display text-2xl font-extrabold text-[var(--purple)]">{val}</div>
            <div className="mt-0.5 text-xs font-bold text-[var(--muted)]">{label}</div>
          </div>
        ))}
      </div>

      <section className="swiss-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold">Partnership Formats</h2>
          <PaperPlaneButton
            label="Request Partner Brief"
            sentLabel="Opening..."
            onClick={() => openModal("partner")}
            className="bg-[var(--emerald)] text-slate-950"
          />
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--ink)] text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3 pr-4">Format</th>
                <th className="py-3 pr-4">Scope &amp; Deliverables</th>
                <th className="py-3">Reach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ink)]/20">
              <tr>
                <td className="py-3.5 pr-4 font-bold">Campus Case &amp; Hackathon Track</td>
                <td className="py-3.5 pr-4 text-[var(--muted)]">
                  Branded problem statement, finalist evaluation, and direct access to top Streak &amp; Case builders.
                </td>
                <td className="py-3.5 text-xs font-extrabold">45+ Campuses</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-bold">National Youth Summit &amp; Immersion</td>
                <td className="py-3.5 pr-4 text-[var(--muted)]">
                  Title attribution on national showcases, executive jury seats, campus hiring pipeline, and CSR impact report.
                </td>
                <td className="py-3.5 text-xs font-extrabold">5,000+ Members</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-bold">Student Tools &amp; Credits Partner</td>
                <td className="py-3.5 pr-4 text-[var(--muted)]">
                  Product credits inside Streak Arena rewards and live product workshops in Startup Launchpad.
                </td>
                <td className="py-3.5 text-xs font-extrabold">14+ Initiatives</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
