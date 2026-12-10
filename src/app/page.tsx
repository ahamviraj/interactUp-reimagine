"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { COMMITTEE_MEMBERS, DIRECTORY_PROGRAMS, type AudienceKey } from "@/data/interactup";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HomeShowcaseSections } from "@/components/HomeShowcaseSections";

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
  const [tenure, setTenure] = useState<string>("All Tenures");

  const programs = DIRECTORY_PROGRAMS.filter(
    (p) => filter === "all" || p.audience === filter
  );
  const committee = COMMITTEE_MEMBERS.filter(
    (m) => tenure === "All Tenures" || m.tenure === tenure
  );

  return (
    <div className="space-y-12">
      {/* Oversized Kinetic Swiss Poster Hero with Paper-Plane Banner */}
      <section>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.4rem,10.5vw,6.4rem)] font-extrabold uppercase leading-[0.9] tracking-tighter select-none"
            >
              INTERACT<span className="text-[var(--purple)]">UP</span>
              <br />
              YOUTH STAGE
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <ScrollReveal direction="right" delay={0.08}>
              <div className="swiss-card overflow-hidden rounded-2xl">
                <img
                  src="/brand/banner.svg"
                  alt="InteractUp Paper Plane Banner"
                  className="block aspect-video w-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t-2 border-[var(--ink)] pt-5">
          <p className="max-w-xl text-base font-medium text-[var(--muted)] sm:text-lg">
            A registered national youth NGO turning stage fear into public confidence across 45+ Indian campuses. 100% free for student builders.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              href="/speak-streak"
              className="swiss-btn w-full rounded-md bg-[var(--ink)] px-5 py-2.5 text-center text-sm font-bold text-[var(--bg)] sm:w-auto"
            >
              Launch 30s Speak Booth
            </Link>
            <Link
              href="/immersion"
              className="swiss-btn w-full rounded-md bg-[var(--panel)] px-5 py-2.5 text-center text-sm font-bold text-[var(--ink)] sm:w-auto"
            >
              Delhi Immersion Estimator
            </Link>
          </div>
        </div>

        {/* Tilted Festival Stage-Pass Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Link
            href="/speak-streak"
            className="block rounded-2xl border-2 border-[var(--ink)] bg-[var(--purple)] p-6 text-white shadow-[6px_6px_0_var(--ink)] transition duration-200 md:-rotate-2 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[10px_10px_0_var(--ink)]"
          >
            <div className="text-xs font-extrabold uppercase tracking-widest opacity-85">
              PASS 01 • STUDENTS
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold">30s Speak Booth</h2>
            <p className="mt-2 text-sm opacity-95">
              Practice impromptu speaking with live waveform pacing and zero-ego peer rounds.
            </p>
          </Link>

          <Link
            href="/partners"
            className="block rounded-2xl border-2 border-[var(--ink)] bg-[var(--emerald)] p-6 text-slate-950 shadow-[6px_6px_0_var(--ink)] transition duration-200 md:rotate-1 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[10px_10px_0_var(--ink)]"
          >
            <div className="text-xs font-extrabold uppercase tracking-widest opacity-85">
              PASS 02 • NETWORK
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold">45+ Campuses</h2>
            <p className="mt-2 text-sm font-medium opacity-90">
              5,000+ builders, 120+ national showcases, and brand-sponsored campus case tracks.
            </p>
          </Link>

          <Link
            href="/immersion"
            className="block rounded-2xl border-2 border-[var(--ink)] bg-[var(--orange)] p-6 text-slate-950 shadow-[6px_6px_0_var(--ink)] transition duration-200 md:-rotate-1 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[10px_10px_0_var(--ink)]"
          >
            <div className="text-xs font-extrabold uppercase tracking-widest opacity-85">
              PASS 03 • COLLEGES
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Delhi Immersion</h2>
            <p className="mt-2 text-sm font-medium opacity-90">
              2–7 day applied market simulations in Delhi starting at ₹3,000/student/day.
            </p>
          </Link>
        </div>
      </section>

      {/* Marquee Ticker Strip */}
      <div className="-mx-4 overflow-hidden border-y-2 border-[var(--ink)] bg-[var(--ink)] py-3 text-[var(--bg)] sm:-mx-6">
        <div className="animate-swiss-ticker flex w-max gap-8 text-xs font-extrabold uppercase tracking-widest sm:text-sm">
          <span>5,000+ STUDENT BUILDERS</span><span>✦</span>
          <span>120+ NATIONAL SHOWCASES</span><span>✦</span>
          <span>45+ CAMPUS CHAPTERS</span><span>✦</span>
          <span>DELHI UNIVERSITY IMMERSION</span><span>✦</span>
          <span>100% FREE ACCESS</span><span>✦</span>
          <span>5,000+ STUDENT BUILDERS</span><span>✦</span>
          <span>120+ NATIONAL SHOWCASES</span><span>✦</span>
          <span>45+ CAMPUS CHAPTERS</span><span>✦</span>
        </div>
      </div>

      {/* Program Directory Table */}
      <ScrollReveal direction="open">
      <section className="swiss-card rounded-2xl p-4 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-extrabold sm:text-2xl">PROGRAM DIRECTORY</h2>
          <div className="flex w-full gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
            {AUDIENCE_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`shrink-0 whitespace-nowrap rounded-full border-2 px-3.5 py-1 text-xs font-bold transition ${
                  filter === tab.key
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--ink)] bg-[var(--panel)] text-[var(--ink)] hover:bg-[var(--panel-alt)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--ink)] text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)] sm:text-xs">
                <th className="py-3 pr-3 sm:pr-4">Program</th>
                <th className="hidden py-3 pr-4 sm:table-cell">Audience</th>
                <th className="hidden py-3 pr-4 md:table-cell">Format</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ink)]/20">
              {programs.map((item) => (
                <tr key={item.id}>
                  <td className="py-3.5 pr-3 sm:pr-4">
                    <div className="font-bold">{item.name}</div>
                    <div className="mt-0.5 text-[11px] font-medium text-[var(--muted)] sm:hidden">
                      {item.audienceLabel} • {item.format}
                    </div>
                  </td>
                  <td className="hidden py-3.5 pr-4 font-medium text-[var(--muted)] sm:table-cell">{item.audienceLabel}</td>
                  <td className="hidden py-3.5 pr-4 text-[var(--muted)] md:table-cell">{item.format}</td>
                  <td className="py-3.5 text-right">
                    <Link
                      href={item.href}
                      className="swiss-btn inline-block whitespace-nowrap rounded-md bg-[var(--panel)] px-3 py-1.5 text-xs font-bold"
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
      </ScrollReveal>

      {/* National Core Committee with Tenure Filters */}
      <ScrollReveal direction="up">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[var(--purple)]">
              LEADERSHIP DIRECTORY
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
              National Core Committee
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {["All Tenures", "2026 · Core", "2025 · Alumni", "2024 · Alumni"].map((t) => (
              <button
                key={t}
                onClick={() => setTenure(t)}
                className={`rounded-full border-2 border-[var(--ink)] px-3 py-1 text-xs font-bold ${
                  tenure === t ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--panel)]"
                }`}
              >
                {t}
              </button>
            ))}
            <PaperPlaneButton
              label="Apply for Chapter"
              sentLabel="Opening..."
              onClick={() => openModal("join")}
              className="bg-[var(--emerald)] text-slate-950"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {committee.map((m) => (
            <div key={m.name} className="swiss-card rounded-xl p-5">
              <div className="text-xs font-extrabold uppercase text-[var(--emerald)]">{m.tenure}</div>
              <div className="mt-1 font-display text-xl font-extrabold">{m.name}</div>
              <div className="text-sm font-bold text-[var(--purple)]">{m.role}</div>
              <p className="mt-2 text-xs font-medium text-[var(--muted)]">{m.focus}</p>
            </div>
          ))}
        </div>
      </section>
      </ScrollReveal>

      <HomeShowcaseSections />
    </div>
  );
}
