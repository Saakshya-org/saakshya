"use client";

import "./globals.css";
import { useEffect, useState } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);



  if (loading) {
    return (
      <html>
        <body>

          <div
            className="
            min-h-screen flex items-center justify-center

            bg-gradient-to-br
            from-[#f6edff] via-white to-[#efe3ff]

            dark:from-[#0b0614]
            dark:via-[#120a1f]
            dark:to-[#1a0f2e]
            "
          >

            <div className="flex flex-col items-center gap-4">

              <img
                src="logo2.png"
                className="w-20 h-20 animate-pulse"
              />

              <p className="font-bold text-lg tracking-wide">
                SAAKSHYA
              </p>

            </div>

          </div>

        </body>
      </html>
    );
  }



  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
