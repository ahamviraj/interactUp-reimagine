"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COMMITTEE_MEMBERS, DIRECTORY_PROGRAMS, type AudienceKey } from "@/data/interactup";
import { useApp } from "@/components/ThemeProvider";
import { ChapterNetworkCanvas } from "@/components/ChapterNetworkCanvas";

const AUDIENCE_TABS: { key: AudienceKey; label: string }[] = [
  { key: "all", label: "All Programs" },
  { key: "student", label: "Students" },
  { key: "college", label: "Colleges" },
  { key: "brand", label: "Companies & Brands" },
  { key: "founder", label: "Founders" },
];

export default function HomePage() {
  const { openModal } = useApp();
  const [filter, setFilter] = useState<AudienceKey>("all");

  const programs = DIRECTORY_PROGRAMS.filter(
    (p) => filter === "all" || p.audience === filter
  );

  return (
    <div className="space-y-10">
      {/* Direct Editorial Workspace Opening */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            Registered National Youth NGO • 14+ Active Initiatives
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold leading-[1.1] sm:text-5xl">
            Weekly speaking rounds, peer casing circles, and Delhi field immersion.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[var(--muted)]">
            InteractUp brings together 5,000+ students across 45+ campus chapters at zero cost, alongside structured immersion cohorts for universities and case tracks for brand partners.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/speak-streak"
              className="rounded-md bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] hover:opacity-90"
            >
              Open 30s Speak Booth
            </Link>
            <Link
              href="/immersion"
              className="rounded-md border border-[var(--rule)] bg-[var(--panel)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
            >
              Estimate Immersion Budget
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ChapterNetworkCanvas />
        </div>
      </section>

      {/* Program Directory Table */}
      <section className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold">Program Directory</h2>
          <div className="flex flex-wrap gap-1.5">
            {AUDIENCE_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                  filter === tab.key
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--rule)] bg-[var(--panel)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--rule)] text-xs uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3 pr-4">Program</th>
                <th className="py-3 pr-4">Audience</th>
                <th className="py-3 pr-4">Format</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((item) => (
                <tr key={item.id} className="border-b border-[var(--rule)] last:border-b-0">
                  <td className="py-3.5 pr-4 font-semibold">{item.name}</td>
                  <td className="py-3.5 pr-4 text-[var(--muted)]">{item.audienceLabel}</td>
                  <td className="py-3.5 pr-4 text-[var(--muted)]">{item.format}</td>
                  <td className="py-3.5 text-right">
                    <Link
                      href={item.href}
                      className="inline-block whitespace-nowrap rounded-md border border-[var(--rule)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--ink)]"
                    >
                      {item.ctaLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* National Core Committee */}
      <section className="border-t border-[var(--rule)] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Tenure 2026–2027
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold">National Core Committee</h2>
          </div>
          <button
            onClick={() => openModal("join")}
            className="rounded-md border border-[var(--rule)] bg-[var(--panel)] px-4 py-2 text-xs font-semibold hover:border-[var(--ink)]"
          >
            Apply for Campus Chapter
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {COMMITTEE_MEMBERS.map((m) => (
            <div
              key={m.name}
              className="rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-5"
            >
              <div className="text-xs font-medium text-[var(--emerald)]">{m.tenure}</div>
              <div className="mt-1 font-display text-lg font-bold">{m.name}</div>
              <div className="text-sm font-medium text-[var(--accent)]">{m.role}</div>
              <p className="mt-2 text-xs text-[var(--muted)]">{m.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
