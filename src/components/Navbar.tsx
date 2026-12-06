"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, Command } from "lucide-react";
import { useApp } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Explore" },
  { href: "/speak-streak", label: "Speak & Streak" },
  { href: "/circles", label: "Circles" },
  { href: "/immersion", label: "Immersion" },
  { href: "/partners", label: "Partners" },
  { href: "/launchpad", label: "Launchpad" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, setCmdOpen, openModal } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-3.5 z-50 px-4">
      <nav className="glass-strong mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-bold tracking-wider">
          <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="10" fill="url(#iuNavGrad)" />
            <path
              d="M10 13C10 10.8 11.8 9 14 9H22C24.2 9 26 10.8 26 13V19C26 21.2 24.2 23 22 23H16L11 27V23H14"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="22" cy="14" r="2.3" fill="#34D399" />
            <defs>
              <linearGradient id="iuNavGrad" x1="0" y1="0" x2="36" y2="36">
                <stop stopColor="#6D28D9" />
                <stop offset="1" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
          <span>INTERACTUP</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "border border-[var(--border-glow)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCmdOpen(true)}
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)] sm:inline-flex"
            aria-label="Open Command Palette"
          >
            <Command className="h-3.5 w-3.5" />K
          </button>

          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:border-[var(--border-glow)]"
            aria-label={theme === "dark" ? "Switch to Frosted Alabaster Light Mode" : "Switch to Midnight Cyber-Nexus Dark Mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => openModal("join")}
            className="hidden rounded-full bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 sm:inline-flex"
          >
            Join Nexus
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="glass-strong mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-3 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              openModal("join");
            }}
            className="mt-1 rounded-xl bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Join Youth Nexus →
          </button>
        </div>
      )}
    </header>
  );
}
