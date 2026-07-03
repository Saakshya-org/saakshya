"use client";

import { Minus, Plus } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";

interface NumberFieldProps {
  name: string;
  label: string;
  required?: boolean;
  min?: number;
  max?: number;
}

export default function NumberField({
  name,
  label,
  required = false,
  min = 0,
  max = 1000,
}: NumberFieldProps) {
  const form = useFormContext();
  return (
    <div className="space-y-2">
      {/* Label */}

      <div className="flex items-center gap-2">
        <label className="text-[15px] font-medium text-slate-700">
          {label}
        </label>

        {required && <span className="text-red-500">*</span>}
      </div>

      <Controller
        control={form.control}
        name={name}
        render={({ field, fieldState }) => {
          const value = Number(field.value ?? 0);

          const decrease = () => {
            if (value > min) {
              field.onChange(value - 1);
            }
          };

          const increase = () => {
            if (value < max) {
              field.onChange(value + 1);
            }
          };

          return (
            <>
              <div
                className={cn(
                  "flex h-11 items-center justify-between rounded-2xl bg-slate-50 shadow-sm px-3 transition-all",
                  fieldState.error
                    ? "border border-red-500 focus-within:ring-red-100"
                    : "border border-slate-200 hover:border-blue-300 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100",
                )}
              >
                <button
                  type="button"
                  onClick={decrease}
                  className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-blue-50"
                >
                  <Minus size={18} />
                </button>

                <input
                  type="number"
                  value={value}
                  min={min}
                  max={max}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  className="w-20 bg-transparent text-center text-base font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />

                <button
                  type="button"
                  onClick={increase}
                  className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-blue-50"
                >
                  <Plus size={18} />
                </button>
              </div>

              {fieldState.error && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {fieldState.error.message}
                </p>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
