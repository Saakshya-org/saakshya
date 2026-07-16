"use client";

import { Info } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Props = {
  number: number;
  title: string;
  description: string;
  tips?: string[];
};

export default function FormTitle({
  number,
  title,
  description,
  tips = [],
}: Props) {
  return (
    <div className="mb-8 flex items-start justify-between">
      <div className="flex items-start gap-4">
        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-blue-50
            font-semibold
            text-blue-700
          "
        >
          {String(number).padStart(2, "0")}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>

          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <button
            className="
        rounded-xl
        border
        border-slate-200
        p-2
        transition-all
        duration-200
        hover:border-blue-300
        hover:bg-blue-50
      "
          >
            <Info size={18} className="text-slate-500" />
          </button>
        </PopoverTrigger>

        <PopoverContent align="end" className="rounded-2xl p-4">
          <h4 className="font-semibold text-slate-900">Tips</h4>

          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {tips.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
}
