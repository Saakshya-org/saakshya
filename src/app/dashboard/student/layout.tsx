"use client";

import { useState } from "react";
import Link from "next/link";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-200 flex">

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full z-50
        transition-all duration-300 overflow-hidden
        ${open ? "w-64" : "w-16"}
        
        backdrop-blur-xl
        bg-gradient-to-b from-purple-300/40 via-purple-200/30 to-purple-400/40
        border-r border-white/30
        shadow-xl`}
      >
        {/* Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="m-3 text-purple-900 font-bold"
        >
          ☰
        </button>

        <div className="mt-6 flex flex-col gap-3 px-3">

          <SidebarItem open={open} text="Dashboard" link="/dashboard/student" />
          <SidebarItem open={open} text="Events" link="/dashboard/student/events" />
          <SidebarItem open={open} text="Upload" link="/dashboard/student/upload" />
          <SidebarItem open={open} text="NGO Work" link="/dashboard/student/ngo" />
          <SidebarItem open={open} text="Records" link="/dashboard/student/records" />

        </div>
      </div>

      {/* CONTENT */}
      <div
        className={`flex-1 transition-all duration-300 ${
          open ? "ml-64" : "ml-16"
        } p-8`}
      >
        {children}
      </div>
    </div>
  );
}


/* Sidebar item component */

function SidebarItem({
  open,
  text,
  link,
}: {
  open: boolean;
  text: string;
  link: string;
}) {
  return (
    <Link href={link}>
      <div className="hover:bg-purple-300/40 rounded-lg p-2 cursor-pointer flex items-center gap-2">

        {/* icon placeholder */}
        <span>•</span>

        {/* text hide when closed */}
        <span
          className={`transition-all duration-200 ${
            open ? "opacity-100" : "opacity-0 w-0"
          }`}
        >
          {text}
        </span>
      </div>
    </Link>
  );
}