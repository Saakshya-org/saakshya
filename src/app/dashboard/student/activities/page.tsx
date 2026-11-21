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