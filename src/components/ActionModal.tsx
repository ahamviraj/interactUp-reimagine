"use client";

import React, { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useApp } from "./ThemeProvider";

const MODAL_COPY = {
  join: {
    badge: "Unified Onboarding • 100% Free",
    title: "Join the InteractUp Youth Nexus",
    subtitle: "No scattered Google Forms. Pick your primary interest and get instant access to your matched circle.",
    cta: "Confirm & Get Circle Access",
  },
  proposal: {
    badge: "University Immersion • Institutional Brief",
    title: "Request University Proposal",
    subtitle: "Receive a customized 2–7 day Delhi Immersion syllabus, NAAC outcome mapping, and cohort quote.",
    cta: "Send Proposal Request",
  },
  partner: {
    badge: "Companies, Brands & CSR",
    title: "Partner With InteractUp",
    subtitle: "Connect with 5,000+ builders across 45+ campus chapters. Receive our Media Kit and sponsorship deck.",
    cta: "Request Partner Deck",
  },
  pitch: {
    badge: "Startup Launchpad",
    title: "Submit Your Pitch Deck",
    subtitle: "Get matched with co-founders, test your MVP, and book a slot at the next Delhi/Online Demo Day.",
    cta: "Submit Venture Brief",
  },
};

export function ActionModal() {
  const { modal, openModal } = useApp();
  const [submitted, setSubmitted] = useState(false);

  if (!modal) return null;
  const copy = MODAL_COPY[modal];

  const close = () => {
    setSubmitted(false);
    openModal(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="glass-strong w-full max-w-lg rounded-3xl border border-[var(--border-glow)] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-bright)]">
            {copy.badge}
          </span>
          <button
            onClick={close}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[var(--emerald)]" />
            <h3 className="font-display text-2xl font-bold">Request Confirmed!</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Your details have been logged in the InteractUp Nexus portal. You can also connect directly on our official WhatsApp community.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--emerald)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Open WhatsApp Community
              </a>
              <button
                onClick={close}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <h3 className="font-display text-2xl font-bold">{copy.title}</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{copy.subtitle}</p>
            </div>
            <input
              required
              type="text"
              placeholder="Full Name / Organization"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm outline-none focus:border-[var(--border-glow)]"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm outline-none focus:border-[var(--border-glow)]"
            />
            <input
              type="text"
              placeholder="Campus / City / Role (optional)"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm outline-none focus:border-[var(--border-glow)]"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5"
            >
              {copy.cta} →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
