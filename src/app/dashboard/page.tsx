"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ClipboardList, Flame, Mic, Rocket, User } from "lucide-react";
import { useApp } from "@/components/ThemeProvider";
import { PaperPlaneButton } from "@/components/PaperPlaneButton";

interface WorkspaceTask {
  id: string;
  title: string;
  category: string;
  done: boolean;
}

const INITIAL_TASKS: WorkspaceTask[] = [
  { id: "t1", title: "Complete 30-Second Speak Booth daily drill", category: "Speaking", done: true },
  { id: "t2", title: "Review Mind Nutrients casing brief (Squad #4)", category: "Circles", done: false },
  { id: "t3", title: "RSVP for Weekend Active Showcase", category: "Events", done: false },
  { id: "t4", title: "Submit Campus Chapter / Pitch Summary", category: "Launchpad", done: false },
];

export default function DashboardPage() {
  const { user, login, logout, openModal } = useApp();
  const [tasks, setTasks] = useState<WorkspaceTask[]>(INITIAL_TASKS);
  const [streak, setStreak] = useState(4);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl py-8">
        <motion.div
          initial={{ opacity: 0, y: 16, rotate: -0.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          whileHover={{ y: -4, rotate: -0.35 }}
          className="swiss-card rounded-2xl p-8 text-center"
        >
          <span className="rounded border-2 border-[var(--ink)] bg-[var(--purple)] px-3 py-1 text-xs font-extrabold uppercase text-white">
            MEMBER WORKPLACE • SIGN IN REQUIRED
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            Sign In to Your InteractUp Workplace
          </h1>
          <p className="mt-2 text-sm font-medium text-[var(--muted)]">
            Track your speaking streaks, manage circle tasks, and access campus chapter tools.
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
    );
  }

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
            SIGNED IN • {user.role}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            {user.name}&apos;s Workplace
          </h1>
          <p className="mt-1 text-sm font-medium text-[var(--muted)]">{user.email}</p>
        </div>

        <button
          onClick={logout}
          className="swiss-btn rounded-md bg-[var(--panel)] px-4 py-2 text-xs font-extrabold"
        >
          Sign Out
        </button>
      </div>

      {/* Top Workplace Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        <div className="swiss-card rounded-2xl bg-[var(--purple)] p-5 text-white">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase">
            <span>Speaking Streak</span>
            <Flame className="h-4 w-4" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold">Day {streak} • Silver 1</div>
          <button
            onClick={() => setStreak((s) => s + 1)}
            className="swiss-btn mt-4 rounded-md bg-white px-3 py-1.5 text-xs font-extrabold text-slate-950"
          >
            + Log Session
          </button>
        </div>

        <div className="swiss-card rounded-2xl bg-[var(--emerald)] p-5 text-slate-950">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase">
            <span>Workplace Tasks</span>
            <ClipboardList className="h-4 w-4" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold">
            {doneCount} / {tasks.length} Done
          </div>
          <p className="mt-2 text-xs font-bold opacity-85">Click any checklist item below to toggle.</p>
        </div>

        <div className="swiss-card rounded-2xl bg-[var(--orange)] p-5 text-slate-950">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase">
            <span>Member Profile</span>
            <User className="h-4 w-4" />
          </div>
          <div className="mt-2 font-display text-2xl font-extrabold">{user.role}</div>
          <div className="mt-4 flex gap-2">
            <Link href="/speak-streak" className="swiss-btn rounded-md bg-white px-3 py-1.5 text-xs font-extrabold">
              <Mic className="mr-1 inline h-3.5 w-3.5" /> Booth
            </Link>
            <Link href="/launchpad" className="swiss-btn rounded-md bg-white px-3 py-1.5 text-xs font-extrabold">
              <Rocket className="mr-1 inline h-3.5 w-3.5" /> Launchpad
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Checklist */}
      <section className="swiss-card rounded-2xl p-6">
        <h2 className="font-display text-xl font-extrabold">Active Action Checklist</h2>
        <div className="mt-4 space-y-2.5">
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => toggleTask(task.id)}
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
  );
}
