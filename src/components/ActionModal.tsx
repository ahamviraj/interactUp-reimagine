"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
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
    label: "MEMBER PORTAL • DEMO AUTH",
    title: "Sign In to InteractUp",
    subtitle: "Enter any email and password or pick a one-click demo account below.",
    cta: "Sign In",
  },
};

const DEMO_ACCOUNTS: UserSession[] = [
  { name: "Aarav R.", email: "aarav@delhi.edu", role: "Student" },
  { name: "Riya S.", email: "riya@blr.interactup.in", role: "Campus Lead" },
  { name: "Megha", email: "megha@interactup.in", role: "Core Team" },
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
    }, 850);
  };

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

          {modal === "login" ? (
            loginDone ? (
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
                <h3 className="font-display text-2xl font-extrabold">Signed In!</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">Opening your Workplace Dashboard...</p>
              </motion.div>
            ) : (
              <div>
                <form
                  className="mt-4 space-y-3.5"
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
                    <h3 className="font-display text-2xl font-extrabold">{copy.title}</h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">{copy.subtitle}</p>
                  </div>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium outline-none"
                  />
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium outline-none"
                  />
                  <PaperPlaneButton
                    type="submit"
                    label={copy.cta}
                    sentLabel="Signing In..."
                    className="w-full bg-[var(--ink)] text-[var(--bg)]"
                  />
                </form>

                <div className="mt-5 border-t-2 border-[var(--ink)] pt-4">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                    Instant Demo Accounts
                  </div>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                    {DEMO_ACCOUNTS.map((acc) => (
                      <button
                        key={acc.email}
                        type="button"
                        onClick={() => completeLogin(acc)}
                        className="swiss-btn rounded-md bg-[var(--panel-alt)] px-3 py-2 text-left text-xs font-bold"
                      >
                        <div>{acc.name}</div>
                        <div className="text-[11px] font-medium text-[var(--purple)]">{acc.role}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )
          ) : submitted ? (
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
