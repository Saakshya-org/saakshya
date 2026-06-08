"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navigation = [
  {
    name: "Features",
    href: "#features",
  },
  {
    name: "Workflow",
    href: "#workflow",
  },
  {
    name: "Roles",
    href: "#roles",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        right-0
        z-50
        transition-all
        duration-500
        ease-out
        ${scrolled ? "pt-4" : ""}
      `}
    >
      <div
        className={`
          mx-auto
          px-4
          transition-all
          duration-500
          ${scrolled ? "max-w-5xl" : "max-w-[1440px]"}
        `}
      >
        <div
          className={`
            flex
            items-center
            justify-between
            transition-all
            duration-500

            ${
              scrolled
                ? `
                  h-14
                  rounded-full
                  border
                  border-white/40
                  bg-white/75
                  px-6
                  shadow-xl
                  backdrop-blur-xl
                `
                : `
                  h-16
                  border-b
                  border-white/40
                  bg-white/70
                  backdrop-blur-xl
                  px-4
                `
            }
          `}
        >
          {/* Logo */}

          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.jpeg"
              alt="Saakshya Logo"
              width={scrolled ? 36 : 48}
              height={scrolled ? 36 : 48}
              className="transition-all duration-500"
            />

            <span
              className={`
                overflow-hidden
                whitespace-nowrap
                font-bold
                tracking-tight
                text-slate-900
                transition-all
                duration-500

                ${scrolled ? "w-0 opacity-0" : "w-auto text-xl opacity-100"}
              `}
            >
              SAAKSHYA
            </span>
          </Link>

          {/* Desktop Navigation */}

          <nav
            className={`
              hidden
              lg:flex
              items-center
              transition-all
              duration-500

              ${scrolled ? "gap-6" : "gap-10"}
            `}
          >
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group relative text-base font-medium text-slate-600 transition-colors duration-300 hover:text-[var(--primary)]"
              >
                {item.name}

                <span
                  className="
                    absolute
                    -bottom-1
                    left-0
                    h-[2px]
                    w-0
                    bg-[var(--primary)]
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </a>
            ))}
          </nav>

          {/* Desktop Sign In */}

          <div className="hidden lg:block">
            <Link
              href="/login"
              className={`
                rounded-full
                bg-[var(--primary)]
                font-semibold
                text-white
                transition-all
                duration-500
                hover:scale-[1.03]
                hover:bg-[var(--primary-hover)]

                ${scrolled ? "px-4 py-2 text-sm" : "px-5 py-3 text-base"}
              `}
            >
              Sign In
            </Link>
          </div>

          {/* Mobile Menu Button */}

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}

        <div
          className={`
            overflow-hidden
            transition-all
            duration-300
            lg:hidden

            ${isOpen ? "max-h-96 pb-6" : "max-h-0"}
          `}
        >
          <div
            className="
              mt-2
              rounded-2xl
              bg-white
              p-4
              shadow-lg
            "
          >
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-slate-700"
                >
                  {item.name}
                </a>
              ))}

              <Link
                href="/login"
                className="
                  mt-2
                  rounded-xl
                  bg-[var(--primary)]
                  px-4
                  py-3
                  text-center
                  text-sm
                  font-semibold
                  text-white
                "
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
