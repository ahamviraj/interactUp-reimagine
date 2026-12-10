"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { preloadSfx, playWhoosh } from "@/lib/sfx";

const VALID_ROUTES = new Set([
  "/",
  "/speak-streak",
  "/circles",
  "/immersion",
  "/partners",
  "/launchpad",
  "/updates",
  "/dashboard",
  "/verify-certificate",
  "/privacy",
  "/terms",
]);

export function StartupLoader() {
  const pathname = usePathname();
  const isNotFound = !VALID_ROUTES.has(pathname);
  const [visible, setVisible] = useState(!isNotFound);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isNotFound) {
      setVisible(false);
      return;
    }

    preloadSfx();

    const duration = 1500 + Math.floor(Math.random() * 500); // 1.5s - 2.0s
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(frame);
      } else {
        playWhoosh();
        setVisible(false);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [isNotFound]);

  if (isNotFound) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          role="status"
          aria-label="Loading InteractUp"
        >
          <motion.div
            initial={{ y: 16, rotate: -1, scale: 0.96 }}
            animate={{ y: 0, rotate: 0, scale: 1 }}
            exit={{ y: -12, opacity: 0 }}
            className="w-full max-w-md rounded-2xl border-2 border-[#0f172a] bg-[#faf9f6] p-6 text-[#0f172a] shadow-[8px_8px_0_#0f172a]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#0f172a] pb-3">
              <div className="flex items-center gap-2 font-display text-sm font-extrabold uppercase">
                <img src="/brand/icon.svg" alt="InteractUp" className="h-6 w-6 rounded border-2 border-[#0f172a]" />
                <span>INTERACT<span className="text-[#6d28d9]">UP</span></span>
              </div>
              <button
                onClick={() => setVisible(false)}
                className="rounded border-2 border-[#0f172a] bg-white px-2.5 py-0.5 text-xs font-extrabold"
              >
                Skip
              </button>
            </div>

            {/* Frame-synced Paper Plane Curve (starts at 0% the moment loader mounts) */}
            <div className="relative my-5 h-20 w-full overflow-hidden rounded-xl border-2 border-[#0f172a] bg-white">
              <svg viewBox="0 0 400 84" className="h-full w-full" fill="none" aria-hidden="true">
                <path
                  d="M 18 68 Q 140 12 240 48 T 376 18"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
              </svg>
              <div
                className="paper-plane-track absolute left-0 top-0 rounded-md border-2 border-[#0f172a] bg-[#6d28d9] p-1.5 text-white shadow-[2px_2px_0_#0f172a]"
                style={{ offsetDistance: `${progress}%` }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                </svg>
              </div>
            </div>

            <div className="font-display text-xl font-extrabold uppercase">
              FOLD. LAUNCH. <span className="text-[#6d28d9]">SPEAK.</span>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-[11px] font-extrabold uppercase tracking-wider">
                <span>Preparing Youth Stage</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border-2 border-[#0f172a] bg-white">
                <div className="h-full bg-[#10b981]" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
