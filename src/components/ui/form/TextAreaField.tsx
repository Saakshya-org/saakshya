"use client";

import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";

type TextAreaFieldProps = {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
};

export default function TextAreaField({
  name,
  label,
  placeholder,
  required = false,
  maxLength,
  rows = 7,
}: TextAreaFieldProps) {
  const form = useFormContext();
  const registration = form.register(name);
  const error = form.formState.errors[name]?.message as string | undefined;
  const value = form.watch(name) ?? "";
  const characterCount = value.length;

  return (
    <div className="space-y-1.5">
      {/* Label */}

      <div className="flex items-center gap-2">
        <label className="text-[15px] font-medium text-slate-700">
          {label}
        </label>

        {required && <span className="text-red-500">*</span>}
      </div>

      {/* Textarea */}

      <textarea
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        {...registration}
        className={cn(
          `
    min-h-[180px]
    w-full

    rounded-2xl

    border

    bg-slate-50

    px-4
    py-3

    text-[15px]
    leading-7

    shadow-sm

    resize-none

    transition-all
    duration-300

    placeholder:text-slate-400

    hover:border-blue-300

    focus:border-blue-500
    focus:bg-white
    focus:outline-none
    focus:ring-4
    focus:ring-blue-100
  `,
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-100"
            : "border-slate-200",
        )}
      />

      {/* Footer */}

      <div className="flex items-start justify-between gap-4">
        {error ? (
          <p className="text-xs font-medium text-red-600">{error}</p>
        ) : (
          <div />
        )}

        {maxLength && (
          <span
            className={`shrink-0 text-xs font-medium ${
              characterCount > maxLength * 0.9
                ? "text-amber-600"
                : "text-slate-400"
            }`}
          >
            {characterCount} / {maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
