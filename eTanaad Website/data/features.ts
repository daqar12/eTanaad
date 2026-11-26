import type { DetailedFeature, FeatureItem, TestimonialItem } from "@/types";

export const HOME_FEATURES: FeatureItem[] = [
  {
    id: "sales-pos",
    title: "Sales & POS",
    description:
      "Record daily sales quickly at the counter, apply discounts, and keep every receipt organized.",
    icon: "ShoppingCart",
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    description:
      "Monitor stock levels in real time and receive low-stock alerts before popular items run out.",
    icon: "Boxes",
  },
  {
    id: "product-management",
    title: "Product Management",
    description:
      "Organize products by category, cost price, selling price, and barcode or SKU in one catalog.",
    icon: "Package",
  },
  {
    id: "customer-management",
    title: "Customer Management",
    description:
      "Keep customer profiles, purchase history, and contact details ready whenever they return.",
    icon: "Users",
  },
  {
    id: "debt-credit-tracking",
    title: "Debt & Credit Tracking",
    description:
      "Track customer credit (deyn) clearly with due balances, partial payments, and payment history.",
    icon: "Wallet",
  },
  {
    id: "expense-management",
    title: "Expense Management",
    description:
      "Log rent, electricity, transport, and daily shop expenses so you always know your true net profit.",
    icon: "Receipt",
  },
  {
    id: "business-reports",
    title: "Business Reports",
    description:
      "See daily, weekly, and monthly revenue, profit margins, and top-selling items at a glance.",
    icon: "BarChart3",
  },
  {
    id: "staff-management",
    title: "Staff Management",
    description:
      "Add cashiers and managers with role-based permissions so everyone has the right level of access.",
    icon: "UserCheck",
  },
];

