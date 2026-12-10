"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, Plus } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { PaperPlaneButton } from "./PaperPlaneButton";
import { useApp } from "./ThemeProvider";
import { GalleryShowcaseSection } from "./GalleryShowcaseSection";

const LIVE_EVENTS = [
  {
    tag: "IN 2 DAYS",
    title: "30s Speak Booth Live Clash",
    place: "Online • All 45+ Chapters",
    bg: "bg-[var(--purple)] text-white",
    href: "/speak-streak",
  },
  {
    tag: "THIS WEEKEND",
    title: "Connect Circle Wellness Mixer",
    place: "Bengaluru & Online",
    bg: "bg-[var(--emerald)] text-slate-950",
    href: "/circles",
  },
  {
    tag: "APPLICATIONS OPEN",
    title: "Delhi Founder Demo Day",
    place: "Delhi NCR • Startup Launchpad",
    bg: "bg-[var(--orange)] text-slate-950",
    href: "/launchpad",
  },
];

const CITIES = [
  {
    city: "Delhi NCR",
    role: "Flagship Immersion Hub",
    detail: "2–7 day University Immersion, Delhi Market Challenge, and National Mock Press.",
  },
  {
    city: "Bengaluru",
    role: "Tech & Wellness Connect",
    detail: "Offline Connect Circle mixers, Mind Nutrients casing squads, and founder coffee meets.",
  },
  {
    city: "Mumbai",
    role: "Venture & Debate Chapter",
    detail: "Startup Launchpad MVP sprints, co-founder matching, and Turncoat battles.",
  },
  {
    city: "Pune",
    role: "Fluency & Stage Chapter",
    detail: "Weekly 30s Speak Booths and soft-skills showcases across engineering & MBA colleges.",
  },
];

const STORIES = [
  {
    name: "Riya S.",
    meta: "Campus Lead • Delhi",
    quote:
      "I joined InteractUp terrified of speaking in class. Six weeks of 30-second Speak Booths and Mind Nutrients helped me lead my college's first national summit.",
  },
  {
    name: "Aarav R.",
    meta: "Silver 1 Speaker • Bengaluru",
    quote:
      "Nobody laughs when you stumble here. The zero-ego peer feedback made impromptu speaking feel natural.",
  },
  {
    name: "Dr. Meenakshi P.",
    meta: "Dean of Student Affairs",
    quote:
      "The 4-day Delhi Immersion gave our 45 students more real-world confidence than an entire semester of classroom theory.",
  },
];

const GENERAL_FAQS = [
  {
    cat: "Students",
    q: "Is InteractUp really 100% free for students?",
    a: "Yes. Speak Booths, Fluency Chapters, Connect Circle mixers, Mind Nutrients, and Startup Launchpad are completely free for student builders.",
  },
  {
    cat: "Students",
    q: "What if I have severe stage fear or zero experience?",
    a: "Start in private with the 30-Second Speak Booth Demo Mode, then join small 6–7 peer circles with zero-ego feedback.",
  },
  {
    cat: "Colleges",
    q: "How does Delhi University Immersion pricing work?",
    a: "Institutional cohorts (20+ students, 2–7 days) start at ₹3,000/student/day, including workshops, Delhi field simulations, and 360-degree faculty reports.",
  },
  {
    cat: "Brands",
    q: "How can companies and brands partner with InteractUp?",
    a: "Brands can sponsor 45-campus case tracks, co-host Demo Days, or offer product perks in Streak Arena via our Partner Brief.",
  },
];

const DEEP_FAQS = [
  {
    id: "01",
    q: "What happens during the Delhi Market Field Challenge?",
    a: "Student teams execute live market research, negotiation, and pitching tasks across Delhi hubs under facilitator observation, followed by structured debriefs.",
  },
  {
    id: "02",
    q: "How does the Loss-Tolerant Streak System work?",
    a: "Missing a day pauses your streak counter without erasing your earned rank (Bronze 2 → Silver 1 → Gold 1), encouraging consistency without burnout.",
  },
  {
    id: "03",
    q: "How do I start a new InteractUp Campus Chapter?",
    a: "Use the Join / Apply modal on any page or sign in to the Workplace to submit your campus details and connect with the National Core Committee.",
  },
];

