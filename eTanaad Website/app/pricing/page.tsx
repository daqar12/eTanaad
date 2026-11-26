import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus, ShieldCheck } from "lucide-react";
import { FAQ } from "@/components/FAQ";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeading } from "@/components/SectionHeading";
import { FAQ_ITEMS } from "@/data/faq";
import {
  PRICING_COMPARISON,
  PRICING_CONFIG,
  PRICING_PLANS,
} from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent monthly pricing for eTanaad. Choose Starter ($5/month), Standard ($10/month), or Professional ($20/month) with a 14-day free trial.",
};

function ComparisonCell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-primary">
        <Check className="h-4 w-4" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center text-slate-300">
        <Minus className="h-4 w-4" />
      </span>
    );
  }

  return <span className="text-sm font-medium text-navy">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      {/* Header & Free Trial Banner */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, Transparent Monthly Plans"
            description="Choose the plan that fits your shop today and upgrade whenever your team or product catalog grows."
          />

          <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-[14px] border border-emerald-200 bg-emerald-50/70 px-5 py-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-primary-dark" />
              <p className="text-sm font-medium text-navy">
                Every plan starts with a{" "}
                <span className="font-bold text-primary-dark">
                  {PRICING_CONFIG.trialDays}-day free trial
                </span>
                .
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Start Free Trial
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Pricing Cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Compare Plan Features"
            description="See exactly what is included in Starter, Standard, and Professional."
          />

          <div className="mt-10 overflow-x-auto rounded-[16px] border border-border-subtle bg-white">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border-subtle bg-slate-50">
                  <th className="px-6 py-4 text-sm font-semibold text-navy">
                    Feature
                  </th>
                  {PRICING_PLANS.map((plan) => (
                    <th
                      key={plan.id}
                      className="px-6 py-4 text-center text-sm font-semibold text-navy"
                    >
                      <div>{plan.name}</div>
                      <div className="mt-0.5 text-xs font-medium text-primary-dark">
                        {plan.currency}
                        {plan.priceMonthly}
                        {PRICING_CONFIG.billingLabel}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {PRICING_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-surface/60">
                    <td className="px-6 py-4 text-sm font-medium text-text-main">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.starter} />
                    </td>
                    <td className="bg-emerald-50/30 px-6 py-4 text-center">
                      <ComparisonCell value={row.standard} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.professional} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section id="pricing-faq" className="border-t border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Questions"
            title="Pricing &amp; Trial FAQ"
            description="Common questions about plans, users, and getting started."
          />
          <div className="mt-10">
            <FAQ items={FAQ_ITEMS} />
          </div>
        </div>
      </section>
    </>
  );
}
