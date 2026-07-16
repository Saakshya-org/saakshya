"use client";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";

interface InputFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

export default function InputField({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
}: InputFieldProps) {
  const form = useFormContext();
  const registration = name && form ? form.register(name as never) : undefined;
  const error =
    name && form
      ? (form.formState.errors[name]?.message as string | undefined)
      : undefined;
  return (
    <div className="space-y-1.5">
      {/* Label */}

      <div className="flex items-center gap-2">
        <label className="text-[15px] font-medium text-slate-700">
          {label}
        </label>

        {required && <span className="text-red-500">*</span>}
      </div>

      {/* Input */}

      <input
        type={type}
        placeholder={placeholder}
        {...registration}
        className={cn(
          `
              h-11
              w-full

              rounded-2xl

              border

              bg-slate-50
              shadow-sm

              px-4

              text-[15px]

              transition-all
              duration-300
              ease-out

              placeholder:text-slate-500

              hover:border-blue-400

              focus:bg-white
              focus:border-blue-500
              focus:outline-none
              focus:ring-4
              focus:ring-blue-100
              `,
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-100"
            : "border-slate-200",
        )}
      />
      {error && (
        <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}
