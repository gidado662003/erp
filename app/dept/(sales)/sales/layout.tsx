"use client";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  FileText,
  Receipt,
  BarChart3,
  Package,
} from "lucide-react";
import IconRailSidebarWrapper from "@/components/IconRailSidebarWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const items = [
    {
      href: "dept/sales",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "dept/sales/customers",
      label: "Customers",
      icon: Users,
      data: [
        { label: "All Customers", href: "dept/sales/customers" },
        { label: "Customer Groups", href: "dept/sales/customers/groups" },
      ],
    },
    {
      href: "dept/sales/orders",
      label: "Orders",
      icon: ShoppingCart,
      data: [
        { label: "All Orders", href: "dept/sales/orders" },
        { label: "Pending Orders", href: "dept/sales/orders/pending" },
        { label: "Completed Orders", href: "dept/sales/orders/completed" },
        { label: "Cancelled Orders", href: "dept/sales/orders/cancelled" },
      ],
    },
    {
      href: "dept/sales/invoices",
      label: "Invoices",
      icon: FileText,
      data: [
        { label: "All Invoices", href: "dept/sales/invoices" },
        { label: "Paid", href: "dept/sales/invoices/paid" },
        { label: "Unpaid", href: "dept/sales/invoices/unpaid" },
        { label: "Overdue", href: "dept/sales/invoices/overdue" },
      ],
    },
    {
      href: "dept/sales/payments",
      label: "Payments",
      icon: Receipt,
      data: [
        { label: "All Payments", href: "dept/sales/payments" },
        { label: "Pending Payments", href: "dept/sales/payments/pending" },
        { label: "Completed Payments", href: "dept/sales/payments/completed" },
      ],
    },
    {
      href: "dept/sales/products",
      label: "Products",
      icon: Package,
      data: [
        { label: "All Products", href: "dept/sales/products" },
        { label: "Categories", href: "dept/sales/products/categories" },
        { label: "Pricing", href: "dept/sales/products/pricing" },
      ],
    },
    {
      href: "dept/sales/reports",
      label: "Reports",
      icon: BarChart3,
      data: [
        { label: "Sales Reports", href: "dept/sales/reportsdept/sales" },
        { label: "Revenue Reports", href: "dept/sales/reports/revenue" },
        { label: "Customer Reports", href: "dept/sales/reports/customers" },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen">
      <IconRailSidebarWrapper
        initials="SL"
        badgeColor="bg-yellow-500"
        items={items}
        rootHref="/deptdept/sales"
        switchHref="/"
        switchLabel="Switch"
      />
      <main className="flex-1 min-w-0 overflow-auto">
        <div className="p-2 md:p-2">{children}</div>
      </main>
    </div>
  );
}
