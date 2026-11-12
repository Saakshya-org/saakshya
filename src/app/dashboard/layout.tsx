"use client";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip bg-slate-50">
      <DashboardSidebar />

      <div className="min-w-0 lg:pl-[95px]">
        <DashboardNavbar />

        <main className="min-w-0 px-4 pb-6 pt-28 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
