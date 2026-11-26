import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";

const PRODUCT_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#dashboard-preview", label: "Product Preview" },
  { href: "/#faq", label: "FAQ" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About eTanaad" },
  { href: "/contact", label: "Contact Us" },
  { href: "/register", label: "Start Free Trial" },
  { href: "/login", label: "Customer Login" },
];

const SUPPORT_LINKS = [
  { href: "/contact", label: "Help & Support" },
  { href: "/pricing#pricing-faq", label: "Billing Questions" },
  { href: "/features", label: "Platform Guide" },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A Somali-first business management platform helping small shops,
              retail stores, and entrepreneurs organize sales, inventory,
              customer credit, and profits in one simple place.
            </p>
            <p className="mt-3 text-xs font-medium text-emerald-400">
              Manage Smarter. Grow Bigger. — Ganacsigaaga, Hal Meel.
            </p>

            {/* Contact Placeholders */}
            <div className="mt-6 space-y-2 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>hello@etanaad.example (Placeholder)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+252 61 000 0000 (Placeholder)</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Mogadishu &amp; Hargeisa (Placeholder)</span>
              </p>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Social (Placeholders)
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Facebook", "Instagram", "LinkedIn", "X"].map((network) => (
                <a
                  key={network}
                  href="#social-placeholder"
                  aria-label={`${network} placeholder link`}
                  className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-400 transition-colors hover:border-primary hover:text-white"
                >
                  {network}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} eTanaad. All rights reserved.</p>
          <p>Built for modern Somali retail &amp; small businesses.</p>
        </div>
      </div>
    </footer>
  );
}
