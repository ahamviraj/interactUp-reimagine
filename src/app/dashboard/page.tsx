"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardList,
  Download,
  Flame,
  Lock,
  Moon,
  Shield,
  Star,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";
import { isVaultUnlocked, sortLeaderboard, type LeaderboardMember } from "@/lib/interactup-logic";

type TabKey = "vault" | "tasks" | "peer" | "checklist" | "admin";

const INITIAL_ROSTER: LeaderboardMember[] = [
  { name: "Aarav R.", chapter: "Delhi Chapter", role: "Student", points: 480 },
  { name: "Meera K.", chapter: "Bengaluru Connect", role: "Campus Lead", points: 410 },
  { name: "Dev V.", chapter: "Mumbai Chapter", role: "Founder", points: 365 },
  { name: "Sneha P.", chapter: "Pune Chapter", role: "Speaker", points: 320 },
];

const INITIAL_CLAIM_TASKS = [
  { id: "c1", title: "Host a 30s Speak Booth Circle", desc: "Moderate a 6-peer session and submit summary notes.", pts: 40, partner: true, claimed: false },
  { id: "c2", title: "Submit Mind Nutrients Case Deck", desc: "Upload your squad's operations & valuation breakdown.", pts: 25, partner: false, claimed: false },
  { id: "c3", title: "Lead Connect Circle City Mixer", desc: "Co-host an offline or online wellness networking hour.", pts: 35, partner: true, claimed: false },
];

const INITIAL_CHECKLIST = [
  { id: "t1", title: "Complete 30-Second Speak Booth daily drill", category: "Speaking", done: true },
  { id: "t2", title: "Review Mind Nutrients casing brief (Squad #4)", category: "Circles", done: false },
  { id: "t3", title: "RSVP for Weekend Active Showcase", category: "Events", done: false },
  { id: "t4", title: "Submit Campus Chapter / Pitch Summary", category: "Launchpad", done: false },
];

