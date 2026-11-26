"use client";

import { Monitor, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

export type DemoMode = "desktop" | "mobile";

interface HeroDemoSwitcherProps {
  activeDemo: DemoMode;
  onSelect: (mode: DemoMode) => void;
}

export function HeroDemoSwitcher({
  activeDemo,
  onSelect,
}: HeroDemoSwitcherProps) {
  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-[14px] border border-border-subtle bg-surface p-1.5 shadow-xs"
      role="tablist"
      aria-label="Product demo switcher"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeDemo === "desktop"}
        onClick={() => onSelect("desktop")}
        className={cn(
          "inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
          activeDemo === "desktop"
            ? "bg-primary text-white shadow-xs"
            : "bg-transparent text-text-secondary hover:bg-white hover:text-navy"
        )}
      >
        <Monitor className="h-4 w-4 shrink-0" />
        <span>Desktop Dashboard</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeDemo === "mobile"}
        onClick={() => onSelect("mobile")}
        className={cn(
          "inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
          activeDemo === "mobile"
            ? "bg-primary text-white shadow-xs"
            : "bg-transparent text-text-secondary hover:bg-white hover:text-navy"
        )}
      >
        <Smartphone className="h-4 w-4 shrink-0" />
        <span>Mobile App</span>
      </button>
    </div>
  );
}
