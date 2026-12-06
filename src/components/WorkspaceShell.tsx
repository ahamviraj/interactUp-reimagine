"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "01 Stage" },
  { href: "/speak-streak", label: "02 Speak Booth" },
  { href: "/circles", label: "03 Circles" },
  { href: "/immersion", label: "04 Immersion" },
  { href: "/partners", label: "05 Partners" },
  { href: "/launchpad", label: "06 Launchpad" },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme, setCmdOpen, openModal } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Swiss Top Bar */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--ink)] bg-[var(--bg)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
            <img src="/brand/icon.svg" alt="InteractUp" className="h-8 w-8 rounded-md border-2 border-[var(--ink)]" />
            <span>INTERACT<span className="text-[var(--purple)]">UP</span></span>
          </Link>

          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full border-2 px-3.5 py-1 text-xs font-bold transition ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-transparent text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--panel)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-1 rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] px-2.5 py-1.5 text-xs font-bold sm:inline-flex"
              aria-label="Open quick jump"
            >
              <Command className="h-3.5 w-3.5" />K
            </button>

            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)]"
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => openModal("join")}
              className="swiss-btn hidden rounded-md bg-[var(--purple)] px-4 py-1.5 text-xs font-bold text-white sm:inline-flex"
            >
              Join Circle
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="space-y-1.5 border-t-2 border-[var(--ink)] bg-[var(--panel)] px-4 py-3 lg:hidden">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md border border-[var(--ink)] px-3 py-2 text-sm font-bold"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                openModal("join");
              }}
              className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--purple)] px-3 py-2 text-xs font-bold text-white"
            >
              Join Circle
            </button>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>

      <footer className="border-t-2 border-[var(--ink)] bg-[var(--panel)] px-4 py-6 text-xs sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="font-display text-sm font-extrabold">
            INTERACT<span className="text-[var(--purple)]">UP</span> — REGISTERED NATIONAL YOUTH NGO
          </div>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <span>5,000+ Student Builders</span>
            <span>45+ Campus Chapters</span>
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border-2 border-[var(--ink)] bg-[var(--emerald)] px-3 py-1 text-slate-950"
            >
              Official WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