export function HomeShowcaseSections() {
  const { openModal } = useApp();
  const [faqCat, setFaqCat] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openDeep, setOpenDeep] = useState<string>("01");

  const filteredFaqs = GENERAL_FAQS.filter((f) => faqCat === "All" || f.cat === faqCat);

  return (
    <div className="space-y-14">
      {/* 1. Dark Ink Contrast Band — Impact & Growth Promise */}
      <ScrollReveal direction="open">
        <section className="rounded-2xl border-2 border-[var(--ink)] bg-[#0f172a] p-6 text-[#faf9f6] shadow-[6px_6px_0_var(--purple)] sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#faf9f6]/20 pb-5">
            <div>
              <span className="rounded border border-[#10b981] bg-[#10b981] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
                GROWTH PROMISE • NATIONAL IMPACT
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">
                Built for Development, Confidence &amp; Authentic Bonds.
              </h2>
            </div>
            <Link
              href="/updates"
              className="swiss-btn rounded-md bg-[#faf9f6] px-4 py-2 text-xs font-extrabold text-[#0f172a]"
            >
              View Full Impact Report →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["5,000+", "Active Student Builders"],
              ["120+", "National Showcases"],
              ["45+", "Campus Chapters"],
              ["100% Free", "Student Community Access"],
            ].map(([num, lbl]) => (
              <div
                key={lbl}
                className="swiss-tile rounded-xl border-2 border-[#faf9f6]/30 bg-[#1e293b] p-4"
              >
                <div className="font-display text-2xl font-extrabold text-[#10b981] sm:text-3xl">
                  {num}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-300">{lbl}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 2. Color-Blocked Upcoming Live Events Strip */}
      <ScrollReveal direction="left">
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Upcoming Live Events
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-[var(--purple)]">
              <Calendar className="h-4 w-4" /> Jump In This Week
            </span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {LIVE_EVENTS.map((ev) => (
              <Link
                key={ev.title}
                href={ev.href}
                className={`swiss-card block rounded-2xl p-6 ${ev.bg}`}
              >
                <span className="rounded border-2 border-[#0f172a] bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                  {ev.tag}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold">{ev.title}</h3>
                <p className="mt-1.5 text-xs font-bold opacity-85">{ev.place}</p>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 3. Full 19-Item Gallery Showcase */}
      <GalleryShowcaseSection />

      {/* 4. Campus Chapters & Cities Spotlight */}
      <ScrollReveal direction="right">
        <section className="swiss-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--emerald)]">
                ACROSS INDIA
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                Campus Chapters &amp; City Hubs
              </h2>
            </div>
            <PaperPlaneButton
              label="Start a City Chapter"
              sentLabel="Opening..."
              onClick={() => openModal("join")}
              className="bg-[var(--purple)] text-white"
            />
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CITIES.map((c) => (
              <div
                key={c.city}
                className="swiss-tile rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-4"
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--purple)]">
                  <MapPin className="h-3.5 w-3.5" /> {c.city}
                </div>
                <div className="mt-1 font-display text-base font-extrabold">{c.role}</div>
                <p className="mt-1.5 text-xs font-medium text-[var(--muted)]">{c.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 4. Student Stories & Voices */}
      <ScrollReveal direction="up">
        <section>
          <div className="text-xs font-extrabold uppercase tracking-widest text-[var(--orange)]">
            VOICES FROM THE STAGE
          </div>
          <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
            Student &amp; Faculty Stories
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {STORIES.map((s) => (
              <div key={s.name} className="swiss-card rounded-2xl p-5">
                <p className="text-sm font-medium leading-relaxed text-[var(--muted)]">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <div className="mt-4 border-t-2 border-[var(--ink)]/20 pt-3">
                  <div className="font-display text-sm font-extrabold">{s.name}</div>
                  <div className="text-xs font-bold text-[var(--purple)]">{s.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 5A. FAQ Style 1: Smooth Paper-Fold Accordion with Category Tabs */}
      <ScrollReveal direction="open">
        <section className="swiss-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
                QUICK ANSWERS
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["All", "Students", "Colleges", "Brands"].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setFaqCat(c);
                    setOpenFaq(0);
                  }}
                  className={`rounded-full border-2 border-[var(--ink)] px-3.5 py-1 text-xs font-bold ${
                    faqCat === c ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--panel)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)]"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold sm:text-base"
                  >
                    <span>{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)]"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t-2 border-[var(--ink)]/20 px-5 py-3.5 text-sm font-medium text-[var(--muted)]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* 5B. FAQ Style 2: Two-Column Sticky Index + Expanding Answer Cards */}
      <ScrollReveal direction="up">
        <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <span className="rounded border-2 border-[var(--ink)] bg-[var(--orange)] px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
              PROGRAM DEEP-DIVE
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              How InteractUp Works Under the Hood
            </h2>
            <p className="mt-2 text-sm font-medium text-[var(--muted)]">
              Select any topic on the right to expand how our field simulations, streaks, and campus chapters operate.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {DEEP_FAQS.map((item) => {
              const active = openDeep === item.id;
              return (
                <div
                  key={item.id}
                  className={`swiss-card cursor-pointer rounded-2xl p-5 ${
                    active ? "bg-[var(--panel)]" : "bg-[var(--panel-alt)]"
                  }`}
                  onClick={() => setOpenDeep(item.id)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="rounded border-2 border-[var(--ink)] bg-[var(--purple)] px-2 py-0.5 text-xs font-extrabold text-white">
                        {item.id}
                      </span>
                      <h3 className="font-display text-base font-extrabold sm:text-lg">{item.q}</h3>
                    </div>
                  </div>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 overflow-hidden border-t-2 border-[var(--ink)]/20 pt-3 text-sm font-medium text-[var(--muted)]"
                      >
                        {item.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
