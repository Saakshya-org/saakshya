"use client";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;

  options: {
    label: string;
    value: string;
  }[];
}

export default function SelectField({
  label,
  name,
  placeholder = "Select",
  required = false,
  options,
}: SelectFieldProps) {
  const form = useFormContext();
  return (
    <div className="space-y-2">
      {/* Label */}

      <div className="flex items-center gap-2">
        <label className="text-sm font-semibold text-slate-700">{label}</label>

        {required && <span className="text-red-500">*</span>}
      </div>

      <Controller
        control={form.control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                className={cn(
                  "h-11 rounded-2xl bg-slate-50 shadow-sm transition-all duration-300",
                  fieldState.error
                    ? "border-red-500 focus:ring-red-100"
                    : "border-slate-200 hover:border-blue-400 focus:ring-blue-100",
                )}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>

              <SelectContent className="rounded-2xl">
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {fieldState.error && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
}
