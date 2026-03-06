"use client";

import { useEffect, useState } from "react";

type Event = {
    id: number,
    title: string,
    description: string,
    location: string,
    date: string
    createdAt: string
};

export default function ClubEventsPage() {
    const [events, setEvents] = useState<Event[]>([]); // Define the type of events state
    const [loading, setLoading] = useState(true); // Add loading state
    const [error, setError] = useState(""); // Add error state

    useEffect(() => {
        // Function to fetch events from the API
        async function fetchEvents() {
            const token = localStorage.getItem("token");
            console.log("Token:", token); // check if token exists

            const res = await fetch("/api/events", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();
            console.log("Response status:", res.status); // check status
            console.log("Response data:", data); // check what came back

            if (res.ok) {
                setEvents(data.events);
            } else {
                setError(data.error || "Failed to fetch events");
            }

            setLoading(false);
        }

        fetchEvents(); // Call the function to fetch events when the component mounts
    }, []); // Empty dependency array means this runs once on mount

    if (loading) return <p>Loading events...</p>; // Show loading state
    if (error) return <p>{error}</p>; // Show error state

    return (
        <main style={{ maxWidth: "600px", margin: "60px auto", padding: "0 20px" }}>
            <h1>My Events</h1>

                {events.length === 0 && <p>No events posted yet.</p>}

                {events.map((event) => (
                <div key={event.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", marginBottom: "16px" }}>
                    <h2>{event.title}</h2>
                        <p>{event.description}</p>
                        <p>📍 {event.location}</p>
                        <p>📅 {new Date(event.date).toLocaleDateString()}</p>
                </div>
            ))}
        </main>
    );
}