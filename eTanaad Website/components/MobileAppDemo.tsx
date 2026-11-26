"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Bell,
  Home,
  MoreHorizontal,
  Package,
  Plus,
  Receipt,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

type MobileTab = "home" | "sales" | "products" | "more";

const WEEKLY_BARS = [
  { day: "S", height: "45%" },
  { day: "S", height: "62%" },
  { day: "M", height: "54%" },
  { day: "T", height: "80%" },
  { day: "W", height: "72%" },
  { day: "T", height: "94%" },
  { day: "F", height: "68%" },
];

const RECENT_MOBILE_SALES = [
  { customer: "Amina Hassan", amount: "$48.50", status: "Paid", tone: "paid" },
  { customer: "Fartun Ali", amount: "$64.00", status: "Credit", tone: "credit" },
  { customer: "Abdiwali Noor", amount: "$32.00", status: "Paid", tone: "paid" },
];

const MOBILE_PRODUCTS = [
  { name: "Basmati Rice 25kg", price: "$24.00", stock: "34 in stock", low: false },
  { name: "Cooking Oil 5L", price: "$11.50", stock: "6 left", low: true },
  { name: "Sugar 10kg", price: "$9.00", stock: "4 left", low: true },
  { name: "Tea Leaves 500g", price: "$3.50", stock: "52 in stock", low: false },
];

const MOBILE_CUSTOMERS = [
  { name: "Fartun Ali", detail: "Credit Balance", amount: "$44.00" },
  { name: "Khadar Osman", detail: "Credit Balance", amount: "$110.00" },
  { name: "Hodan Farah", detail: "Paid in full", amount: "$0.00" },
];

