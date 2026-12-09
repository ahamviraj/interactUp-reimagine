"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { AudienceKey } from "@/data/interactup";
import { playClick, playHover } from "@/lib/sfx";

export type ModalType = null | "join" | "proposal" | "partner" | "pitch" | "login";

export interface UserSession {
  name: string;
  email: string;
  role: "Student" | "Campus Lead" | "Core Team";
}

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  sfxOn: boolean;
  toggleSfx: () => void;
  audience: AudienceKey;
  setAudience: (a: AudienceKey) => void;
  cmdOpen: boolean;
  setCmdOpen: (v: boolean) => void;
  modal: ModalType;
  openModal: (m: ModalType) => void;
  user: UserSession | null;
  login: (u: UserSession) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [sfxOn, setSfxOn] = useState(true);
  const [audience, setAudience] = useState<AudienceKey>("student");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [modal, setModal] = useState<ModalType>(null);
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    const saved = (localStorage.getItem("interactup-theme") as "light" | "dark") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);

    const savedSfx = localStorage.getItem("interactup-sfx") !== "off";
    setSfxOn(savedSfx);

    const savedUser = localStorage.getItem("interactup-user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser) as UserSession);
      } catch {
        localStorage.removeItem("interactup-user");
      }
    }
  }, []);

  // Global delegated click & hover SFX for buttons, links, and swiss cards
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a, [role='button']")) {
        playClick();
      }
    };
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest(".swiss-card, .swiss-btn, .swiss-tile")) {
        playHover();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("mouseover", onMouseOver);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("mouseover", onMouseOver);
    };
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

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    localStorage.setItem("interactup-sfx", next ? "on" : "off");
    if (next) playClick();
  };

  const login = (u: UserSession) => {
    setUser(u);
    localStorage.setItem("interactup-user", JSON.stringify(u));
    setModal(null);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("interactup-user");
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        sfxOn,
        toggleSfx,
        audience,
        setAudience,
        cmdOpen,
        setCmdOpen,
        modal,
        openModal: setModal,
        user,
        login,
        logout,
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
