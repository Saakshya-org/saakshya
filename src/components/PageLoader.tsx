"use client";

import Image from "next/image";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="logo-glow">
        <Image
          src="/saakshya-logo.png"
          alt="Saakshya"
          width={250}
          height={250}
          priority
        />
      </div>
    </div>
  );
}