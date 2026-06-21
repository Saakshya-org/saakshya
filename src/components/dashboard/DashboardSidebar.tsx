"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  LayoutDashboard,
  Compass,
  CalendarDays,
  Upload,
  FolderOpen,
  CalendarPlus,
  ClipboardCheck,
  FileText,
  Users,
  BarChart3,
} from "lucide-react";

const studentMenu = [
  {
    name: "Dashboard",
    path: "/dashboard/student",
    icon: LayoutDashboard,
  },
  {
    name: "Upcoming Events",
    path: "/dashboard/student/opportunities",
    icon: Compass,
  },
  {
    name: "My Activities",
    path: "/dashboard/student/activities",
    icon: CalendarDays,
  },
  {
    name: "Submissions",
    path: "/dashboard/student/submissions",
    icon: Upload,
  },
  {
    name: "Portfolio",
    path: "/dashboard/student/portfolio",
    icon: FolderOpen,
  },
];

const clubMenu = [
  {
    name: "Dashboard",
    path: "/dashboard/club",
    icon: LayoutDashboard,
  },
  {
    name: "Create Event",
    path: "/dashboard/club/event",
    icon: CalendarPlus,
  },
  {
    name: "Post Event",
    path: "/dashboard/club/post-event",
    icon: FileText,
  },
  {
    name: "Attendance",
    path: "/dashboard/club/attendance",
    icon: ClipboardCheck,
  },
];

const mentorMenu = [
  {
    name: "Dashboard",
    path: "/dashboard/mentor",
    icon: LayoutDashboard,
  },
  {
    name: "Review Queue",
    path: "/dashboard/mentor/review",
    icon: ClipboardCheck,
  },
  {
    name: "Students",
    path: "/dashboard/mentor/students",
    icon: Users,
  },
  {
    name: "Analytics",
    path: "/dashboard/mentor/analytics",
    icon: BarChart3,
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const role = pathname.includes("/dashboard/club")
    ? "club"
    : pathname.includes("/dashboard/mentor")
      ? "mentor"
      : "student";

  const menuItems =
    role === "club" ? clubMenu : role === "mentor" ? mentorMenu : studentMenu;

  const [hovered, setHovered] = useState(false);

  return (
    <aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        fixed
        left-0
        top-1/2
        z-50
        -translate-y-1/2
        overflow-hidden

        border-r
        border-slate-200

        shadow-xl

        transition-all
        duration-300
        ease-in-out

        ${
          hovered
            ? "h-[60vh] w-[230px] rounded-r-[36px] bg-white"
            : "h-[460px] w-[78px] rounded-r-[40px] bg-gradient-to-b from-blue-400 to-blue-500"
        }
      `}
    >
      {/* Menu */}

      <div className="flex h-full flex-col justify-between py-6">
        {/* Top Icons */}

        <div
          className={`
    space-y-4
    px-3
    ${!hovered ? "mt-12" : "mt-8"}
  `}
        >
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.path || pathname.startsWith(item.path + "/");

            return (
              <button
                key={item.name}
                onClick={() => router.push(item.path)}
                className={`
                  group
                  flex
                  justify-center
                  items-center
                  rounded-xl
                  px-4
                  py-3
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? hovered
                        ? "bg-blue-50 text-blue-700"
                        : "bg-white text-blue-600"
                      : hovered
                        ? "text-black-600 hover:bg-blue-200"
                        : "text-white hover:bg-white/10"
                  }
                `}
              >
                <Icon size={20} />

                {hovered && (
                  <span className="ml-3 text-l font-medium">{item.name}</span>
                )}

                {!hovered && (
                  <div
                    className="
                      pointer-events-none
                      absolute
                      left-[90px]
                      whitespace-nowrap
                      rounded-lg
                      bg-slate-900
                      px-3
                      py-2
                      text-xs
                      text-white
                      opacity-0
                      transition
                      group-hover:opacity-100
                    "
                  >
                    {item.name}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
