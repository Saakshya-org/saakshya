"use client";

import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}

export default function DatePickerField({
  name,
  label,
  placeholder = "Select date",
  required = false,
  disabled = false,
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);
  const form = useFormContext();

  return (
    <div className="space-y-1.5">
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
          const selectedDate = field.value
            ? new Date(`${field.value.slice(0, 10)}T00:00:00`)
            : undefined;

          return (
            <>
              <Popover open={disabled ? false : open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    disabled={disabled}
                    className={cn(
                      "flex h-11 w-full items-center justify-between rounded-2xl px-4 shadow-sm transition-all duration-300",
                      disabled
                        ? "cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400"
                        : fieldState.error
                          ? "border border-red-500 bg-slate-50"
                          : "border border-slate-200 bg-slate-50 hover:border-blue-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <CalendarDays size={18} className="text-slate-400" />

                      <span
                        className={
                          selectedDate
                            ? "text-[15px] text-slate-900"
                            : "text-[15px] text-slate-500"
                        }
                      >
                        {selectedDate
                          ? format(selectedDate, "dd MMM yyyy")
                          : placeholder}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>

                <PopoverContent align="start" className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      field.onChange(date ? format(date, "yyyy-MM-dd") : "");
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover>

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
