"use client";

import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}

          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.jpeg"
              alt="Saakshya Logo"
              width={48}
              height={48}
              className="rounded-xl"
            />

            <span className="text-xl font-bold tracking-tight text-slate-900">
              SAAKSHYA
            </span>
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-10 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group relative text-base font-medium text-slate-600 transition-colors duration-300 hover:text-[var(--primary)]"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[var(--primary)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}

          <div className="hidden lg:block">
            <Link
              href="/login"
              className="rounded-2xl bg-[var(--primary)] px-5 py-3 text-base font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[var(--primary-hover)]"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile Button */}

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}

        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            isOpen ? "max-h-96 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4">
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
              className="mt-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
