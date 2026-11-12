"use client";

import * as React from "react";
import { Clock3 } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";

interface TimePickerFieldProps {
  name: string;
  label: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
}

export default function TimePickerField({
  name,
  label,
  required = false,
  disabled = false,
  className,
  placeholder = "Select time",
}: TimePickerFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <div className="relative">
        <Clock3
          size={17}
          className="
            pointer-events-none
            absolute
            left-3.5
            top-1/2
            z-10
            -translate-y-1/2
            text-slate-400
          "
        />

        <input
          id={name}
          type="time"
          disabled={disabled}
          aria-invalid={!!error}
          {...register(name)}
          className={cn(
            `
              h-11
              w-full
              rounded-xl
              border
              bg-white
              pl-10
              pr-4
              text-sm
              text-slate-700
              outline-none
              transition-all

              focus:border-blue-400
              focus:ring-4
              focus:ring-blue-50

              disabled:cursor-not-allowed
              disabled:bg-slate-50
              disabled:text-slate-400

              [&::-webkit-calendar-picker-indicator]:cursor-pointer
              [&::-webkit-calendar-picker-indicator]:opacity-60
            `,
            error
              ? "border-red-300 focus:border-red-400 focus:ring-red-50"
              : "border-slate-200 hover:border-slate-300",
          )}
        />
      </div>

      {!error && <p className="text-xs text-slate-400">{placeholder}</p>}

      {error && <p className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}
