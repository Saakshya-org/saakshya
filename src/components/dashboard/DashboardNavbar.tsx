"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type UserProfile = {
  id: number;
  name: string;
  email: string;
  role: string;
  rollNumber: string | null;
  clubType: string | null;
};

export default function DashboardNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  // FETCH LOGGED-IN USER PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/me", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to fetch user profile");
        }

        const data: UserProfile = await response.json();
        setUser(data);
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // GENERATE INITIALS FROM USER NAME
  const getInitials = (name?: string) => {
    if (!name) return "U";

    const parts = name.trim().split(/\s+/);

    if (parts.length === 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // PROFILE SECONDARY INFORMATION
  const getProfileSubtitle = () => {
    if (!user) return "";

    switch (user.role?.toUpperCase()) {
      case "STUDENT":
        return user.rollNumber ? `Roll No. ${user.rollNumber}` : "Student";

      case "CLUB":
        return user.clubType ? `${user.clubType} Club` : "Club Account";

      case "MENTOR":
        return "Mentor";

      default:
        return user.role || "User";
    }
  };

  // PAGE TITLE
  const getPageTitle = () => {
    const routes: Record<string, string> = {
      // Student
      "/dashboard/student": "Dashboard",
      "/dashboard/student/opportunities": "Upcoming Events",
      "/dashboard/student/activities": "My Activities",
      "/dashboard/student/submissions": "Submissions",
      "/dashboard/student/portfolio": "Portfolio",

      // Club
      "/dashboard/club": "Dashboard",
      "/dashboard/club/event": "Create Event",
      "/dashboard/club/post-event": "Post Event",
      "/dashboard/club/attendance": "Attendance",

      // Mentor
      "/dashboard/mentor": "Dashboard",
      "/dashboard/mentor/review": "Review Queue",
      "/dashboard/mentor/students": "Students",
      "/dashboard/mentor/analytics": "Analytics",
    };

    const matched = Object.entries(routes)
      .sort((a, b) => b[0].length - a[0].length)
      .find(([route]) => pathname.startsWith(route));

    return matched?.[1] || "Dashboard";
  };

  // RESPONSIVE HANDLING
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // LOGOUT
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

  const initials = getInitials(user?.name);

  return (
    <header className="fixed top-3 left-4 right-4 z-40 lg:left-[95px]">
      <div
        className="
          flex h-20 items-center justify-between
          rounded-2xl border border-white/50
          bg-white/90 px-3 pl-14 shadow-lg backdrop-blur-xl
          sm:rounded-[30px] sm:px-4 sm:pl-14
          md:px-8 md:pl-14
          lg:pl-8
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

            <p className="hidden md:block text-xs text-slate-500">
              Verified Student Activity Platform
            </p>
          </div>
        </div>

        {/* CENTER */}

        <div className="hidden lg:block">
          <h2 className="text-xl font-semibold text-slate-900">
            {getPageTitle()}
          </h2>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-3">
          {/* NOTIFICATIONS */}

          <div
            ref={notificationRef}
            className="relative"
            onMouseEnter={() => !isMobile && setNotificationOpen(true)}
            onMouseLeave={() => !isMobile && setNotificationOpen(false)}
          >
            <button
              onClick={() => isMobile && setNotificationOpen(!notificationOpen)}
              className="
                relative
                rounded-2xl
                bg-white
                p-3
                transition-all
                duration-200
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
              className={`
                absolute
                right-0
                top-14
                w-64
                rounded-2xl
                bg-slate-900
                px-4
                py-3
                text-sm
                text-white
                transition-all
                duration-200
                ${
                  notificationOpen
                    ? "opacity-100 visible"
                    : "opacity-0 invisible"
                }
              `}
            >
              No notifications available.
            </div>
          </div>

          {/* PROFILE */}

          <div
            ref={profileRef}
            className="relative"
            onMouseEnter={() => !isMobile && setProfileOpen(true)}
            onMouseLeave={() => !isMobile && setProfileOpen(false)}
          >
            <button
              onClick={() => isMobile && setProfileOpen(!profileOpen)}
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                bg-white
                px-3
                py-2
                transition-all
                duration-200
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
                {profileLoading ? "..." : initials}
              </div>
            </button>

            {/* PROFILE DROPDOWN */}

            <div
              className={`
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
                transition-all
                duration-200
                ${
                  profileOpen
                    ? "visible opacity-100 translate-y-0"
                    : "invisible opacity-0 -translate-y-2"
                }
              `}
            >
              <div className="border-b border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      shrink-0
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
                    {profileLoading ? "..." : initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-slate-950">
                      {profileLoading
                        ? "Loading profile..."
                        : user?.name || "User"}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {user ? getProfileSubtitle() : ""}
                    </p>
                  </div>
                </div>

                {user?.email && (
                  <p className="mt-3 break-all text-xs text-slate-500">
                    {user.email}
                  </p>
                )}
              </div>

              <div className="p-3">
                <Link
                  href="/dashboard/change-password"
                  onClick={() => setProfileOpen(false)}
                  className="
                    flex
                    w-full
                    items-center
                    rounded-2xl
                    bg-blue-50
                    px-4
                    py-3
                    font-medium
                    text-blue-700
                    transition-all
                    duration-200
                    hover:bg-blue-100
                  "
                >
                  Change Password
                </Link>

                <button
                  onClick={handleLogout}
                  className="
                    mt-2
                    flex
                    w-full
                    items-center
                    gap-3
                    rounded-2xl
                    bg-red-50
                    px-4
                    py-3
                    font-medium
                    text-red-600
                    transition-all
                    duration-200
                    hover:bg-red-100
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
