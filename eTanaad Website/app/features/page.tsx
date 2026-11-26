import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FeatureMockup } from "@/components/FeatureMockup";
import { FeatureIcon } from "@/components/IconMap";
import { SectionHeading } from "@/components/SectionHeading";
import { DETAILED_FEATURES } from "@/data/features";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore eTanaad features: Sales & POS, Inventory Management, Products & Categories, Customers, Customer Debts, Suppliers, Purchases, Expenses, Profit Reports, and Staff Permissions.",
};

export default function FeaturesPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="All Features"
            title="Every Tool Your Shop Needs in One Platform"
            description="From counter checkout to inventory tracking, customer credit, suppliers, and net profit reports—eTanaad keeps your entire business connected."
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {DETAILED_FEATURES.map((feature) => (
              <a
                key={feature.id}
                href={`#${feature.id}`}
                className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-primary hover:bg-emerald-50 hover:text-primary-dark"
              >
                {feature.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Feature Sections */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {DETAILED_FEATURES.map((feature, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={feature.id}
                id={feature.id}
                className="scroll-mt-24 rounded-[18px] border border-border-subtle bg-white p-6 sm:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : ""}`}>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-emerald-50 text-primary">
                      <FeatureIcon name={feature.icon} className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary-dark">
                      {feature.tagline}
                    </p>
                    <h2 className="mt-1.5 text-2xl font-bold text-navy sm:text-3xl">
                      {feature.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-text-secondary">
                      {feature.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {feature.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-sm text-text-main"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : ""}`}>
                    <div className="rounded-[16px] border border-border-subtle bg-surface p-3 sm:p-4">
                      <FeatureMockup type={feature.mockupType} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border-subtle bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Ready to Simplify Your Daily Operations?
          </h2>
          <p className="mt-3 text-base text-text-secondary">
            Start your 14-day free trial or compare our simple monthly plans.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-[12px] border border-border-subtle bg-surface px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-slate-100"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
