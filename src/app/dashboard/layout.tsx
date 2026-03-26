/*"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
    }
  }, [router]);

  return <>{children}</>;
}*/

"use client";

import { useState } from "react";
import {
  LayoutDashboard,BarChart,FileText,Calendar,Settings,LogOut,ChevronLeft,ChevronRight,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/*CLOSED SIDEBAR*/}
      {!isOpen && (
        <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50">
          <div className="bg-gradient-to-b from-blue-600 to-indigo-600 text-white w-16 py-6 rounded-3xl flex flex-col items-center gap-6 shadow-xl">
            <button onClick={() => setIsOpen(true)}>
              <ChevronRight size={18} />
            </button>
            <LayoutDashboard />
            <BarChart />
            <FileText />
            <Calendar />

            <div className="mt-auto flex flex-col items-center gap-5">
              <Settings />
              <LogOut />
            </div>
          </div>
        </div>
      )}

      {/*OPEN SIDEBAR*/}
      {isOpen && (
        <div className="w-64 bg-gradient-to-b from-blue-600 to-indigo-600 text-white min-h-screen p-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-end mb-4">
              <button onClick={() => setIsOpen(false)}>
                <ChevronLeft />
              </button>
            </div>

            <div className="bg-white/10 p-4 rounded-xl mb-6">
              <h2 className="font-semibold">SAAKSHYA</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white text-blue-600 p-2 rounded-lg">
                <LayoutDashboard size={18} />
                Dashboard
              </div>

              <div className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg">
                <BarChart size={18} />
                My Progress
              </div>

              <div className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg">
                <FileText size={18} />
                Certificates
              </div>

              <div className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg">
                <Calendar size={18} />
                Events
              </div>
            </div>
          </div>

        
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg">
              <Settings size={18} />
              Settings
            </div>

            <div className="flex items-center gap-3 p-2 hover:bg-red-500/20 rounded-lg">
              <LogOut size={18} />
              Logout
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <div className={`${isOpen ? "ml-64" : ""} flex-1 p-6`}>{children}</div>
    </div>
  );
}
