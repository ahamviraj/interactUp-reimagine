import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mx-auto mt-16 max-w-6xl px-4 pb-8">
      <div className="glass-panel grid gap-8 rounded-3xl p-8 md:grid-cols-3">
        <div>
          <div className="font-display text-lg font-bold tracking-wider">INTERACTUP</div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            A registered national-level NGO empowering 5,000+ student builders, colleges, partners, and founders across 45+ campus chapters.
          </p>
        </div>

        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Explore Nexus
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <Link href="/speak-streak" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Speak Booth</Link>
            <Link href="/circles" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Circle Matchmaker</Link>
            <Link href="/immersion" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">University Immersion</Link>
            <Link href="/partners" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Brands &amp; Partners</Link>
            <Link href="/launchpad" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Startup Launchpad</Link>
          </div>
        </div>

        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Join Ecosystem
          </div>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Connect directly with our national community or institutional partnerships desk.
          </p>
          <a
            href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex rounded-full border border-[var(--border-glow)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--emerald)]"
          >
            Join Official WhatsApp →
          </a>
        </div>
      </div>
      <div className="mt-4 text-center font-mono text-xs text-[var(--text-muted)]">
        © 2026 InteractUp Community • Reimagined Cyber-Nexus Edition
      </div>
    </footer>
  );
}
