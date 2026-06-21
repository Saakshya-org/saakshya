"use client";

import { useEffect, useState } from "react";

export default function ActivitiesStats() {
  const [totalActivities, setTotalActivities] = useState(0);
  const [csHours, setCsHours] = useState(0);
  const [registeredEvents, setRegisteredEvents] = useState(0);
  const [pendingApprovals] = useState(1); // hardcoded for now

  useEffect(() => {
    async function fetchStats() {
      try {
        const [historyRes, csHoursRes, registeredRes] =
          await Promise.all([
            fetch("/api/student/history"),
            fetch("/api/student/cs-hours"),
            fetch("/api/events/registered-events"),
          ]);

        const historyData = await historyRes.json();
        const csData = await csHoursRes.json();
        const registeredData =
          await registeredRes.json();

        const total =
          (historyData.csHistory?.length || 0) +
          (historyData.gpHistory?.length || 0);

        setTotalActivities(total);

        setCsHours(csData.totalCS || 0);

        setRegisteredEvents(
          registeredData.registerations?.length || 0
        );
      } catch (error) {
        console.error(
          "Failed to fetch activity stats:",
          error
        );
      }
    }

    fetchStats();
  }, []);

  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

      {/* REGISTERED EVENTS */}
      <button
        onClick={() =>
          scrollToSection("registered-events")
        }
        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-200"
      >
        <p className="text-sm text-slate-500">
          Registered Events
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mt-2">
          {registeredEvents}
        </h2>

        <p className="text-xs text-blue-600 mt-3">
          View registered events →
        </p>
      </button>


      {/* PENDING APPROVALS */}
      <button
        onClick={() =>
          scrollToSection("pending-approvals")
        }
        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-200"
      >
        <p className="text-sm text-slate-500">
          Pending Approvals
        </p>

        <h2 className="text-3xl font-bold text-amber-500 mt-2">
          {pendingApprovals}
        </h2>

        <p className="text-xs text-amber-600 mt-3">
          Review submission status →
        </p>
      </button>

      {/* TOTAL ACTIVITIES */}
      <button
        onClick={() =>
          scrollToSection("activity-history")
        }
        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-200"
      >
        <p className="text-sm text-slate-500">
          Total Activities
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mt-2">
          {totalActivities}
        </h2>

        <p className="text-xs text-blue-600 mt-3">
          View event history →
        </p>
      </button>
{/* CS HOURS */}
      <button
        onClick={() =>
          scrollToSection("activity-history")
        }
        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-200"
      >
        <p className="text-sm text-slate-500">
          CS Hours Earned
        </p>

        <h2 className="text-3xl font-bold text-blue-600 mt-2">
          {csHours}
        </h2>

        <p className="text-xs text-blue-600 mt-3">
          View event history →
        </p>
      </button>
    </div>
  );
}