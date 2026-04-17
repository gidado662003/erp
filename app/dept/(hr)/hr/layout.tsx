"use client";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarDays,
  ClipboardList,
  Briefcase,
  FileText,
} from "lucide-react";
import IconRailSidebar from "@/components/sideBar";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const items = [
    {
      href: "/dept/hr",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/dept/hr/employees",
      label: "Employees",
      icon: Users,
      data: [
        { label: "All Employees", href: "/dept/hr/employees" },
        { label: "Departments", href: "/dept/hr/employees/departments" },
        { label: "Roles", href: "/dept/hr/employees/roles" },
      ],
    },
    {
      href: "/dept/hr/recruitment",
      label: "Recruitment",
      icon: UserPlus,
      data: [
        { label: "Job Openings", href: "/dept/hr/recruitment/jobs" },
        { label: "Applicants", href: "/dept/hr/recruitment/applicants" },
        { label: "Interviews", href: "/dept/hr/recruitment/interviews" },
      ],
    },
    {
      href: "/dept/hr/attendance",
      label: "Attendance",
      icon: CalendarDays,
      data: [
        { label: "Daily Attendance", href: "/dept/hr/attendance/daily" },
        { label: "Timesheets", href: "/dept/hr/attendance/timesheets" },
      ],
    },
    {
      href: "/dept/hr/leave",
      label: "Leave",
      icon: ClipboardList,
      data: [
        { label: "Leave Requests", href: "/dept/hr/leave/requests" },
        { label: "Leave Balance", href: "/dept/hr/leave/balance" },
        { label: "Leave Policy", href: "/dept/hr/leave/policy" },
      ],
    },
    {
      href: "/dept/hr/payroll",
      label: "Payroll",
      icon: Briefcase,
      data: [
        { label: "Salary Structure", href: "/dept/hr/payroll/salary" },
        { label: "Payslips", href: "/dept/hr/payroll/payslips" },
        { label: "Bonuses", href: "/dept/hr/payroll/bonuses" },
      ],
    },
    {
      href: "/dept/hr/reports",
      label: "Reports",
      icon: FileText,
      data: [
        { label: "Employee Reports", href: "/dept/hr/reports/employees" },
        { label: "Attendance Reports", href: "/dept/hr/reports/attendance" },
        { label: "Payroll Reports", href: "/dept/hr/reports/payroll" },
      ],
    },
  ];
  return (
    <div className="min-h-full flex flex-col">
      <IconRailSidebar
        initials="HR"
        badgeColor="bg-green-500"
        items={items}
        rootHref="/dept/hr"
        switchHref="/"
        switchLabel="Switch"
      />
      {children}
    </div>
  );
}
