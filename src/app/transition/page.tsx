"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function TransitionPage() {

  const router = useRouter();
  const params = useSearchParams();

  const to = params.get("to") || "/";

  useEffect(() => {

    const timer = setTimeout(() => {
      router.push(to);
    }, 1200);

    return () => clearTimeout(timer);

  }, [to, router]);



  return (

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

      <div
        className="
        flex flex-col items-center gap-4

        animate-[zoomIn_1s_ease-out]
        "
      >

        <img
          src="/ChatGPT Image Mar 24, 2026, 11_35_59 PM.png"
          className="w-24 h-24 drop-shadow-xl"
        />

        <p className="font-bold text-lg tracking-wide">
          SAAKSHYA
        </p>

      </div>

    </div>

  );
}