"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function handleToggle() {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("etanaad-theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle dark and light mode"
      title="Toggle dark / light mode"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-navy transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {/* Shown in dark mode to switch to light */}
      <Sun className="hidden h-4 w-4 dark:block" />
      {/* Shown in light mode to switch to dark */}
      <Moon className="block h-4 w-4 dark:hidden" />
    </button>
  );
}
