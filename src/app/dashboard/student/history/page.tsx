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
            } else {
                alert(data.error || "Failed to fetch history");
            }
        }

        fetchHistory();
    }, []);

    return (
        <main style={{ maxWidth: "900px", margin: "40px auto" }}>
        <h1>My Event History</h1>

        <section style={{ marginTop: "30px" }}>
            <h2>CS Events</h2>
            {csHistory.length === 0 ? (
            <p>No CS events attended yet.</p>
            ) : (
            csHistory.map((event) => (
            <div
                key={event.eventId}
                style={{
                    border: "1px solid #ccc",
                    padding: "12px",
                    margin: "10px 0",
                }}
            >
                <p><strong>{event.title}</strong></p>
                <p>Club: {event.club}</p>
                <p>Date: {new Date(event.date).toLocaleString()}</p>
                <p>CS Hours: {event.csHours}</p>
            </div>
            ))
            )}
        </section>

        <section style={{ marginTop: "40px" }}>
            <h2>GP Events</h2>
            {gpHistory.length === 0 ? (
            <p>No GP events attended yet.</p>
            ) : (
            gpHistory.map((event) => (
            <div
                key={event.eventId}
                style={{
                    border: "1px solid #ccc",
                    padding: "12px",
                    margin: "10px 0",
                }}
                >
                <p><strong>{event.title}</strong></p>
                <p>Club: {event.club}</p>
                <p>Date: {new Date(event.date).toLocaleString()}</p>
                <p>Participation Verified ✅</p>
            </div>
            ))
            )}
        </section>
        </main>
    );
}
