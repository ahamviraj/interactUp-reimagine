"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { AudienceKey } from "@/data/interactup";

export type ModalType = null | "join" | "proposal" | "partner" | "pitch";

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  audience: AudienceKey;
  setAudience: (a: AudienceKey) => void;
  cmdOpen: boolean;
  setCmdOpen: (v: boolean) => void;
  modal: ModalType;
  openModal: (m: ModalType) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [audience, setAudience] = useState<AudienceKey>("student");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [modal, setModal] = useState<ModalType>(null);

  useEffect(() => {
    const saved = (localStorage.getItem("interactup-theme") as "light" | "dark") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setModal(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("interactup-theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        audience,
        setAudience,
        cmdOpen,
        setCmdOpen,
        modal,
        openModal: setModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within ThemeProvider");
  return ctx;
}
