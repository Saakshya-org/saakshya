"use client";

import { useState, useEffect } from "react";

type Event = {
  id: number;
  title: string;
  description: string;
  location: string;
  date: string;
  csHours: number | null;
  type: "CS" | "GP";
  createdAt: string;
};

export default function StudentEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [registeringId, setRegisteringId] = useState<number | null>(null);

<<<<<<< HEAD
    // useEffect runs once only
    // fetches all events from the backend and sets them in state
    useEffect(() => {
        async function fetchEvents() {
            const token = localStorage.getItem("token");
=======
  useEffect(() => {
    async function fetchEvents() {
      const token = localStorage.getItem("token");
>>>>>>> origin/isha

      const res = await fetch("/api/events", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setEvents(Array.isArray(data.events) ? data.events : []);
      } else {
        setError(data.error || "Failed to fetch events");
      }

<<<<<<< HEAD
            setLoading(false);
        }

        fetchEvents();
    }, []);

    // handles event registration by sending a POST request to the backend with the event ID
    async function handleRegister(eventId: number) {
        const token = localStorage.getItem("token");

        const res = await fetch("/api/events/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ eventId }),
        });

        const data = await res.json();

        if (res.ok) {
            alert("Registered for event!");
        } else {
            alert(data.error || "Error registering for event");
        }
=======
      setLoading(false);
>>>>>>> origin/isha
    }

    fetchEvents();
  }, []);

  async function handleRegister(eventId: number) {
    setRegisteringId(eventId);

    const token = localStorage.getItem("token");

    const res = await fetch("/api/events/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ eventId }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registered successfully!");
    } else {
      alert(data.error || "Error registering");
    }

    setRegisteringId(null);
  }

  if (loading)
    return (
      <div className="p-6 text-center text-gray-500">Loading events...</div>
    );

  if (error) return <div className="p-6 text-center text-red-500">{error}</div>;

  return (
    <div className="p-6 space-y-6">
      {/* 🔹 HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">Explore Events</h1>
        <p className="text-sm text-gray-500">
          Discover and participate in upcoming activities
        </p>
      </div>

      {/* 🔹 EVENTS GRID */}
      {events.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center border text-gray-500">
          No events available at the moment
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white border rounded-xl p-5 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* 🔹 TOP */}
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h2 className="font-semibold text-lg">{event.title}</h2>

                  {/* TYPE BADGE */}
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      event.type === "CS"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-purple-100 text-purple-600"
                    }`}
                  >
                    {event.type}
                  </span>
                </div>

                <p className="text-sm text-gray-500 line-clamp-2">
                  {event.description}
                </p>

                <div className="text-sm text-gray-600 space-y-1">
                  <p>📍 {event.location}</p>
                  <p>📅 {new Date(event.date).toLocaleDateString()}</p>

                  {event.csHours && (
                    <p className="text-blue-600 font-medium">
                      +{event.csHours} CS Hours
                    </p>
                  )}
                </div>
              </div>

              {/* 🔹 BUTTON */}
              <button
                onClick={() => handleRegister(event.id)}
                disabled={registeringId === event.id}
                className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
              >
                {registeringId === event.id ? "Registering..." : "Register"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
