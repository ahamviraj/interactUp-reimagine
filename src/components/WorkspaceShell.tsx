"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Command, LogOut, Menu, Moon, Send, Sun, User, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "./ThemeProvider";
import { PageTransition } from "./PageTransition";

const PRIMARY_LINKS = [
  { href: "/", label: "Stage" },
  { href: "/speak-streak", label: "Speak Booth" },
  { href: "/circles", label: "Circles" },
  { href: "/immersion", label: "Immersion" },
];

const MORE_LINKS = [
  { href: "/partners", label: "Brands & Partners" },
  { href: "/launchpad", label: "Launchpad & Gallery" },
  { href: "/updates", label: "Impact & Updates" },
  { href: "/verify-certificate", label: "Verify Certificate" },
  { href: "/dashboard", label: "Member Workplace" },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme, sfxOn, toggleSfx, setCmdOpen, openModal, user, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isMoreActive = MORE_LINKS.some((l) => l.href === pathname);

  const clearMoreTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearMoreTimer();
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Keep /dashboard completely separate from the public website shell
  if (pathname.startsWith("/dashboard")) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <header className="sticky top-0 z-40 border-b-2 border-[var(--ink)] bg-[var(--bg)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6">
          <Link href="/" className="flex min-w-0 shrink items-center gap-1.5 font-display text-sm font-extrabold tracking-tight sm:gap-2 sm:text-base">
            <img src="/brand/icon.svg" alt="InteractUp" className="h-7 w-7 shrink-0 rounded border-2 border-[var(--ink)]" />
            <span className="truncate">INTERACT<span className="text-[var(--purple)]">UP</span></span>
          </Link>

          {/* Compact Desktop Nav: 4 Primary + More Dropdown */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {PRIMARY_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full border-2 px-3 py-1 text-xs font-bold transition ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-transparent text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--panel)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div
              ref={moreRef}
              className="relative"
              onMouseEnter={() => {
                clearMoreTimer();
              }}
              onMouseLeave={() => {
                clearMoreTimer();
                closeTimerRef.current = setTimeout(() => setMoreOpen(false), 180);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  clearMoreTimer();
                  setMoreOpen((v) => !v);
                }}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 px-3 py-1 text-xs font-bold transition ${
                  isMoreActive || moreOpen
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-transparent text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--panel)]"
                }`}
              >
                More{" "}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full z-50 pt-2"
                  >
                    <div
                      role="menu"
                      className="w-52 rounded-xl border-2 border-[var(--ink)] bg-[var(--panel)] p-1.5 shadow-[5px_5px_0_var(--ink)]"
                    >
                      {MORE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setMoreOpen(false)}
                          className={`block rounded-lg px-3 py-2 text-xs font-bold transition ${
                            pathname === item.href
                              ? "bg-[var(--ink)] text-[var(--bg)]"
                              : "hover:bg-[var(--panel-alt)]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Compact Utility Cluster */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden h-8 items-center gap-1 rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] px-2 text-xs font-bold sm:inline-flex"
              aria-label="Open quick jump"
              title="Quick Jump (⌘K)"
            >
              <Command className="h-3.5 w-3.5" />K
            </button>

            <button
              onClick={toggleSfx}
              className="hidden h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] lg:flex"
              aria-label={sfxOn ? "Mute SFX" : "Unmute SFX"}
              title={sfxOn ? "SFX On" : "SFX Muted"}
            >
              {sfxOn ? <Volume2 className="h-3.5 w-3.5 text-[var(--purple)]" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            <button
              onClick={toggleTheme}
              className="hidden h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] lg:flex"
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            {user ? (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/dashboard"
                  className="swiss-btn inline-flex h-8 items-center gap-1 rounded-md bg-[var(--emerald)] px-2 text-[11px] font-extrabold text-slate-950 sm:gap-1.5 sm:px-3 sm:text-xs"
                >
                  <User className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">{user.name}</span>
                  <span className="sm:hidden">Portal</span>
                </Link>
                <button
                  onClick={logout}
                  className="hidden h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] sm:flex"
                  aria-label="Sign Out"
                  title="Sign Out"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => openModal("login")}
                className="swiss-btn inline-flex h-8 items-center rounded-md bg-[var(--purple)] px-2.5 text-xs font-bold text-white sm:px-3.5"
              >
                Sign In
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--panel)] lg:hidden"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              key="mobile-nav"
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="relative z-40 max-h-[calc(100dvh-56px)] space-y-1.5 overflow-y-auto border-t-2 border-[var(--ink)] bg-[var(--panel)] px-4 py-3 lg:hidden"
            >
              {[...PRIMARY_LINKS, ...MORE_LINKS].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-md border border-[var(--ink)] px-3 py-2 text-sm font-bold transition ${
                    pathname === link.href ? "bg-[var(--ink)] text-[var(--bg)]" : "hover:bg-[var(--panel-alt)]"
                  }`}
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
                  Sign In
                </button>
              )}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/25 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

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
