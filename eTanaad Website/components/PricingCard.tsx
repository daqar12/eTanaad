import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_CONFIG } from "@/data/pricing";
import { cn } from "@/lib/utils";
import type { PricingPlan } from "@/types";

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const isHighlighted = Boolean(plan.highlighted);

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-[16px] border bg-white p-7 transition-all duration-200",
        isHighlighted
          ? "border-primary shadow-md ring-1 ring-primary/20"
          : "border-border-subtle hover:border-slate-300"
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
          {plan.badge}
        </span>
      )}

      <div>
        <h3 className="text-xl font-bold text-navy">{plan.name}</h3>
        <p className="mt-2 text-sm text-text-secondary">{plan.description}</p>
      </div>

      <div className="mt-6 flex items-baseline gap-1 border-b border-border-subtle pb-6">
        <span className="font-display text-4xl font-extrabold text-navy">
          {plan.currency}
          {plan.priceMonthly}
        </span>
        <span className="text-sm font-medium text-text-secondary">
          {PRICING_CONFIG.billingLabel}
        </span>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-text-main">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-primary">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/register?plan=${plan.id}`}
        className={cn(
          "mt-8 inline-flex w-full items-center justify-center rounded-[12px] px-5 py-3 text-sm font-semibold transition-colors",
          isHighlighted
            ? "bg-primary text-white hover:bg-primary-hover"
            : "border border-border-subtle bg-surface text-navy hover:bg-slate-100"
        )}
      >
        {plan.ctaLabel}
      </Link>
    </div>
  );
}