export const DETAILED_FEATURES: DetailedFeature[] = [
  {
    id: "sales-pos",
    title: "Sales & Point of Sale",
    tagline: "Fast checkout built for busy retail counters",
    description:
      "Process cash, mobile money, or credit sales in seconds. Every transaction automatically updates your inventory and daily sales totals without manual spreadsheets.",
    benefits: [
      "Search products by name or SKU in seconds",
      "Support cash, mobile money, and credit checkout",
      "Automatic stock deduction on every completed sale",
      "Clear daily sales summary per cashier or register",
    ],
    icon: "ShoppingCart",
    mockupType: "pos",
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    tagline: "Know what is in stock before you run out",
    description:
      "Track exact quantities across your shop and storage room. eTanaad highlights low-stock items early so you can restock high-demand products on time.",
    benefits: [
      "Real-time stock counts updated after every sale and purchase",
      "Automatic low-stock warnings based on your thresholds",
      "Stock adjustment logs for damaged or returned goods",
      "Clear view of total inventory value at cost and retail",
    ],
    icon: "Boxes",
    mockupType: "inventory",
  },
  {
    id: "products-categories",
    title: "Products & Categories",
    tagline: "A clean catalog for everything you sell",
    description:
      "Group items into categories like Groceries, Electronics, Cosmetics, or Beverages. Set buying and selling prices so profit margins are calculated automatically.",
    benefits: [
      "Organize hundreds or thousands of items by category",
      "Track cost price, retail price, and unit margin",
      "Quickly update prices or archive discontinued products",
      "Filter by category or stock status in one click",
    ],
    icon: "Package",
    mockupType: "products",
  },
  {
    id: "customers",
    title: "Customers",
    tagline: "Build lasting relationships with repeat buyers",
    description:
      "Save customer names, phone numbers, and purchase histories in one directory. Understand who your most loyal shoppers are and serve them faster.",
    benefits: [
      "Complete purchase history for every customer",
      "Quick search by name or phone number",
      "See total spend and outstanding credit balance together",
      "Keep customer records safe even if a notebook is lost",
    ],
    icon: "Users",
    mockupType: "customers",
  },
  {
    id: "customer-debts",
    title: "Customer Debts",
    tagline: "Accurate credit tracking without forgotten notebooks",
    description:
      "Many Somali shops sell on trust and credit. eTanaad records every credit sale and partial repayment so both you and your customer always have clear numbers.",
    benefits: [
      "Record full or partial debt repayments with timestamps",
      "View total receivables across all customers at a glance",
      "See overdue balances and recent payment activity",
      "Eliminate disputes caused by lost or unclear paper records",
    ],
    icon: "Wallet",
    mockupType: "debts",
  },
  {
    id: "suppliers",
    title: "Suppliers",
    tagline: "Keep supplier contacts and balances organized",
    description:
      "Store details for your wholesalers and distributors, track what you owe them, and see which suppliers provide your best-selling stock.",
    benefits: [
      "Central directory of wholesale suppliers and phone numbers",
      "Track supplier payable balances and payment history",
      "Link restock orders directly to each supplier",
      "Compare purchase costs over time",
    ],
    icon: "Truck",
    mockupType: "suppliers",
  },
  {
    id: "purchases",
    title: "Purchases",
    tagline: "Restock smoothly and update cost prices automatically",
    description:
      "Log incoming stock deliveries from suppliers in minutes. Inventory quantities increase automatically and product cost records stay up to date.",
    benefits: [
      "Record multi-item restock invoices in one screen",
      "Automatically add received quantities to stock",
      "Track paid vs. unpaid supplier purchase orders",
      "Maintain a clear history of every restock batch",
    ],
    icon: "ShoppingBag",
    mockupType: "purchases",
  },
  {
    id: "expenses",
    title: "Expenses",
    tagline: "See where every dollar goes each month",
    description:
      "Sales revenue is only half the story. Log shop rent, utilities, transport, and staff expenses in seconds to understand your real net profit.",
    benefits: [
      "Categorize expenses (Rent, Utilities, Transport, Supplies)",
      "Attach notes and dates to every business expense",
      "Compare monthly expenses against gross profit",
      "Spot unnecessary costs early",
    ],
    icon: "Receipt",
    mockupType: "expenses",
  },
  {
    id: "profit-reports",
    title: "Profit & Reports",
    tagline: "Clear numbers to guide smarter business decisions",
    description:
      "Turn daily transactions into easy-to-read summaries. Know your best-selling products, daily profit, and monthly growth without doing manual math.",
    benefits: [
      "Daily, weekly, and monthly revenue and profit reports",
      "Top-selling products and highest-margin categories",
      "Net profit calculation after cost of goods and expenses",
      "Clean visual summaries built for shop owners",
    ],
    icon: "BarChart3",
    mockupType: "reports",
  },
  {
    id: "staff-permissions",
    title: "Staff & Permissions",
    tagline: "Delegate daily work while staying in control",
    description:
      "Invite your cashiers and store managers to eTanaad with clear role permissions. Staff can process sales without accessing sensitive profit reports or settings.",
    benefits: [
      "Assign Owner, Manager, or Cashier roles",
      "Control who can edit prices, delete sales, or view profit",
      "Track which staff member handled each transaction",
      "Add or remove team access anytime",
    ],
    icon: "UserCheck",
    mockupType: "staff",
  },
];

export const EXAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "example-1",
    quote:
      "Before using a digital system, we spent every evening adding up paper receipts. Having sales, stock, and customer credit in one place saves hours every week.",
    authorLabel: "Example Retail Shop Owner",
    businessType: "Neighborhood Supermarket",
    location: "Mogadishu (Sample Scenario)",
  },
  {
    id: "example-2",
    quote:
      "Tracking customer credit used to mean flipping through three notebooks. Now I can check any balance in seconds and record partial payments right away.",
    authorLabel: "Example Wholesale Trader",
    businessType: "Cosmetics & General Trade",
    location: "Hargeisa (Sample Scenario)",
  },
  {
    id: "example-3",
    quote:
      "Low-stock alerts help us reorder fast-moving items before shelves go empty, and the profit report shows which products actually make money.",
    authorLabel: "Example Pharmacy & Mini-Mart",
    businessType: "Retail & Health Supplies",
    location: "Garowe (Sample Scenario)",
  },
];