export default function DashboardPage() {
  const { user, login, logout, openModal, theme, toggleTheme, sfxOn, toggleSfx } = useApp();
  const [tab, setTab] = useState<TabKey>("vault");
  const [roster, setRoster] = useState<LeaderboardMember[]>(INITIAL_ROSTER);
  const [claimTasks, setClaimTasks] = useState(INITIAL_CLAIM_TASKS);
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);
  const [streak, setStreak] = useState(4);
  const [logs, setLogs] = useState<{ cat: "Appreciation" | "Milestones"; text: string }[]>([
    { cat: "Appreciation", text: "+40 PTS — Led Bangalore Connect Circle Mixer" },
    { cat: "Milestones", text: "Unlocked Official Offer Letter & Certificate of Tenure (250+ PTS)" },
  ]);
  const [logFilter, setLogFilter] = useState<"All" | "Appreciation" | "Milestones">("All");
  const [letterRequested, setLetterRequested] = useState(false);

  // Peer Recognition Form
  const [peerTarget, setPeerTarget] = useState("Meera K.");
  const [peerProject, setPeerProject] = useState("Mind Nutrients Casing Squad #4");
  const [peerRating, setPeerRating] = useState(5);
  const [peerNote, setPeerNote] = useState("");
  const [reviewsCount, setReviewsCount] = useState(0);

  // Admin Award Form
  const [awardTarget, setAwardTarget] = useState("Aarav R.");
  const [awardPts, setAwardPts] = useState(25);
  const [awardReason, setAwardReason] = useState("Facilitated Speak Booth Demo Round");

  if (!user) {
    return (
      <div className="min-h-screen bg-[var(--bg)] p-4 sm:p-8">
        <div className="mx-auto mb-8 flex max-w-2xl items-center justify-between">
          <Link href="/" className="swiss-btn inline-flex items-center gap-1.5 rounded-md bg-[var(--panel)] px-3.5 py-1.5 text-xs font-bold">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Public Site
          </Link>
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
        <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16, rotate: -0.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          whileHover={{ y: -4, rotate: -0.35 }}
          className="swiss-card rounded-2xl p-5 text-center sm:p-8"
        >
          <span className="rounded border-2 border-[var(--ink)] bg-[var(--purple)] px-2.5 py-1 text-[11px] font-extrabold uppercase text-white sm:px-3 sm:text-xs">
            MEMBER WORKPLACE • SIGN IN REQUIRED
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold sm:text-4xl">
            Sign In to Your InteractUp Workplace
          </h1>
          <p className="mt-2 text-sm font-medium text-[var(--muted)]">
            Access the Cohort Leaderboard, Career Vault, Appreciation Tasks, Peer Reviews, and Admin Console.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <PaperPlaneButton
              label="Open Sign-In Modal"
              sentLabel="Opening..."
              onClick={() => openModal("login")}
              className="bg-[var(--purple)] text-white"
            />
          </div>

          <div className="mt-6 border-t-2 border-[var(--ink)] pt-5 text-left">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
              One-Click Demo Sign-In
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {[
                { name: "Aarav R.", email: "aarav@delhi.edu", role: "Student" as const },
                { name: "Riya S.", email: "riya@blr.interactup.in", role: "Campus Lead" as const },
                { name: "Megha", email: "megha@interactup.in", role: "Core Team" as const },
              ].map((acc) => (
                <button
                  key={acc.email}
                  onClick={() => login(acc)}
                  className="swiss-btn rounded-md bg-[var(--panel-alt)] px-3 py-2 text-left text-xs font-bold"
                >
                  <div>{acc.name}</div>
                  <div className="text-[11px] font-medium text-[var(--purple)]">{acc.role}</div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      </div>
    );
  }

  const sortedRoster = sortLeaderboard(roster);
  const myMember = sortedRoster.find((m) => m.name === user.name) || sortedRoster[0];
  const myRank = sortedRoster.findIndex((m) => m.name === myMember.name) + 1;
  const totalPointsAwarded = roster.reduce((acc, m) => acc + m.points, 0);

  const handleClaimTask = (taskId: string) => {
    const t = claimTasks.find((x) => x.id === taskId);
    if (!t || t.claimed) return;
    setClaimTasks((prev) => prev.map((x) => (x.id === taskId ? { ...x, claimed: true } : x)));
    setRoster((prev) =>
      prev.map((m) => (m.name === myMember.name ? { ...m, points: m.points + t.pts } : m))
    );
    setLogs((prev) => [{ cat: "Appreciation", text: `+${t.pts} PTS — Claimed "${t.title}"` }, ...prev]);
  };

  const handleAwardPoints = (e: React.FormEvent) => {
    e.preventDefault();
    setRoster((prev) =>
      prev.map((m) => (m.name === awardTarget ? { ...m, points: m.points + awardPts } : m))
    );
    setLogs((prev) => [
      { cat: "Appreciation", text: `+${awardPts} PTS awarded to ${awardTarget}: ${awardReason}` },
      ...prev,
    ]);
  };

  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify({ roster, claimTasks, logs }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "interactup-workplace-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLogs = logs.filter((l) => logFilter === "All" || l.cat === logFilter);

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Standalone Workplace Header (Separate from Public Website) */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--ink)] bg-[var(--panel)] px-3 py-2.5 sm:px-6 sm:py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <img src="/brand/icon.svg" alt="InteractUp" className="h-7 w-7 shrink-0 rounded border-2 border-[var(--ink)]" />
            <span className="truncate font-display text-xs font-extrabold uppercase tracking-wider sm:text-sm">
              INTERACT<span className="text-[var(--purple)]">UP</span>
              <span className="hidden sm:inline"> // WORKPLACE</span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/"
              className="swiss-btn inline-flex h-8 items-center gap-1 rounded-md bg-[var(--panel-alt)] px-2.5 text-xs font-bold sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Browse </span>Site
            </Link>
            <button
              onClick={toggleSfx}
              className="hidden h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] lg:flex"
              aria-label={sfxOn ? "Mute SFX" : "Unmute SFX"}
            >
              {sfxOn ? <Volume2 className="h-3.5 w-3.5 text-[var(--purple)]" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={toggleTheme}
              className="hidden h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] lg:flex"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={logout}
              className="swiss-btn h-8 rounded-md bg-[var(--orange)] px-2.5 text-xs font-extrabold text-slate-950 sm:px-3"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-5 sm:space-y-8 sm:px-6 sm:py-8">
      {/* Purple Member Summary Banner (Inspired by Dashboard 01) */}
      <section className="swiss-card rounded-2xl !bg-[var(--purple)] p-4 text-white sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#0f172a] bg-[#faf9f6] font-display text-lg font-extrabold text-[#0f172a] sm:h-14 sm:w-14 sm:text-xl">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <span className="inline-block rounded border border-[#0f172a] bg-[var(--emerald)] px-2 py-0.5 text-[10px] font-extrabold uppercase text-slate-950">
                {user.role} • WORKPLACE
              </span>
              <h1 className="mt-1 truncate font-display text-xl font-extrabold sm:text-3xl">{user.name}</h1>
              <p className="truncate text-xs opacity-90">{user.email}</p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
            <div className="rounded-xl border-2 border-[#0f172a] bg-[var(--emerald)] px-3.5 py-2 text-slate-950 sm:px-4">
              <div className="font-display text-xl font-extrabold sm:text-2xl">{myMember.points}</div>
              <div className="text-[10px] font-extrabold uppercase">Appreciation Pts</div>
            </div>
            <div className="rounded-xl border-2 border-[#0f172a] bg-[#faf9f6] px-3.5 py-2 text-[#0f172a] sm:px-4">
              <div className="font-display text-xl font-extrabold sm:text-2xl">#{String(myRank).padStart(2, "0")}</div>
              <div className="text-[10px] font-extrabold uppercase">Cohort Rank</div>
            </div>
            <button
              onClick={logout}
              className="swiss-btn hidden rounded-md bg-white px-3.5 py-2 text-xs font-extrabold text-slate-950 sm:inline-flex"
            >
              Sign Out
            </button>
          </div>
        </div>
      </section>

      {/* 5-Tab Workspace Navigation (Swipeable horizontal strip on mobile) */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
        {(
          [
            ["vault", "01 • Leaderboard & Career Vault"],
            ["tasks", "02 • Claim Tasks & Logs"],
            ["peer", "03 • Peer Recognition"],
            ["checklist", "04 • Streak & Checklist"],
            ["admin", "05 • Admin Console"],
          ] as [TabKey, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`shrink-0 whitespace-nowrap rounded-full border-2 border-[var(--ink)] px-3.5 py-1.5 text-xs font-extrabold sm:px-4 ${
              tab === k ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--panel)]"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* Tab 1: Leaderboard & Career Vault */}
      {tab === "vault" && (
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-xl font-extrabold">Career Vault Credentials</h2>
            <div className="mt-4 grid gap-5 md:grid-cols-3">
              <div className="swiss-card rounded-2xl p-5">
                <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                  {isVaultUnlocked(myMember.points, 250) ? "AVAILABLE NOW" : "LOCKED • 250 PTS"}
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold">Official Offer Letter</h3>
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">Unlocked at 250+ appreciation points.</p>
                <button
                  onClick={() => setLetterRequested(true)}
                  className="swiss-btn mt-4 rounded-md bg-[var(--ink)] px-3.5 py-2 text-xs font-bold text-[var(--bg)]"
                >
                  {letterRequested ? "Requested ✓" : "Request Letter →"}
                </button>
              </div>

              <div className="swiss-card rounded-2xl p-5">
                <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                  AVAILABLE NOW
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold">Certificate of Tenure</h3>
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">Verified ID: IU-2026-001</p>
                <Link
                  href="/verify-certificate"
                  className="swiss-btn mt-4 inline-block rounded-md bg-[var(--purple)] px-3.5 py-2 text-xs font-bold text-white"
                >
                  Verify Credential
                </Link>
              </div>

              <div className="swiss-card rounded-2xl bg-[var(--panel-alt)] p-5">
                <span className="inline-flex items-center gap-1 rounded border border-[var(--ink)] bg-[var(--orange)] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                  {isVaultUnlocked(myMember.points, 600) ? (
                    "AVAILABLE NOW"
                  ) : (
                    <>
                      <Lock className="h-3 w-3" /> LOCKED • 600 PTS
                    </>
                  )}
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold">Alumni Guild Access</h3>
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                  {isVaultUnlocked(myMember.points, 600)
                    ? "Unlocked! You have full Alumni Guild access."
                    : `${600 - myMember.points} more points to unlock.`}
                </p>
              </div>
            </div>
          </section>

          <section className="swiss-card rounded-2xl p-4 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold sm:text-xl">
              <Users className="h-5 w-5 text-[var(--purple)]" /> Cohort Leaderboard
            </h2>
            <div className="mt-4 divide-y-2 divide-[var(--ink)]/20">
              {sortedRoster.map((m, idx) => (
                <div key={m.name} className="flex items-center justify-between gap-3 py-3 text-xs sm:text-sm">
                  <div className="min-w-0 font-bold">
                    <span className="mr-2 font-mono text-[var(--purple)] sm:mr-3">#{String(idx + 1).padStart(2, "0")}</span>
                    {m.name}{" "}
                    <span className="block text-[11px] font-medium text-[var(--muted)] sm:inline sm:text-sm">
                      — {m.chapter}
                    </span>
                  </div>
                  <span className="shrink-0 font-display font-extrabold text-[var(--purple)]">{m.points} PTS</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Claim Tasks & Logs */}
      {tab === "tasks" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="space-y-4">
            <h2 className="font-display text-xl font-extrabold">Claim Appreciation Tasks</h2>
            {claimTasks.map((t) => (
              <div key={t.id} className="swiss-card rounded-2xl p-5">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded border border-[var(--ink)] bg-[var(--purple)] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    +{t.pts} PTS
                  </span>
                  {t.partner && (
                    <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                      PARTNER ALLOWED
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-extrabold">{t.title}</h3>
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">{t.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    disabled={t.claimed}
                    onClick={() => handleClaimTask(t.id)}
                    className={`swiss-btn rounded-md px-3.5 py-2 text-xs font-bold ${
                      t.claimed ? "bg-[var(--emerald)] text-slate-950" : "bg-[var(--ink)] text-[var(--bg)]"
                    }`}
                  >
                    {t.claimed ? "Claimed ✓" : "Claim Task"}
                  </button>
                  {t.partner && (
                    <button
                      onClick={() => openModal("join")}
                      className="swiss-btn rounded-md bg-[var(--panel-alt)] px-3.5 py-2 text-xs font-bold"
                    >
                      Invite Teammate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </section>

          <section className="swiss-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-extrabold">Logs Bin &amp; History</h2>
              <div className="flex gap-1.5">
                {(["All", "Appreciation", "Milestones"] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setLogFilter(c)}
                    className={`rounded-full border border-[var(--ink)] px-2.5 py-0.5 text-[11px] font-bold ${
                      logFilter === c ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--panel-alt)]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[var(--muted)]">
              {filteredLogs.map((l, i) => (
                <li key={i} className="rounded-lg border border-[var(--ink)]/25 bg-[var(--panel-alt)] p-3">
                  <strong className="text-[var(--purple)]">[{l.cat}]</strong> {l.text}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* Tab 3: Peer Recognition */}
      {tab === "peer" && (
        <section className="swiss-card mx-auto max-w-2xl rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="rounded border border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
              PRIVATE ADMIN REVIEW
            </span>
            <span className="text-xs font-extrabold text-[var(--purple)]">
              SUBMITTED REVIEWS: {reviewsCount}
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-extrabold">Recognise a Teammate.</h2>
          <form
            className="mt-4 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              setReviewsCount((c) => c + 1);
              setLogs((prev) => [
                { cat: "Appreciation", text: `Submitted ${peerRating}★ peer review for ${peerTarget}` },
                ...prev,
              ]);
              setPeerNote("");
            }}
          >
            <div>
              <label className="text-xs font-extrabold uppercase text-[var(--muted)]">Teammate</label>
              <select
                value={peerTarget}
                onChange={(e) => setPeerTarget(e.target.value)}
                className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-sm font-bold"
              >
                {roster.map((m) => (
                  <option key={m.name} value={m.name}>{m.name} — {m.chapter}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-extrabold uppercase text-[var(--muted)]">Initiative / Project</label>
              <input
                type="text"
                value={peerProject}
                onChange={(e) => setPeerProject(e.target.value)}
                className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-sm font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-extrabold uppercase text-[var(--muted)]">Rating (1–5)</label>
              <div className="mt-1.5 flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPeerRating(n)}
                    className={`flex h-9 w-10 items-center justify-center rounded-md border-2 border-[var(--ink)] text-xs font-extrabold ${
                      peerRating === n ? "bg-[var(--purple)] text-white" : "bg-[var(--panel-alt)]"
                    }`}
                  >
                    {n} <Star className="ml-0.5 h-3 w-3" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-extrabold uppercase text-[var(--muted)]">Feedback Note</label>
              <textarea
                required
                rows={3}
                value={peerNote}
                onChange={(e) => setPeerNote(e.target.value)}
                placeholder="Share what your teammate did well..."
                className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] p-3 text-sm font-medium"
              />
            </div>
            <PaperPlaneButton
              type="submit"
              label="Submit Peer Review"
              sentLabel="Submitted!"
              className="bg-[var(--purple)] text-white"
            />
          </form>
        </section>
      )}

      {/* Tab 4: Streak & Checklist */}
      {tab === "checklist" && (
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="swiss-card rounded-2xl bg-[var(--orange)] p-5 text-slate-950">
              <div className="flex items-center justify-between text-xs font-extrabold uppercase">
                <span>Speaking Streak</span>
                <Flame className="h-4 w-4" />
              </div>
              <div className="mt-2 font-display text-3xl font-extrabold">Day {streak} • Silver 1</div>
              <button
                onClick={() => setStreak((s) => s + 1)}
                className="swiss-btn mt-4 rounded-md bg-white px-3 py-1.5 text-xs font-extrabold"
              >
                + Log Session
              </button>
            </div>
            <div className="swiss-card rounded-2xl bg-[var(--emerald)] p-5 text-slate-950">
              <div className="flex items-center justify-between text-xs font-extrabold uppercase">
                <span>Checklist Progress</span>
                <ClipboardList className="h-4 w-4" />
              </div>
              <div className="mt-2 font-display text-3xl font-extrabold">
                {checklist.filter((c) => c.done).length} / {checklist.length} Done
              </div>
              <p className="mt-2 text-xs font-bold opacity-85">Click any item below to toggle.</p>
            </div>
          </div>

          <section className="swiss-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-extrabold">Action Checklist</h2>
            <div className="mt-4 space-y-2.5">
              {checklist.map((task) => (
                <button
                  key={task.id}
                  onClick={() =>
                    setChecklist((prev) =>
                      prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                    )
                  }
                  className={`swiss-tile flex w-full items-center justify-between rounded-xl border-2 border-[var(--ink)] px-4 py-3 text-left text-sm font-bold ${
                    task.done ? "bg-[var(--emerald)]/20" : "bg-[var(--panel-alt)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <CheckCircle2
                      className={`h-4 w-4 ${task.done ? "text-[var(--emerald)]" : "text-[var(--muted)]"}`}
                    />
                    <span className={task.done ? "line-through opacity-75" : ""}>{task.title}</span>
                  </span>
                  <span className="rounded border border-[var(--ink)] bg-[var(--panel)] px-2 py-0.5 text-[11px] font-extrabold">
                    {task.category}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 5: Master Admin Console */}
      {tab === "admin" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              [String(roster.length), "Members"],
              [String(claimTasks.length), "Available Tasks"],
              ["4", "Competitions"],
              [totalPointsAwarded.toLocaleString(), "Points Awarded"],
            ].map(([v, l]) => (
              <div key={l} className="swiss-card rounded-xl p-4">
                <div className="font-display text-2xl font-extrabold text-[var(--purple)]">{v}</div>
                <div className="text-xs font-bold text-[var(--muted)]">{l}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="swiss-card rounded-2xl p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
                <Award className="h-5 w-5 text-[var(--purple)]" /> Award Appreciation Points
              </h2>
              <form onSubmit={handleAwardPoints} className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={awardTarget}
                    onChange={(e) => setAwardTarget(e.target.value)}
                    className="rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-sm font-bold"
                  >
                    {roster.map((m) => (
                      <option key={m.name} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={5}
                    max={200}
                    value={awardPts}
                    onChange={(e) => setAwardPts(Number(e.target.value))}
                    className="rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <input
                  type="text"
                  value={awardReason}
                  onChange={(e) => setAwardReason(e.target.value)}
                  className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2 text-sm font-medium"
                />
                <PaperPlaneButton
                  type="submit"
                  label="Award Points"
                  sentLabel="Awarded!"
                  className="bg-[var(--purple)] text-white"
                />
              </form>
            </section>

            <section className="swiss-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
                  <Shield className="h-5 w-5 text-[var(--emerald)]" /> Save &amp; Backup Demo State
                </h2>
                <p className="mt-2 text-xs font-medium text-[var(--muted)]">
                  Export your simulated leaderboard, claimed tasks, and recognition logs as JSON, or reset to defaults.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={downloadBackup}
                  className="swiss-btn inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-bold text-[var(--bg)]"
                >
                  <Download className="h-3.5 w-3.5" /> Download JSON Backup
                </button>
                <button
                  onClick={() => {
                    setRoster(INITIAL_ROSTER);
                    setClaimTasks(INITIAL_CLAIM_TASKS);
                  }}
                  className="swiss-btn rounded-md bg-[var(--orange)] px-4 py-2 text-xs font-extrabold text-slate-950"
                >
                  Reset Demo Data
                </button>
              </div>
            </section>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
