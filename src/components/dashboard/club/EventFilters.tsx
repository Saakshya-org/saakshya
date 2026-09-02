"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

import FilterSelect from "@/components/ui/select/FilterSelect";

interface EventFiltersProps {
  onSearchChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onCategoryChange?: (value: string) => void;
}

export default function EventFilters({
  onSearchChange,
  onStatusChange,
  onCategoryChange,
}: EventFiltersProps) {
  const [search, setSearch] = useState("");

  function handleSearch(value: string) {
    setSearch(value);
    onSearchChange?.(value);
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      {/* Search */}
      <div className="relative flex-1">
        <Search
          size={18}
          className="
            pointer-events-none
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-slate-400
          "
        />

        <input
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search events by title, category or club..."
          className="
            h-11
            w-full
            rounded-2xl
            border
            border-slate-200
            bg-white
            pl-11
            pr-4
            text-sm
            text-slate-700
            outline-none
            transition-all
            placeholder:text-slate-400
            hover:border-blue-200
            focus:border-blue-400
            focus:ring-4
            focus:ring-blue-50
          "
        />
      </div>

      <FilterSelect
        placeholder="All Status"
        onValueChange={onStatusChange}
        options={[
          { label: "All Status", value: "all" },
          { label: "Upcoming", value: "upcoming" },
          { label: "Draft", value: "draft" },
          { label: "Completed", value: "completed" },
        ]}
      />

      <FilterSelect
        placeholder="All Categories"
        onValueChange={onCategoryChange}
        options={[
          { label: "All Categories", value: "all" },
          { label: "Technical", value: "technical" },
          { label: "Cultural", value: "cultural" },
          { label: "Community Service", value: "community-service" },
          { label: "Sports", value: "sports" },
          { label: "Academic", value: "academic" },
        ]}
      />

      <button
        type="button"
        className="
          flex
          h-11
          items-center
          justify-center
          gap-2
          rounded-2xl
          border
          border-slate-200
          bg-white
          px-4
          text-sm
          font-medium
          text-slate-600
          transition-all
          hover:border-blue-200
          hover:bg-blue-50
          hover:text-blue-600
        "
      >
        <SlidersHorizontal size={17} />
        Filters
      </button>
    </div>
  );
}
