"use client";

import { useEffect, useState } from "react";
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
  Menu,
  X,
  QrCode,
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
    name: "Scan Attendance",
    path: "/dashboard/student/attendance/scan",
    icon: QrCode,
  },
];

const clubMenu = [
  { name: "Dashboard", path: "/dashboard/club", icon: LayoutDashboard },
  { name: "Create Event", path: "/dashboard/club/event", icon: CalendarPlus },
  { name: "Post Event", path: "/dashboard/club/post-event", icon: FileText },
  {
    name: "Attendance",
    path: "/dashboard/club/attendance",
    icon: ClipboardCheck,
  },
];

const mentorMenu = [
  { name: "Dashboard", path: "/dashboard/mentor", icon: LayoutDashboard },
  {
    name: "Review Queue",
    path: "/dashboard/mentor/review",
    icon: ClipboardCheck,
  },
  { name: "Students", path: "/dashboard/mentor/students", icon: Users },
  { name: "Analytics", path: "/dashboard/mentor/analytics", icon: BarChart3 },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = pathname.startsWith("/dashboard/club")
    ? "club"
    : pathname.startsWith("/dashboard/mentor")
      ? "mentor"
      : "student";

  const menuItems =
    role === "club" ? clubMenu : role === "mentor" ? mentorMenu : studentMenu;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  const navigateTo = (path: string) => {
    setMobileOpen(false);
    setHovered(false);
    router.push(path);
  };

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`);

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        aria-label={
          mobileOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={mobileOpen}
        aria-controls="mobile-dashboard-navigation"
        onClick={() => setMobileOpen((open) => !open)}
        className="fixed left-6 top-[26px] z-[80] flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:hidden"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Mobile navigation drawer */}
      <aside
        id="mobile-dashboard-navigation"
        aria-label="Mobile dashboard navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[min(84vw,320px)] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex min-h-24 items-center gap-3 border-b border-slate-100 px-5 py-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white">
            S
          </div>
          <div>
            <p className="font-bold tracking-wide text-slate-950">SAAKSHYA</p>
            <p className="text-xs text-slate-500">Student Activity Platform</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Navigation
          </p>

          <div className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigateTo(item.path)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span>{item.name}</span>
                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <p className="text-xs leading-5 text-slate-500">
            Saakshya · Student Activity Management
          </p>
        </div>
      </aside>

      {/* Existing desktop sidebar */}
      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`fixed left-0 top-1/2 z-50 hidden -translate-y-1/2 overflow-hidden border-r border-slate-200 shadow-xl transition-all duration-300 ease-in-out lg:block ${
          hovered
            ? "h-[60vh] w-[230px] rounded-r-[36px] bg-white"
            : "h-[460px] w-[78px] rounded-r-[40px] bg-gradient-to-b from-blue-400 to-blue-500"
        }`}
      >
        <div className="flex h-full flex-col py-6">
          <div className={`space-y-4 px-3 ${!hovered ? "mt-12" : "mt-8"}`}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigateTo(item.path)}
                  aria-label={!hovered ? item.name : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex w-full items-center rounded-xl px-4 py-3 transition-all duration-200 ${
                    hovered ? "justify-start" : "justify-center"
                  } ${
                    active
                      ? hovered
                        ? "bg-blue-50 text-blue-700"
                        : "bg-white text-blue-600"
                      : hovered
                        ? "text-slate-700 hover:bg-blue-100"
                        : "text-white hover:bg-white/10"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />

                  {hovered && (
                    <span className="ml-3 whitespace-nowrap text-sm font-medium">
                      {item.name}
                    </span>
                  )}

                  {!hovered && (
                    <span className="pointer-events-none absolute left-[90px] whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs text-white opacity-0 transition group-hover:opacity-100">
                      {item.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
