"use client";

import Link from "next/link";
import { CalendarDays, Clock, Search } from "lucide-react";

type CompletedEvent = {
  eventId: number;
  title: string;
  date: string;
  club: string;
  csHours?: number;
};

type CompletedEventsProps = {
  events: CompletedEvent[];
};

export function CompletedEvents({
  events,
}: CompletedEventsProps) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-[var(--shadow-soft)] h-fit">

      {/* Header */}
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Completed Events
          </h2>

          <p className="text-xs text-[var(--text-secondary)]">
            Your recently completed activities
          </p>
        </div>

        {/* View Activities */}
        <Link
          href="/dashboard/student/activities"
          aria-label="View all completed events"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
        >
          <Search className="h-4 w-4" />
        </Link>
      </div>

      {/* Events List */}
      <div className="max-h-[230px] space-y-2 overflow-y-auto pr-1">
        {events.length === 0 ? (
          <div className="flex h-[180px] items-center justify-center text-sm text-slate-400">
            No completed events yet.
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.eventId}
              className="rounded-2xl bg-blue-50 px-3 py-2.5 transition hover:bg-blue-100"
            >
              <div className="flex items-start justify-between gap-3">

                {/* Event Info */}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {event.title}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {event.club}
                  </p>
                </div>

                {/* CS Hours */}
                {event.csHours !== undefined && (
                  <span className="shrink-0 rounded-full bg-green-100 px-2 py-1 text-[10px] font-semibold text-green-700">
                    +{event.csHours} hrs
                  </span>
                )}
              </div>

              {/* Date */}
              <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">

                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />

                  {new Date(event.date).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </span>

                {event.csHours !== undefined && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    CS Activity
                  </span>
                )}

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}