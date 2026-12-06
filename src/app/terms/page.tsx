import React from "react";
import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <span className="rounded border-2 border-[var(--ink)] bg-[var(--orange)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
        LEGAL • COMMUNITY GUIDELINES
      </span>
      <h1 className="font-display text-3xl font-extrabold sm:text-5xl">
        Terms &amp; Shared Growth
      </h1>
      <div className="swiss-card space-y-4 rounded-2xl p-6 text-sm font-medium text-[var(--muted)]">
        <p>
          <strong className="text-[var(--ink)]">Zero-Ego Conduct:</strong> All Speak Booths, Fluency Chapters, Connect Circles, and Mind Nutrients squads operate on respectful peer encouragement.
        </p>
        <p>
          <strong className="text-[var(--ink)]">100% Free Student Access:</strong> Student community circles, speaking rounds, and chapter meetups remain free for student builders across India.
        </p>
        <p>
          <strong className="text-[var(--ink)]">Institutional &amp; Brand Programs:</strong> University Immersion cohorts and corporate sponsorship tracks are governed by separate institutional agreements.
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
