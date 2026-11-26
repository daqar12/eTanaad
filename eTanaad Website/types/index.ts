export type IconName =
  | "ShoppingCart"
  | "Boxes"
  | "Package"
  | "Users"
  | "Wallet"
  | "Receipt"
  | "BarChart3"
  | "UserCheck"
  | "Truck"
  | "ShoppingBag";

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface DetailedFeature {
  id: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  icon: IconName;
  mockupType:
    | "pos"
    | "inventory"
    | "products"
    | "customers"
    | "debts"
    | "suppliers"
    | "purchases"
    | "expenses"
    | "reports"
    | "staff";
}

export interface PricingPlan {
  id: "starter" | "standard" | "professional";
  name: string;
  priceMonthly: number;
  currency: string;
  description: string;
  userLimit: string;
  productLimit: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
}

export interface PricingComparisonRow {
  feature: string;
  starter: string | boolean;
  standard: string | boolean;
  professional: string | boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  businessType: string;
  location: string;
}
