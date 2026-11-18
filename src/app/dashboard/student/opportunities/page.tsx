
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import EventPreviewCard, {
  EventPreviewData,
} from "@/components/dashboard/shared/EventPreviewCard";

type Event = EventPreviewData & {
  createdAt?: string;
};

type EventSegment = {
  event: Event;
  startColumn: number;
  endColumn: number;
  lane: number;
};

const WEEKDAYS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

function parseDate(value: string) {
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

function getEventColor(type: Event["type"]) {
  return type === "CS"
    ? {
        strip:
          "border-blue-200/90 bg-gradient-to-r from-blue-50 to-sky-100/90 hover:from-blue-100 hover:to-sky-100",
        text: "text-blue-950",
        dot: "bg-blue-600",
        badge: "bg-blue-200/90 text-blue-800",
        selected: "ring-2 ring-blue-300 shadow-blue-100",
      }
    : {
        strip:
          "border-violet-200/90 bg-gradient-to-r from-violet-50 to-purple-100/90 hover:from-violet-100 hover:to-purple-100",
        text: "text-violet-950",
        dot: "bg-violet-600",
        badge: "bg-violet-200/90 text-violet-800",
        selected: "ring-2 ring-violet-300 shadow-violet-100",
      };
}

export default function StudentEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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

        setSelectedEvent((previous: Event | null) => {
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
        const message =
          data.error ||
          data.message ||
          "Unable to register for this event.";

        if (
          message.toLowerCase().includes("already registered")
        ) {
          setNotice(
            "You're already registered for this event!"
          );
          return;
        }

        throw new Error(message);
      }

      setNotice(
        data.message ||
          "Successfully registered for the event."
      );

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
    const monthStart = startOfDay(
      new Date(year, month, 1)
    );

    const monthEnd = startOfDay(
      new Date(year, month + 1, 0)
    );

    return events.filter((event) => {
      if (!event.date) return false;

      const start = getEventStart(event);
      const end = getEventEnd(event);

      if (
        Number.isNaN(start.getTime()) ||
        Number.isNaN(end.getTime())
      ) {
        return false;
      }

      return (
        end.getTime() >= monthStart.getTime() &&
        start.getTime() <= monthEnd.getTime()
      );
    });
  }, [events, year, month]);

  // --------------------------------------------------
  // MULTI-DAY EVENT SEGMENTS
  // --------------------------------------------------

  const weekSegments = useMemo(() => {
    return weeks.map((week) => {
      const weekStart = startOfDay(week[0]);
      const weekEnd = startOfDay(week[6]);

      const overlappingEvents = visibleEvents.filter(
        (event) => {
          const eventStart = getEventStart(event);
          const eventEnd = getEventEnd(event);

          return (
            eventEnd.getTime() >= weekStart.getTime() &&
            eventStart.getTime() <= weekEnd.getTime()
          );
        }
      );

      const segments: EventSegment[] = [];

      overlappingEvents.forEach((event) => {
        const eventStart = getEventStart(event);
        const eventEnd = getEventEnd(event);

        const segmentStart =
          eventStart.getTime() < weekStart.getTime()
            ? weekStart
            : eventStart;

        const segmentEnd =
          eventEnd.getTime() > weekEnd.getTime()
            ? weekEnd
            : eventEnd;

        const startColumn =
          Math.round(
            (segmentStart.getTime() -
              weekStart.getTime()) /
              86400000
          ) + 1;

        const endColumn =
          Math.round(
            (segmentEnd.getTime() -
              weekStart.getTime()) /
              86400000
          ) + 1;

        segments.push({
          event,
          startColumn,
          endColumn,
          lane: 0,
        });
      });

      // Assign non-overlapping events to separate lanes.

      const lanes: EventSegment[][] = [];

      segments.forEach((segment) => {
        let lane = 0;

        while (true) {
          const laneEvents = lanes[lane] || [];

          const overlaps = laneEvents.some(
            (existing) =>
              !(
                segment.endColumn < existing.startColumn ||
                segment.startColumn > existing.endColumn
              )
          );

          if (!overlaps) break;

          lane++;
        }

        segment.lane = lane;

        if (!lanes[lane]) {
          lanes[lane] = [];
        }

        lanes[lane].push(segment);
      });

      return {
        week,
        segments,
        hiddenSegments: segments.filter(
          (segment) => segment.lane >= 2
        ),
      };
    });
  }, [weeks, visibleEvents]);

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
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs shadow-sm ${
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

      <div className="overflow-hidden rounded-2xl border border-blue-100/80 bg-white shadow-[0_14px_38px_rgba(30,64,175,0.08)]">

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

        {/* Event legend */}

        <div className="flex flex-wrap items-center gap-2.5 border-b border-blue-100/70 bg-gradient-to-r from-blue-50/80 via-white to-violet-50/70 px-4 py-2">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/90 px-2.5 py-1 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.12)]" />
            <span className="text-[10px] font-semibold text-blue-800">
              Community Service
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/90 px-2.5 py-1 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_0_3px_rgba(139,92,246,0.12)]" />
            <span className="text-[10px] font-semibold text-violet-800">
              General Proficiency
            </span>
          </div>

          <span className="ml-auto hidden items-center gap-1 text-[9px] text-slate-400 sm:flex">
            <Sparkles className="h-3 w-3 text-blue-400" />
            Select an event to view details
          </span>

        </div>

        {/* Calendar and preview */}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_292px] lg:items-start">

          {/* Calendar */}

          <div className="min-w-0 self-start border-b border-blue-100/70 bg-gradient-to-br from-slate-50/70 via-white to-blue-50/30 lg:border-b-0 lg:border-r">

            {/* Weekday headers */}

            <div className="grid grid-cols-7 border-b border-slate-200/80 bg-slate-100/70">

              {WEEKDAYS.map((day, index) => (
                <div
                  key={day + index}
                  className={`flex h-7 items-center justify-center border-r border-slate-200/70 last:border-r-0 ${
                    index === 0 || index === 6
                      ? "bg-blue-50/50"
                      : ""
                  }`}
                >
                  <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-slate-500 sm:text-[10px]">
                    {day}
                  </span>
                </div>
              ))}

            </div>

            {/* Calendar weeks - fixed row heights */}

            <div
              className="grid"
              style={{
                gridTemplateRows: `repeat(${weeks.length}, 68px)`,
              }}
            >

              {weekSegments.map(
                (
                  {
                    week,
                    segments,
                    hiddenSegments,
                  },
                  weekIndex
                ) => (
                  <div
                    key={`week-${weekIndex}`}
                    className="relative grid h-[68px] grid-cols-7 border-b border-slate-200/80 last:border-b-0"
                  >

                    {/* Date cells */}

                    {week.map((date, dayIndex) => {
                      const isCurrentMonth =
                        date.getMonth() === month;

                      const today = new Date();

                      const isToday =
                        isSameDay(date, today);

                      const isSelectedEventDay =
                        selectedEvent &&
                        startOfDay(date).getTime() >=
                          getEventStart(selectedEvent).getTime() &&
                        startOfDay(date).getTime() <=
                          getEventEnd(selectedEvent).getTime();

                      return (
                        <div
                          key={dayIndex}
                          className={`group relative h-[68px] min-w-0 border-r border-slate-200/70 last:border-r-0 transition-colors ${
                            !isCurrentMonth
                              ? "bg-slate-50/90"
                              : isSelectedEventDay
                              ? "bg-blue-50/70"
                              : "bg-white"
                          } hover:bg-blue-50/50`}
                        >

                          <div className="flex justify-center pt-1.5">
                            <span
                              className={`relative flex h-[23px] min-w-[23px] items-center justify-center rounded-full text-[10px] font-semibold transition-all duration-200 ${
                                isToday
                                  ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-200 ring-2 ring-blue-100"
                                  : isSelectedEventDay
                                  ? "bg-blue-100 text-blue-700 ring-1 ring-blue-200"
                                  : isCurrentMonth
                                  ? "text-slate-700 group-hover:bg-blue-100 group-hover:text-blue-700"
                                  : "text-slate-300"
                              }`}
                            >
                              {date.getDate()}
                            </span>
                          </div>

                        </div>
                      );
                    })}

                    {/* Event strips */}

                    <div className="pointer-events-none absolute inset-x-0 top-[28px]">

                      {segments
                        .filter((segment) => segment.lane < 2)
                        .map((segment) => {
                          const event = segment.event;

                          const colors = getEventColor(
                            event.type
                          );

                          const isSelected =
                            selectedEvent?.id === event.id;

                          return (
                            <div
                              key={`${event.id}-${weekIndex}`}
                              className="pointer-events-auto absolute"
                              style={{
                                left: `calc(${
                                  ((segment.startColumn - 1) * 100) / 7
                                }% + 2px)`,

                                width: `calc(${
                                  ((segment.endColumn -
                                    segment.startColumn +
                                    1) *
                                    100) /
                                  7
                                }% - 4px)`,

                                top: `${segment.lane * 18}px`,
                              }}
                            >

                              <button
                                type="button"
                                onMouseEnter={() =>
                                  setSelectedEvent(event)
                                }
                                onFocus={() =>
                                  setSelectedEvent(event)
                                }
                                onClick={() =>
                                  setSelectedEvent(event)
                                }
                                aria-label={`View ${event.title}`}
                                className={`flex h-[17px] w-full min-w-0 items-center gap-1 rounded-md border px-1 text-left shadow-[0_1px_3px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:px-1.5 ${
                                  colors.strip
                                } ${
                                  isSelected
                                    ? colors.selected
                                    : ""
                                }`}
                              >

                                <span
                                  className={`h-3 w-1 shrink-0 rounded-full ${colors.dot}`}
                                />

                                <span
                                  className={`min-w-0 flex-1 truncate text-[8px] font-bold tracking-tight sm:text-[9px] ${colors.text}`}
                                >
                                  {event.title}
                                </span>

                                <span
                                  className={`hidden shrink-0 rounded px-1 py-0.5 text-[7px] font-extrabold tracking-wide sm:block ${colors.badge}`}
                                >
                                  {event.type}
                                </span>

                              </button>

                            </div>
                          );
                        })}

                      {/* Additional events indicator */}

                      {hiddenSegments.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedEvent(
                              hiddenSegments[0].event
                            )
                          }
                          className="pointer-events-auto absolute right-1 top-[39px] rounded-md border border-slate-200 bg-white/95 px-1.5 py-0.5 text-[8px] font-bold text-slate-500 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                          +{hiddenSegments.length} more
                        </button>
                      )}

                    </div>

                  </div>
                )
              )}

            </div>

          </div>

          {/* Reusable event preview */}

          <aside
            className="min-w-0 overflow-hidden bg-gradient-to-br from-blue-50/80 via-white to-violet-50/50 p-3 lg:min-h-0"
            style={{
              height: undefined,
            }}
          >

            <div className="min-h-0 lg:h-full">

              <EventPreviewCard
                event={selectedEvent}
                registeringId={registeringId}
                onRegister={handleRegister}
              />

            </div>

          </aside>

        </div>

        {/* Footer */}

        <div className="flex items-center justify-between gap-2 border-t border-blue-100/70 bg-gradient-to-r from-white via-slate-50 to-blue-50/50 px-4 py-2">

          <p className="text-[9px] font-medium text-slate-400">
            {visibleEvents.length === 0
              ? "No events scheduled this month"
              : "Explore activities happening this month"}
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