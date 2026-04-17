"use client";
import {
  LayoutDashboard,
  Plus,
  Users,
  FileText,
  CreditCard,
  Wallet,
  Banknote,
  DollarSign,
} from "lucide-react";
import IconRailSidebarWrapper from "@/components/IconRailSidebarWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const items = [
    {
      href: "/dept/finance",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/dept/finance/accounts-payable",
      label: "Accounts Payable",
      icon: CreditCard,
      data: [
        {
          label: "Vendors",
          href: "/dept/finance/accounts-payable/vendors",
        },
        {
          label: "Payments",
          href: "/dept/finance/accounts-payable/payments",
        },
      ],
    },
    {
      href: "/dept/finance/accounts-receivable",
      label: "Accounts Receivable",
      icon: Wallet,
      data: [
        {
          label: "Customers",
          href: "/dept/finance/accounts-receivable/customers",
        },
        {
          label: "Invoices",
          href: "/dept/finance/accounts-receivable/invoices",
        },
      ],
    },
    {
      href: "/dept/finance/inventory",
      label: "Inventory",
      icon: FileText,
      data: [
        {
          label: "Stock Items",
          href: "/dept/finance/inventory/stock-items",
        },
        {
          label: "Stock Movements",
          href: "/dept/finance/inventory/stock-movements",
        },
      ],
    },
    {
      href: "/dept/finance/bank",
      label: "Bank",
      icon: Banknote,
      data: [
        {
          label: "Bank Accounts",
          href: "/dept/finance/bank/accounts",
        },
        {
          label: "Transactions",
          href: "/dept/finance/bank/transactions",
        },
      ],
    },
    {
      href: "/dept/finance/expenses",
      label: "Expenses",
      icon: FileText,
      data: [
        {
          label: "Expense Categories",
          href: "/dept/finance/expenses/categories",
        },
        {
          label: "Expense Records",
          href: "/dept/finance/expenses/records",
        },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen">
      <IconRailSidebarWrapper
        initials="FI"
        badgeColor="bg-blue-500"
        items={items}
        rootHref="/dept/finance"
        switchHref="/"
        switchLabel="Switch"
      />
      <main className="flex-1 min-w-0 overflow-auto">
        <div className="p-2 md:p-2">{children}</div>
      </main>
    </div>
  );
}
