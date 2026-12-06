import React from "react";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
        LEGAL • STUDENT-FIRST PRIVACY
      </span>
      <h1 className="font-display text-3xl font-extrabold sm:text-5xl">
        Privacy Policy
      </h1>
      <div className="swiss-card space-y-4 rounded-2xl p-6 text-sm font-medium text-[var(--muted)]">
        <p>
          <strong className="text-[var(--ink)]">Zero Ad Trackers:</strong> InteractUp is a registered national-level youth NGO. We do not sell student data or run third-party advertising pixels.
        </p>
        <p>
          <strong className="text-[var(--ink)]">Local Storage Preferences:</strong> Your theme polarity (Light/Dark), cookie consent choice, and demo sign-in state are stored locally in your browser and can be cleared anytime.
        </p>
        <p>
          <strong className="text-[var(--ink)]">Microphone &amp; Speak Booth:</strong> When using Live Mic mode in the 30-Second Speak Booth, audio stays in your browser session and is never uploaded to external servers.
        </p>
        <div className="pt-2">
          <Link href="/" className="swiss-btn inline-block rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-bold text-[var(--bg)]">
            Back to Youth Stage →
          </Link>
        </div>
      </div>
    </div>
  );
}
