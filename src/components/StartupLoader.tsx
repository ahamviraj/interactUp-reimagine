"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function StartupLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 3000;

    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed >= duration) {
        clearInterval(tick);
        setVisible(false);
      }
    }, 30);

    return () => clearInterval(tick);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24, rotate: -0.5 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#faf9f6] p-6 text-[#0f172a] sm:p-10"
          role="status"
          aria-label="Loading InteractUp"
        >
          <div className="flex items-center justify-between border-b-2 border-[#0f172a] pb-4">
            <div className="flex items-center gap-2.5 font-display text-sm font-extrabold tracking-widest uppercase">
              <img src="/brand/icon.svg" alt="InteractUp" className="h-7 w-7 rounded border-2 border-[#0f172a]" />
              <span>INTERACT<span className="text-[#6d28d9]">UP</span></span>
            </div>
            <button
              onClick={() => setVisible(false)}
              className="swiss-btn rounded-md bg-white px-3 py-1 text-xs font-extrabold text-[#0f172a]"
            >
              Skip →
            </button>
          </div>

          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-start gap-6">
            {/* Curved Dashed Flight Path + Flying Paper Plane */}
            <div className="relative h-28 w-full overflow-hidden">
              <svg viewBox="0 0 800 110" className="h-full w-full" fill="none" aria-hidden="true">
                <motion.path
                  d="M 20 85 Q 240 10 430 65 T 770 22"
                  stroke="#0f172a"
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.7, ease: "easeInOut" }}
                />
              </svg>

              <motion.div
                initial={{ left: "2%", top: "68%", rotate: -14 }}
                animate={{
                  left: ["2%", "32%", "56%", "92%"],
                  top: ["68%", "18%", "52%", "10%"],
                  rotate: [-14, 8, -10, -18],
                }}
                transition={{ duration: 2.7, ease: "easeInOut" }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-[#0f172a] bg-[#6d28d9] p-2.5 text-white shadow-[4px_4px_0_#0f172a]"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                </svg>
              </motion.div>
            </div>

            <motion.h1
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.45 }}
              className="font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight sm:text-7xl"
            >
              FOLD. LAUNCH. <span className="text-[#6d28d9]">SPEAK.</span>
            </motion.h1>

            <div className="flex flex-wrap gap-3 text-xs font-extrabold uppercase tracking-wider">
              <motion.span
                initial={{ rotate: -3, opacity: 0 }}
                animate={{ rotate: -2, opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="rounded-md border-2 border-[#0f172a] bg-[#10b981] px-3 py-1.5 text-slate-950 shadow-[3px_3px_0_#0f172a]"
              >
                5,000+ Builders
              </motion.span>
              <motion.span
                initial={{ rotate: 3, opacity: 0 }}
                animate={{ rotate: 1.5, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="rounded-md border-2 border-[#0f172a] bg-[#f97316] px-3 py-1.5 text-slate-950 shadow-[3px_3px_0_#0f172a]"
              >
                45+ Campuses
              </motion.span>
              <motion.span
                initial={{ rotate: -2, opacity: 0 }}
                animate={{ rotate: -1, opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="rounded-md border-2 border-[#0f172a] bg-[#6d28d9] px-3 py-1.5 text-white shadow-[3px_3px_0_#0f172a]"
              >
                120+ Showcases
              </motion.span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-4xl">
            <div className="mb-2 flex justify-between text-xs font-extrabold uppercase tracking-widest">
              <span>Preparing Youth Stage</span>
              <span>{progress}%</span>
            </div>
            <div className="h-3.5 w-full overflow-hidden rounded-full border-2 border-[#0f172a] bg-white">
              <div
                className="h-full bg-[#6d28d9] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
