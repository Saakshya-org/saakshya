"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  BarChart,
  FileText,
  Calendar,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  // 🔥 ROLE DETECTION (based on your project)
  const role = pathname.includes("/dashboard/club")
    ? "club"
    : pathname.includes("/dashboard/mentor")
      ? "mentor"
      : "student";

  // 🔥 MENU BASED ON YOUR ACTUAL PATHS
  const menuConfig = {
    student: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard/student" },
      { name: "Events", icon: Calendar, path: "/dashboard/student/events" },
      { name: "History", icon: BarChart, path: "/dashboard/student/history" },
      {
        name: "Certificates",
        icon: FileText,
        path: "/dashboard/student/records",
      },
      { name: "Uploads", icon: FileText, path: "/dashboard/student/uploads" },
      { name: "NGO Work", icon: BarChart, path: "/dashboard/student/ngo-work" },
    ],

    club: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard/club" },
      { name: "Create Event", icon: Calendar, path: "/dashboard/club/event" },
      {
        name: "Post Event",
        icon: FileText,
        path: "/dashboard/club/post-event",
      },
      {
        name: "Attendance",
        icon: BarChart,
        path: "/dashboard/club/attendance",
      },
    ],

    mentor: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard/mentor" },
      {
        name: "Review Queue",
        icon: FileText,
        path: "/dashboard/mentor/review",
      },
      { name: "Students", icon: BarChart, path: "/dashboard/mentor/students" },
      {
        name: "Analytics",
        icon: Calendar,
        path: "/dashboard/mentor/analytics",
      },
    ],
  };

  const menuItems = menuConfig[role];

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[var(--hero-background)]">
      <div
    aria-hidden="true"
    className="
      absolute
      left-1/2
      top-[35%]
      -z-10
      h-[500px]
      w-[500px]
      -translate-x-1/2
      rounded-full
      bg-blue-300/20
      blur-[140px]
    "
  />
      {/* CLOSED SIDEBAR */}
      {!isOpen && (
        <div className="fixed left-1 top-1/2 -translate-y-1/2 z-50">
          <div className="bg-gradient-to-b from-blue-500 to-blue-600 w-16 py-6 rounded-[30px] flex flex-col items-center gap-6 shadow-2xl">
            <button onClick={() => setIsOpen(true)}>
              <ChevronRight className="text-white" size={18} />
            </button>

            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.path);

              return (
                <div key={index} className="relative group">
                  <button
                    onClick={() => router.push(item.path)}
                    className={`p-2 rounded-lg ${
                      isActive ? "bg-white text-blue-600" : "text-white"
                    }`}
                  >
                    <Icon size={18} />
                  </button>

                  {/* TOOLTIP */}
                  <span className="absolute left-12 top-1/2 -translate-y-1/2 bg-white text-blue-600 text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* OPEN SIDEBAR */}
      {isOpen && (
        <div className="w-64 bg-gradient-to-b from-blue-500 to-blue-600 text-white p-4 flex flex-col justify-between transition-all duration-300">
          {/* TOP */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-lg">SAAKSHYA</h2>
              <button onClick={() => setIsOpen(false)}>
                <ChevronLeft />
              </button>
            </div>

            <div className="bg-white/10 p-3 rounded-xl mb-6 text-sm">
              Logged in as <br />
              <span className="font-semibold capitalize">{role} Portal</span>
            </div>

            {/* MENU */}
            <div className="space-y-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.path ||
                  (item.path !== `/dashboard/${role}` &&
                    pathname.startsWith(item.path));

                return (
                  <button
                    key={index}
                    onClick={() => router.push(item.path)}
                    className={`flex items-center gap-3 w-full px-4 py-2 transition ${
                      isActive ? "bg-white text-blue-600" : "hover:bg-white/10"
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* BOTTOM */}
          <div className="space-y-2">
            <button className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg">
              <Settings size={18} />
              Settings
            </button>

            <button className="flex items-center gap-3 p-2 hover:bg-red-500/20 rounded-lg">
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div
  className={`
    flex-1
    p-6
    transition-all
    duration-300
    ${isOpen ? "pl-6" : "pl-24"}
  `}
>
  {children}
</div>
    </div>
  );
}
