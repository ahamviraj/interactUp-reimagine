"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Lock, Sparkles, X } from "lucide-react";
import { useApp, type UserSession } from "./ThemeProvider";
import { PaperPlaneButton } from "./PaperPlaneButton";
import { playSuccess } from "@/lib/sfx";

const MODAL_COPY = {
  join: {
    label: "STUDENTS & COMMUNITY • 100% FREE",
    title: "Join an InteractUp Circle",
    subtitle: "Pick your campus or city and we will send your circle schedule and WhatsApp group invite.",
    cta: "Confirm Registration",
  },
  proposal: {
    label: "UNIVERSITY IMMERSION • INSTITUTIONAL BRIEF",
    title: "Request University Proposal",
    subtitle: "Receive a 2–7 day Delhi Immersion syllabus, 360-degree observation rubric, and cohort quote.",
    cta: "Send Proposal Request",
  },
  partner: {
    label: "CORPORATE & CSR PARTNERSHIPS",
    title: "Request Partner Brief",
    subtitle: "Sponsor a 45-campus case challenge, connect with student builders, or request our NGO media kit.",
    cta: "Request Partner Brief",
  },
  pitch: {
    label: "STARTUP LAUNCHPAD",
    title: "Submit Venture Summary",
    subtitle: "Book a slot for MVP feedback, co-founder matching, or the next Delhi/Online Demo Day.",
    cta: "Submit Venture Summary",
  },
  login: {
    label: "MEMBER WORKPLACE • PORTAL",
    title: "Sign In to Workplace",
    subtitle: "Access your Cohort Leaderboard, Career Vault, Appreciation Tasks, and Admin Console.",
    cta: "Enter Workplace",
  },
};

const DEMO_ACCOUNTS: (UserSession & { bg: string })[] = [
  { name: "Aarav R.", email: "aarav@delhi.edu", role: "Student", bg: "bg-[var(--emerald)] text-slate-950" },
  { name: "Riya S.", email: "riya@blr.interactup.in", role: "Campus Lead", bg: "bg-[var(--orange)] text-slate-950" },
  { name: "Megha", email: "megha@interactup.in", role: "Core Team", bg: "bg-[var(--purple)] text-white" },
];

export function ActionModal() {
  const { modal, openModal, login } = useApp();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [loginDone, setLoginDone] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!modal) return null;
  const copy = MODAL_COPY[modal];

  const close = () => {
    setSubmitted(false);
    setLoginDone(false);
    openModal(null);
  };

  const completeLogin = (acc: UserSession) => {
    playSuccess();
    setLoginDone(true);
    setTimeout(() => {
      login(acc);
      setLoginDone(false);
      setEmail("");
      setPassword("");
      router.push("/dashboard");
    }, 800);
  };

  if (modal === "login") {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, rotate: -1, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="swiss-card max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dark Ink Swiss Poster Header Band */}
            <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--ink)] bg-[#0f172a] px-4 py-3 text-[#faf9f6] sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <img src="/brand/icon.svg" alt="InteractUp" className="h-7 w-7 shrink-0 rounded border-2 border-[#faf9f6] sm:h-8 sm:w-8" />
                <div className="min-w-0">
                  <div className="truncate text-[10px] font-extrabold uppercase tracking-widest text-[#10b981]">
                    {copy.label}
                  </div>
                  <div className="truncate font-display text-base font-extrabold sm:text-lg">{copy.title}</div>
                </div>
              </div>
              <button
                onClick={close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-[#faf9f6] text-[#faf9f6] hover:bg-[#faf9f6] hover:text-[#0f172a]"
                aria-label="Close login modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              {loginDone ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[var(--emerald)]" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-extrabold">Access Granted!</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                    Launching your standalone InteractUp Workplace...
                  </p>
                </motion.div>
              ) : (
                <>
                  <p className="text-xs font-medium text-[var(--muted)]">{copy.subtitle}</p>

                  <form
                    className="mt-4 space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const cleanName = email.split("@")[0] || "Builder";
                      completeLogin({
                        name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
                        email: email || "member@interactup.in",
                        role: "Student",
                      });
                    }}
                  >
                    <div>
                      <label className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                        Email
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@campus.edu"
                        className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-base font-medium outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                        Passcode
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        required
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="mt-1 w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-base font-medium outline-none sm:text-sm"
                      />
                    </div>
                    <PaperPlaneButton
                      type="submit"
                      label={copy.cta}
                      sentLabel="Entering..."
                      className="w-full bg-[var(--ink)] text-[var(--bg)]"
                    />
                  </form>

                  {/* Color-Blocked Instant Demo Access */}
                  <div className="mt-5 border-t-2 border-[var(--ink)] pt-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--purple)]" /> Instant Demo Access (1-Click)
                    </div>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-3 sm:gap-2.5">
                      {DEMO_ACCOUNTS.map((acc) => (
                        <button
                          key={acc.email}
                          type="button"
                          onClick={() => completeLogin(acc)}
                          className={`swiss-btn flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-extrabold sm:block ${acc.bg}`}
                        >
                          <div>{acc.name}</div>
                          <div className="flex items-center gap-1 text-[10px] uppercase opacity-85 sm:mt-0.5">
                            <Lock className="h-2.5 w-2.5" /> {acc.role}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        onClick={close}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -1, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="swiss-card w-full max-w-lg rounded-xl p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4">
            <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
              {copy.label}
            </span>
            <button
              onClick={close}
              className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[var(--emerald)]" />
              </motion.div>
              <h3 className="font-display text-2xl font-extrabold">Request Logged</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Your details have been recorded. You can also join our official WhatsApp community directly below.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                  target="_blank"
                  rel="noreferrer"
                  className="swiss-btn rounded-md bg-[var(--emerald)] px-4 py-2 text-xs font-bold text-slate-950"
                >
                  Open WhatsApp Community
                </a>
                <button
                  onClick={close}
                  className="rounded-md border-2 border-[var(--ink)] px-4 py-2 text-xs font-bold"
                >
                  Done
                </button>
              </div>
            </motion.div>
          ) : (
            <form
              className="mt-4 space-y-3.5"
              onSubmit={(e) => {
                e.preventDefault();
                playSuccess();
                setSubmitted(true);
              }}
            >
              <div>
                <h3 className="font-display text-2xl font-extrabold">{copy.title}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{copy.subtitle}</p>
              </div>
              <motion.input
                whileFocus={{ scale: 1.01 }}
                required
                type="text"
                placeholder="Full Name / Institution"
                className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium outline-none"
              />
              <motion.input
                whileFocus={{ scale: 1.01 }}
                required
                type="email"
                placeholder="Email Address"
                className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium outline-none"
              />
              <motion.input
                whileFocus={{ scale: 1.01 }}
                type="text"
                placeholder="City / Campus / Role (optional)"
                className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium outline-none"
              />
              <PaperPlaneButton
                type="submit"
                label={copy.cta}
                sentLabel="Sent!"
                className="w-full bg-[var(--purple)] text-white"
              />
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
