"use client";

import React, { useEffect, useRef } from "react";
import { useApp } from "./ThemeProvider";

export function ChapterNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useApp();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pts: { x: number; y: number; vx: number; vy: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth || 360;
      canvas.height = 220;
      pts = Array.from({ length: 18 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = theme === "dark";
      const lineColor = isDark ? "rgba(96, 165, 250, 0.22)" : "rgba(29, 78, 216, 0.16)";
      const dotColor = isDark ? "#f1f0ec" : "#121417";
      const accentDot = isDark ? "#2dd4bf" : "#0f766e";

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
          if (a.y < 0 || a.y > canvas.height) a.vy *= -1;
        }
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          if (Math.hypot(a.x - b.x, a.y - b.y) < 105) {
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = i % 4 === 0 ? accentDot : dotColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--panel)]">
      <div className="flex items-center justify-between border-b border-[var(--rule)] px-4 py-2.5 text-xs">
        <span className="font-semibold uppercase tracking-wider text-[var(--muted)]">
          Chapter Network — India
        </span>
        <span className="font-medium text-[var(--emerald)]">45+ Active Campuses</span>
      </div>
      <canvas ref={canvasRef} className="block h-[220px] w-full" />
      <div className="border-t border-[var(--rule)] px-4 py-2.5 text-xs text-[var(--muted)]">
        Connecting Delhi, Bengaluru, Mumbai, Pune, and 40+ campus chapters through weekly speaking rounds and showcases.
      </div>
    </div>
  );
}
