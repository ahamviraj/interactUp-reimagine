"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { playWhoosh } from "@/lib/sfx";

interface PaperPlaneButtonProps {
  label: string;
  sentLabel?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

export function PaperPlaneButton({
  label,
  sentLabel = "Dispatched!",
  type = "button",
  onClick,
  className = "",
}: PaperPlaneButtonProps) {
  const [flying, setFlying] = useState(false);

  const handlePress = () => {
    playWhoosh();
    if (!flying) {
      setFlying(true);
      setTimeout(() => setFlying(false), 1400);
    }
    onClick?.();
  };

  return (
    <button
      type={type}
      onClick={handlePress}
      className={`swiss-btn group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-md px-5 py-2.5 text-sm font-bold ${className}`}
    >
      {/* Dashed flight trail on launch */}
      {flying && (
        <motion.span
          initial={{ scaleX: 0, opacity: 0.9 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="pointer-events-none absolute inset-y-0 left-0 right-0 my-auto h-[2px] origin-left border-t-2 border-dashed border-current opacity-60"
        />
      )}

      <motion.span
        animate={flying ? { x: [0, 26, -20, 0], y: [0, -18, 10, 0], rotate: [0, -18, 8, 0], opacity: [1, 0, 0, 1] } : {}}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:-rotate-6"
          aria-hidden="true"
        >
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      </motion.span>

      <span>{flying ? sentLabel : label}</span>
    </button>
  );
}
