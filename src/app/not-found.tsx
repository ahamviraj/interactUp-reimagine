"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/components/ThemeProvider";

export default function NotFound() {
  const { setCmdOpen } = useApp();

  return (
    <div className="mx-auto max-w-4xl py-10">
      <motion.div
        initial={{ opacity: 0, y: 18, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        whileHover={{ y: -4, rotate: -0.35 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="swiss-card relative overflow-hidden rounded-2xl p-8 sm:p-12"
      >
        {/* Folded corner accent */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-12 w-12 border-b-2 border-l-2 border-[var(--ink)] bg-[var(--emerald)]"
          style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
        />

        <span className="inline-block rounded border-2 border-[var(--ink)] bg-[var(--orange)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-950">
          ERROR 404 • OFF-STAGE
        </span>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-8">
          <div>
            <h1 className="font-display text-[clamp(4rem,13vw,8.5rem)] font-extrabold leading-[0.85] tracking-tighter">
              4<span className="text-[var(--purple)]">0</span>4
            </h1>
            <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              This paper plane flew off the stage.
            </h2>
            <p className="mt-2 max-w-md text-sm font-medium text-[var(--muted)] sm:text-base">
              The route you requested does not exist on InteractUp. Fly back to the Youth Stage or open Quick Jump to find your circle.
            </p>
          </div>

          {/* Animated Paper Plane Graphic */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-4, 3, -4] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-36 w-36 items-center justify-center rounded-2xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] shadow-[6px_6px_0_var(--ink)]"
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--purple)]"
              aria-hidden="true"
            >
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t-2 border-[var(--ink)] pt-6">
          <Link
            href="/"
            className="swiss-btn rounded-md bg-[var(--ink)] px-5 py-2.5 text-sm font-bold text-[var(--bg)]"
          >
            Return to Youth Stage →
          </Link>
          <button
            onClick={() => setCmdOpen(true)}
            className="swiss-btn rounded-md bg-[var(--panel)] px-5 py-2.5 text-sm font-bold"
          >
            Open ⌘K Quick Jump
          </button>
        </div>
      </motion.div>
    </div>
  );
}
