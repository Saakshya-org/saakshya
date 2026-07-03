"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

interface SubmissionModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export default function SubmissionModal({
  open,
  onClose,
  children,
  title,
  subtitle,
}: SubmissionModalProps) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="
        fixed
        inset-0
        z-[999]

        flex
        items-center
        justify-center

        bg-black/25
        backdrop-blur-md

        p-6

        animate-in
        fade-in
        duration-200
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative

          h-[88vh]
          w-full
          max-w-6xl

          overflow-hidden

          rounded-[36px]

          border
          border-slate-200

          bg-white

          shadow-[0_30px_80px_rgba(0,0,0,0.18)]

          animate-in
          zoom-in-95
          duration-300
        "
      >
        {/* Header */}

        <div
          className="
            sticky
            top-0
            z-20

            flex
            items-center
            justify-between

            border-b
            border-slate-200

            bg-white/90

            px-8
            py-6

            backdrop-blur-xl
          "
        >
          <div>
            <h2 className="text-2xl font-bold">{title}</h2>

            {subtitle && <p className="mt-1 text-slate-500">{subtitle}</p>}
          </div>

          <button
            onClick={onClose}
            className="
              rounded-xl
              p-2

              transition

              hover:bg-slate-100
            "
          >
            <X />
          </button>
        </div>

        <div
          className="
    h-[calc(88vh-90px)]
    overflow-y-auto
    overflow-x-visible
    p-8
  "
        >
          {children}
        </div>
      </div>
    </div>
  );
}
