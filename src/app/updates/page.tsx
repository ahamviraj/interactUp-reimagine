"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/components/ThemeProvider";

const ANNOUNCEMENTS = [
  {
    date: "May 2026",
    tag: "Fluency",
    title: "Mrs. Shweta Shukla's Fluency Chapters",
    desc: "Weekly structured articulation, vocal confidence, and mock press coaching now open across all 45+ campus chapters.",
  },
  {
    date: "May 2026",
    tag: "City Meetup",
    title: "Bangalore Connect Circle Meetup",
    desc: "Offline organic networking mixer uniting CA, MBA, and tech student builders in Bengaluru.",
  },
  {
    date: "Milestone",
    tag: "Community",
    title: "5,000+ Active Student Builders",
    desc: "InteractUp crosses 5,000+ members and 120+ national showcases with 100% free student access.",
  },
];

const SHOWCASES_TABLE = [
  { name: "Impromptu Debates & Stage Presence", format: "Weekly Live", audience: "Students", status: "Open" },
  { name: "Connect Circle Wellness Mixer", format: "City & Online", audience: "All Builders", status: "Open" },
  { name: "Collaborative Soft Skills Casing", format: "Squads (6–7)", audience: "UG / MBA", status: "Active" },
  { name: "Delhi University Immersion", format: "2–7 Days Field", audience: "Colleges", status: "Booking" },
];

export default function UpdatesImpactPage() {
  const { openModal } = useApp();

  return (
    <div className="space-y-10">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="rounded border-2 border-[var(--ink)] bg-[var(--orange)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
            STAGE 07 • IMPACT &amp; ANNOUNCEMENTS
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            National Impact &amp; Latest Updates
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-[var(--muted)] sm:text-base">
            Community milestones, May 2026 announcements, our Growth Promise pillars, and active national showcases.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="swiss-card overflow-hidden rounded-2xl">
            <img src="/brand/title.svg" alt="InteractUp Youth Stage Title Card" className="block aspect-video w-full object-cover" />
          </div>
        </div>
      </div>

      {/* Growth Promise Pillars */}
      <section className="grid gap-5 md:grid-cols-3">
        {[
          {
            title: "Supportive Peer Network",
            desc: "A zero-ego community where beginners and seasoned campus leaders learn side by side.",
            bg: "!bg-[var(--purple)] text-white",
          },
          {
            title: "Fearless Impromptu Expression",
            desc: "Structured 30-second Speak Booths, Turncoat debates, and Mock Press simulations.",
            bg: "!bg-[var(--emerald)] text-slate-950",
          },
          {
            title: "Wellness & Authentic Bonds",
            desc: "Connect Circle mixers and city meetups prioritizing mental wellness alongside ambition.",
            bg: "!bg-[var(--orange)] text-slate-950",
          },
        ].map((p, idx) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: -0.35 }}
            transition={{ delay: idx * 0.08 }}
            className={`swiss-card rounded-2xl p-6 ${p.bg}`}
          >
            <div className="text-xs font-extrabold uppercase tracking-wider opacity-80">
              PILLAR 0{idx + 1}
            </div>
            <h2 className="mt-2 font-display text-xl font-extrabold">{p.title}</h2>
            <p className="mt-2 text-sm font-medium opacity-90">{p.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Announcements */}
      <section className="swiss-card rounded-2xl p-6">
        <h2 className="font-display text-2xl font-extrabold">Latest Announcements</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {ANNOUNCEMENTS.map((a) => (
            <div key={a.title} className="swiss-tile rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-4">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-[var(--purple)]">{a.date}</span>
                <span className="rounded border border-[var(--ink)] bg-[var(--panel)] px-2 py-0.5">{a.tag}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-extrabold">{a.title}</h3>
              <p className="mt-1 text-xs font-medium text-[var(--muted)]">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Competitions & Showcases Table */}
      <section className="swiss-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold">Active Showcases &amp; Circles</h2>
          <button
            onClick={() => openModal("join")}
            className="swiss-btn rounded-md bg-[var(--purple)] px-4 py-2 text-xs font-bold text-white"
          >
            Quick Register
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--ink)] text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3 pr-4">Showcase / Initiative</th>
                <th className="py-3 pr-4">Format</th>
                <th className="py-3 pr-4">Audience</th>
                <th className="py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ink)]/20">
              {SHOWCASES_TABLE.map((row) => (
                <tr key={row.name}>
                  <td className="py-3.5 pr-4 font-bold">{row.name}</td>
                  <td className="py-3.5 pr-4 text-[var(--muted)]">{row.format}</td>
                  <td className="py-3.5 pr-4 text-[var(--muted)]">{row.audience}</td>
                  <td className="py-3.5 text-right">
                    <Link
                      href="/circles"
                      className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold text-slate-950"
                    >
                      {row.status}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
