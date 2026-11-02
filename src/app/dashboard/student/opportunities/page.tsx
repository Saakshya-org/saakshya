"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
} from "lucide-react";

type Event = {
  id: number;
  title: string;
  description: string;
  location: string;
  date: string;
  endDate?: string | null;
  csHours: number | null;
  type: "CS" | "GP";
  createdAt: string;
};

type EventSegment = {
  event: Event;
  startColumn: number;
  endColumn: number;
  lane: number;
};

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function startOfDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

function getEventStart(event: Event) {
  return startOfDay(new Date(event.date));
}

function getEventEnd(event: Event) {
  return startOfDay(
    new Date(event.endDate || event.date)
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function StudentEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [registeringId, setRegisteringId] =
    useState<number | null>(null);

  const [selectedEvent, setSelectedEvent] =
    useState<Event | null>(null);

  const [currentMonth, setCurrentMonth] = useState(
    new Date(2026, 6, 1)
  );

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("/api/events", {
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          setEvents(
            Array.isArray(data.events)
              ? data.events
              : []
          );
        } else {
          setError(
            data.error || "Failed to fetch events"
          );
        }
      } catch {
        setError("Failed to fetch events");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  async function handleRegister(eventId: number) {
    setRegisteringId(eventId);

    try {
      const res = await fetch(
        "/api/events/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ eventId }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Registered successfully!");
      } else {
        alert(
          data.error || "Error registering"
        );
      }
    } catch {
      alert("Error registering for event");
    } finally {
      setRegisteringId(null);
    }
  }

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthName = currentMonth.toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

  /* ================= CALENDAR WEEKS ================= */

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
      Math.ceil(
        (firstDay + daysInMonth) / 7
      ) * 7;

    const cells: Date[] = [];

    for (let i = 0; i < totalCells; i++) {
      const dayOffset = i - firstDay;

      cells.push(
        new Date(
          year,
          month,
          dayOffset + 1
        )
      );
    }

    const result: Date[][] = [];

    for (
      let i = 0;
      i < cells.length;
      i += 7
    ) {
      result.push(
        cells.slice(i, i + 7)
      );
    }

    return result;
  }, [year, month]);

  /* ================= VISIBLE EVENTS ================= */

  const visibleEvents = useMemo(() => {
    const monthStart = startOfDay(
      new Date(year, month, 1)
    );

    const monthEnd = startOfDay(
      new Date(year, month + 1, 0)
    );

    return events.filter((event) => {
      const start = getEventStart(event);
      const end = getEventEnd(event);

      return (
        end.getTime() >=
          monthStart.getTime() &&
        start.getTime() <=
          monthEnd.getTime()
      );
    });
  }, [events, year, month]);

  /* ================= EVENT STRIPS ================= */

  const weekSegments = useMemo(() => {
    return weeks.map((week) => {
      const weekStart = startOfDay(
        week[0]
      );

      const weekEnd = startOfDay(
        week[6]
      );

      const overlappingEvents =
        visibleEvents.filter((event) => {
          const eventStart =
            getEventStart(event);

          const eventEnd =
            getEventEnd(event);

          return (
            eventEnd.getTime() >=
              weekStart.getTime() &&
            eventStart.getTime() <=
              weekEnd.getTime()
          );
        });

      const segments: EventSegment[] =
        [];

      overlappingEvents.forEach(
        (event) => {
          const eventStart =
            getEventStart(event);

          const eventEnd =
            getEventEnd(event);

          const segmentStart =
            eventStart.getTime() <
            weekStart.getTime()
              ? weekStart
              : eventStart;

          const segmentEnd =
            eventEnd.getTime() >
            weekEnd.getTime()
              ? weekEnd
              : eventEnd;

          const startColumn =
            Math.round(
              (segmentStart.getTime() -
                weekStart.getTime()) /
                (1000 * 60 * 60 * 24)
            ) + 1;

          const endColumn =
            Math.round(
              (segmentEnd.getTime() -
                weekStart.getTime()) /
                (1000 * 60 * 60 * 24)
            ) + 1;

          segments.push({
            event,
            startColumn,
            endColumn,
            lane: 0,
          });
        }
      );

      const lanes: EventSegment[][] =
        [];

      segments.forEach((segment) => {
        let lane = 0;

        while (true) {
          const laneEvents =
            lanes[lane] || [];

          const overlaps =
            laneEvents.some(
              (existing) =>
                !(
                  segment.endColumn <
                    existing.startColumn ||
                  segment.startColumn >
                    existing.endColumn
                )
            );

          if (!overlaps) {
            break;
          }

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
        laneCount: Math.max(
          lanes.length,
          1
        ),
      };
    });
  }, [weeks, visibleEvents]);

  function previousMonth() {
    setCurrentMonth(
      new Date(
        year,
        month - 1,
        1
      )
    );

    setSelectedEvent(null);
  }

  function nextMonth() {
    setCurrentMonth(
      new Date(
        year,
        month + 1,
        1
      )
    );

    setSelectedEvent(null);
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-sm text-slate-500">
        Loading events...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-sm text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-5 p-6">

      {/* ================= PAGE HEADER ================= */}

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Explore Events
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Discover and participate in upcoming activities
        </p>
      </div>

      {/* ================= MAIN CARD ================= */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[var(--shadow-soft)]">

        {/* ================= HEADER ================= */}

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50">
              <CalendarDays className="h-5 w-5 text-blue-600" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Events Calendar
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                View, explore and register for activities
              </p>
            </div>

          </div>

          {/* Month Navigation */}

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={previousMonth}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="min-w-[160px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-center">
              <span className="text-sm font-bold text-slate-800">
                {monthName}
              </span>
            </div>

            <button
              type="button"
              onClick={nextMonth}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

          </div>
        </div>

        {/* ================= LEGEND ================= */}

        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-3">

          <div className="flex items-center gap-3">

            <span className="text-xs font-semibold text-slate-500">
              Event Type
            </span>

            <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              <span className="text-[10px] font-bold text-blue-700">
                Community Service
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
              <span className="text-[10px] font-bold text-violet-700">
                General Proficiency
              </span>
            </div>

          </div>

          <span className="text-[10px] text-slate-400">
            Hover an event to view details
          </span>

        </div>

        {/* ================= CALENDAR + PREVIEW ================= */}

        <div className="grid grid-cols-[minmax(0,1fr)_300px]">

          {/* ================= CALENDAR ================= */}

          <div className="min-w-0 border-r border-slate-200">

            {/* Weekdays */}

            <div className="grid grid-cols-7 border-b border-slate-200 bg-white">

              {WEEKDAYS.map(
                (day, index) => (
                  <div
                    key={day}
                    className="border-r border-slate-100 px-2 py-3 text-center last:border-r-0"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      {day.slice(0, 3)}
                    </span>
                  </div>
                )
              )}

            </div>

            {/* Weeks */}

            <div>

              {weekSegments.map(
                (
                  {
                    week,
                    segments,
                    laneCount,
                  },
                  weekIndex
                ) => {

                  const rowHeight =
                    Math.max(
                      145,
                      82 +
                        laneCount * 40
                    );

                  return (
                    <div
                      key={`week-${weekIndex}`}
                      className="relative grid grid-cols-7 border-b border-slate-200 last:border-b-0"
                      style={{
                        minHeight: `${rowHeight}px`,
                      }}
                    >

                      {/* Day cells */}

                      {week.map(
                        (
                          date,
                          dayIndex
                        ) => {

                          const isCurrentMonth =
                            date.getMonth() ===
                            month;

                          const today =
                            new Date();

                          const isToday =
                            date.getFullYear() ===
                              today.getFullYear() &&
                            date.getMonth() ===
                              today.getMonth() &&
                            date.getDate() ===
                              today.getDate();

                          return (
                            <div
                              key={dayIndex}
                              className={`border-r border-slate-100 last:border-r-0 ${
                                isCurrentMonth
                                  ? "bg-white"
                                  : "bg-slate-50/60"
                              }`}
                            >

                              <div className="p-3">

                                <span
                                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                                    isToday
                                      ? "bg-blue-600 text-white shadow-sm"
                                      : isCurrentMonth
                                      ? "text-slate-700"
                                      : "text-slate-300"
                                  }`}
                                >
                                  {date.getDate()}
                                </span>

                              </div>

                            </div>
                          );
                        }
                      )}

                      {/* Event strips */}

                      <div className="pointer-events-none absolute inset-x-0 top-[45px]">

                        {segments.map(
                          (segment) => {

                            const event =
                              segment.event;

                            const isCS =
                              event.type ===
                              "CS";

                            return (
                              <div
                                key={`${event.id}-${weekIndex}`}
                                className="pointer-events-auto absolute"
                                style={{
                                  left: `calc(${((segment.startColumn - 1) * 100) / 7}% + 5px)`,

                                  width: `calc(${((segment.endColumn - segment.startColumn + 1) * 100) / 7}% - 10px)`,

                                  top: `${
                                    segment.lane *
                                    40
                                  }px`,
                                }}
                              >

                                <button
                                  type="button"
                                  onMouseEnter={() =>
                                    setSelectedEvent(
                                      event
                                    )
                                  }
                                  onFocus={() =>
                                    setSelectedEvent(
                                      event
                                    )
                                  }
                                  className={`group flex min-h-[34px] w-full items-center gap-2 rounded-xl border px-3 py-1.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                                    isCS
                                      ? "border-blue-200 bg-blue-50/95 hover:border-blue-300 hover:bg-blue-100"
                                      : "border-violet-200 bg-violet-50/95 hover:border-violet-300 hover:bg-violet-100"
                                  }`}
                                >

                                  <span
                                    className={`h-5 w-1 shrink-0 rounded-full ${
                                      isCS
                                        ? "bg-blue-500"
                                        : "bg-violet-500"
                                    }`}
                                  />

                                  <span
                                    className={`min-w-0 flex-1 truncate text-[10px] font-bold ${
                                      isCS
                                        ? "text-blue-900"
                                        : "text-violet-900"
                                    }`}
                                  >
                                    {event.title}
                                  </span>

                                  <span
                                    className={`shrink-0 rounded-full px-2 py-0.5 text-[8px] font-bold ${
                                      isCS
                                        ? "bg-blue-200 text-blue-700"
                                        : "bg-violet-200 text-violet-700"
                                    }`}
                                  >
                                    {event.type}
                                  </span>

                                </button>

                              </div>
                            );
                          }
                        )}

                      </div>

                    </div>
                  );
                }
              )}

            </div>
          </div>

          {/* ================= EVENT PREVIEW PANEL ================= */}

          <div className="bg-slate-50/70 p-4">

            <div className="sticky top-4">

              {!selectedEvent ? (
                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 text-center">

                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100">
                    <CalendarDays className="h-5 w-5 text-slate-400" />
                  </div>

                  <p className="text-sm font-semibold text-slate-700">
                    Event Preview
                  </p>

                  <p className="mt-1 max-w-[190px] text-[11px] leading-relaxed text-slate-400">
                    Hover over any event on the calendar to see its details here.
                  </p>

                </div>
              ) : (

                <div
                  key={selectedEvent.id}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 ${
                    selectedEvent.type ===
                    "CS"
                      ? "border-blue-200"
                      : "border-violet-200"
                  }`}
                >

                  {/* Preview Header */}

                  <div
                    className={`relative px-4 pb-4 pt-4 ${
                      selectedEvent.type ===
                      "CS"
                        ? "bg-blue-50"
                        : "bg-violet-50"
                    }`}
                  >

                    <div
                      className={`absolute bottom-0 left-4 top-4 w-1 rounded-full ${
                        selectedEvent.type ===
                        "CS"
                          ? "bg-blue-500"
                          : "bg-violet-500"
                      }`}
                    />

                    <div className="pl-3">

                      <div className="mb-2 flex items-center justify-between gap-2">

                        <span
                          className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                            selectedEvent.type ===
                            "CS"
                              ? "bg-blue-200 text-blue-700"
                              : "bg-violet-200 text-violet-700"
                          }`}
                        >
                          {selectedEvent.type ===
                          "CS"
                            ? "COMMUNITY SERVICE"
                            : "GENERAL PROFICIENCY"}
                        </span>

                      </div>

                      <h3 className="text-base font-bold leading-snug text-slate-900">
                        {selectedEvent.title}
                      </h3>

                    </div>
                  </div>

                  {/* Preview Body */}

                  <div className="p-4">

                    {selectedEvent.description && (
                      <p className="mb-4 text-xs leading-relaxed text-slate-600">
                        {
                          selectedEvent.description
                        }
                      </p>
                    )}

                    <div className="space-y-2.5">

                      <div className="flex items-start gap-2.5">

                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        </div>

                        <div>
                          <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">
                            Location
                          </p>

                          <p className="mt-0.5 text-xs font-medium text-slate-700">
                            {selectedEvent.location ||
                              "Location not specified"}
                          </p>
                        </div>

                      </div>

                      <div className="flex items-start gap-2.5">

                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                          <Clock3 className="h-3.5 w-3.5 text-slate-500" />
                        </div>

                        <div>
                          <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">
                            Date
                          </p>

                          <p className="mt-0.5 text-xs font-medium text-slate-700">
                            {formatDate(
                              selectedEvent.date
                            )}

                            {selectedEvent.endDate &&
                              selectedEvent.endDate !==
                                selectedEvent.date && (
                                <>
                                  {" "}
                                  to{" "}
                                  {formatDate(
                                    selectedEvent.endDate
                                  )}
                                </>
                              )}
                          </p>
                        </div>

                      </div>

                      {selectedEvent.csHours !==
                        null && (
                        <div className="flex items-center justify-between rounded-xl bg-blue-50 px-3 py-2.5">

                          <span className="text-[10px] font-semibold text-blue-700">
                            Community Service Hours
                          </span>

                          <span className="text-sm font-bold text-blue-700">
                            +
                            {
                              selectedEvent.csHours
                            }
                          </span>

                        </div>
                      )}

                    </div>

                    {/* Register */}

                    <button
                      type="button"
                      onClick={() =>
                        handleRegister(
                          selectedEvent.id
                        )
                      }
                      disabled={
                        registeringId ===
                        selectedEvent.id
                      }
                      className={`mt-4 w-full rounded-xl py-2.5 text-xs font-bold text-white shadow-sm transition disabled:opacity-50 ${
                        selectedEvent.type ===
                        "CS"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "bg-violet-600 hover:bg-violet-700"
                      }`}
                    >
                      {registeringId ===
                      selectedEvent.id
                        ? "Registering..."
                        : "Register for Event"}
                    </button>

                  </div>

                </div>
              )}

            </div>
          </div>
        </div>

        {/* ================= FOOTER ================= */}

        <div className="flex items-center justify-between border-t border-slate-100 bg-white px-6 py-3">

          <p className="text-[10px] text-slate-400">
            Hover over an event to preview its details
          </p>

          <div className="flex items-center gap-2">

            <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" />

              <span className="text-[9px] font-semibold text-blue-700">
                CS
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-500" />

              <span className="text-[9px] font-semibold text-violet-700">
                GP
              </span>
            </div>

          </div>

        </div>

      </div>

      {events.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          No events available at the moment.
        </div>
      )}

    </div>
  );
}