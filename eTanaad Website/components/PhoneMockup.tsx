import type { ReactNode } from "react";
import { Battery, Signal, Wifi } from "lucide-react";

interface PhoneMockupProps {
  children: ReactNode;
}

export function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div className="animate-float-subtle relative mx-auto w-full max-w-[295px] sm:max-w-[310px]">
      {/* Subtle Side Hardware Buttons */}
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l-sm bg-slate-600"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-36 h-11 w-[3px] rounded-l-sm bg-slate-600"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-50 h-11 w-[3px] rounded-l-sm bg-slate-600"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-36 h-14 w-[3px] rounded-r-sm bg-slate-600"
      />

      {/* Titanium / Dark Metallic Outer Frame */}
      <div className="rounded-[46px] border-[3px] border-slate-700/80 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800 p-[9px] shadow-[0_20px_50px_-12px_rgba(15,23,42,0.35)]">
        {/* Inner Screen Bezel */}
        <div className="relative overflow-hidden rounded-[37px] border border-slate-800 bg-surface">
          {/* Top Status Bar & Dynamic Island */}
          <div className="relative z-10 flex items-center justify-between bg-white px-5 pb-1.5 pt-2.5 text-[10px] font-semibold text-navy">
            <span>9:41</span>

            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="mx-auto flex h-[20px] w-[86px] items-center justify-end rounded-full bg-slate-950 px-2"
            >
              <span className="h-2 w-2 rounded-full bg-slate-800 ring-1 ring-slate-700" />
            </div>

            <div className="flex items-center gap-1 text-navy">
              <Signal className="h-2.5 w-2.5" />
              <Wifi className="h-2.5 w-2.5" />
              <Battery className="h-3 w-3" />
            </div>
          </div>

          {/* Mobile App Screen Content */}
          <div className="h-[540px] overflow-hidden bg-surface sm:h-[565px]">
            {children}
          </div>

          {/* Bottom Home Indicator */}
          <div className="flex justify-center bg-white pb-2 pt-1.5">
            <span
              aria-hidden="true"
              className="h-1 w-24 rounded-full bg-slate-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
