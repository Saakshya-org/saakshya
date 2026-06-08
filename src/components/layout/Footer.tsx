import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-slate-200 bg-white">
      <div className="container-custom py-20">
        {/* Main Footer */}

        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Brand */}

          <div className="max-w-lg">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.jpeg"
                alt="Saakshya"
                width={64}
                height={64}
                className="object-contain"
              />

              <h3 className="text-3xl font-bold tracking-tight text-slate-950">
                SAAKSHYA
              </h3>
            </div>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Track participation, verify achievements, and transform student
              engagement into trusted institutional records.
            </p>
          </div>

          {/* Right Side */}

          <div className="flex flex-col gap-12 sm:flex-row sm:gap-24 lg:gap-32">
            {/* Platform */}

            <div>
              <h4 className="mb-6 text-lg font-semibold text-slate-950">
                Platform
              </h4>

              <ul className="space-y-4">
                <li>
                  <Link
                    href="#features"
                    className="text-slate-600 transition-colors duration-300 hover:text-[var(--primary)]"
                  >
                    Features
                  </Link>
                </li>

                <li>
                  <Link
                    href="#workflow"
                    className="text-slate-600 transition-colors duration-300 hover:text-[var(--primary)]"
                  >
                    Workflow
                  </Link>
                </li>

                <li>
                  <Link
                    href="#roles"
                    className="text-slate-600 transition-colors duration-300 hover:text-[var(--primary)]"
                  >
                    Roles
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}

            <div>
              <h4 className="mb-6 text-lg font-semibold text-slate-950">
                Contact
              </h4>

              <ul className="space-y-5">
                <li className="flex items-center gap-3 text-slate-600">
                  <Mail size={18} className="text-[var(--primary)]" />

                  <span>saakshya@ncuindia.edu</span>
                </li>

                <li className="flex items-center gap-3 text-slate-600">
                  <Phone size={18} className="text-[var(--primary)]" />

                  <span>+91 XXXXX XXXXX</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}

        <div className="mt-16 border-t border-slate-200 pt-8">
          <div className="flex flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Saakshya. All rights reserved.</p>

            <p>The NorthCap University • Gurugram</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
