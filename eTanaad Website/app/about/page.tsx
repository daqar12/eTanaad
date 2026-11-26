import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Smartphone,
  Store,
  Target,
} from "lucide-react";
import { DashboardPreview } from "@/components/DashboardPreview";
import { MobileAppDemo } from "@/components/MobileAppDemo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about eTanaad, our mission, vision, and purpose to empower Somali small businesses and retail entrepreneurs with modern, simple technology.",
};

const WHO_WE_HELP = [
  {
    title: "Neighborhood Shops & Mini-Markets",
    description:
      "Manage fast-moving daily essentials, track low stock, and keep customer credit accurate at the counter.",
  },
  {
    title: "Retail & Specialty Stores",
    description:
      "Organize clothing, cosmetics, electronics, or hardware catalogs with clear cost and profit margins.",
  },
  {
    title: "Wholesale & Growing Traders",
    description:
      "Coordinate supplier purchases, manage multiple staff members, and review business performance across categories.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero / About Intro */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-dark">
            About eTanaad
          </p>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Modernizing Small Business Operations Across Somali Communities
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            eTanaad is a Somali-first business management platform designed to
            help small shops, retail businesses, and entrepreneurs replace manual
            paperwork with simple, trustworthy digital tools.
          </p>
        </div>
      </section>

      {/* Enterprise Platform Showcase: Desktop Dashboard + Mobile App */}
      <section className="border-b border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Ecosystem"
            title="One Connected System Across Web & Mobile"
            description="See how eTanaad brings enterprise-grade clarity to your counter and pocket—keeping sales, inventory, and customer credit synchronized in real time."
          />

          {/* Capability Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white px-4 py-1.5 text-xs font-semibold text-navy">
              <Layers className="h-3.5 w-3.5 text-primary" />
              Unified Web &amp; Mobile Sync
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white px-4 py-1.5 text-xs font-semibold text-navy">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Role-Based Staff Access
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white px-4 py-1.5 text-xs font-semibold text-navy">
              <Smartphone className="h-3.5 w-3.5 text-primary" />
              Manage From Anywhere
            </span>
          </div>

          {/* Dual Enterprise Showcase */}
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Desktop Enterprise Dashboard */}
            <div className="lg:col-span-8">
              <div className="rounded-[20px] border border-border-subtle bg-white p-3 shadow-sm sm:p-4">
                <div className="mb-3 flex items-center justify-between px-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
                    Desktop Business Dashboard
                  </span>
                  <span className="text-xs text-text-secondary">
                    Sales • Inventory • Reports
                  </span>
                </div>
                <DashboardPreview variant="full" />
              </div>
            </div>

            {/* Mobile App iPhone Mockup */}
            <div className="flex flex-col items-center lg:col-span-4">
              <div className="mb-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
                  Mobile Companion App
                </span>
                <p className="mt-1 text-xs text-text-secondary">
                  Tap the bottom tabs to preview mobile screens
                </p>
              </div>
              <PhoneMockup>
                <MobileAppDemo />
              </PhoneMockup>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Purpose */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[16px] border border-border-subtle bg-surface p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-emerald-50 text-primary">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-navy">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                To give every shop owner and entrepreneur an easy-to-use system
                to track sales, inventory, customer credit, and expenses—so they
                can run their business with clarity and confidence.
              </p>
            </div>

            <div className="rounded-[16px] border border-border-subtle bg-surface p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-emerald-50 text-primary">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-navy">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                A future where Somali small and medium businesses operate with
                modern, reliable financial and inventory visibility—unlocking
                sustainable growth for local entrepreneurs.
              </p>
            </div>

            <div className="rounded-[16px] border border-border-subtle bg-surface p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-emerald-50 text-primary">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-navy">Our Purpose</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Many hardworking business owners lose time and money to scattered
                notebooks and manual calculations. eTanaad exists to make
                organized business management accessible and affordable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="border-y border-border-subtle bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Help"
            title="Built for Practical Everyday Commerce"
            description="Whether you manage a single neighborhood counter or a growing retail team, eTanaad adapts to how you work."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WHO_WE_HELP.map((group) => (
              <div
                key={group.title}
                className="rounded-[16px] border border-border-subtle bg-white p-6"
              >
                <Store className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-lg font-bold text-navy">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Small Business Empowerment */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[18px] border border-border-subtle bg-surface p-8 sm:p-12">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-dark">
                  <HeartHandshake className="h-4 w-4" />
                  Small Business Empowerment
                </div>
                <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
                  Simple Technology. Stronger Local Businesses.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  When shop owners clearly understand their daily sales, stock
                  levels, expenses, and customer credit, they can reinvest
                  wisely, avoid stockouts, and grow steadily. eTanaad is built
                  with that everyday reality at the center.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:col-span-4">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-border-subtle bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
                >
                  <Building2 className="h-4 w-4 text-primary" />
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
