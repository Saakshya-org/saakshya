"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useSearchParams } from "next/navigation";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const roleFromUrl = searchParams.get("role");
    if (roleFromUrl) setRole(roleFromUrl);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, role }),
    });

    setLoading(false);

    const data = await response.json();

    if (response.ok) {

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      setTimeout(() => {

        if (role === "STUDENT")
          router.push("/dashboard/student");

        else if (role === "CLUB")
          router.push("/dashboard/club");

        else if (role === "MENTOR")
          router.push("/dashboard/mentor");

      }, 500);

    } else {
      setMessage("Login Failed");
      setMessageType("error");
    }
  };



  return (

    <div
      className="
      min-h-screen
      flex items-center justify-center

      bg-gradient-to-br
      from-[#f6edff] via-white to-[#efe3ff]

      dark:from-[#0b0614]
      dark:via-[#120a1f]
      dark:to-[#1a0f2e]

      relative overflow-hidden
      transition-all duration-700
      "
    >


      {/* glow blobs */}

      <div className="absolute w-[500px] h-[500px] bg-purple-300/30 dark:bg-purple-900/40 blur-3xl rounded-full -top-20 -left-20"></div>

      <div className="absolute w-[500px] h-[500px] bg-indigo-300/30 dark:bg-indigo-900/40 blur-3xl rounded-full bottom-0 right-0"></div>


{/* glow under card */}

<div className="
absolute w-[350px] h-[120px]
bg-purple-400/30 dark:bg-purple-900/40
blur-3xl
bottom-[35%]
rounded-full
"></div>

      {/* floating login card */}

<div
  className="
  relative z-10

  w-[420px]

  bg-white/40 dark:bg-white/10
  backdrop-blur-2xl

  border border-white/40 dark:border-white/20

  rounded-3xl
  p-8

  shadow-[0_20px_60px_rgba(0,0,0,0.25)]
  dark:shadow-[0_20px_80px_rgba(0,0,0,0.8)]

  animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)]

  hover:-translate-y-2
  hover:scale-[1.01]

  transition-all duration-500
  "
>


        {/* back */}

        <a
          href="/"
          className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
        >
          ← Back to Home
        </a>



        <h1 className="text-3xl font-bold text-center mt-4">
          Welcome Back
        </h1>

        <p className="text-center text-purple-500 dark:text-purple-400 mt-2">
          Sign in to continue
        </p>



        <form
          className="mt-6 space-y-4"
          onSubmit={handleSubmit}
        >


          {/* EMAIL */}

          <div className="relative">

            <Mail
              className="absolute left-3 top-3 text-purple-400"
              size={18}
            />

            <input
              type="email"
              placeholder="Email"

              className="
              w-full pl-10 p-3

              bg-white/60 dark:bg-white/10

              border border-white/40 dark:border-white/20

              rounded-xl

              outline-none
              text-black dark:text-white
              "

              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>



          {/* PASSWORD */}

          <div className="relative">

            <Lock
              className="absolute left-3 top-3 text-purple-400"
              size={18}
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"

              className="
              w-full pl-10 pr-10 p-3

              bg-white/60 dark:bg-white/10

              border border-white/40 dark:border-white/20

              rounded-xl

              text-black dark:text-white
              "

              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="absolute right-3 top-3 text-purple-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>

          </div>



          {/* ROLE */}

          <select
            className="
            w-full p-3

            bg-white/60 dark:bg-white/10

            border border-white/40 dark:border-white/20

            rounded-xl

            text-black dark:text-white
            "
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="STUDENT">Student</option>
            <option value="MENTOR">Mentor</option>
            <option value="CLUB">Club</option>
          </select>



          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="
            w-full p-3

            rounded-xl

            bg-white/40 dark:bg-white/10
            backdrop-blur-md

            border border-white/40 dark:border-white/20

            hover:shadow-purple-400/40
            dark:hover:shadow-purple-700/40

            transition-all
            "
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>



        {message && (
          <p className="text-center mt-4 text-sm text-red-500">
            {message}
          </p>
        )}


      </div>

    </div>

  );
}