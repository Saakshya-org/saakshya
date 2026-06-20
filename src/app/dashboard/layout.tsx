"use client";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardSidebar />

      <div className="pl-[95px]">
        <DashboardNavbar />
        <main className="px-8 pt-28 pb-6">{children}</main>{" "}
ch      </div>
    </div>
  );
}
