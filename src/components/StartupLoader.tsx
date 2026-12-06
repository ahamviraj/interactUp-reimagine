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
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0f172a] p-6 text-[#faf9f6] sm:p-10"
          role="status"
          aria-label="Loading InteractUp"
        >
          <div className="flex items-center justify-between border-b-2 border-[#faf9f6]/20 pb-4">
            <span className="font-display text-sm font-extrabold tracking-widest uppercase">
              INTERACTUP • NATIONAL YOUTH NGO
            </span>
            <button
              onClick={() => setVisible(false)}
              className="rounded-md border-2 border-[#faf9f6] px-3 py-1 text-xs font-bold hover:bg-[#faf9f6] hover:text-[#0f172a]"
            >
              Skip →
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-4xl flex-col items-start gap-6">
            <motion.img
              src="/brand/icon.svg"
              alt="InteractUp"
              initial={{ scale: 0.85, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-20 w-20 rounded-xl border-2 border-[#faf9f6] shadow-[6px_6px_0_#6d28d9]"
            />
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-7xl"
            >
              ACCELERATING <span className="text-[#10b981]">POTENTIAL.</span>
            </motion.h1>
            <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
              <span className="rounded border border-[#faf9f6]/30 bg-[#6d28d9] px-2.5 py-1">5,000+ Builders</span>
              <span className="rounded border border-[#faf9f6]/30 bg-[#10b981] px-2.5 py-1 text-slate-950">45+ Campuses</span>
              <span className="rounded border border-[#faf9f6]/30 bg-[#f97316] px-2.5 py-1 text-slate-950">120+ Showcases</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-4xl">
            <div className="mb-2 flex justify-between text-xs font-extrabold uppercase tracking-widest">
              <span>Initializing Youth Stage</span>
              <span>{progress}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#faf9f6] bg-[#1e293b]">
              <div
                className="h-full bg-[#10b981] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
