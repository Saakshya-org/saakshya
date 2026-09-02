"use client";

import {
  CalendarCheck,
  Clock3,
  Layers3,
} from "lucide-react";

type ActivitiesStatsProps = {
  registeredEvents: number;
  csHours: number;
  totalActivities: number;
};

export default function ActivitiesStats({
  registeredEvents,
  csHours,
  totalActivities,
}: ActivitiesStatsProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

      {/* REGISTERED EVENTS */}
      <button
        type="button"
        onClick={() => scrollToSection("registered-events")}
        className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Registered Events
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {registeredEvents}
            </h2>
          </div>

          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
            <CalendarCheck size={22} strokeWidth={2} />
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-blue-600 transition-colors group-hover:text-blue-700">
          View registered events →
        </p>
      </button>

      {/* CS HOURS */}
      <button
        type="button"
        onClick={() => scrollToSection("activity-history")}
        className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              CS Hours Earned
            </p>

            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {csHours}
            </h2>
          </div>

          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
            <Clock3 size={22} strokeWidth={2} />
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-blue-600 transition-colors group-hover:text-blue-700">
          View activity history →
        </p>
      </button>

      {/* TOTAL ACTIVITIES */}
      <button
        type="button"
        onClick={() => scrollToSection("activity-history")}
        className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Total Activities
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {totalActivities}
            </h2>
          </div>

          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
            <Layers3 size={22} strokeWidth={2} />
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-blue-600 transition-colors group-hover:text-blue-700">
          View event history →
        </p>
      </button>

    </div>
  );
}