"use client";

import { useEffect, useState } from "react";

import ActivitiesStats from "@/components/dashboard/student/activities/ActivitiesStats";
import RegisteredEventsTable from "@/components/dashboard/student/activities/RegisteredEventsTable";
import SubmissionStatusTable from "@/components/dashboard/student/activities/SubmissionStatusTable";
import EventHistoryTable from "@/components/dashboard/student/activities/EventHistoryTable";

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
  const [loading, setLoading] = useState(true);

  // Temporary until API exists
  const submissionData: any[] = [];

  useEffect(() => {
    async function fetchData() {
      try {
        // HISTORY API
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

        // REGISTERED EVENTS API
        const registeredRes = await fetch(
          "/api/events/registered-events",
          {
            credentials: "include",
          }
        );

        const registeredData =
          await registeredRes.json();

        if (registeredRes.ok) {
          const formattedRegistered =
            registeredData.registerations.map(
              (r: any) => ({
                eventId: r.event.id,
                title: r.event.title,
                club: "Club", // backend doesn't provide club yet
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
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading...
      </div>
    );
  }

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

  return (
    <div className="space-y-8">
      <ActivitiesStats />

      <RegisteredEventsTable
        events={registeredEvents}
      />

      <SubmissionStatusTable
        submissions={submissionData}
      />

      <EventHistoryTable
        events={historyData}
      />
    </div>
  );
}