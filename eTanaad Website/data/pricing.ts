import type { PricingComparisonRow, PricingPlan } from "@/types";

export const PRICING_CONFIG = {
  trialDays: 14,
  currency: "$",
  billingLabel: "/month",
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceMonthly: 5,
    currency: PRICING_CONFIG.currency,
    description: "Essential tools for solo shopkeepers and small retail stores.",
    userLimit: "2 users",
    productLimit: "Up to 500 products",
    features: [
      "2 users",
      "Up to 500 products",
      "Sales tracking",
      "Inventory management",
      "Customer management",
      "Basic reports",
    ],
    ctaLabel: "Start 14-Day Free Trial",
  },
  {
    id: "standard",
    name: "Standard",
    priceMonthly: 10,
    currency: PRICING_CONFIG.currency,
    description: "Ideal for growing shops managing expenses, credit, and staff.",
    userLimit: "Up to 5 users",
    productLimit: "Up to 2,500 products",
    highlighted: true,
    badge: "Recommended",
    features: [
      "Up to 5 users",
      "Up to 2,500 products",
      "All Starter features",
      "Expense management",
      "Debt tracking",
      "Advanced reports",
    ],
    ctaLabel: "Start 14-Day Free Trial",
  },
  {
    id: "professional",
    name: "Professional",
    priceMonthly: 20,
    currency: PRICING_CONFIG.currency,
    description: "Full power for busy retail businesses and multi-staff teams.",
    userLimit: "Up to 15 users",
    productLimit: "Unlimited products",
    features: [
      "Up to 15 users",
      "Unlimited products",
      "All Standard features",
      "Advanced business analytics",
      "Staff management",
      "Priority support",
    ],
    ctaLabel: "Start 14-Day Free Trial",
  },
];

export const PRICING_COMPARISON: PricingComparisonRow[] = [
  {
    feature: "Team members (users)",
    starter: "2 users",
    standard: "Up to 5 users",
    professional: "Up to 15 users",
  },
  {
    feature: "Product catalog limit",
    starter: "Up to 500",
    standard: "Up to 2,500",
    professional: "Unlimited",
  },
  {
    feature: "Sales & POS tracking",
    starter: true,
    standard: true,
    professional: true,
  },
  {
    feature: "Inventory & low-stock alerts",
    starter: true,
    standard: true,
    professional: true,
  },
  {
    feature: "Customer directory",
    starter: true,
    standard: true,
    professional: true,
  },
  {
    feature: "Expense management",
    starter: false,
    standard: true,
    professional: true,
  },
  {
    feature: "Customer debt & credit tracking",
    starter: false,
    standard: true,
    professional: true,
  },
  {
    feature: "Advanced profit & sales reports",
    starter: false,
    standard: true,
    professional: true,
  },
  {
    feature: "Advanced business analytics",
    starter: false,
    standard: false,
    professional: true,
  },
  {
    feature: "Staff roles & permissions",
    starter: false,
    standard: false,
    professional: true,
  },
  {
    feature: "Support level",
    starter: "Standard",
    standard: "Standard",
    professional: "Priority support",
  },
];
