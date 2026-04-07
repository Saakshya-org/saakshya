"use client";

import { useEffect, useState } from "react";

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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/student/history", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setCsHistory(data.csHistory || []);
        setGpHistory(data.gpHistory || []);
      }

      setLoading(false);
    }

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">Loading history...</div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      {/* 🔹 HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">My Activity History</h1>
        <p className="text-sm text-gray-500">
          Track all your participation and achievements
        </p>
      </div>

      {/* 🔹 CS EVENTS */}
      <Section title="CS Events" data={csHistory} type="CS" />

      {/* 🔹 GP EVENTS */}
      <Section title="GP Events" data={gpHistory} type="GP" />
    </div>
  );
}

// 🔥 SECTION COMPONENT
function Section({ title, data, type }: any) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-sm text-gray-500">{data.length} events</span>
      </div>

      {data.length === 0 ? (
        <Empty text={`No ${type} events yet`} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.map((event: any) => (
            <div
              key={event.eventId}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            >
              {/* 🔹 TOP */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-sm">{event.title}</h3>
                  <p className="text-xs text-gray-500">{event.club}</p>
                </div>

                {/* TYPE BADGE */}
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    type === "CS"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-purple-100 text-purple-600"
                  }`}
                >
                  {type}
                </span>
              </div>

              {/* 🔹 DETAILS */}
              <div className="mt-3 text-xs text-gray-600 space-y-1">
                <p>📅 {new Date(event.date).toLocaleDateString()}</p>

                {type === "CS" && event.csHours && (
                  <p className="text-blue-600 font-medium">
                    +{event.csHours} Hours Earned
                  </p>
                )}
              </div>

              {/* 🔹 STATUS */}
              <div className="mt-3">
                <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 🔥 EMPTY STATE
function Empty({ text }: any) {
  return (
    <div className="bg-white border rounded-xl p-6 text-center text-gray-500 text-sm">
      {text}
    </div>
  );
}
