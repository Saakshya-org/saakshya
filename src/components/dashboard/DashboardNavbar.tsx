"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function DashboardNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const getPageTitle = () => {
    if (pathname.includes("/opportunities")) return "Upcoming Events";
    if (pathname.includes("/activities")) return "My Activities";
    if (pathname.includes("/submissions")) return "Submissions";
    if (pathname.includes("/portfolio")) return "Portfolio";

    return "Dashboard";
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      });

      router.push("/login");
      router.refresh();
    } catch {
      router.push("/login");
    }
  };

  return (
    <header
      className="
        fixed
        top-4
        left-20
        right-4

        md:left-24
        md:right-6

        z-40
      "
    >
      <div
        className="
          flex
          h-20
          items-center
          justify-between

          rounded-[30px]

          border
          border-white/50

          bg-white/75

          px-4
          md:px-8

          shadow-lg

          backdrop-blur-xl
        "
      >
        {/* LEFT */}

        <div className="flex items-center gap-4">
          <Image
            src="/logo.jpeg"
            alt="Saakshya"
            width={44}
            height={44}
            className="rounded-xl object-contain"
          />

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-950">
              SAAKSHYA
            </h1>

            <p className="hidden text-xs text-slate-500 md:block">
              Verified Student Activity Platform
            </p>
          </div>
        </div>

        {/* CENTER */}

        <div className="hidden md:block">
          <h2 className="text-xl font-semibold text-slate-950">
            {getPageTitle()}
          </h2>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-3">
          {/* Notification */}

          <div className="group relative">
            <button
              className="
                relative

                rounded-2xl

                border
                border-slate-200

                bg-white

                p-3

                transition-all
                duration-200

                hover:-translate-y-0.5
                hover:shadow-md
              "
            >
              <Bell size={20} />

              <span
                className="
                  absolute
                  right-3
                  top-3

                  h-2
                  w-2

                  rounded-full
                  bg-red-500
                "
              />
            </button>

            <div
              className="
                pointer-events-none

                absolute
                right-0
                top-14

                whitespace-nowrap

                rounded-xl

                bg-slate-900

                px-3
                py-2

                text-xs
                text-white

                opacity-0

                transition-all
                duration-200

                group-hover:opacity-100
              "
            >
              No notifications available
            </div>
          </div>

          {/* Profile */}

          <div className="relative group">
            <button
              className="
      flex
      items-center
      gap-3

      rounded-2xl

      border
      border-slate-200

      bg-white

      px-3
      py-2

      transition-all
      duration-200

      hover:-translate-y-0.5
      hover:shadow-md
    "
            >
              <div
                className="
        flex
        h-10
        w-10
        items-center
        justify-center

        rounded-full

        bg-gradient-to-br
        from-blue-600
        to-blue-500

        font-semibold
        text-white
      "
              >
                IA
              </div>
            </button>

            {/* Dropdown */}

            <div
              className="
      invisible

      absolute
      right-0
      top-14

      w-72

      overflow-hidden

      rounded-[28px]

      border
      border-slate-200

      bg-white

      shadow-xl

      opacity-0

      transition-all
      duration-200

      group-hover:visible
      group-hover:opacity-100
    "
            >
              {/* User */}

              <div className="border-b border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div
                    className="
            flex
            h-12
            w-12
            items-center
            justify-center

            rounded-full

            bg-gradient-to-br
            from-blue-600
            to-blue-500

            font-bold
            text-white
          "
                  >
                    IA
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-950">
                      Isha Aggarwal
                    </h3>

                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />

                      <span className="text-sm text-slate-500">
                        Outstanding
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/dashboard/change-password"
                className="flex items-center rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-50"
              >
                Change Password
              </Link>
              {/* Logout */}

              <div className="p-3">
                <button
                  onClick={handleLogout}
                  className="
          flex
          w-full
          items-center
          gap-3

          rounded-2xl

          px-4
          py-3

          text-red-600

          transition-all
          duration-200

          hover:bg-red-50
        "
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