export function MobileAppDemo() {
  const [activeTab, setActiveTab] = useState<MobileTab>("home");

  return (
    <div className="flex h-full flex-col justify-between bg-surface">
      {/* App Header */}
      <div className="flex items-center justify-between border-b border-border-subtle bg-white px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Image
            src="/logo/etanaad-mark.svg"
            alt="eTanaad"
            width={24}
            height={24}
            className="h-6 w-6 rounded-[7px]"
          />
          <div>
            <p className="text-[11px] font-bold leading-tight text-navy">
              Salaan, Mohamed
            </p>
            <p className="text-[10px] font-medium text-text-secondary">
              My Shop
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab("home")}
          aria-label="Notifications"
          className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-surface text-navy"
        >
          <Bell className="h-3.5 w-3.5" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
        </button>
      </div>

      {/* Screen Body */}
      <div className="flex-1 overflow-y-auto px-3 py-2.5">
        {activeTab === "home" && (
          <div className="space-y-2.5">
            {/* 2x2 KPI Cards */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
                <p className="text-[10px] text-text-secondary">
                  Today&apos;s Sales
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-navy">
                  $245.50
                </p>
              </div>
              <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
                <p className="text-[10px] text-text-secondary">
                  Today&apos;s Profit
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-primary-dark">
                  $68.20
                </p>
              </div>
              <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
                <p className="text-[10px] text-text-secondary">Products</p>
                <p className="mt-0.5 font-display text-sm font-bold text-navy">
                  128
                </p>
              </div>
              <div className="rounded-[10px] border border-amber-200 bg-amber-50/70 p-2.5">
                <p className="text-[10px] text-amber-800">Pending Debts</p>
                <p className="mt-0.5 font-display text-sm font-bold text-navy">
                  $320
                </p>
              </div>
            </div>

            {/* Compact Weekly Sales Chart */}
            <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-navy">
                  Weekly Sales
                </span>
                <span className="text-[10px] font-semibold text-primary-dark">
                  +12%
                </span>
              </div>
              <div className="mt-2 flex h-14 items-end justify-between gap-1.5 border-b border-border-subtle pb-1">
                {WEEKLY_BARS.map((bar, idx) => (
                  <div
                    key={`${bar.day}-${idx}`}
                    className="flex h-full flex-1 items-end justify-center"
                  >
                    <div
                      className="w-full max-w-[14px] rounded-t-sm bg-primary/85"
                      style={{ height: bar.height }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[9px] text-text-secondary">
                {WEEKLY_BARS.map((bar, idx) => (
                  <span key={`${bar.day}-lbl-${idx}`} className="flex-1 text-center">
                    {bar.day}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                Quick Actions
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTab("sales")}
                  className="flex flex-col items-center gap-1 rounded-[10px] bg-primary p-2 text-white transition-colors hover:bg-primary-hover"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span className="text-[9px] font-semibold leading-none">
                    New Sale
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("products")}
                  className="flex flex-col items-center gap-1 rounded-[10px] border border-border-subtle bg-white p-2 text-navy transition-colors hover:bg-slate-50"
                >
                  <Package className="h-3.5 w-3.5 text-primary" />
                  <span className="text-[9px] font-semibold leading-none">
                    Products
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("more")}
                  className="flex flex-col items-center gap-1 rounded-[10px] border border-border-subtle bg-white p-2 text-navy transition-colors hover:bg-slate-50"
                >
                  <Users className="h-3.5 w-3.5 text-primary" />
                  <span className="text-[9px] font-semibold leading-none">
                    Customers
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("more")}
                  className="flex flex-col items-center gap-1 rounded-[10px] border border-border-subtle bg-white p-2 text-navy transition-colors hover:bg-slate-50"
                >
                  <Receipt className="h-3.5 w-3.5 text-primary" />
                  <span className="text-[9px] font-semibold leading-none">
                    Expenses
                  </span>
                </button>
              </div>
            </div>

            {/* Recent Sales */}
            <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
              <p className="text-[11px] font-semibold text-navy">
                Recent Sales
              </p>
              <div className="mt-1.5 divide-y divide-border-subtle">
                {RECENT_MOBILE_SALES.map((item) => (
                  <div
                    key={item.customer}
                    className="flex items-center justify-between py-1.5 text-[10px]"
                  >
                    <span className="font-medium text-navy">
                      {item.customer}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-navy">
                        {item.amount}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
                          item.tone === "paid"
                            ? "bg-emerald-50 text-success"
                            : "bg-amber-50 text-amber-700"
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "sales" && (
          <div className="space-y-2.5">
            <div className="rounded-[10px] bg-primary p-3 text-white">
              <p className="text-[10px] text-emerald-100">Today&apos;s Total</p>
              <p className="mt-0.5 font-display text-lg font-bold">$245.50</p>
              <p className="mt-0.5 text-[10px] text-emerald-50">
                14 transactions • Cash &amp; Mobile Money
              </p>
            </div>
            <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
              <p className="text-[11px] font-semibold text-navy">
                Latest Transactions
              </p>
              <div className="mt-2 space-y-2">
                {RECENT_MOBILE_SALES.map((sale) => (
                  <div
                    key={sale.customer}
                    className="flex items-center justify-between rounded-lg bg-surface px-2.5 py-2 text-[10px]"
                  >
                    <div>
                      <p className="font-semibold text-navy">{sale.customer}</p>
                      <p className="text-[9px] text-text-secondary">
                        Today • Counter #1
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-navy">{sale.amount}</p>
                      <p className="text-[9px] font-medium text-primary-dark">
                        {sale.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between px-0.5">
              <p className="text-[11px] font-semibold text-navy">
                Shop Inventory (128)
              </p>
              <span className="text-[10px] font-medium text-amber-700">
                2 Low Stock
              </span>
            </div>
            {MOBILE_PRODUCTS.map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between rounded-[10px] border border-border-subtle bg-white p-2.5 text-[10px]"
              >
                <div>
                  <p className="font-semibold text-navy">{product.name}</p>
                  <p
                    className={cn(
                      "text-[9px] font-medium",
                      product.low ? "text-amber-700" : "text-text-secondary"
                    )}
                  >
                    {product.stock}
                  </p>
                </div>
                <span className="font-semibold text-primary-dark">
                  {product.price}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "more" && (
          <div className="space-y-2.5">
            <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-navy">
                  Customers &amp; Credit (Deyn)
                </p>
                <Wallet className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="mt-2 space-y-1.5">
                {MOBILE_CUSTOMERS.map((cust) => (
                  <div
                    key={cust.name}
                    className="flex items-center justify-between rounded-lg bg-surface px-2.5 py-2 text-[10px]"
                  >
                    <div>
                      <p className="font-semibold text-navy">{cust.name}</p>
                      <p className="text-[9px] text-text-secondary">
                        {cust.detail}
                      </p>
                    </div>
                    <span className="font-semibold text-navy">
                      {cust.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[10px] border border-border-subtle bg-white p-2.5">
              <p className="text-[11px] font-semibold text-navy">
                Monthly Expenses
              </p>
              <p className="mt-1 text-xs font-bold text-navy">$490.00</p>
              <p className="text-[10px] text-text-secondary">
                Rent, electricity &amp; transport
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav
        aria-label="Mobile app preview navigation"
        className="grid grid-cols-4 border-t border-border-subtle bg-white px-1 py-1.5"
      >
        {(
          [
            { id: "home", label: "Home", icon: Home },
            { id: "sales", label: "Sales", icon: ShoppingCart },
            { id: "products", label: "Products", icon: Package },
            { id: "more", label: "More", icon: MoreHorizontal },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg py-1 text-[9px] font-semibold transition-colors",
                isActive
                  ? "text-primary-dark"
                  : "text-text-secondary hover:text-navy"
              )}
            >
              <Icon
                className={cn("h-3.5 w-3.5", isActive && "text-primary")}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
