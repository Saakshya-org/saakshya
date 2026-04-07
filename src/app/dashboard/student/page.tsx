"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function StudentDashboard() {
  const [csHours, setCsHours] = useState(0);
  const [history, setHistory] = useState<any[]>([]);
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

        const historyArray = Array.isArray(historyData)
          ? historyData
          : historyData?.history || [];

        const eventsArray = Array.isArray(eventsData)
          ? eventsData
          : eventsData?.events || [];

        setCsHours(csData?.totalCS || 0);
        setHistory(historyArray);
        setEvents(eventsArray);
        setLoading(false);

        // 🔍 DEBUG (optional)
        console.log("HISTORY:", historyArray);
        console.log("EVENTS:", eventsArray);
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, []);

  const REQUIRED_CS = 140;
  const REQUIRED_GP = 15;

  const csPercent = Math.round((csHours / REQUIRED_CS) * 100);

  // 🔥 MAIN FIX: LINK history → events using eventId
  const participatedEvents = history
    .map((item: any) => {
      const event = events.find((e: any) => e.id === item.eventId);

      return {
        ...item,
        event,
      };
    })
    .filter((item: any) => item.event); // only valid ones

  // Certificates (if exist)
  const certificates = history.filter(
    (item: any) => item.type === "certificate",
  );

  const approvedCertificates = certificates.filter(
    (c: any) => c.status === "approved",
  );

  const pendingCertificates = certificates.filter(
    (c: any) => c.status === "pending",
  );

  // Upcoming events
  const upcomingEvents = events.filter(
    (e: any) => new Date(e.date) > new Date(),
  );

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="space-y-6">
      {/* 🔹 TOP CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="CS Hours" value={csHours} sub="/ 140" />
        <StatCard
          title="GP Certificates"
          value={approvedCertificates.length}
          sub="/ 15"
        />
        <StatCard title="Events" value={participatedEvents.length} />
        <StatCard title="Pending" value={pendingCertificates.length} />
      </div>

      {/* 🔹 PROGRESS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProgressCard
          title="CS Hours Progress"
          subtitle="Community Service"
          percent={csPercent}
          footer1={`Completed: ${csHours} / 140`}
          footer2={`Remaining: ${140 - csHours}`}
        />

        <ProgressCard
          title="GP Certificates"
          subtitle="General Proficiency"
          percent={Math.round(
            (approvedCertificates.length / REQUIRED_GP) * 100,
          )}
          footer1={`Verified: ${approvedCertificates.length} / ${REQUIRED_GP}`}
          footer2={`Pending: ${pendingCertificates.length}`}
        />
      </div>

      {/* 🔹 MAIN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 🔥 RECENT ACTIVITY */}
        <div className="lg:col-span-2">
          <ActivityCard data={participatedEvents} />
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
  if (!data.length) return <Empty text="No activity yet" />;

  return (
    <div className="bg-white rounded-xl border shadow-sm">
      <div className="p-4 border-b font-semibold text-sm">Recent Activity</div>

      <div className="p-4 space-y-3">
        {data.slice(0, 5).map((item: any) => (
          <div key={item.id} className="flex justify-between">
            <div>
              <p className="text-sm font-medium">{item.event.title}</p>
              <p className="text-xs text-gray-500">
                {new Date(item.event.date).toLocaleDateString()}
              </p>
            </div>

            <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsCard({ events }: any) {
  if (!events.length) return <Empty text="No upcoming events" />;

  return (
    <div className="bg-white rounded-xl border shadow-sm">
      <div className="p-4 border-b font-semibold text-sm">Upcoming Events</div>

      <div className="p-4 space-y-3">
        {events.slice(0, 3).map((event: any) => (
          <div key={event.id}>
            <p className="text-sm font-medium">{event.title}</p>
            <p className="text-xs text-gray-500">{event.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Empty({ text }: any) {
  return (
    <div className="bg-white rounded-xl p-4 text-center text-gray-500 border text-sm">
      {text}
    </div>
  );
}
