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
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="
        fixed inset-0 z-[999]
        flex items-center justify-center
        bg-slate-950/40 backdrop-blur-sm
        p-0 sm:p-4 lg:p-6
      "
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submission-modal-title"
        className="
          flex h-[100dvh] w-full flex-col
          overflow-hidden bg-white shadow-2xl
          sm:h-[94dvh] sm:max-w-6xl
          sm:rounded-3xl sm:border sm:border-slate-200
          animate-in fade-in zoom-in-95 duration-200
        "
      >
        {/* Header */}
        <header
          className="
            flex shrink-0 items-center justify-between
            border-b border-slate-200 bg-white
            px-5 py-4 sm:px-7 sm:py-5
          "
        >
          <div className="min-w-0">
            <h2
              id="submission-modal-title"
              className="text-lg font-semibold text-slate-900 sm:text-xl"
            >
              {title}
            </h2>

            {subtitle && (
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="
              ml-3 flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl text-slate-500 transition
              hover:bg-red-50 hover:text-red-600
              focus-visible:outline-none focus-visible:ring-4
              focus-visible:ring-blue-100
            "
          >
            <X size={20} />
          </button>
        </header>

        {/* Modal Body */}
        <div
          data-modal-scroll-container="true"
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
