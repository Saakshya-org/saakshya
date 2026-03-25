"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {

  const [dark, setDark] = useState<boolean>(() => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("theme") === "dark";
  }
  return false;
});

  useEffect(() => {
  const root = document.documentElement;

  if (dark) {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
    localStorage.setItem("theme", "dark");
  } else {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
    localStorage.setItem("theme", "light");
  }
}, [dark]);

  return (
    <main
      className="
      min-h-screen relative overflow-hidden
      transition-all duration-700

      bg-gradient-to-br
      from-[#f6edff] via-white to-[#efe3ff]

      dark:from-[#0b0614]
      dark:via-[#120a1f]
      dark:to-[#1a0f2e]

      text-gray-800 dark:text-gray-200
      "
      
    >

      {/* glow background */}

      <div className="absolute w-[450px] h-[450px] bg-purple-300/30 dark:bg-purple-900/40 blur-3xl rounded-full top-10 left-10"></div>

      <div className="absolute w-[450px] h-[450px] bg-indigo-300/30 dark:bg-indigo-900/40 blur-3xl rounded-full bottom-10 right-10"></div>



      {/* NAVBAR */}

      <nav
        className="
        max-w-7xl mx-auto mt-4 px-8 py-4
        flex justify-between items-center

        backdrop-blur-xl
        bg-white/40 dark:bg-white/10

        border border-white/40 dark:border-white/20

        rounded-2xl shadow-lg
        transition-all duration-500
        "
      >

        {/* LOGO + TITLE */}

        <div className="flex items-center gap-2">

          <img
  src="/logo2.png"
  alt="logo"
  className="w-8 h-8 object-contain drop-shadow-md"
/>

          <h1 className="font-bold text-lg tracking-wide">
            SAAKSHYA
          </h1>

        </div>



        <div className="hidden md:flex gap-8 text-gray-600 dark:text-gray-300">
          <a href="#about">Overview</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>


        <div className="flex gap-3 items-center">

          <Link href="/login">

            <button
              className="
              px-5 py-2 rounded-xl

              bg-white/40 dark:bg-white/10
              backdrop-blur-md

              border border-white/40 dark:border-white/20

              shadow-md
              hover:shadow-purple-300/40
              dark:hover:shadow-purple-700/40

              transition-all duration-300
              "
            >
              Login
            </button>

          </Link>



          {/* DARK TOGGLE */}

          <button
            onClick={() => setDark((d) => !d)}
            className="
            w-10 h-10 rounded-full

            flex items-center justify-center

            bg-white/40 dark:bg-white/10
            backdrop-blur-md

            border border-white/40 dark:border-white/20

            shadow-md
            hover:shadow-purple-400/40
            dark:hover:shadow-purple-700/40

            transition-all duration-300
            "
          >
            {dark ? "☀" : "🌙"}
          </button>

        </div>

      </nav>



      {/* HERO */}

      <section
        className="
        text-center
        px-6 pt-28 pb-20
        max-w-5xl mx-auto
        transition-all duration-500
        "
      >

        <div
  className="
  inline-block
  text-lg font-medium

  text-gray-700 dark:text-gray-200

  relative
  overflow-hidden

  hover:text-white

  transition-all duration-300

  after:absolute
  after:top-0
  after:left-[-100%]
  after:w-full
  after:h-full

  after:bg-gradient-to-r
  after:from-transparent
  after:via-white/40
  after:to-transparent

  hover:after:left-[100%]

  after:transition-all
  after:duration-700
"
>
  University Activity Tracker
</div>



        <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-6">

          Manage Participation.
          <br />

          <span className="text-purple-600 dark:text-purple-400">
            Maintain Authentic Records.
          </span>

        </h1>



        <p className="mt-6 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">

          A centralized platform for managing Community Service and General Proficiency records, tracking participation, and validating certificates with accuracy and transparency.

        </p>



        <div className="flex justify-center gap-4 mt-8">

          <Link href="/login">

            <button
              className="
              px-6 py-3 rounded-xl

              bg-white/40 dark:bg-white/10
              backdrop-blur-lg

              border border-white/40 dark:border-white/20

              shadow-lg
              hover:shadow-purple-400/40
              dark:hover:shadow-purple-700/40

              transition-all duration-300
              "
            >
              Open Portal
            </button>

          </Link>


          <a href="#features">

            <button
              className="
              px-6 py-3 rounded-xl

              bg-white/40 dark:bg-white/10
              backdrop-blur-lg

              border border-white/40 dark:border-white/20

              shadow-lg
              hover:shadow-purple-400/40
              dark:hover:shadow-purple-700/40

              transition-all duration-300
              "
            >
              View Details
            </button>

          </a>

        </div>

      </section>



      {/* ROLES */}

      <ScrollReveal>

        <section id="about" className="py-20 px-8">

          <h2 className="text-4xl font-bold text-center">
            Structured For Every Role
          </h2>


          <div className="flex flex-col md:flex-row gap-8 mt-12 max-w-6xl mx-auto">

            {[
              {
                title: "Student",
                text: "Track hours, upload certificates, and monitor requirements.",
              },
              {
                title: "Club",
                text: "Manage events, attendance, and participation records.",
              },
              {
                title: "Mentor",
                text: "Verify submissions and supervise academic progress.",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="
                flex-1 p-8 rounded-2xl

                bg-white/40 dark:bg-white/10
                backdrop-blur-xl

                border border-white/40 dark:border-white/20

                shadow-lg
                hover:shadow-purple-400/40
                dark:hover:shadow-purple-700/40

                transition-all duration-300
                "
              >

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-600 dark:text-gray-300">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </section>

      </ScrollReveal>



      {/* FEATURES */}

      <ScrollReveal>

        <section id="features" className="py-20 px-8">

          <h2 className="text-4xl font-bold text-center">
            Core Capabilities
          </h2>


          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            {[
              "Event Scheduling",
              "Certificate Approval",
              "Role Based Access",
              "Progress Reports",
              "Secure Accounts",
              "Live Updates",
            ].map((f) => (

              <div
                key={f}
                className="
p-6 rounded-2xl
bg-white/40 dark:bg-white/10
backdrop-blur-lg
border border-white/40 dark:border-white/20
shadow-lg

hover:shadow-purple-400/40
dark:hover:shadow-purple-700/40

hover:-translate-y-2
hover:scale-[1.03]

transition-all duration-300
"
              >

                <h3 className="font-semibold text-lg">
                  {f}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Designed for reliable academic tracking.
                </p>

              </div>

            ))}

          </div>

        </section>

      </ScrollReveal>



      {/* FOOTER */}

      <footer
  id="contact"
  className="
  mt-20
  px-10 py-8

  backdrop-blur-xl
  bg-white/30 dark:bg-white/5

  border-t border-white/40 dark:border-white/20
  "
>

  <div className="max-w-7xl mx-auto">

    {/* TOP */}

    <div className="flex flex-col md:flex-row justify-between gap-10">

      {/* LEFT */}

      <div className="space-y-3">

        <div className="flex items-center gap-2">

          <img
            src="/logo2.png"
            className="w-8 h-8"
          />

          <h2 className="font-bold text-lg">
            SAAKSHYA
          </h2>

        </div>

        {/* SOCIALS */}

        <div className="flex gap-4 text-lg">

          <a href="#">
            🌐LinkedIn
          </a>
<a href="#">
            📸Instagram
          </a>
<a href="#">
            💼Facebook
          </a>
        </div>

      </div>



      {/* RIGHT */}

      <div className="text-gray-600 dark:text-gray-300 space-y-2">

        <p className="font-semibold">
          Contact
        </p>

        <p>📧 support@saakshya.edu</p>

        <p>☎ +91 98765 43210</p>

        <p>🏢 University Records Office</p>

      </div>

    </div>



    {/* BOTTOM */}

    <div
      className="
      mt-6 pt-4
      border-t border-white/40 dark:border-white/20

      flex justify-between text-sm
      text-gray-500
      "
    >

      <p>
        © 2026 SAAKSHYA
      </p>

      <p>
        CS & GP Records System
      </p>

    </div>

  </div>

</footer>



</main>
);
}