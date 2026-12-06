"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./ThemeProvider";

const RAIL_LINKS = [
  { href: "/", label: "Program Directory" },
  { href: "/speak-streak", label: "30s Speak Booth & Streaks" },
  { href: "/circles", label: "Circle Matchmaker & Peers" },
  { href: "/immersion", label: "Delhi Immersion" },
  { href: "/partners", label: "College & Brand Brief" },
  { href: "/launchpad", label: "Startup Launchpad" },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme, setCmdOpen, openModal } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[256px_1fr]">
      {/* Desktop Left Directory Rail */}
      <aside className="hidden border-r border-[var(--rule)] bg-[var(--panel)] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:px-5 lg:py-6">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-display text-base font-bold tracking-wider">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>INTERACTUP</span>
          </Link>
          <p className="mt-1 text-xs text-[var(--muted)]">
            National Youth NGO • 45+ Campuses
          </p>

          <nav className="mt-7 space-y-1" aria-label="Main navigation">
            {RAIL_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-md border px-3 py-2 text-sm transition ${
                    active
                      ? "border-[var(--rule)] bg-[var(--panel-alt)] font-semibold text-[var(--ink)]"
                      : "border-transparent text-[var(--muted)] hover:bg-[var(--panel-alt)] hover:text-[var(--ink)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 border-t border-[var(--rule)] pt-4">
          <button
            onClick={() => openModal("join")}
            className="w-full rounded-md bg-[var(--ink)] px-3 py-2 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
          >
            Join a Circle
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[var(--rule)] bg-[var(--panel)] px-2.5 py-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
              aria-label="Open quick jump"
            >
              <Command className="h-3.5 w-3.5" /> Quick Jump
            </button>
            <button
              onClick={toggleTheme}
              className="flex h-8 w-9 items-center justify-center rounded-md border border-[var(--rule)] bg-[var(--panel)] text-[var(--ink)]"
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
          <a
            href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
            target="_blank"
            rel="noreferrer"
            className="block text-center text-xs font-medium text-[var(--emerald)] hover:underline"
          >
            Official WhatsApp Group
          </a>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--panel)] lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-display text-sm font-bold tracking-wider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>INTERACTUP</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--rule)]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--rule)]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="space-y-1 border-t border-[var(--rule)] px-4 py-3">
            {RAIL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--panel-alt)]"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                openModal("join");
              }}
              className="mt-2 w-full rounded-md bg-[var(--ink)] px-3 py-2 text-xs font-semibold text-[var(--bg)]"
            >
              Join a Circle
            </button>
          </nav>
        )}
      </header>

      {/* Main Content Workspace */}
      <div className="flex min-h-screen flex-col justify-between">
        <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
        <footer className="border-t border-[var(--rule)] px-5 py-5 text-xs text-[var(--muted)] sm:px-8">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
            <span>InteractUp Community — Registered National Youth NGO</span>
            <span>5,000+ Members • 45+ Campus Chapters • 100% Free Student Access</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
