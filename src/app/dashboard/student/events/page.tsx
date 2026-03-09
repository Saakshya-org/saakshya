"use client";

import {useState, useEffect} from 'react';

type Event = {
    id: number,
    title: string,
    description: string,
    location: string,
    date: string,
    createdAt: string
};

export default function StudentEventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // useEffect runs once only
    // fetches all events from the backend and sets them in state
    useEffect(() => {
        async function fetchEvents() {
            const token = localStorage.getItem("token");

            const res = await fetch("/api/events", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (res.ok) {
                setEvents(data.events);
            } else {
                setError(data.error || "Failed to fetch events");
            }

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
    }

    if (loading) return <p>Loading events...</p>;
    if (error) return <p>{error}</p>;

    return (
        <main style={{ maxWidth: "600px", margin: "60px auto", padding: "0 20px" }}>
            <h1>All Available Events</h1>

            {events.length === 0 && <p>No events available at the moment.</p>}

            {events.map((event) => (
                <div key={event.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", marginBottom: "16px" }}>
                    <h2>{event.title}</h2>
                    <p>{event.description}</p>
                    <p>📍 {event.location}</p>
                    <p>📅 {new Date(event.date).toLocaleDateString()}</p>
                    <button onClick={() => handleRegister(event.id)}>Register</button>
                </div>
            ))}
        </main>
    )
}