"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string; // Tailwind bg class for card accent
  iconColor: string; // Tailwind bg class for icon wrap
  gradientFrom: string;
  gradientTo: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DEPARTMENTS: Department[] = [
  // {
  //   id: "engineering",
  //   name: "Engineering",
  //   description: "Development, infrastructure & DevOps",
  //   icon: "⚙",
  //   color: "bg-blue-50",
  //   iconColor: "bg-blue-100",
  //   gradientFrom: "from-blue-500",
  //   gradientTo: "to-blue-600",
  // },
  {
    id: "sales",
    name: "Sales",
    description: "Sales brand & customer relation",
    icon: "✦",
    color: "bg-pink-50",
    iconColor: "bg-pink-100",
    gradientFrom: "from-pink-500",
    gradientTo: "to-pink-600",
  },
  {
    id: "finance",
    name: "Finance",
    description: "Accounting, payroll & reporting",
    icon: "◈",
    color: "bg-green-50",
    iconColor: "bg-green-100",
    gradientFrom: "from-green-500",
    gradientTo: "to-green-600",
  },
  {
    id: "hr",
    name: "Human Resources",
    description: "People ops, hiring & compliance",
    icon: "◉",
    color: "bg-amber-50",
    iconColor: "bg-amber-100",
    gradientFrom: "from-amber-500",
    gradientTo: "to-amber-600",
  },
  // {
  //   id: "marketing",
  //   name: "Marketing",
  //   description: "Growth, content & brand campaigns",
  //   icon: "◆",
  //   color: "bg-purple-50",
  //   iconColor: "bg-purple-100",
  //   gradientFrom: "from-purple-500",
  //   gradientTo: "to-purple-600",
  // },
  // {
  //   id: "operations",
  //   name: "Operations",
  //   description: "Logistics, facilities & processes",
  //   icon: "▣",
  //   color: "bg-gray-50",
  //   iconColor: "bg-gray-100",
  //   gradientFrom: "from-gray-500",
  //   gradientTo: "to-gray-600",
  // },
];

export default function DepartmentSelector() {
  const router = useRouter();
  const [hoveredDept, setHoveredDept] = useState<string | null>(null);

  const handleRouter = (departmentId: string) => {
    router.push(`/dept/${departmentId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto  sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Department Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => handleRouter(dept.id)}
              onMouseEnter={() => setHoveredDept(dept.id)}
              onMouseLeave={() => setHoveredDept(null)}
              className="group relative text-left transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-2xl"
            >
              {/* Card */}
              <div
                className={`relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 ${hoveredDept === dept.id ? "shadow-2xl" : ""}`}
              >
                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${dept.gradientFrom} ${dept.gradientTo} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative p-6 md:p-8">
                  {/* Icon Section */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`${dept.iconColor} rounded-xl p-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}
                    >
                      <span className="text-3xl">{dept.icon}</span>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {dept.description}
                  </p>

                  {/* Stats or Badge Placeholder */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <span>Access module →</span>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${dept.gradientFrom} ${dept.gradientTo}`}
                    />
                  </div>
                </div>

                {/* Bottom Border Animation */}
                <div
                  className={`h-1 bg-gradient-to-r ${dept.gradientFrom} ${dept.gradientTo} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Need help choosing? Contact your department administrator
          </p>
        </div>
      </div>
    </div>
  );
}
