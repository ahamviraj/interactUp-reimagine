"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, X } from "lucide-react";

export function CookiePrivacyBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("interactup-cookie-consent");
    if (!consent) setShowBanner(true);
  }, []);

  const choose = (val: "all" | "essential") => {
    localStorage.setItem("interactup-cookie-consent", val);
    setShowBanner(false);
  };

  return (
    <>
      {showBanner && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm rounded-xl border-2 border-[var(--ink)] bg-[var(--panel)] p-4 shadow-[6px_6px_0_var(--ink)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--purple)]">
              <ShieldCheck className="h-4 w-4" /> Cookies &amp; Privacy
            </div>
            <button
              onClick={() => choose("essential")}
              className="rounded border border-[var(--ink)] p-0.5"
              aria-label="Dismiss cookies banner"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2 text-xs font-medium text-[var(--muted)]">
            We store only local preferences (theme &amp; demo session). No third-party ad trackers.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => choose("all")}
              className="swiss-btn rounded-md bg-[var(--emerald)] px-3 py-1.5 text-xs font-extrabold text-slate-950"
            >
              Accept All
            </button>
            <button
              onClick={() => choose("essential")}
              className="rounded-md border-2 border-[var(--ink)] bg-[var(--panel-alt)] px-3 py-1.5 text-xs font-bold"
            >
              Essential Only
            </button>
            <button
              onClick={() => setPolicyOpen(true)}
              className="text-xs font-bold underline"
            >
              Privacy &amp; Policy
            </button>
          </div>
        </div>
      )}

      {policyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setPolicyOpen(false)}
        >
          <div
            className="swiss-card w-full max-w-lg rounded-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
                PRIVACY &amp; COOKIE POLICY
              </span>
              <button
                onClick={() => setPolicyOpen(false)}
                className="rounded-md border-2 border-[var(--ink)] p-1"
                aria-label="Close privacy policy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold">Student-First Privacy</h3>
            <p className="mt-2 text-sm font-medium text-[var(--muted)]">
              InteractUp is a registered national-level youth NGO. We do not sell student data or run third-party ad pixels. Local storage is used strictly for your light/dark theme preference, cookie choice, and demo login state.
            </p>
            <button
              onClick={() => {
                setPolicyOpen(false);
                choose("all");
              }}
              className="swiss-btn mt-5 w-full rounded-md bg-[var(--ink)] py-2.5 text-sm font-bold text-[var(--bg)]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
