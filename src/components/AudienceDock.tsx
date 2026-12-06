"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./ThemeProvider";
import type { AudienceKey } from "@/data/interactup";

const DOCK_ITEMS: { key: AudienceKey; label: string; emoji: string; href: string }[] = [
  { key: "student", label: "Student", emoji: "🎓", href: "/speak-streak" },
  { key: "college", label: "College", emoji: "🏛️", href: "/immersion" },
  { key: "brand", label: "Brand", emoji: "🏢", href: "/partners" },
  { key: "founder", label: "Founder", emoji: "🚀", href: "/launchpad" },
];

export function AudienceDock() {
  const pathname = usePathname();
  const { audience, setAudience } = useApp();

  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 px-2 max-w-[calc(100vw-16px)]">
      <div className="glass-strong flex items-center gap-1 rounded-full p-1 sm:gap-1.5 sm:p-1.5">
        {DOCK_ITEMS.map((item) => {
          const isRouteActive = pathname === item.href || (pathname === "/" && audience === item.key);
          return (
            <Link
              key={item.key}
              href={pathname === "/" ? "/" : item.href}
              onClick={() => setAudience(item.key)}
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs ${
                isRouteActive
                  ? "bg-gradient-to-r from-[var(--violet)] to-[var(--cyan)] text-white shadow-md"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
