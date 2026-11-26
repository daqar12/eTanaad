import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  DollarSign,
  Package,
  TrendingUp,
} from "lucide-react";

interface DashboardPreviewProps {
  variant?: "compact" | "full";
}

const WEEKLY_SALES = [
  { day: "Sat", revenue: 420, height: "48%" },
  { day: "Sun", revenue: 580, height: "65%" },
  { day: "Mon", revenue: 510, height: "58%" },
  { day: "Tue", revenue: 740, height: "82%" },
  { day: "Wed", revenue: 690, height: "76%" },
  { day: "Thu", revenue: 880, height: "96%" },
  { day: "Fri", revenue: 630, height: "70%" },
];

const RECENT_SALES = [
  {
    id: "#INV-1048",
    customer: "Amina Hassan",
    items: "4 items • Cash",
    amount: "$48.50",
    time: "12 mins ago",
  },
  {
    id: "#INV-1047",
    customer: "Abdiwali Noor",
    items: "2 items • Mobile Money",
    amount: "$115.00",
    time: "34 mins ago",
  },
  {
    id: "#INV-1046",
    customer: "Fartun Ali",
    items: "6 items • Credit (Deyn)",
    amount: "$64.00",
    time: "1 hr ago",
  },
  {
    id: "#INV-1045",
    customer: "Walk-in Customer",
    items: "1 item • Cash",
    amount: "$18.00",
    time: "2 hrs ago",
  },
];

const INVENTORY_ITEMS = [
  { name: "Cooking Oil 5L", stock: 6, status: "Low Stock", tone: "warning" },
  { name: "Basmati Rice 25kg", stock: 34, status: "In Stock", tone: "success" },
  { name: "Sugar 10kg", stock: 4, status: "Low Stock", tone: "danger" },
  { name: "Tea Leaves 500g", stock: 52, status: "In Stock", tone: "success" },
];

export function DashboardPreview({ variant = "compact" }: DashboardPreviewProps) {
  const isFull = variant === "full";

  return (
    <div className="overflow-hidden rounded-[16px] border border-border-subtle bg-white shadow-sm">
      {/* Window Top Bar */}
      <div className="flex items-center justify-between border-b border-border-subtle bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-2 text-xs font-semibold text-navy">
            eTanaad Shop Dashboard
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-primary-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Sample Preview
        </span>
      </div>

      <div className={isFull ? "p-5 sm:p-6" : "p-4 sm:p-5"}>
        {/* KPI Row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-[12px] border border-border-subtle bg-surface p-3">
            <div className="flex items-center justify-between text-xs text-text-secondary">
              <span>Total Sales</span>
              <DollarSign className="h-3.5 w-3.5 text-primary" />
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-navy sm:text-xl">
              $4,450
            </p>
            <p className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-medium text-success">
              <ArrowUpRight className="h-3 w-3" /> +12.4% this week
            </p>
          </div>

          <div className="rounded-[12px] border border-border-subtle bg-surface p-3">
            <div className="flex items-center justify-between text-xs text-text-secondary">
              <span>Total Profit</span>
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-navy sm:text-xl">
              $1,180
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-text-secondary">
              26.5% net margin
            </p>
          </div>

          <div className="rounded-[12px] border border-border-subtle bg-surface p-3">
            <div className="flex items-center justify-between text-xs text-text-secondary">
              <span>Products</span>
              <Package className="h-3.5 w-3.5 text-info" />
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-navy sm:text-xl">
              348
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-text-secondary">
              14 categories
            </p>
          </div>

          <div className="rounded-[12px] border border-amber-200 bg-amber-50/60 p-3">
            <div className="flex items-center justify-between text-xs text-amber-800">
              <span>Low Stock</span>
              <AlertTriangle className="h-3.5 w-3.5 text-warning" />
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-navy sm:text-xl">
              7
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-amber-700">
              Needs restock
            </p>
          </div>
        </div>

        {/* Chart + Inventory Grid */}
        <div
          className={`mt-4 grid gap-4 ${
            isFull ? "lg:grid-cols-5" : "sm:grid-cols-2"
          }`}
        >
          {/* Sales Chart */}
          <div
            className={`rounded-[12px] border border-border-subtle bg-white p-4 ${
              isFull ? "lg:col-span-3" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-navy">
                  Weekly Revenue
                </h3>
                <p className="text-xs text-text-secondary">
                  Daily sales performance
                </p>
              </div>
              <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-primary-dark">
                $4,450 total
              </span>
            </div>

            <div className="mt-4 flex h-32 items-end justify-between gap-2 border-b border-border-subtle pb-2">
              {WEEKLY_SALES.map((bar) => (
                <div
                  key={bar.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                >
                  <div
                    className="w-full max-w-[28px] rounded-t-md bg-primary/85 transition-colors hover:bg-primary"
                    style={{ height: bar.height }}
                    title={`${bar.day}: $${bar.revenue}`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between gap-2">
              {WEEKLY_SALES.map((bar) => (
                <span
                  key={bar.day}
                  className="flex-1 text-center text-[11px] font-medium text-text-secondary"
                >
                  {bar.day}
                </span>
              ))}
            </div>
          </div>

          {/* Inventory Overview */}
          <div
            className={`rounded-[12px] border border-border-subtle bg-white p-4 ${
              isFull ? "lg:col-span-2" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-navy">
                Inventory Overview
              </h3>
              <Boxes className="h-4 w-4 text-text-secondary" />
            </div>

            <div className="mt-3 space-y-2.5">
              {INVENTORY_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-medium text-navy">{item.name}</p>
                    <p className="text-[11px] text-text-secondary">
                      {item.stock} units left
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      item.tone === "success"
                        ? "bg-emerald-50 text-success"
                        : item.tone === "warning"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-danger"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Sales */}
        <div className="mt-4 rounded-[12px] border border-border-subtle bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-navy">Recent Sales</h3>
            <span className="text-xs font-medium text-primary-dark">
              Today&apos;s Activity
            </span>
          </div>

          <div className="mt-3 divide-y divide-border-subtle">
            {RECENT_SALES.slice(0, isFull ? 4 : 3).map((sale) => (
              <div
                key={sale.id}
                className="flex items-center justify-between py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-navy">
                    {sale.customer}{" "}
                    <span className="font-normal text-text-secondary">
                      {sale.id}
                    </span>
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    {sale.items}
                  </p>
                </div>
                <div className="ml-3 shrink-0 text-right">
                  <p className="font-semibold text-navy">{sale.amount}</p>
                  <p className="text-[11px] text-text-secondary">{sale.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {isFull && (
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[12px] border border-border-subtle bg-surface p-3.5">
              <p className="text-xs font-medium text-text-secondary">
                Customer Credit (Deyn)
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                $620.00 receivable
              </p>
              <p className="mt-0.5 text-[11px] text-text-secondary">
                11 active credit accounts
              </p>
            </div>
            <div className="rounded-[12px] border border-border-subtle bg-surface p-3.5">
              <p className="text-xs font-medium text-text-secondary">
                Monthly Expenses
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                $490.00 logged
              </p>
              <p className="mt-0.5 text-[11px] text-text-secondary">
                Rent, utilities &amp; transport
              </p>
            </div>
            <div className="rounded-[12px] border border-border-subtle bg-surface p-3.5">
              <p className="text-xs font-medium text-text-secondary">
                Top Performing Category
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                Groceries &amp; Staples
              </p>
              <p className="mt-0.5 text-[11px] text-success">
                54% of weekly sales
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
