"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Command, LogOut, Menu, Moon, Send, Sun, User, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "./ThemeProvider";
import { PageTransition } from "./PageTransition";

const NAV_LINKS = [
  { href: "/", label: "01 Stage" },
  { href: "/speak-streak", label: "02 Speak Booth" },
  { href: "/circles", label: "03 Circles" },
  { href: "/immersion", label: "04 Immersion" },
  { href: "/partners", label: "05 Partners" },
  { href: "/launchpad", label: "06 Launchpad" },
  { href: "/updates", label: "07 Impact" },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme, sfxOn, toggleSfx, setCmdOpen, openModal, user, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between">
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
              onClick={toggleSfx}
              className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)]"
              aria-label={sfxOn ? "Mute SFX" : "Unmute SFX"}
              title={sfxOn ? "SFX On" : "SFX Muted"}
            >
              {sfxOn ? <Volume2 className="h-4 w-4 text-[var(--purple)]" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)]"
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {user ? (
              <div className="hidden items-center gap-1.5 sm:flex">
                <Link
                  href="/dashboard"
                  className="swiss-btn inline-flex items-center gap-1.5 rounded-md bg-[var(--emerald)] px-3 py-1.5 text-xs font-extrabold text-slate-950"
                >
                  <User className="h-3.5 w-3.5" /> {user.name} • Workplace
                </Link>
                <button
                  onClick={logout}
                  className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)]"
                  aria-label="Sign Out"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-1.5 sm:flex">
                <Link
                  href="/dashboard"
                  className="rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] px-3 py-1.5 text-xs font-bold"
                >
                  Workplace
                </Link>
                <button
                  onClick={() => openModal("login")}
                  className="swiss-btn rounded-md bg-[var(--purple)] px-4 py-1.5 text-xs font-bold text-white"
                >
                  Team / Member Login
                </button>
              </div>
            )}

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
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--emerald)] px-3 py-2 text-xs font-extrabold text-slate-950"
              >
                Signed in as {user.name} — Sign Out
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openModal("login");
                }}
                className="w-full rounded-md border-2 border-[var(--ink)] bg-[var(--purple)] px-3 py-2 text-xs font-bold text-white"
              >
                Team / Member Login
              </button>
            )}
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <PageTransition>{children}</PageTransition>
      </main>

      <motion.footer
        initial={{ opacity: 0, y: 18, rotate: 0.35 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="border-t-2 border-[var(--ink)] bg-[var(--panel)] px-4 py-6 text-xs sm:px-6"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <motion.div
            whileHover={{ rotate: -1.5, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="flex items-center gap-3"
          >
            <img src="/brand/logo.svg" alt="InteractUp Logo" className="h-9 w-auto rounded border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--ink)]" />
            <span className="font-display text-xs font-extrabold tracking-wider">
              REGISTERED NATIONAL YOUTH NGO
            </span>
          </motion.div>
          <div className="flex flex-wrap items-center gap-2 font-semibold sm:gap-3">
            <span className="rounded-md border border-[var(--ink)]/30 bg-[var(--panel-alt)] px-2.5 py-1 font-bold">
              5,000+ Builders
            </span>
            {[
              { href: "/verify-certificate", label: "Verify Certificate" },
              { href: "/dashboard", label: "Workplace" },
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md border border-transparent px-2.5 py-1 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:bg-[var(--panel-alt)] hover:shadow-[2px_2px_0_var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
            <motion.a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -3, rotate: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              className="group inline-flex items-center gap-2 rounded-md border-2 border-[var(--ink)] bg-[var(--emerald)] px-3.5 py-1.5 font-extrabold text-slate-950 shadow-[3px_3px_0_var(--ink)] transition-shadow hover:shadow-[5px_5px_0_var(--ink)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-950 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-slate-950" />
              </span>
              <span>Official WhatsApp</span>
              <Send className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
