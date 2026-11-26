import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "eTanaad — Manage Smarter. Grow Bigger.",
    template: "%s | eTanaad",
  },
  description:
    "eTanaad is a Somali-first business management platform for small shops, retail businesses, and entrepreneurs. Manage sales, inventory, customer credit, expenses, and reports in one simple platform.",
  keywords: [
    "eTanaad",
    "Somali business software",
    "POS system",
    "inventory management",
    "small shop software",
    "debt tracking",
    "retail management",
  ],
  openGraph: {
    title: "eTanaad — Manage Smarter. Grow Bigger.",
    description:
      "Run your business, not your paperwork. Manage sales, inventory, customers, expenses, and profits in one simple platform.",
    type: "website",
    locale: "en_US",
    siteName: "eTanaad",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('etanaad-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-surface text-text-main"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
