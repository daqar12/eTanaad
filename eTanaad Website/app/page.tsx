import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Lightbulb,
  Quote,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { DashboardPreview } from "@/components/DashboardPreview";
import { FAQ } from "@/components/FAQ";
import { FeatureCard } from "@/components/FeatureCard";
import { Hero } from "@/components/Hero";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeading } from "@/components/SectionHeading";
import { FAQ_ITEMS } from "@/data/faq";
import { EXAMPLE_TESTIMONIALS, HOME_FEATURES } from "@/data/features";
import { PRICING_CONFIG, PRICING_PLANS } from "@/data/pricing";

const TRUST_BENEFITS = [
  {
    title: "Easy to Use",
    description:
      "Clean screens built for everyday shopkeepers—no accounting degree required.",
    icon: Sparkles,
  },
  {
    title: "Save Time",
    description:
      "Replace hours of evening notebook calculations with instant daily totals.",
    icon: Clock,
  },
  {
    title: "Track Your Business",
    description:
      "Keep sales, stock, expenses, and customer credit organized in one place.",
    icon: BarChart2,
  },
  {
    title: "Make Better Decisions",
    description:
      "Know which products sell fastest and where your real profit comes from.",
    icon: Lightbulb,
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Business Account",
    description:
      "Sign up in under two minutes, set your shop name, and choose your preferred plan with a 14-day free trial.",
  },
  {
    step: "02",
    title: "Add Products & Start Selling",
    description:
      "Enter your products with buying and selling prices, then record cash, mobile money, or credit sales right away.",
  },
  {
    step: "03",
    title: "Track and Grow Your Business",
    description:
      "Monitor stock levels, collect customer debts on time, and review clear profit reports every day.",
  },
];

const BUSINESS_BENEFITS = [
  {
    title: "Reduce manual paperwork",
    description:
      "Stop relying on loose receipts and notebooks that can be lost or damaged.",
  },
  {
    title: "Understand profits",
    description:
      "See gross sales alongside product costs and shop expenses for true net profit.",
  },
  {
    title: "Manage inventory",
    description:
      "Know exact quantities on your shelves and get alerted before popular items run out.",
  },
  {
    title: "Track customer debts",
    description:
      "Keep accurate credit (deyn) balances and partial payment histories for every customer.",
  },
  {
    title: "Improve business decisions",
    description:
      "Spot top-selling categories and slow-moving stock with clear visual summaries.",
  },
  {
    title: "Save time",
    description:
      "Close your day in minutes instead of spending your night doing manual math.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Trust / Benefits Strip */}
      <section className="border-b border-border-subtle bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[14px] border border-border-subtle bg-white p-5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-emerald-50 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Features"
            title="Everything You Need to Run Your Shop"
            description="Built specifically for retail stores, mini-markets, and growing businesses—simple enough for daily use, powerful enough to scale."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_FEATURES.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-dark transition-colors hover:text-primary"
            >
              Explore all 10 features in detail
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Get Started in Three Simple Steps"
            description="Move from paper notebooks to a clear digital workflow without complicated setup."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-[16px] border border-border-subtle bg-white p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-primary font-display text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Dashboard Preview */}
      <section id="dashboard-preview" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Product Preview"
            title="Your Entire Business in One Clear View"
            description="Monitor daily sales, net profit, inventory alerts, customer credit, and recent transactions from a single dashboard."
          />

          <div className="mt-12">
            <DashboardPreview variant="full" />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-y border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Why eTanaad"
                title="Built to Help Small Businesses Grow"
                description="Running a shop takes hard work. eTanaad removes the daily guesswork so you can focus on serving customers and growing revenue."
              />

              <div className="mt-8 rounded-[14px] border border-emerald-200 bg-emerald-50/70 p-5">
                <div className="flex items-start gap-3">
                  <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
                  <div>
                    <p className="text-sm font-semibold text-navy">
                      Clarity from day one
                    </p>
                    <p className="mt-1 text-sm text-text-secondary">
                      Every sale, restock, expense, and customer payment stays
                      connected automatically.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {BUSINESS_BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-[14px] border border-border-subtle bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-base font-semibold text-navy">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple Pricing"
            title="Affordable Plans for Every Stage"
            description={`Start with a ${PRICING_CONFIG.trialDays}-day free trial on any plan. Upgrade or change anytime as your business grows.`}
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-dark transition-colors hover:text-primary"
            >
              Compare all plan features
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Example Testimonials */}
      <section className="border-y border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sample Use Cases"
            title="Designed for Everyday Somali Businesses"
            description="Illustrative examples showing how different types of shops use eTanaad in their daily operations."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {EXAMPLE_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-[16px] border border-border-subtle bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-primary/70" />
                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                      Example Testimonial
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-text-main">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <p className="text-sm font-semibold text-navy">
                    {item.authorLabel}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {item.businessType} • {item.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Clear answers to common questions about using eTanaad for your shop or business."
          />

          <div className="mt-10">
            <FAQ items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border-subtle bg-navy py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/70 px-3.5 py-1 text-xs font-medium text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            14-Day Free Trial • No Setup Complexity
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your Business Deserves Better Management.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
            Start managing your business with a simpler, smarter system.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Start Free Trial
              <FileCheck2 className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[12px] border border-slate-700 bg-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
