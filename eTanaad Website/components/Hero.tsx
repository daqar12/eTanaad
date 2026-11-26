import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroDemoShowcase } from "@/components/HeroDemoShowcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="animate-fade-up lg:col-span-6 lg:pt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-primary-dark">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Ganacsigaaga, Hal Meel — Manage Smarter. Grow Bigger.
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Run Your Business.{" "}
              <span className="text-primary">Not Your Paperwork.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              eTanaad helps you manage sales, inventory, customers, expenses, and
              business performance — all in one simple platform built for Somali
              shops and growing businesses.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-[12px] border border-border-subtle bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-surface"
              >
                Explore Features
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                14-day free trial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Works on phone &amp; desktop
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Built for retail &amp; shops
              </span>
            </div>
          </div>

          {/* Right Column: Dual Product Demo Showcase */}
          <div className="lg:col-span-6">
            <HeroDemoShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
