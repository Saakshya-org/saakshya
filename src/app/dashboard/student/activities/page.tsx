"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CalendarCheck2,
  Clock3,
  History,
} from "lucide-react";

import RegisteredEventsTable from "@/components/dashboard/student/activities/RegisteredEventsTable";
import EventHistoryTable from "@/components/dashboard/student/activities/EventHistoryTable";
import ActivitiesStats from "@/components/dashboard/student/activities/ActivitiesStats";

type HistoryEvent = {
  eventId: number;
  title: string;
  date: string;
  club: string;
  csHours?: number;
};

export default function StudentHistoryPage() {
  const [csHistory, setCsHistory] = useState<HistoryEvent[]>([]);
  const [gpHistory, setGpHistory] = useState<HistoryEvent[]>([]);
  const [registeredEvents, setRegisteredEvents] = useState<any[]>([]);
  const [csHours, setCsHours] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // ================= CS HOURS =================

        const csRes = await fetch(
          "/api/student/cs-hours",
          {
            credentials: "include",
          }
        );

        const csData = await csRes.json();

        if (csRes.ok) {
          setCsHours(csData?.totalCS || 0);
        }

        // ================= HISTORY =================

        const historyRes = await fetch(
          "/api/student/history",
          {
            credentials: "include",
          }
        );

        const historyData =
          await historyRes.json();

        if (historyRes.ok) {
          setCsHistory(
            historyData.csHistory || []
          );

          setGpHistory(
            historyData.gpHistory || []
          );
        }

        // ================= REGISTERED EVENTS =================

        const registeredRes =
          await fetch(
            "/api/events/registered-events",
            {
              credentials: "include",
            }
          );

        const registeredData =
          await registeredRes.json();

        if (registeredRes.ok) {
          const registrations =
            registeredData.registerations || [];

          const formattedRegistered =
            registrations.map(
              (r: any) => ({
                eventId: r.event.id,
                title: r.event.title,
                club: "Club",
                date: r.event.date,
                type: r.event.type,
                csHours: r.event.csHours,
              })
            );

          setRegisteredEvents(
            formattedRegistered
          );
        }
      } catch (error) {
        console.error(
          "Activities page error:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-sm text-gray-500">
        Loading...
      </div>
    );
  }

  // ================= COMBINED HISTORY =================

  const historyData = [
    ...csHistory.map((event) => ({
      ...event,
      type: "CS",
    })),

    ...gpHistory.map((event) => ({
      ...event,
      type: "GP",
    })),
  ];

  // ================= VALID STATS =================

  const registeredCount =
    registeredEvents.length;

  const totalActivities =
    historyData.length;

  return (
  <div className="space-y-8">
    <ActivitiesStats
      registeredEvents={registeredEvents.length}
      csHours={historyData.reduce(
        (total, event) => total + (event.csHours ?? 0),
        0
      )}
      totalActivities={historyData.length}
    />

  <div className="space-y-6">

      {/* ================================================= */}
      {/* TOP ACTIVITY SUMMARY */}
      {/* ================================================= */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* ================= REGISTERED EVENTS ================= */}

        <a
          href="#registered-events"
          className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
        >
          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Registered Events
              </p>

              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {registeredCount}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 transition group-hover:bg-blue-100">
              <CalendarCheck2 className="h-5 w-5 text-blue-600" />
            </div>

          </div>

          <div className="mt-4 flex items-center justify-between">

            <p className="text-xs text-slate-400">
              Events you are currently registered for
            </p>

            <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-blue-600" />

          </div>
        </a>

        {/* ================= CS HOURS ================= */}

        <a
          href="#event-history"
          className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
        >
          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                CS Hours Earned
              </p>

              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {csHours}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 transition group-hover:bg-blue-100">
              <Clock3 className="h-5 w-5 text-blue-600" />
            </div>

          </div>

          <div className="mt-4 flex items-center justify-between">

            <p className="text-xs text-slate-400">
              View your activity history
            </p>

            <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-blue-600" />

          </div>
        </a>

        {/* ================= EVENT HISTORY ================= */}

        <a
          href="#event-history"
          className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
        >
          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Event History
              </p>

              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {totalActivities}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 transition group-hover:bg-blue-100">
              <History className="h-5 w-5 text-blue-600" />
            </div>

          </div>

          <div className="mt-4 flex items-center justify-between">

            <p className="text-xs text-slate-400">
              Completed CS and GP activities
            </p>

            <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-blue-600" />

          </div>
        </a>

      </div>

      {/* ================================================= */}
      {/* REGISTERED EVENTS */}
      {/* ================================================= */}

      <div
        id="registered-events"
        className="scroll-mt-6"
      >
        <RegisteredEventsTable
          events={registeredEvents}
        />
      </div>

      {/* ================================================= */}
      {/* EVENT HISTORY */}
      {/* ================================================= */}

      <div
        id="event-history"
        className="scroll-mt-6"
      >
        <EventHistoryTable
          events={historyData}
        />
      </div>

      </div>
    </div>
  );
}