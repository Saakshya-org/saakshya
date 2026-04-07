"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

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
        const token = localStorage.getItem("token");

        const [csRes, historyRes, eventsRes] = await Promise.all([
          fetch("/api/student/cs-hours", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("/api/student/history", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("/api/events"),
        ]);

        const csData = await csRes.json();
        const historyData = await historyRes.json();
        const eventsData = await eventsRes.json();

        // 🔥 SAFE EVENTS FIX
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

  // 🔥 COMBINE HISTORY (CORE FIX)
  const allActivity = [...csHistory, ...gpHistory];

  const totalEvents = allActivity.length;

  // 🔥 SAFE EVENTS USAGE
  const safeEvents = Array.isArray(events) ? events : [];

  const upcomingEvents = safeEvents.filter(
    (e: any) => new Date(e.date) > new Date(),
  );

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      {/* 🔹 TOP CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="CS Hours" value={csHours} sub="/ 140" />
        <StatCard title="GP Certificates" value={gpHistory.length} sub="/ 15" />
        <StatCard title="Events" value={totalEvents} />
        <StatCard title="Activity" value={allActivity.length} />
      </div>

      {/* 🔹 PROGRESS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProgressCard
          title="CS Hours Progress"
          subtitle="Community Service"
          percent={csPercent}
          footer1={`Completed: ${csHours} / ${REQUIRED_CS}`}
          footer2={`Remaining: ${Math.max(REQUIRED_CS - csHours, 0)}`}
        />

        <ProgressCard
          title="GP Certificates"
          subtitle="General Proficiency"
          percent={Math.round((gpHistory.length / REQUIRED_GP) * 100)}
          footer1={`Verified: ${gpHistory.length} / ${REQUIRED_GP}`}
          footer2={`Pending: 0`}
        />
      </div>

      {/* 🔹 MAIN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 🔥 RECENT ACTIVITY */}
        <div className="lg:col-span-2">
          <ActivityCard data={allActivity} />
        </div>

        {/* 🔥 UPCOMING EVENTS */}
        <div>
          <EventsCard events={upcomingEvents} />
        </div>
      </div>
    </div>
  );
}

// 🔹 COMPONENTS

function StatCard({ title, value, sub }: any) {
  return (
    <div className="bg-white rounded-xl p-4 border shadow-sm hover:shadow-lg transition">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
      {sub && <p className="text-xs text-gray-400">{sub}</p>}
    </div>
  );
}

function ProgressCard({ title, subtitle, percent, footer1, footer2 }: any) {
  const radius = 40;
  const stroke = 8;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="bg-white rounded-xl p-4 border shadow-sm hover:shadow-lg transition">
      <div className="flex justify-between mb-2">
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-xs text-gray-500">{subtitle}</p>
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
          <text x="50%" y="50%" textAnchor="middle" dy=".3em">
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

function ActivityCard({ data }: any) {
  if (!data.length) {
    return (
      <div className="bg-white rounded-xl p-4 border text-center text-gray-500 text-sm">
        No recent activity
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border shadow-sm">
      <div className="p-4 border-b font-semibold text-sm">Recent Activity</div>

      <div className="p-4 space-y-3">
        {data.slice(0, 5).map((item: any, index: number) => (
          <div key={index} className="flex justify-between">
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-xs text-gray-500">{item.club}</p>
              <p className="text-xs text-gray-400">
                {new Date(item.date).toLocaleDateString()}
              </p>
            </div>

            <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded">
              Done
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsCard({ events }: any) {
  if (!events.length) {
    return (
      <div className="bg-white rounded-xl p-4 border text-center text-gray-500 text-sm">
        No upcoming events
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border shadow-sm">
      <div className="p-4 border-b font-semibold text-sm">Upcoming Events</div>

      <div className="p-4 space-y-3">
        {events.slice(0, 3).map((event: any) => (
          <div key={event.id}>
            <p className="text-sm font-medium">{event.title}</p>
            <p className="text-xs text-gray-500">
              {new Date(event.date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
