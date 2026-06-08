"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Loader2,
  CircleX,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<
    "success" | "error" | ""
  >("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          email,
          password,
          rememberMe,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(
          "Authentication successful. Redirecting..."
        );

        setMessageType("success");

        setTimeout(() => {
          const role = data.user.role;
          switch (role) {
            case "STUDENT":
              router.push("/dashboard/student");
              break;

            case "MENTOR":
              router.push("/dashboard/mentor");
              break;

            case "CLUB":
              router.push("/dashboard/club");
              break;

            default:
              router.push("/");
          }
        }, 1000);
      } else {
        setMessage(
          data.error ||
            "Invalid email or password."
        );

        setMessageType("error");
      }
    } catch {
      setMessage(
        "Something went wrong. Please try again."
      );

      setMessageType("error");
    }

    setLoading(false);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--hero-background)] px-6 py-12">
      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/15 blur-[180px]" />

        <div className="absolute left-[20%] top-[25%] h-[350px] w-[350px] rounded-full bg-sky-400/20 blur-[120px]" />

        <div className="absolute right-[15%] bottom-[20%] h-[300px] w-[300px] rounded-full bg-blue-600/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[var(--shadow-elevated)] transition-all duration-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)] lg:grid-cols-2">
        {/* Left Side */}

        <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#1e40af] via-[#2563eb] to-[#3b82f6] p-8 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpeg"
                alt="Saakshya"
                width={72}
                height={72}
                className="rounded-2xl bg-white p-2"
              />

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-blue-100">
                  Student Development Platform
                </p>

                <h2 className="text-3xl font-bold">SAAKSHYA</h2>
              </div>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight">
              Track.
              <br />
              Verify.
              <br />
              Achieve.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-7 text-blue-100">
              Transform participation into verified achievements and build
              trusted institutional records through one unified platform.
            </p>

            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Verified Achievement Records</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Student Activity Tracking</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Institutional Analytics</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Secure Role-Based Access</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}

        <div className="p-7 sm:p-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[var(--primary)]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mt-8">
            <h2 className="text-4xl font-bold tracking-tight text-slate-950">
              Welcome Back
            </h2>

            <p className="mt-3 text-slate-600">
              Sign in to access your dashboard and verified records.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {/* Email */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="you@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 py-3 pl-12 pr-4 outline-none transition-all focus:border-[var(--primary)] focus:ring-4 focus:ring-blue-100"
                  required
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 py-3 pl-12 pr-12 outline-none transition-all focus:border-[var(--primary)] focus:ring-4 focus:ring-blue-100"
                  required
                />

                <button
                  type="button"
                  title={showPassword ? "Hide Password" : "Show Password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}

            <div className="group relative">
              <button
                type="submit"
                disabled={loading || !email || !password}
                className="flex w-full items-center justify-center gap-2 rounded-3xl bg-[var(--primary)] py-4 font-bold text-white transition-all hover:scale-[1.01] disabled:bg-slate-300 disabled:text-slate-500 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

              {!loading && (!email || !password) && (
                <>
                  {/* Tooltip */}

                  <div
                    className="
          pointer-events-none
          absolute
          -top-11
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          rounded-lg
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
                    Complete all required fields
                  </div>

                  {/* Red Cross Icon */}

                  <div
                    className="
          pointer-events-none
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          opacity-0
          transition-opacity
          duration-200
          group-hover:opacity-100
        "
                  >
                    <CircleX size={20} className="text-red-500" />
                  </div>
                </>
              )}
            </div>

            {/* Messages */}

            {message && (
              <div
                className={`rounded-xl p-3 text-sm font-medium ${
                  messageType === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}