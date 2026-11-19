"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

export type EventStatusFilter = "all" | "upcoming" | "ongoing" | "completed";

interface EventFiltersProps {
  counts: {
    all: number;
    upcoming: number;
    ongoing: number;
    completed: number;
  };
  activeStatus: EventStatusFilter;
  onStatusChange: (value: EventStatusFilter) => void;
  onSearchChange: (value: string) => void;
}

const tabs: { label: string; value: EventStatusFilter }[] = [
  { label: "All Events", value: "all" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
];

export default function EventFilters({
  counts = {
    all: 0,
    upcoming: 0,
    ongoing: 0,
    completed: 0,
  },
  activeStatus,
  onStatusChange,
  onSearchChange,
}: EventFiltersProps) {
  const [search, setSearch] = useState("");

  function handleSearch(value: string) {
    setSearch(value);
    onSearchChange(value);
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* STATUS TABS */}
        <div className="-mx-1 overflow-x-auto px-1">
          <div
            role="tablist"
            aria-label="Filter events by status"
            className="flex min-w-max items-center gap-5 border-b border-slate-200 sm:gap-7"
          >
            {tabs.map((tab) => {
              const active = activeStatus === tab.value;

              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onStatusChange(tab.value)}
                  className={`
                    relative flex items-center gap-2 whitespace-nowrap
                    pb-3 text-sm font-medium transition-colors
                    ${
                      active
                        ? "text-blue-700"
                        : "text-slate-500 hover:text-slate-800"
                    }
                  `}
                >
                  {tab.label}

                  <span
                    className={`
                      rounded-full px-2 py-0.5 text-xs
                      ${
                        active
                          ? "bg-blue-50 text-blue-700"
                          : "bg-slate-100 text-slate-500"
                      }
                    `}
                  >
                    {counts[tab.value]}
                  </span>

                  {active && (
                    <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* SEARCH */}
        <div className="relative w-full xl:max-w-[320px]">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search events..."
            aria-label="Search events"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
          />

          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => handleSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
