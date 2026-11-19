"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight, Trophy } from "lucide-react";

import ProgressOverview from "@/components/dashboard/student/ProgressOverview";
import SubmissionGraph from "@/components/dashboard/student/SubmissionGraph";
import { CompletedEvents } from "@/components/dashboard/student/CompletedEvents";
import UpcomingEvents from "@/components/dashboard/student/UpcomingEvents";
import RecentSubmissionsDashboard from "@/components/dashboard/student/RecentSubmissionsDashboard";
import StudentLeaderboard from "@/components/dashboard/student/StudentLeaderboard";

type HistoryEvent = {
  eventId: number;
  title: string;
  date: string;
  club: string;
  csHours?: number;
};

export default function StudentDashboard() {
  const [csHours, setCsHours] = useState(0);
  const [csHistory, setCsHistory] = useState<HistoryEvent[]>([]);
  const [gpHistory, setGpHistory] = useState<HistoryEvent[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [csRes, historyRes, eventsRes] = await Promise.all([
          fetch("/api/student/cs-hours", {
            credentials: "include",
          }),

          fetch("/api/student/history", {
            credentials: "include",
          }),

          fetch("/api/events", {
            credentials: "include",
          }),
        ]);

        const csData = await csRes.json();
        const historyData = await historyRes.json();
        const eventsData = await eventsRes.json();

        // Safe events handling
        const eventsArray = Array.isArray(eventsData)
          ? eventsData
          : eventsData?.events || [];

        setCsHours(csData?.totalCS || 0);
        setCsHistory(historyData?.csHistory || []);
        setGpHistory(historyData?.gpHistory || []);
        setEvents(eventsArray);

        setLoading(false);
      } catch (err) {
        console.error("Dashboard error:", err);
      }
    }

    fetchData();
  }, []);

  const REQUIRED_CS = 140;
  const REQUIRED_GP = 15;

  const csPercent = Math.round((csHours / REQUIRED_CS) * 100);

  // Combine CS + GP history
  const allActivity = [...csHistory, ...gpHistory];
  const totalEvents = allActivity.length;

  // Safe upcoming events
  const safeEvents = Array.isArray(events) ? events : [];

  const completedEventIds = new Set(
    csHistory.map((event) => event.eventId)
  );

  const upcomingEvents = safeEvents.filter(
    (event: any) => !completedEventIds.has(event.id)
  );

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-4">

      {/* ================= STUDENT POSITION STRIP ================= */}
      <div className="flex h-[58px] w-full items-center justify-between rounded-2xl bg-white px-5 shadow-[var(--shadow-soft)]">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Trophy className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">
              Isha Aggarwal
            </p>
            <p className="text-[11px] text-slate-500">
              Your current position on the leaderboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-base font-bold text-slate-900">
              1st
            </p>
            <p className="text-[10px] text-slate-500">
              Position
            </p>
          </div>

          <div className="h-8 w-px bg-slate-200" />

          <div className="text-right">
            <p className="text-base font-bold text-slate-900">
              48
            </p>
            <p className="text-[10px] text-slate-500">
              CS hrs
            </p>
          </div>
        </div>
      </div>

      {/* ================= TOP ROW ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">

        <ProgressOverview csHours={csHours} />

        <SubmissionGraph />

      </div>

      {/* ================= MIDDLE + BOTTOM ROWS ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">

        {/* ================= LEFT COLUMN ================= */}
        <div className="space-y-6">

          <CompletedEvents events={csHistory} />

          <RecentSubmissionsDashboard />

        </div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="space-y-6">

          <UpcomingEvents events={upcomingEvents} />

          <StudentLeaderboard />

        </div>

      </div>
    </div>
  );
}


// ======================================================
// OLD COMPONENTS — KEPT UNCHANGED
// ======================================================

function StatCard({
  title,
  value,
  sub,
}: any) {
  return (
    <div className="bg-white rounded-xl p-4 border shadow-sm hover:shadow-lg transition">

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <h2 className="text-xl font-bold">
        {value}
      </h2>

      {sub && (
        <p className="text-xs text-gray-400">
          {sub}
        </p>
      )}

    </div>
  );
}


function ProgressCard({
  title,
  subtitle,
  percent,
  footer1,
  footer2,
}: any) {
  const radius = 40;
  const stroke = 8;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (percent / 100) * circumference;

  return (
    <div className="bg-white rounded-xl p-4 border shadow-sm hover:shadow-lg transition">

      <div className="flex justify-between mb-2">

        <div>
          <h3 className="text-sm font-medium">
            {title}
          </h3>

          <p className="text-xs text-gray-500">
            {subtitle}
          </p>
        </div>

        <ArrowUpRight size={16} />

      </div>


      <div className="flex justify-center my-2">

        <svg width="90" height="90">

          <circle
            cx="45"
            cy="45"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth={stroke}
            fill="none"
          />

          <circle
            cx="45"
            cy="45"
            r={radius}
            stroke="#4f46e5"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />

          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dy=".3em"
          >
            {percent}%
          </text>

        </svg>

      </div>


      <div className="flex justify-between text-xs border-t pt-2">

        <span>{footer1}</span>

        <span>{footer2}</span>

      </div>

    </div>
  );
}


function ActivityCard({
  data,
}: any) {
  if (!data.length) {
    return (
      <div className="bg-white rounded-xl p-4 border text-center text-gray-500 text-sm">
        No recent activity
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border shadow-sm">

      <div className="p-4 border-b font-semibold text-sm">
        Recent Activity
      </div>

      <div className="p-4 space-y-3">

        {data.slice(0, 5).map(
          (item: any, index: number) => (
            <div
              key={index}
              className="flex justify-between"
            >

              <div>

                <p className="text-sm font-medium">
                  {item.title}
                </p>

                <p className="text-xs text-gray-500">
                  {item.club}
                </p>

                <p className="text-xs text-gray-400">
                  {new Date(
                    item.date
                  ).toLocaleDateString()}
                </p>

              </div>

              <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded">
                Done
              </span>

            </div>
          )
        )}

      </div>

    </div>
  );
}


function EventsCard({
  events,
}: any) {
  if (!events.length) {
    return (
      <div className="bg-white rounded-xl p-4 border text-center text-gray-500 text-sm">
        No upcoming events
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border shadow-sm">

      <div className="p-4 border-b font-semibold text-sm">
        Upcoming Events
      </div>

      <div className="p-4 space-y-3">

        {events.slice(0, 3).map(
          (event: any) => (
            <div key={event.id}>

              <p className="text-sm font-medium">
                {event.title}
              </p>

              <p className="text-xs text-gray-500">
                {new Date(
                  event.date
                ).toLocaleDateString()}
              </p>

            </div>
          )
        )}

      </div>

    </div>
  );
}