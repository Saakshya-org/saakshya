"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterSelectProps {
  placeholder: string;
  value?: string;
  onValueChange?: (value: string) => void;
  options: {
    label: string;
    value: string;
  }[];
}

export default function FilterSelect({
  placeholder,
  value,
  onValueChange,
  options,
}: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        className="
          h-11
          min-w-[180px]

          rounded-2xl

          border
          border-slate-200

          bg-slate-50

          transition-all

          hover:border-blue-300

          focus:ring-4
          focus:ring-blue-100
        "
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
  );
}
