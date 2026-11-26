"use client";

import { useEffect, useState } from "react";
import { DashboardPreview } from "@/components/DashboardPreview";
import { MobileAppDemo } from "@/components/MobileAppDemo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { cn } from "@/lib/utils";

type DemoMode = "desktop" | "mobile";

const AUTO_ROTATE_MS = 6000;

export function HeroDemoShowcase() {
  const [activeDemo, setActiveDemo] = useState<DemoMode>("desktop");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) {
      return;
    }

    const intervalId = setInterval(() => {
      setActiveDemo((prev) => (prev === "desktop" ? "mobile" : "desktop"));
    }, AUTO_ROTATE_MS);

    return () => {
      clearInterval(intervalId);
    };
  }, [isHovered]);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col items-center lg:items-stretch"
    >
      {/* Stable Showcase Stage */}
      <div className="relative w-full min-h-[630px] sm:min-h-[655px]">
        {/* Desktop Dashboard Demo */}
        <div
          aria-hidden={activeDemo !== "desktop"}
          className={cn(
            "w-full transition-all duration-500 ease-out",
            activeDemo === "desktop"
              ? "relative z-10 translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-0 z-0 translate-y-2 opacity-0"
          )}
        >
          <DashboardPreview variant="compact" />
        </div>

        {/* Mobile App Demo inside iPhone 17 Pro Max Mockup */}
        <div
          aria-hidden={activeDemo !== "mobile"}
          className={cn(
            "flex w-full items-center justify-center pt-1 transition-all duration-500 ease-out",
            activeDemo === "mobile"
              ? "relative z-10 translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-0 z-0 translate-y-2 opacity-0"
          )}
        >
          <PhoneMockup>
            <MobileAppDemo />
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
}
