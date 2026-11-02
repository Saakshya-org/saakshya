"use client";

import { useMemo } from "react";
import { CalendarDays, Search } from "lucide-react";
import { useRouter } from "next/navigation";

type UpcomingEvent = {
  id: number;
  title: string;
  date: string;
  location?: string;
};

type UpcomingEventsProps = {
  events: UpcomingEvent[];
};

export default function UpcomingEvents({
  events,
}: UpcomingEventsProps) {
  const router = useRouter();

  const displayMonth = useMemo(() => {
    if (events.length > 0) {
      const firstEvent = new Date(events[0].date);

      return new Date(
        firstEvent.getFullYear(),
        firstEvent.getMonth(),
        1
      );
    }

    return new Date();
  }, [events]);

  const year = displayMonth.getFullYear();
  const month = displayMonth.getMonth();

  const monthName = displayMonth.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = Array.from(
    { length: firstDay + daysInMonth },
    (_, index) => {
      if (index < firstDay) return null;

      return index - firstDay + 1;
    }
  );

  const eventsByDate = useMemo(() => {
    const map = new Map<number, UpcomingEvent[]>();

    events.forEach((event) => {
      const date = new Date(event.date);

      if (
        date.getFullYear() === year &&
        date.getMonth() === month
      ) {
        const day = date.getDate();

        if (!map.has(day)) {
          map.set(day, []);
        }

        map.get(day)!.push(event);
      }
    });

    return map;
  }, [events, year, month]);

  return (
    <div className="h-[230px] rounded-3xl bg-white p-4 shadow-[var(--shadow-soft)]">

      {/* Header */}
      <div className="mb-2 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold leading-tight text-[var(--text-primary)]">
            Upcoming Events
          </h2>

          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Events you can participate in
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            router.push("/dashboard/student/opportunities")
          }
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
          title="View all opportunities"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {/* Calendar */}
      <div className="rounded-2xl bg-slate-50 px-3 py-2">

        {/* Month */}
        <div className="mb-1 flex items-center justify-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 text-blue-600" />

          <span className="text-xs font-semibold text-slate-700">
            {monthName}
          </span>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7">
          {["S", "M", "T", "W", "T", "F", "S"].map(
            (day, index) => (
              <div
                key={`${day}-${index}`}
                className="text-center text-[8px] font-semibold text-slate-400"
              >
                {day}
              </div>
            )
          )}
        </div>

        {/* Dates */}
        <div className="mt-0.5 grid grid-cols-7 gap-y-0.5">
          {calendarDays.map((day, index) => {
            const dayEvents =
              day !== null
                ? eventsByDate.get(day) || []
                : [];

            const hasEvent = dayEvents.length > 0;

            return (
              <div
                key={index}
                className="relative flex h-[14px] items-center justify-center"
              >
                {day !== null && (
                  <div className="group relative">
                    <span
                      className={`flex h-[15px] w-[15px] items-center justify-center rounded-full text-[8px] transition ${
                        hasEvent
                          ? "bg-blue-600 font-bold text-white shadow-sm"
                          : "text-slate-600"
                      }`}
                    >
                      {day}
                    </span>

                    {/* Event Tooltip */}
                    {hasEvent && (
                      <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-max max-w-[170px] -translate-x-1/2 rounded-lg bg-slate-900 px-2 py-1.5 text-left shadow-lg group-hover:block">
                        {dayEvents.map((event) => (
                          <div
                            key={event.id}
                            className="text-[9px] leading-tight text-white"
                          >
                            {event.title}
                          </div>
                        ))}

                        <div className="absolute left-1/2 top-full -translate-x-1/2 border-[4px] border-transparent border-t-slate-900" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}