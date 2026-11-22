
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
} from "lucide-react";
import EventPreviewCard, {
  EventPreviewData,
} from "@/components/dashboard/shared/EventPreviewCard";

type Event = EventPreviewData & {
  createdAt?: string;
};

type EventFilter = "ALL" | "CS" | "GP";

const WEEKDAYS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

// Normalize event types so both short and descriptive API values work.
function normalizeEventType(type: unknown): "CS" | "GP" | null {
  const normalized = String(type ?? "")
    .toUpperCase()
    .replace(/[\s\\_-]/g, "");

  if (normalized === "CS" || normalized === "COMMUNITYSERVICE") {
    return "CS";
  }

  if (normalized === "GP" || normalized === "GENERALPROFICIENCY") {
    return "GP";
  }

  return null;
}

function parseDate(value: string) {
  // Keep date-only values in local time to avoid timezone shifting.
  const dateOnly = value.slice(0, 10);

  if (/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) {
    const [year, month, day] = dateOnly.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date(value);
}

function startOfDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

function getEventStart(event: Event) {
  return startOfDay(parseDate(event.date));
}

function getEventEnd(event: Event) {
  return startOfDay(
    parseDate(event.endDate || event.date)
  );
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDate(value: string) {
  return parseDate(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getEventColor(type: Event["type"]) {
  return normalizeEventType(type) === "CS"
    ? {
        strip: "border-blue-200 bg-blue-50 hover:bg-blue-100",
        text: "text-blue-900",
        dot: "bg-blue-500",
        badge: "bg-blue-200 text-blue-700",
      }
    : {
        strip: "border-violet-200 bg-violet-50 hover:bg-violet-100",
        text: "text-violet-900",
        dot: "bg-violet-500",
        badge: "bg-violet-200 text-violet-700",
      };
}

export default function StudentEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [activeFilter, setActiveFilter] =
    useState<EventFilter>("ALL");

  const [registeringId, setRegisteringId] =
    useState<number | null>(null);

  const [selectedEvent, setSelectedEvent] =
    useState<Event | null>(null);

  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );
  });

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthName = currentMonth.toLocaleDateString(
    "en-IN",
    {
      month: "long",
      year: "numeric",
    }
  );

  // --------------------------------------------------
  // FETCH EVENTS
  // --------------------------------------------------

  const fetchEvents = useCallback(
    async (showRefresh = false) => {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const res = await fetch("/api/events", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.error || "Failed to fetch events."
          );
        }

        const fetchedEvents: Event[] = Array.isArray(
          data.events
        )
          ? data.events
          : [];

        setEvents(fetchedEvents);

        // Keep the selected event synchronized with fresh data.
        setSelectedEvent((previous) => {
          if (!previous) return null;

          return (
            fetchedEvents.find(
              (event) => event.id === previous.id
            ) || null
          );
        });
      } catch (err) {
        console.error("Calendar fetch error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load events."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // --------------------------------------------------
  // REGISTER FOR EVENT
  // --------------------------------------------------

  async function handleRegister(eventId: number) {
    if (registeringId !== null) return;

    setRegisteringId(eventId);
    setNotice("");
    setError("");

    try {
      const res = await fetch("/api/events/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ eventId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Unable to register for this event."
        );
      }

      setNotice(
        data.message || "Successfully registered for the event."
      );

      // Refresh events in case the API returns updated
      // registration-related information.
      await fetchEvents(true);
    } catch (err) {
      console.error("Registration error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setRegisteringId(null);
    }
  }

  // --------------------------------------------------
  // CALENDAR WEEKS
  // --------------------------------------------------

  const weeks = useMemo(() => {
    const firstDay = new Date(
      year,
      month,
      1
    ).getDay();

    const daysInMonth = new Date(
      year,
      month + 1,
      0
    ).getDate();

    const totalCells =
      Math.ceil((firstDay + daysInMonth) / 7) * 7;

    const cells: Date[] = [];

    for (let i = 0; i < totalCells; i++) {
      cells.push(
        new Date(
          year,
          month,
          i - firstDay + 1
        )
      );
    }

    const result: Date[][] = [];

    for (let i = 0; i < cells.length; i += 7) {
      result.push(cells.slice(i, i + 7));
    }

    return result;
  }, [year, month]);

  // --------------------------------------------------
  // EVENTS VISIBLE IN CURRENT MONTH
  // --------------------------------------------------

  const visibleEvents = useMemo(() => {
    const monthStart = startOfDay(new Date(year, month, 1));
    const monthEnd = startOfDay(new Date(year, month + 1, 0));

    return events.filter((event) => {
      if (!event.date) return false;

      const eventType = normalizeEventType(event.type);

      if (activeFilter !== "ALL" && eventType !== activeFilter) {
        return false;
      }

      const start = getEventStart(event);
      const end = getEventEnd(event);

      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        return false;
      }

      return (
        end.getTime() >= monthStart.getTime() &&
        start.getTime() <= monthEnd.getTime()
      );
    });
  }, [events, year, month, activeFilter]);

  // Multi-day events are shown inside every date they span.
  const getEventsForDate = useCallback(
    (date: Date) => {
      const day = startOfDay(date);

      return visibleEvents.filter((event) => {
        const start = getEventStart(event);
        const end = getEventEnd(event);

        return (
          day.getTime() >= start.getTime() &&
          day.getTime() <= end.getTime()
        );
      });
    },
    [visibleEvents]
  );

  function handleFilterClick(filter: "CS" | "GP") {
    setActiveFilter((previous) =>
      previous === filter ? "ALL" : filter
    );

    setSelectedEvent(null);
  }

  // --------------------------------------------------
  // MONTH NAVIGATION
  // --------------------------------------------------

  function changeMonth(direction: number) {
    setCurrentMonth(
      new Date(year, month + direction, 1)
    );

    setSelectedEvent(null);
    setNotice("");
    setError("");
  }

  function goToToday() {
    const today = new Date();

    setCurrentMonth(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      )
    );

    setSelectedEvent(null);
  }

  // --------------------------------------------------
  // LOADING STATE
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
          Loading calendar...
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // MAIN CALENDAR
  // --------------------------------------------------

  return (
    <div className="w-full space-y-3 p-3 lg:p-4">

      {/* Notifications */}

      {(error || notice) && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs ${
            error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-700"
          }`}
        >
          <span>{error || notice}</span>

          <button
            type="button"
            onClick={() => {
              setError("");
              setNotice("");
            }}
            className="shrink-0 font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main calendar container */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-soft)]">

        {/* Month navigation */}

        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">

          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50">
              <CalendarDays className="h-4 w-4 text-blue-600" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-slate-900">
                {monthName}
              </h1>

              <p className="text-[10px] text-slate-400">
                {visibleEvents.length} events this month
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">

            <button
              type="button"
              onClick={goToToday}
              title="Go to today's date and view today's events"
              aria-label="Today: Go to today's date and view today's events"
              className="hidden rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600 transition hover:bg-slate-50 sm:block"
            >
              Today
            </button>

            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => fetchEvents(true)}
              disabled={refreshing}
              aria-label="Refresh events"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  refreshing ? "animate-spin" : ""
                }`}
              />
            </button>

          </div>
        </div>

        {/* CS / GP filter pills */}

        <div className="flex flex-wrap items-center gap-2.5 border-b border-blue-100/70 bg-gradient-to-r from-blue-50/80 via-white to-violet-50/70 px-4 py-2">

          <button
            type="button"
            onClick={() => handleFilterClick("CS")}
            aria-pressed={activeFilter === "CS"}
            className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 shadow-sm transition-all ${
              activeFilter === "CS" || activeFilter === "ALL"
                ? "border-blue-200 bg-white opacity-100"
                : "border-slate-200 bg-slate-100 opacity-45"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.12)]" />

            <span className="text-[10px] font-semibold text-blue-800">
              Community Service
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleFilterClick("GP")}
            aria-pressed={activeFilter === "GP"}
            className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 shadow-sm transition-all ${
              activeFilter === "GP" || activeFilter === "ALL"
                ? "border-violet-200 bg-white opacity-100"
                : "border-slate-200 bg-slate-100 opacity-45"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_0_3px_rgba(139,92,246,0.12)]" />

            <span className="text-[10px] font-semibold text-violet-800">
              General Proficiency
            </span>
          </button>

        </div>

        {/* Calendar + reusable preview */}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px]">

          {/* Calendar */}

          <div className="min-w-0 border-b border-slate-200 lg:border-b-0 lg:border-r">

            {/* Weekday headers */}

            <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/50">

              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="flex h-8 items-center justify-center border-r border-slate-100 last:border-r-0"
                >
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 sm:text-[10px]">
                    {day}
                  </span>
                </div>
              ))}

            </div>

            {/* Fixed-height calendar weeks */}

            <div
              className="grid"
              style={{ gridTemplateRows: `repeat(${weeks.length}, 68px)` }}
            >

              {weeks.map((week, weekIndex) => {
                const weekStart = startOfDay(week[0]);
                const weekEnd = startOfDay(week[6]);

                // Multi-day events are rendered once as a continuous bar
                // across the dates they cover in this calendar week.

                const multiDayEvents = visibleEvents
                  .filter((event) => {
                    const start = getEventStart(event);
                    const end = getEventEnd(event);

                    return (
                      end.getTime() > start.getTime() &&
                      end.getTime() >= weekStart.getTime() &&
                      start.getTime() <= weekEnd.getTime()
                    );
                  })
                  .map((event) => {
                    const eventStart = getEventStart(event);
                    const eventEnd = getEventEnd(event);

                    const clippedStart =
                      eventStart.getTime() < weekStart.getTime()
                        ? weekStart
                        : eventStart;

                    const clippedEnd =
                      eventEnd.getTime() > weekEnd.getTime()
                        ? weekEnd
                        : eventEnd;

                    const startColumn =
                      Math.round(
                        (clippedStart.getTime() - weekStart.getTime()) / 86400000
                      ) + 1;

                    const endColumn =
                      Math.round(
                        (clippedEnd.getTime() - weekStart.getTime()) / 86400000
                      ) + 1;

                    return { event, startColumn, endColumn, lane: 0 };
                  })
                  .sort(
                    (a, b) =>
                      a.startColumn - b.startColumn ||
                      b.endColumn - a.endColumn
                  );

                // Assign non-overlapping multi-day bars to separate lanes.

                const laneEnds: number[] = [];

                multiDayEvents.forEach((segment) => {
                  let lane = laneEnds.findIndex(
                    (lastColumn) => lastColumn < segment.startColumn
                  );

                  if (lane === -1) lane = laneEnds.length;

                  segment.lane = lane;
                  laneEnds[lane] = segment.endColumn;
                });

                return (
                  <div
                    key={`week-${weekIndex}`}
                    className="relative grid h-[68px] grid-cols-7 border-b border-slate-200/80 last:border-b-0"
                  >

                    {week.map((date, dayIndex) => {
                      const isCurrentMonth = date.getMonth() === month;
                      const today = new Date();
                      const isToday = isSameDay(date, today);

                      const dayEvents = getEventsForDate(date).filter(
                        (event) =>
                          getEventEnd(event).getTime() ===
                          getEventStart(event).getTime()
                      );

                      const isSelectedEventDay =
                        selectedEvent &&
                        startOfDay(date).getTime() >=
                          getEventStart(selectedEvent).getTime() &&
                        startOfDay(date).getTime() <=
                          getEventEnd(selectedEvent).getTime();

                      return (
                        <div
                          key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}-${dayIndex}`}
                          className={`flex h-[68px] min-w-0 flex-col border-r border-slate-100 last:border-r-0 ${
                            isCurrentMonth ? "bg-white" : "bg-slate-50/70"
                          } ${isSelectedEventDay ? "bg-blue-50/30" : ""}`}
                        >

                          <div className="flex shrink-0 justify-center pt-0.5">
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold ${
                                isToday
                                  ? "bg-blue-600 text-white"
                                  : isCurrentMonth
                                  ? "text-slate-700"
                                  : "text-slate-300"
                              }`}
                            >
                              {date.getDate()}
                            </span>
                          </div>

                          {/* Single-day events stay within their date cell. */}

                          <div className="mt-0.5 h-[30px] max-h-[30px] min-h-0 flex-none space-y-0.5 overflow-y-auto overscroll-contain px-0.5 pb-0.5 [scrollbar-width:thin]">

                            {dayEvents.map((event) => {
                              const colors = getEventColor(event.type);
                              const isSelected = selectedEvent?.id === event.id;

                              return (
                                <button
                                  key={event.id}
                                  type="button"
                                  onMouseEnter={() => setSelectedEvent(event)}
                                  onFocus={() => setSelectedEvent(event)}
                                  onClick={() => setSelectedEvent(event)}
                                  title={`${event.title} (${normalizeEventType(event.type) ?? event.type})`}
                                  aria-label={`View ${event.title}`}
                                  className={`flex w-full min-w-0 items-center gap-0.5 rounded border px-0.5 py-0.5 text-left transition sm:gap-1 sm:px-1 ${colors.strip} ${
                                    isSelected ? "ring-1 ring-blue-300" : ""
                                  }`}
                                >
                                  <span className={`h-2 w-0.5 shrink-0 rounded-full ${colors.dot}`} />

                                  <span className={`min-w-0 flex-1 truncate text-[7px] font-bold leading-tight sm:text-[8px] ${colors.text}`}>
                                    {event.title}
                                  </span>

                                  <span className={`shrink-0 rounded px-1 py-0.5 text-[6px] font-extrabold leading-none sm:text-[7px] ${colors.badge}`}>
                                    {normalizeEventType(event.type) ?? event.type}
                                  </span>
                                </button>
                              );
                            })}

                          </div>
                        </div>
                      );
                    })}

                    {/* Continuous multi-day event bars spanning date columns. */}

                    <div className="pointer-events-auto absolute inset-x-0 top-[25px] z-10 grid max-h-[42px] grid-cols-7 overflow-y-auto overscroll-contain [scrollbar-width:thin]">

                      {multiDayEvents.map((segment) => {
                        const { event, startColumn, endColumn, lane } = segment;
                        const colors = getEventColor(event.type);
                        const isSelected = selectedEvent?.id === event.id;

                        return (
                          <button
                            key={`${event.id}-week-${weekIndex}`}
                            type="button"
                            onMouseEnter={() => setSelectedEvent(event)}
                            onFocus={() => setSelectedEvent(event)}
                            onClick={() => setSelectedEvent(event)}
                            title={`${event.title} (${normalizeEventType(event.type) ?? event.type})`}
                            aria-label={`View ${event.title}`}
                            style={{
                              gridColumn: `${startColumn} / ${endColumn + 1}`,
                              gridRow: 1,
                              marginTop: `${lane * 17}px`,
                            }}
                            className={`pointer-events-auto mx-0.5 flex h-4 min-w-0 items-center gap-1 overflow-hidden rounded border px-1 text-left shadow-sm ${colors.strip} ${
                              isSelected ? "ring-1 ring-blue-300" : ""
                            }`}
                          >
                            <span className={`h-2 w-0.5 shrink-0 rounded-full ${colors.dot}`} />

                            <span className={`min-w-0 flex-1 truncate text-[7px] font-bold leading-tight sm:text-[8px] ${colors.text}`}>
                              {event.title}
                            </span>

                            <span className={`shrink-0 rounded px-1 py-0.5 text-[6px] font-extrabold leading-none sm:text-[7px] ${colors.badge}`}>
                              {normalizeEventType(event.type) ?? event.type}
                            </span>
                          </button>
                        );
                      })}

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Reusable event preview */}

          <aside className="min-w-0 bg-slate-50/70 p-3 lg:p-3">

            <div className="lg:sticky lg:top-3">
              <EventPreviewCard
                event={selectedEvent}
                registeringId={registeringId}
                onRegister={handleRegister}
              />
            </div>

          </aside>
        </div>

        {/* Footer */}

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-white px-4 py-2">

          <p className="text-[9px] text-slate-400">
            {visibleEvents.length === 0
              ? "No events scheduled this month"
              : "Select an event to explore its details"}
          </p>

          <div className="flex items-center gap-3">

            <span className="flex items-center gap-1 text-[9px] font-semibold text-blue-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              CS
            </span>

            <span className="flex items-center gap-1 text-[9px] font-semibold text-violet-700">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              GP
            </span>

          </div>
        </div>
      </div>
    </div>
  );
}