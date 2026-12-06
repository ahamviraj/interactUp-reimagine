"use client";

import React, { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useApp } from "./ThemeProvider";

const MODAL_COPY = {
  join: {
    label: "Student & Community Access • 100% Free",
    title: "Join an InteractUp Circle",
    subtitle: "Pick your campus or city and we will send your circle schedule and WhatsApp group invite.",
    cta: "Confirm Registration",
  },
  proposal: {
    label: "University Immersion • Institutional Brief",
    title: "Request University Proposal",
    subtitle: "Receive a 2–7 day Delhi Immersion syllabus, 360-degree observation rubric, and cohort quote.",
    cta: "Send Proposal Request",
  },
  partner: {
    label: "Corporate & CSR Partnerships",
    title: "Request Partner Brief",
    subtitle: "Sponsor a 45-campus case challenge, connect with student builders, or request our NGO media kit.",
    cta: "Request Partner Brief",
  },
  pitch: {
    label: "Startup Launchpad",
    title: "Submit Venture Summary",
    subtitle: "Book a slot for MVP feedback, co-founder matching, or the next Delhi/Online Demo Day.",
    cta: "Submit Venture Summary",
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={close}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-[var(--rule)] bg-[var(--panel)] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {copy.label}
          </span>
          <button
            onClick={close}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--rule)] text-[var(--muted)] hover:text-[var(--ink)]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-[var(--emerald)]" />
            <h3 className="font-display text-xl font-bold">Request Logged</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Your details have been recorded. You can also join our official WhatsApp community directly below.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-[var(--emerald)] px-4 py-2 text-xs font-semibold text-white"
              >
                Open WhatsApp Community
              </a>
              <button
                onClick={close}
                className="rounded-md border border-[var(--rule)] px-4 py-2 text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            className="mt-4 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <h3 className="font-display text-2xl font-bold">{copy.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{copy.subtitle}</p>
            </div>
            <input
              required
              type="text"
              placeholder="Full Name / Institution"
              className="w-full rounded-md border border-[var(--rule)] bg-[var(--bg)] px-3.5 py-2 text-sm outline-none focus:border-[var(--ink)]"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-md border border-[var(--rule)] bg-[var(--bg)] px-3.5 py-2 text-sm outline-none focus:border-[var(--ink)]"
            />
            <input
              type="text"
              placeholder="City / Campus / Role (optional)"
              className="w-full rounded-md border border-[var(--rule)] bg-[var(--bg)] px-3.5 py-2 text-sm outline-none focus:border-[var(--ink)]"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-[var(--ink)] py-2.5 text-sm font-semibold text-[var(--bg)] hover:opacity-90"
            >
              {copy.cta}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
