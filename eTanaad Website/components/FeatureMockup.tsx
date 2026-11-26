import type { DetailedFeature } from "@/types";

interface FeatureMockupProps {
  type: DetailedFeature["mockupType"];
}

export function FeatureMockup({ type }: FeatureMockupProps) {
  switch (type) {
    case "pos":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              POS Checkout — Counter #1
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
              Ready
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between rounded-lg bg-surface px-3 py-2">
              <span className="font-medium text-navy">Basmati Rice 5kg × 2</span>
              <span className="font-semibold text-navy">$18.00</span>
            </div>
            <div className="flex justify-between rounded-lg bg-surface px-3 py-2">
              <span className="font-medium text-navy">Cooking Oil 2L × 1</span>
              <span className="font-semibold text-navy">$6.50</span>
            </div>
            <div className="flex justify-between border-t border-border-subtle pt-2.5 text-sm font-bold text-navy">
              <span>Total Due</span>
              <span className="text-primary-dark">$24.50</span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
            <span className="rounded-lg bg-primary py-1.5 text-white">Cash</span>
            <span className="rounded-lg border border-border-subtle py-1.5 text-navy">
              Mobile Money
            </span>
            <span className="rounded-lg border border-border-subtle py-1.5 text-navy">
              Credit
            </span>
          </div>
        </div>
      );

    case "inventory":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Stock Level Monitor
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
              2 Low Alerts
            </span>
          </div>
          <div className="mt-3 space-y-2.5 text-xs">
            {[
              { name: "Sugar 10kg", qty: "4 bags left", pct: "18%", color: "bg-danger" },
              { name: "Cooking Oil 5L", qty: "8 bottles left", pct: "28%", color: "bg-warning" },
              { name: "Wheat Flour 25kg", qty: "42 bags left", pct: "84%", color: "bg-primary" },
            ].map((row) => (
              <div key={row.name} className="rounded-lg bg-surface p-2.5">
                <div className="flex justify-between font-medium text-navy">
                  <span>{row.name}</span>
                  <span className="text-text-secondary">{row.qty}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200">
                  <div
                    className={`h-1.5 rounded-full ${row.color}`}
                    style={{ width: row.pct }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "products":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Product Catalog
            </span>
            <span className="text-[11px] text-text-secondary">
              Cost vs. Selling Price
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              { name: "Green Tea Box", cat: "Beverages", cost: "$2.00", sell: "$3.20" },
              { name: "Olive Soap Pack", cat: "Personal Care", cost: "$4.50", sell: "$6.50" },
              { name: "LED Bulb 12W", cat: "Hardware", cost: "$1.80", sell: "$3.00" },
            ].map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between rounded-lg bg-surface px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-navy">{p.name}</p>
                  <p className="text-[11px] text-text-secondary">{p.cat}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary-dark">{p.sell}</p>
                  <p className="text-[11px] text-text-secondary">Cost {p.cost}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "customers":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Customer Directory
            </span>
            <span className="text-[11px] font-medium text-primary-dark">
              128 Saved
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              { name: "Hodan Farah", visits: "14 orders", spent: "$420" },
              { name: "Mustafe Warsame", visits: "9 orders", spent: "$315" },
              { name: "Sahra Duale", visits: "22 orders", spent: "$890" },
            ].map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-lg bg-surface px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-navy">{c.name}</p>
                  <p className="text-[11px] text-text-secondary">{c.visits}</p>
                </div>
                <span className="font-semibold text-navy">{c.spent}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "debts":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Customer Credit (Deyn)
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
              Tracked
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
              <div>
                <p className="font-semibold text-navy">Fartun Ali</p>
                <p className="text-[11px] text-text-secondary">
                  Paid $20.00 yesterday
                </p>
              </div>
              <span className="font-semibold text-amber-700">$44.00 due</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
              <div>
                <p className="font-semibold text-navy">Khadar Osman</p>
                <p className="text-[11px] text-text-secondary">
                  Invoice #1039 • 5 days ago
                </p>
              </div>
              <span className="font-semibold text-danger">$110.00 due</span>
            </div>
          </div>
        </div>
      );

    case "suppliers":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Wholesale Suppliers
            </span>
            <span className="text-[11px] text-text-secondary">Active Vendors</span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              { name: "Al-Baraka Wholesale", items: "Grains & Oil", bal: "$0.00" },
              { name: "Horn Distributors", items: "Beverages", bal: "$240.00" },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between rounded-lg bg-surface px-3 py-2.5"
              >
                <div>
                  <p className="font-semibold text-navy">{s.name}</p>
                  <p className="text-[11px] text-text-secondary">{s.items}</p>
                </div>
                <span className="font-semibold text-navy">{s.bal}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "purchases":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Restock Order #PO-209
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-success">
              Received
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between rounded-lg bg-surface px-3 py-2">
              <span className="text-navy">Cooking Oil 5L (+24 units)</span>
              <span className="font-semibold text-navy">$216.00</span>
            </div>
            <div className="flex justify-between rounded-lg bg-surface px-3 py-2">
              <span className="text-navy">Sugar 10kg (+30 bags)</span>
              <span className="font-semibold text-navy">$270.00</span>
            </div>
          </div>
        </div>
      );

    case "expenses":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Monthly Expenses
            </span>
            <span className="font-semibold text-xs text-navy">$490.00</span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              { title: "Shop Rent", date: "Nov 01", amount: "$300.00" },
              { title: "Electricity & Water", date: "Nov 08", amount: "$115.00" },
              { title: "Delivery Transport", date: "Nov 14", amount: "$75.00" },
            ].map((e) => (
              <div
                key={e.title}
                className="flex items-center justify-between rounded-lg bg-surface px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-navy">{e.title}</p>
                  <p className="text-[11px] text-text-secondary">{e.date}</p>
                </div>
                <span className="font-semibold text-navy">{e.amount}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "reports":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Profit Summary (This Month)
            </span>
            <span className="text-[11px] font-semibold text-success">
              Net Positive
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg bg-surface p-2.5">
              <p className="text-[11px] text-text-secondary">Revenue</p>
              <p className="mt-1 font-bold text-navy">$14,200</p>
            </div>
            <div className="rounded-lg bg-surface p-2.5">
              <p className="text-[11px] text-text-secondary">Expenses</p>
              <p className="mt-1 font-bold text-navy">$1,450</p>
            </div>
            <div className="rounded-lg bg-emerald-50 p-2.5">
              <p className="text-[11px] text-primary-dark">Net Profit</p>
              <p className="mt-1 font-bold text-primary-dark">$3,180</p>
            </div>
          </div>
        </div>
      );

    case "staff":
      return (
        <div className="rounded-[14px] border border-border-subtle bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-xs font-semibold text-navy">
              Team Access &amp; Roles
            </span>
            <span className="text-[11px] text-text-secondary">3 Members</span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              { name: "Ahmed Nur", role: "Owner • Full Access" },
              { name: "Halima Jama", role: "Manager • Sales & Stock" },
              { name: "Yusuf Ali", role: "Cashier • POS Only" },
            ].map((member) => (
              <div
                key={member.name}
                className="flex items-center justify-between rounded-lg bg-surface px-3 py-2"
              >
                <span className="font-semibold text-navy">{member.name}</span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-text-secondary border border-border-subtle">
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
